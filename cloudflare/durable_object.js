const json=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const err=(error,status=400)=>json({error},status);
const hash=async value=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const canonical=v=>v===null?'null':Array.isArray(v)?'['+v.map(canonical).join(',')+']':typeof v==='object'?'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}':typeof v==='number'?(Number.isInteger(v)?String(v):Number(v.toFixed(6)).toString()):JSON.stringify(v);
const templateNameValid=value=>typeof value==='string'&&/^[a-zA-Z0-9_-]{1,48}$/.test(value);
const idValid=value=>typeof value==='string'&&/^[a-zA-Z0-9_-]{8,96}$/.test(value);
async function validLog(log) {let prev=null;for(const entry of log){if(!entry||typeof entry.hash!=='string'||!(/^[a-f0-9]{64}$/.test(entry.hash)))return false;if(typeof entry.prev_hash!=='string'||!(entry.prev_hash==='genesis'||/^[a-f0-9]{64}$/.test(entry.prev_hash)))return false;if(prev!==null&&entry.prev_hash!==prev)return false;const copy={...entry};delete copy.hash;if(await hash(entry.prev_hash+canonical(copy))!==entry.hash)return false;prev=entry.hash;}return true;}

export function bridgeErrorStatus(error) {
  if(error==='PHONE_DISCONNECTED') return 503;
  if(error==='PHONE_TIMEOUT') return 504;
  if(error==='APPROVAL_TIMEOUT') return 504;
  if(error==='UNAUTHORIZED'||error==='HUMAN_TAKEOVER') return 401;
  if(error==='APPROVAL_REQUIRED') return 403;
  if(error==='NOT_FOUND'||error==='TRANSFER_NOT_FOUND'||error==='MEDIA_NOT_FOUND'||error==='DEMO_ASSET'||error==='MEDIA_UNAVAILABLE'||error==='UNKNOWN_ASSET'||error==='TEMPLATE_NOT_FOUND') return 404;
  if(error==='VERSION_CONFLICT'||error==='PROJECT_MISMATCH'||error==='INVALID_HASH_CHAIN'||error==='TRANSFER_OFFSET'||error==='HASH_MISMATCH'||error==='ASSET_IN_USE'||error==='EXPORT_NOT_DONE') return 409;
  if(error==='PAYLOAD_TOO_LARGE'||error==='MEDIA_TOO_LARGE'||error==='SHADER_TOO_LARGE') return 413;
  if(error==='SHADER_QUOTA'||error==='RATE_LIMITED') return 429;
  if(error==='UNSUPPORTED_DEVICE'||error==='UNKNOWN_ACTION') return 501;
  if(error==='TRANSFER_EXPIRED') return 410;
  return 400;
}

