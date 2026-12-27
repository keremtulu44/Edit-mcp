import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.js';
import {SessionHub} from '../durable_object.js';

const NativeResponse=globalThis.Response;
class WorkerResponse extends NativeResponse {constructor(body,init){if(init?.status===101){super(body,{...init,status:200});Object.defineProperty(this,'status',{value:101});this.webSocket=init.webSocket;}else super(body,init);}}
globalThis.Response=WorkerResponse;
class Socket {constructor(){this.readyState=1;this.sent=[];this.attachment={};}send(data){const message=JSON.parse(String(data));this.sent.push(message);if(this.handler)queueMicrotask(()=>this.handler(message,this));}close(){this.readyState=3;}serializeAttachment(value){this.attachment=value;}deserializeAttachment(){return this.attachment;}}
globalThis.WebSocketPair=class {constructor(){this[0]=new Socket();this[1]=new Socket();}};
class Storage {constructor(){this.data=new Map();}async get(k){return this.data.get(k);}async put(k,v){this.data.set(k,v);}async delete(k){this.data.delete(k);}async list(){return this.data;}}
function environment(token='fixture-shared-token-not-a-user-secret'){
  const sockets=[],phone={handler:null,sockets},storage=new Storage();let instance;
  const state={storage,getWebSockets:()=>sockets.filter(s=>s.readyState===1),acceptWebSocket(ws){sockets.push(ws);ws.handler=(msg,socket)=>{if(msg.type==='ping'){instance.webSocketMessage(socket,JSON.stringify({type:'pong'}));return;}if(phone.handler&&msg.correlation_id){Promise.resolve(phone.handler(msg)).then(result=>instance.webSocketMessage(socket,JSON.stringify({type:msg.type==='op'?'op_result':'request_result',correlation_id:msg.correlation_id,result})));}};}};
  const env={CLIPMCP_BRIDGE_TOKEN:token,RELAY_TIMEOUT_MS:100,MAX_OP_PAYLOAD_BYTES:524288,SESSION_HUB:{idFromName:n=>n,get:n=>{if(!instance)instance=new SessionHub(state,env);return {fetch:(input,init)=>instance.fetch(new Request(input,init))};}}};
  return {env,phone,storage};
}
const token='fixture-shared-token-not-a-user-secret',project='project_test_123';
const request=(path,method='GET',body,auth,extra={})=>new Request(`https://clipmcp.test${path}`,{method,headers:{'content-type':'application/json',...(auth?{authorization:`Bearer ${auth}`}:{ }),...extra},...(body!==undefined?{body:JSON.stringify(body)}:{})});
const call=(env,path,method,body,auth,extra)=>worker.fetch(request(path,method,body,auth,extra),env);
const mcp=(env,name,args={},auth=token)=>call(env,'/mcp','POST',{jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}},auth);
const connect=(env,id=project)=>call(env,`/ws?project_id=${id}`,'GET',undefined,token,{upgrade:'websocket'});
const backupBody=(id=project,version=1,op_log=[])=>({project_id:id,version,project_json:JSON.stringify({id,version}),op_log});
const digest=async value=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))].map(b=>b.toString(16).padStart(2,'0')).join('');

test('health and bundled catalog are public; private routes fail closed',async()=>{
  const {env}=environment();const health=await call(env,'/health');assert.equal(health.status,200);assert.equal((await health.json()).catalog,200);
  assert.equal((await call(env,'/effects?q=Fade')).status,200);assert.equal((await call(env,'/status')).status,401);assert.equal((await call(env,'/status','GET',undefined,'wrong')).status,401);
  const missing=environment('');assert.equal((await call(missing.env,'/status','GET',undefined,token)).status,503);
  const invalid=environment('bad token');assert.equal((await call(invalid.env,'/status','GET',undefined,'bad token')).status,503);
  assert.equal((await call(env,'/status','GET',undefined,token)).status,200);
});

