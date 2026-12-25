const json=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const err=(error,status=400)=>json({error},status);
const hash=async value=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const randomCode=()=>{const n=new Uint32Array(1);crypto.getRandomValues(n);return String(100000+(n[0]%900000));};
const canonical=v=>v===null?'null':Array.isArray(v)?'['+v.map(canonical).join(',')+']':typeof v==='object'?'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}':typeof v==='number'?(Number.isInteger(v)?String(v):Number(v.toFixed(6)).toString()):JSON.stringify(v);
async function validLog(log) {let prev=null;for(const entry of log){if(!entry||typeof entry.hash!=='string'||!(/^[a-f0-9]{64}$/.test(entry.hash)))return false;if(typeof entry.prev_hash!=='string'||!(entry.prev_hash==='genesis'||/^[a-f0-9]{64}$/.test(entry.prev_hash)))return false;if(prev!==null&&entry.prev_hash!==prev)return false;const copy={...entry};delete copy.hash;if(await hash(entry.prev_hash+canonical(copy))!==entry.hash)return false;prev=entry.hash;}return true;}

export class SessionHub {
  constructor(state,env) {this.state=state;this.env=env;this.pending=new Map();}
  sockets(){return this.state.getWebSockets ? this.state.getWebSockets() : [];}
  async fetch(request) {
    const url=new URL(request.url),p=url.pathname;
    if(p==='/ws'&&request.headers.get('upgrade')?.toLowerCase()==='websocket') {
      const pair=new WebSocketPair(),[client,server]=Object.values(pair);
      for(const old of this.sockets()) {try{old.close(1000,'new phone connection');}catch{}}
      this.state.acceptWebSocket(server); server.serializeAttachment({project_id:request.headers.get('x-project-id')||''});
      return new Response(null,{status:101,webSocket:client});
    }
    if(p==='/device') {const b=await request.json();const stored=await this.state.storage.get('device_hash');if(stored&&stored!==b.secret_hash)return err('UNAUTHORIZED',401);if(!stored)await this.state.storage.put('device_hash',b.secret_hash);return json({ok:true});}
    if(p==='/register') {
      const b=await request.json(),now=Date.now();let code=/^\d{6}$/.test(b.code||'')?b.code:randomCode();
      for(let i=0;i<15;i++){const used=await this.state.storage.get(`code:${code}`);if(!used||used.expires_at<now)break;code=randomCode();}
      const old=await this.state.storage.get(`project-code:${b.project_id}`);if(old)await this.state.storage.delete(`code:${old}`);
      const record={project_id:b.project_id,expires_at:now+300000};
      await this.state.storage.put(`code:${code}`,record);await this.state.storage.put(`project-code:${b.project_id}`,code);
      return json({code,project_id:b.project_id,expires_at:record.expires_at,ttl_sec:300});
    }
    if(p==='/exchange') {
      const b=await request.json(),key=`code:${b.code}`,record=await this.state.storage.get(key);
      if(!record||record.expires_at<Date.now())return err('CODE_INVALID_OR_EXPIRED',401);
      await this.state.storage.delete(key);await this.state.storage.delete(`project-code:${record.project_id}`);
      const token=crypto.randomUUID()+crypto.randomUUID(),h=await hash(token),old=await this.state.storage.get(`active:${record.project_id}`);
      if(old)await this.state.storage.delete(`token:${old}`);
      await this.state.storage.put(`token:${h}`,{project_id:record.project_id,expires_at:Date.now()+3600000});await this.state.storage.put(`active:${record.project_id}`,h);
      return json({token,project_id:record.project_id,ttl_sec:3600});
    }
    if(p.startsWith('/token/')) {const h=p.slice(7),record=await this.state.storage.get(`token:${h}`);if(!record||record.expires_at<Date.now()||(await this.state.storage.get(`active:${record.project_id}`))!==h)return err('UNAUTHORIZED',401);return json(record);}
    if(p==='/revoke') {const b=await request.json(),r=await this.state.storage.get(`token:${b.hash}`);if(r)await this.state.storage.delete(`active:${r.project_id}`);await this.state.storage.delete(`token:${b.hash}`);return json({revoked:true});}
    if(p==='/revoke-project') {const b=await request.json(),old=await this.state.storage.get(`active:${b.project_id}`);if(old)await this.state.storage.delete(`token:${old}`);await this.state.storage.delete(`active:${b.project_id}`);return json({revoked:true});}
    if(p==='/status') return json({online:this.sockets().some(ws=>ws.readyState===1),pending:this.pending.size});
    if(p==='/relay'&&request.method==='POST') {
      const b=await request.json(),phone=this.sockets().find(ws=>ws.readyState===1);if(!phone)return err('PHONE_DISCONNECTED',503);
      const correlation=crypto.randomUUID(),timeout=Number(this.env.RELAY_TIMEOUT_MS||25000);
      const result=await new Promise(resolve=>{const timer=setTimeout(()=>{this.pending.delete(correlation);resolve({error:'PHONE_TIMEOUT'});},timeout);this.pending.set(correlation,{resolve,timer});try{phone.send(JSON.stringify({type:'op',correlation_id:correlation,payload:b}));}catch{clearTimeout(timer);this.pending.delete(correlation);resolve({error:'PHONE_DISCONNECTED'});}});
      return json(result,result.error?502:200);
    }
    if(p==='/backup'&&request.method==='POST') {
      const b=await request.json();if(!b.project_json||!Number.isInteger(b.version)||b.version<0)return err('INVALID_BACKUP',400);
      if(typeof b.project_json!=='string'||b.project_json.length>524288)return err('PAYLOAD_TOO_LARGE',413);
      let project;try{project=JSON.parse(b.project_json);}catch{return err('INVALID_JSON',400);}
      if(project.id!==b.project_id||project.version!==b.version)return err('PROJECT_MISMATCH',409);
      if(b.op_log!==undefined&&!Array.isArray(b.op_log))return err('INVALID_OP_LOG',400);
      if(Array.isArray(b.op_log)&&!await validLog(b.op_log))return err('INVALID_HASH_CHAIN',409);
      const record={project_json:b.project_json,version:b.version,op_log:Array.isArray(b.op_log)?b.op_log:[],saved_at:Date.now()};
      const latest=await this.state.storage.get('backup:latest');if(latest&&latest.version>b.version)return err('VERSION_CONFLICT',409);
      await this.state.storage.put(`backup:${b.version}`,record);await this.state.storage.put('backup:latest',record);return json({saved:true,version:b.version});
    }
    if(p.startsWith('/backup/')) {const key=p.slice(8),r=await this.state.storage.get(`backup:${key}`);return r?json(r):err('NOT_FOUND',404);}
    return err('NOT_FOUND',404);
  }
  async webSocketMessage(ws,message) {
    let m;try{m=JSON.parse(String(message));}catch{return;}
    if(m.type==='op_result'&&this.pending.has(m.correlation_id)){const p=this.pending.get(m.correlation_id);this.pending.delete(m.correlation_id);clearTimeout(p.timer);p.resolve(m.result||{error:'EMPTY_RESULT'});return;}
    if(m.type==='sync_backup'&&m.project_json){const attachment=ws.deserializeAttachment();const r=await this.fetch(new Request('https://hub/backup',{method:'POST',body:JSON.stringify({...m,project_id:attachment.project_id})}));ws.send(JSON.stringify({type:'sync_ack',status:r.status}));}
  }
  async webSocketClose(ws) {for(const [id,p] of this.pending){clearTimeout(p.timer);p.resolve({error:'PHONE_DISCONNECTED'});this.pending.delete(id);}}
  async webSocketError(ws) {await this.webSocketClose(ws);}
}