export class SessionHub {
  constructor(state,env) {this.state=state;this.env=env;this.pending=new Map();}
  sockets(){return this.state.getWebSockets ? this.state.getWebSockets() : [];}
  phone(){return this.sockets().find(ws=>ws.readyState===1);}
  attachment(ws){try{return ws.deserializeAttachment()||{};}catch{return {};}}
  async fetch(request) {
    const url=new URL(request.url),p=url.pathname;
    if(p==='/ws'&&request.headers.get('upgrade')?.toLowerCase()==='websocket') {
      const project=request.headers.get('x-project-id')||'';
      const pair=new WebSocketPair(),[client,server]=Object.values(pair);
      for(const old of this.sockets()) {try{old.close(1000,'new phone connection');}catch{}}
      this.state.acceptWebSocket(server); server.serializeAttachment({project_id:project,connected_at:Date.now()});
      await this.state.storage.put('last_project',project);
      return new Response(null,{status:101,webSocket:client});
    }
    if(p==='/status') {
      const ws=this.phone(),attachment=ws?this.attachment(ws):{};
      return json({online:!!ws,pending:this.pending.size,project_id:attachment.project_id||await this.state.storage.get('last_project')||null,connected_at:attachment.connected_at||null,handshakes:(await this.state.storage.get('handshakes'))||[]});
    }
    if(p==='/handshake'&&request.method==='POST') {
      const b=await request.json().catch(()=>({}));
      const list=(await this.state.storage.get('handshakes'))||[];
      list.push({project_id:typeof b.project_id==='string'?b.project_id:'',reason:typeof b.reason==='string'?b.reason:'',at:Number(b.at)||Date.now()});
      await this.state.storage.put('handshakes',list.slice(-8));
      return json({ok:true});
    }
    if(p==='/relay'&&request.method==='POST') {
      const b=await request.json(),phone=this.phone();if(!phone)return err('PHONE_DISCONNECTED',503);
      const project=this.attachment(phone).project_id;
      if(b.project_id&&project&&b.project_id!==project)return err('PROJECT_MISMATCH',409);
      const correlation=crypto.randomUUID();
      // Onay kartı kullanıcının kararı bekler: sabit 120 sn; diğer aksiyonlar çevre değişkenine tabi.
      const timeout=b.action==='request_approval'?120000:Math.min(60000,Math.max(1000,Number(this.env.RELAY_TIMEOUT_MS)||25000));
      const result=await new Promise(resolve=>{
        const timer=setTimeout(()=>{this.pending.delete(correlation);resolve({error:'PHONE_TIMEOUT'});},timeout);
        this.pending.set(correlation,{resolve,timer,phone});
        try{phone.send(JSON.stringify({type:b.type==='op'?'op':'request',correlation_id:correlation,action:b.action,payload:b.payload||{}}));}
        catch{clearTimeout(timer);this.pending.delete(correlation);resolve({error:'PHONE_DISCONNECTED'});}
      });
      return json(result,result.error?bridgeErrorStatus(result.error):200);
    }
    if(p==='/backup'&&request.method==='POST') {
      const b=await request.json();if(!b.project_json||!Number.isInteger(b.version)||b.version<0)return err('INVALID_BACKUP',400);
      if(typeof b.project_json!=='string'||new TextEncoder().encode(b.project_json).length>524288)return err('PAYLOAD_TOO_LARGE',413);
      let project;try{project=JSON.parse(b.project_json);}catch{return err('INVALID_JSON',400);}
      if(project.id!==b.project_id||project.version!==b.version)return err('PROJECT_MISMATCH',409);
      if(b.op_log!==undefined&&!Array.isArray(b.op_log))return err('INVALID_OP_LOG',400);
      if(Array.isArray(b.op_log)&&!await validLog(b.op_log))return err('INVALID_HASH_CHAIN',409);
      const record={project_id:b.project_id,project_json:b.project_json,version:b.version,op_log:Array.isArray(b.op_log)?b.op_log:[],saved_at:Date.now()};
      const latestKey=`backup:${b.project_id}:latest`,latest=await this.state.storage.get(latestKey);
      if(latest&&latest.version>b.version)return err('VERSION_CONFLICT',409);
      await this.state.storage.put(`backup:${b.project_id}:${b.version}`,record);await this.state.storage.put(latestKey,record);await this.state.storage.put('last_project',b.project_id);return json({saved:true,version:b.version});
    }
    if(p.startsWith('/backup/')) {
      const key=p.slice(8),project=url.searchParams.get('project_id');if(!project)return err('INVALID_PROJECT_ID',400);
      const r=await this.state.storage.get(`backup:${project}:${key}`);return r?json(r):err('NOT_FOUND',404);
    }
    if(p==='/template/save'&&request.method==='POST') {
      const b=await request.json();
      if(!b.project_id||!idValid(b.project_id))return err('INVALID_PROJECT_ID',400);
      if(!templateNameValid(b.name))return err('INVALID_TEMPLATE_NAME',400);
      if(typeof b.project_json!=='string'||new TextEncoder().encode(b.project_json).length>524288)return err('PAYLOAD_TOO_LARGE',413);
      let project;try{project=JSON.parse(b.project_json);}catch{return err('INVALID_JSON',400);}
      if(project.id!==b.project_id)return err('PROJECT_MISMATCH',409);
      if(!Array.isArray(project.assets))return err('INVALID_TEMPLATE',400);
      const slots=project.assets.map(a=>({asset_id:a.id,name:a.name||a.id,mime_type:a.mime_type||null,size_bytes:a.size_bytes||0}));
      const record={kind:'template',project_id:b.project_id,name:b.name,note:typeof b.note==='string'?b.note.slice(0,300):'',project_json:b.project_json,version:project.version,asset_slots:slots,saved_at:Date.now()};
      await this.state.storage.put(`template:${b.project_id}:${b.name}`,record);
      const index=(await this.state.storage.get(`templates:${b.project_id}`))||[];
      if(!index.includes(b.name)){index.push(b.name);await this.state.storage.put(`templates:${b.project_id}`,index.slice(0,100));}
      return json({saved:true,name:b.name,slots:slots.length});
    }
    if(p==='/templates'&&request.method==='GET') {
      const project=url.searchParams.get('project_id');if(!project||!idValid(project))return err('INVALID_PROJECT_ID',400);
      const index=(await this.state.storage.get(`templates:${project}`))||[];
      const items=[];
      for(const name of index){const r=await this.state.storage.get(`template:${project}:${name}`);if(r)items.push({name:r.name,note:r.note,version:r.version,slots:(r.asset_slots||[]).length,saved_at:r.saved_at});}
      return json({project_id:project,templates:items,count:items.length});
    }
    if(p.startsWith('/template/')&&request.method==='GET') {
      const key=p.slice(10),project=url.searchParams.get('project_id');if(!project||!idValid(project))return err('INVALID_PROJECT_ID',400);
      const r=await this.state.storage.get(`template:${project}:${key}`);return r?json(r):err('TEMPLATE_NOT_FOUND',404);
    }
    if(p==='/template/delete'&&request.method==='POST') {
      const b=await request.json();
      if(!b.project_id||!idValid(b.project_id))return err('INVALID_PROJECT_ID',400);
      if(!templateNameValid(b.name))return err('INVALID_TEMPLATE_NAME',400);
      await this.state.storage.delete(`template:${b.project_id}:${b.name}`);
      const index=(await this.state.storage.get(`templates:${b.project_id}`))||[];
      await this.state.storage.put(`templates:${b.project_id}`,index.filter(n=>n!==b.name));
      return json({deleted:true,name:b.name});
    }
    return err('NOT_FOUND',404);
  }
  async webSocketMessage(ws,message) {
    let m;try{m=JSON.parse(String(message));}catch{return;}
    if(m.type==='ping'){try{ws.send(JSON.stringify({type:'pong',ts:Date.now()}));}catch{}return;}
    if((m.type==='op_result'||m.type==='request_result')&&this.pending.has(m.correlation_id)){
      const p=this.pending.get(m.correlation_id);if(p.phone!==ws)return;
      this.pending.delete(m.correlation_id);clearTimeout(p.timer);p.resolve(m.result||{error:'EMPTY_RESULT'});return;
    }
  }
  async webSocketClose(ws) {
    for(const [id,p] of this.pending){if(p.phone!==ws)continue;clearTimeout(p.timer);p.resolve({error:'PHONE_DISCONNECTED'});this.pending.delete(id);}
  }
  async webSocketError(ws) {await this.webSocketClose(ws);}
}