test('MCP lists read, media and edit tools; catalog remains public',async()=>{
  const {env}=environment();const init=await call(env,'/mcp','POST',{jsonrpc:'2.0',id:1,method:'initialize'},token);assert.equal((await init.json()).result.serverInfo.name,'ClipMcp');
  const list=await call(env,'/mcp','POST',{jsonrpc:'2.0',id:2,method:'tools/list'},token);const names=(await list.json()).result.tools.map(x=>x.name);
  for(const name of ['get_project','get_frames','list_media','get_media','get_media_chunk','upload_media','upload_media_chunk','finish_media_upload','relay_ops','backup_project','get_op_schema'])assert.ok(names.includes(name),name);
  const c=await call(env,'/effects?q=Fade');assert.ok((await c.json()).effects.length>0);
  const denied=await mcp(env,'get_project',{},null);assert.equal(denied.status,401);
});

test('POST /mcp requires Bearer for every method (report P0.1)',async()=>{
  const {env}=environment();
  for(const method of ['initialize','tools/list','tools/call']) {
    const r=await call(env,'/mcp','POST',{jsonrpc:'2.0',id:1,method,params:method==='tools/call'?{name:'get_project',arguments:{}}:undefined});
    assert.equal(r.status,401,method);
  }
  const wrong=await call(env,'/mcp','POST',{jsonrpc:'2.0',id:1,method:'tools/list'},'Bearer yanlis');assert.equal(wrong.status,401);
  const ok=await call(env,'/mcp','POST',{jsonrpc:'2.0',id:1,method:'tools/list'},token);assert.equal(ok.status,200);
});

test('security headers on every response; CORS allowlist only (report P0.3)',async()=>{
  const {env}=environment();
  const health=await call(env,'/health');assert.equal(health.headers.get('x-content-type-options'),'nosniff');assert.equal(health.headers.get('x-frame-options'),'DENY');assert.equal(health.headers.get('referrer-policy'),'no-referrer');
  assert.equal(health.headers.get('access-control-allow-origin'),null);
  const same=new Request('https://clipmcp.test/health',{headers:{origin:'https://clipmcp.test'}});
  const sameRes=await worker.fetch(same,env);assert.equal(sameRes.headers.get('access-control-allow-origin'),'https://clipmcp.test');
  const evil=await call(env,'/health','GET',undefined,undefined,{origin:'https://evil.example'});assert.equal(evil.headers.get('access-control-allow-origin'),null);
  const listed=environment();listed.env.CORS_ORIGINS='https://panel.example';
  const allowed=await call(listed.env,'/health','GET',undefined,undefined,{origin:'https://panel.example'});assert.equal(allowed.headers.get('access-control-allow-origin'),'https://panel.example');
});

test('catalog pagination and totals; op schema tool (report P2.13/P2.11)',async()=>{
  const {env}=environment();
  const page=await call(env,'/effects?limit=2&offset=2');const data=await page.json();
  assert.equal(data.effects.length,2);assert.equal(data.total,200);assert.equal(data.offset,2);
  const s=await mcp(env,'get_op_schema');const schema=JSON.parse((await s.json()).result.content[0].text);
  assert.equal(schema.ops.set_mask.fields.mask_type,'string: none|ellipse|rectangle|rounded_rect');
  assert.ok(schema.ops.set_transition.fields.effect_id.includes('none'));
  assert.ok(schema.ops.apply_project_patch.note.includes('ONAYI'));
  const media405=await call(env,'/media','POST',{x:1},token);assert.equal(media405.status,405);
  const unknown=await call(env,'/relay','POST',{action:'get_backup'},token);assert.equal(unknown.status,501);assert.equal((await unknown.json()).error,'UNKNOWN_ACTION');
});

test('get_capabilities bridge_tools equals tools/list count (report #12)',async()=>{
  const {env,phone}=environment();await connect(env);
  phone.handler=()=>({bridge_tools:25,agsl:true});
  const cap=await mcp(env,'get_capabilities');const data=JSON.parse((await cap.json()).result.content[0].text);
  const list=await call(env,'/mcp','POST',{jsonrpc:'2.0',id:2,method:'tools/list'},token);
  const count=(await list.json()).result.tools.length;
  assert.equal(data.bridge_tools,count);assert.equal(data.mcp_tools,count);assert.equal(data.bridge_actions,25);
});

test('old pairing and revocation endpoints are retired',async()=>{
  const {env}=environment();for(const path of ['/pair','/exchange','/revoke'])assert.equal((await call(env,path,'POST',{},token)).status,410);
});

test('one shared token authenticates the phone; status is offline until a socket connects',async()=>{
  const {env,phone}=environment();assert.equal((await call(env,`/ws?project_id=${project}`,'GET',undefined,null,{upgrade:'websocket'})).status,401);
  assert.equal((await connect(env)).status,101);assert.equal(phone.sockets.length,1);
  const status=await (await call(env,'/status','GET',undefined,token)).json();assert.equal(status.online,true);assert.equal(status.project_id,project);
  assert.equal((await call(env,'/status?project_id=another_project','GET',undefined,token)).status,409);
  assert.equal((await call(env,'/ws?project_id=bad','GET',undefined,token,{upgrade:'websocket'})).status,400);
});

test('phone disconnect is explicit and edits require a valid version and op array',async()=>{
  const {env}=environment();assert.equal((await call(env,'/relay','POST',{base_version:1,ops:[]},token)).status,503);
  assert.equal((await call(env,'/relay','POST',{base_version:-1,ops:[]},token)).status,400);
  assert.equal((await call(env,'/relay','POST',{base_version:1,ops:[null]},token)).status,400);
});

test('reads and destructive edits are relayed on demand without a pairing code',async()=>{
  const {env,phone}=environment();await connect(env);phone.handler=msg=>msg.type==='op'?{version_after:2}:{project_id:project,action:msg.action};
  const read=await call(env,'/project','GET',undefined,token);assert.equal(read.status,200);assert.equal((await read.json()).action,'get_project');
  const edit=await call(env,'/relay','POST',{base_version:1,ops:[{type:'delete',track_id:'track_v1',clip_id:'clip_a'}]},token);assert.equal(edit.status,200);assert.equal((await edit.json()).version_after,2);
  const messages=phone.sockets[0].sent;assert.equal(messages.some(m=>m.type==='op'&&m.payload.ops[0].type==='delete'),true);assert.equal(messages.some(m=>m.type==='sync_backup'),false);
});

test('phone errors preserve useful status codes and timeout is bounded',async()=>{
  const {env,phone}=environment();await connect(env);phone.handler=()=>({error:'VERSION_CONFLICT'});assert.equal((await call(env,'/relay','POST',{base_version:1,ops:[]},token)).status,409);
  phone.handler=null;const timeout=await call(env,'/project','GET',undefined,token);assert.equal(timeout.status,504);assert.equal((await timeout.json()).error,'PHONE_TIMEOUT');
});

test('media preview is default; raw and inbound chunk actions are forwarded',async()=>{
  const {env,phone}=environment();await connect(env);phone.handler=msg=>({action:msg.action,payload:msg.payload});
  let r=await mcp(env,'get_media',{asset_id:'asset_demo_a'});assert.equal(JSON.parse((await r.json()).result.content[0].text).payload.mode,'preview');
  r=await mcp(env,'get_media',{asset_id:'asset_demo_a',mode:'raw'});assert.equal(JSON.parse((await r.json()).result.content[0].text).payload.mode,'raw');
  r=await mcp(env,'upload_media',{name:'sample.png',size_bytes:3});assert.equal(JSON.parse((await r.json()).result.content[0].text).payload.add_to_timeline,true);
  r=await mcp(env,'upload_media_chunk',{transfer_id:'xfer_fixture',offset:0,data_base64:'YWJj'});assert.equal(JSON.parse((await r.json()).result.content[0].text).action,'upload_media_chunk');
  r=await mcp(env,'upload_media_chunk',{transfer_id:'xfer_fixture',offset:0,data_base64:'bad'});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'get_media_chunk',{transfer_id:'xfer_fixture',offset:0,length:65537});assert.equal((await r.json()).result.isError,true);
});

test('direct small upload and explicit backup are supported',async()=>{
  const {env,phone}=environment();await connect(env);phone.handler=msg=>msg.action==='backup_project'?backupBody():{action:msg.action,payload:msg.payload};
  let r=await mcp(env,'upload_media',{name:'sample.png',content_base64:'YWJj'});assert.equal(JSON.parse((await r.json()).result.content[0].text).payload.size_bytes,3);
  r=await mcp(env,'backup_project',{limit:25});assert.equal(JSON.parse((await r.json()).result.content[0].text).saved,true);
  r=await mcp(env,'get_backup',{});assert.equal(JSON.parse((await r.json()).result.content[0].text).version,1);
});

test('manual backup is private, project-bound and versioned',async()=>{
  const {env}=environment();assert.equal((await call(env,'/backup','POST',backupBody())).status,401);
  assert.equal((await call(env,'/backup','POST',backupBody(),token)).status,200);
  assert.equal((await call(env,`/backup/${project}/latest`)).status,401);
  assert.equal((await call(env,`/backup/${project}/latest`,'GET',undefined,token)).status,200);
  assert.equal((await call(env,'/backup/another_project/latest','GET',undefined,token)).status,404);
  assert.equal((await call(env,'/backup','POST',backupBody(project,0),token)).status,409);
});

test('backup validates hash chains and accepts valid tails',async()=>{
  const {env}=environment();const entry={prev_hash:'genesis',seq:0,summary_tr:'a</b\n',version:1};entry.hash=await digest('genesis'+JSON.stringify(entry));
  assert.equal((await call(env,'/backup','POST',backupBody(project,1,[entry]),token)).status,200);
  assert.equal((await call(env,'/backup','POST',backupBody(project,2,[{...entry,hash:'a'.repeat(64)}]),token)).status,409);
  const tail={prev_hash:'b'.repeat(64),seq:27,version:3};tail.hash=await digest(tail.prev_hash+JSON.stringify(tail));
  assert.equal((await call(env,'/backup','POST',backupBody(project,3,[tail]),token)).status,200);
});

test('preview_ops validates payload and relays as a request action',async()=>{
  const {env,phone}=environment();await connect(env);phone.handler=msg=>({action:msg.action,frames:[],version_dry:2});
  let r=await mcp(env,'preview_ops',{ops:[{type:'set_opacity',track_id:'track_v1',clip_id:'clip_a',value:0.5}],times:[100,200]});
  const data=JSON.parse((await r.json()).result.content[0].text);
  assert.equal(data.action,'preview_ops');assert.equal(data.version_dry,2);
  r=await mcp(env,'preview_ops',{ops:[],times:[100]});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'preview_ops',{ops:[{foo:'bar'}],times:[100]});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'preview_ops',{ops:[{type:'x'}],times:[0,1,2,3,4]});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'preview_ops',{ops:[{type:'x'}],times:[100],max_size:1000});assert.equal((await r.json()).result.isError,true);
});

test('request_approval waits for the phone card with an extended timeout',async()=>{
  const {env,phone}=environment();await connect(env);
  let r=await mcp(env,'request_approval',{summary_tr:''});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'request_approval',{summary_tr:'ok',op_types:'delete'});assert.equal((await r.json()).result.isError,true);
  // RELAY_TIMEOUT_MS=100 iken 200 ms sonra yanıt döner: 120 sn onay penceresi kanıtı
  phone.handler=async msg=>{await new Promise(res=>setTimeout(res,200));return {approved:true,reason:'user_approved'};};
  r=await mcp(env,'request_approval',{summary_tr:'100 klip silme',op_types:['delete'],affected_count:100});
  const data=JSON.parse((await r.json()).result.content[0].text);
  assert.equal(data.approved,true);
});

test('render_still validates width and get_export_file relays the job id',async()=>{
  const {env,phone}=environment();await connect(env);phone.handler=msg=>({action:msg.action,payload:msg.payload});
  let r=await mcp(env,'render_still',{time_ms:100,width:4000});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'render_still',{time_ms:-1});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'render_still',{time_ms:1500});assert.equal(JSON.parse((await r.json()).result.content[0].text).payload.width,1280);
  r=await mcp(env,'get_export_file',{job_id:'job_123'});assert.equal(JSON.parse((await r.json()).result.content[0].text).action,'get_export_file');
  r=await mcp(env,'get_export_file',{job_id:''});assert.equal((await r.json()).result.isError,true);
});

test('get_op_log accepts since_seq for delta reads and health exposes tools',async()=>{
  const {env,phone}=environment();await connect(env);phone.handler=msg=>({action:msg.action,payload:msg.payload});
  let r=await mcp(env,'get_op_log',{since_seq:5});assert.equal(JSON.parse((await r.json()).result.content[0].text).payload.since_seq,5);
  r=await mcp(env,'get_op_log',{since_seq:-2});assert.equal((await r.json()).result.isError,true);
  const health=await (await call(env,'/health')).json();assert.equal(health.tools>20,true);
});

test('template library: save from snapshot, list, load, delete and import relay',async()=>{
  const {env,phone}=environment();await connect(env);
  phone.handler=msg=>{
    if(msg.action==='backup_project')return {project_id:project,project_json:JSON.stringify({id:project,version:1,assets:[{id:'asset_a',name:'a.mp4',mime_type:'video/mp4',size_bytes:10}],tracks:[]}),version:1,op_log:[]};
    if(msg.action==='import_template')return {action:'import_template',payload:msg.payload,imported:true};
    return {action:msg.action};
  };
  let r=await mcp(env,'save_template',{name:'reklam-v1',note:'klip şablonu'});
  let data=JSON.parse((await r.json()).result.content[0].text);
  assert.equal(data.saved,true);assert.equal(data.slots,1);
  r=await mcp(env,'list_templates',{});data=JSON.parse((await r.json()).result.content[0].text);
  assert.equal(data.count,1);assert.equal(data.templates[0].name,'reklam-v1');
  r=await mcp(env,'load_template',{name:'reklam-v1'});data=JSON.parse((await r.json()).result.content[0].text);
  assert.equal(data.kind,'template');assert.equal(JSON.parse(data.project_json).version,1);
  r=await mcp(env,'load_template',{name:'yok'});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'save_template',{name:'kötü isim!'});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'import_template',{project_json:JSON.stringify({id:project,version:1}),asset_map:{slot:'asset_a'}});
  data=JSON.parse((await r.json()).result.content[0].text);
  assert.equal(data.imported,true);assert.equal(data.payload.asset_map.slot,'asset_a');
  r=await mcp(env,'import_template',{project_json:'nope',asset_map:{}});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'delete_template',{name:'reklam-v1'});data=JSON.parse((await r.json()).result.content[0].text);
  assert.equal(data.deleted,true);
  r=await mcp(env,'list_templates',{});assert.equal(JSON.parse((await r.json()).result.content[0].text).count,0);
});

test('user shader lab: validation guards and relay with approval payload',async()=>{
  const {env,phone}=environment();await connect(env);phone.handler=msg=>({action:msg.action,payload:msg.payload});
  let r=await mcp(env,'install_shader',{id:'grain_vignette',agsl:'x'.repeat(17000)});
  assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'install_shader',{id:'grain_vignette',agsl:'uniform shader _from;'});
  let data=JSON.parse((await r.json()).result.content[0].text);
  assert.equal(data.action,'install_shader');assert.equal(data.payload.id,'grain_vignette');
  r=await mcp(env,'install_shader',{id:'g',params:[{bad:1}],agsl:'ok'});assert.equal((await r.json()).result.isError,true);
  r=await mcp(env,'list_user_shaders',{});data=JSON.parse((await r.json()).result.content[0].text);
  assert.equal(data.action,'list_user_shaders');
  r=await mcp(env,'remove_user_shader',{id:'user_grain_vignette'});data=JSON.parse((await r.json()).result.content[0].text);
  assert.equal(data.payload.id,'user_grain_vignette');
});
