import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.js';
import {SessionHub} from '../durable_object.js';

class Storage {constructor(){this.data=new Map();} async get(k){return this.data.get(k);} async put(k,v){this.data.set(k,v);} async delete(k){this.data.delete(k);} async list(){return this.data;}}
function environment(){const objects=new Map();return {SESSION_HUB:{idFromName:n=>n,get:n=>{if(!objects.has(n))objects.set(n,new SessionHub({storage:new Storage(),getWebSockets:()=>[],acceptWebSocket(){}} ,{}));const instance=objects.get(n);return {fetch:(input,init)=>instance.fetch(new Request(input,init))};}}};}
const secret='a'.repeat(64),project='project_test_123';
const request=(path,method='GET',body,auth)=>new Request(`https://clipmcp.test${path}`,{method,headers:{'content-type':'application/json',...(auth?{authorization:`Bearer ${auth}`}:{})},...(body?{body:JSON.stringify(body)}:{})});
const call=(env,path,method,body,auth)=>worker.fetch(request(path,method,body,auth),env);

test('health and bundled catalog work without provisioning',async()=>{const e=environment();const r=await call(e,'/health');assert.equal(r.status,200);assert.equal((await r.json()).catalog,200);const c=await call(e,'/effects?q=Fade');assert.equal(c.status,200);assert.ok((await c.json()).effects.length>0);});
test('MCP initialize, list and catalog use the same core',async()=>{const e=environment();const i=await call(e,'/mcp','POST',{jsonrpc:'2.0',id:1,method:'initialize'});assert.equal((await i.json()).result.serverInfo.name,'ClipMcp');const l=await call(e,'/mcp','POST',{jsonrpc:'2.0',id:2,method:'tools/list'});assert.equal((await l.json()).result.tools.length,4);const c=await call(e,'/mcp','POST',{jsonrpc:'2.0',id:3,method:'tools/call',params:{name:'search_effects',arguments:{q:'Fade'}}});assert.ok(JSON.parse((await c.json()).result.content[0].text).effects.length>0);});
test('pairing is device-authenticated, single-use and project-scoped',async()=>{const e=environment();assert.equal((await call(e,'/pair','POST',{project_id:project})).status,401);const p=await call(e,'/pair','POST',{project_id:project},secret);assert.equal(p.status,200);const pairing=await p.json();assert.match(pairing.code,/^\d{6}$/);assert.equal(pairing.token,undefined);const x=await call(e,'/exchange','POST',{code:pairing.code});assert.equal(x.status,200);const token=(await x.json()).token;assert.equal((await call(e,'/exchange','POST',{code:pairing.code})).status,401);assert.equal((await call(e,`/status?project_id=${project}`,'GET',undefined,token)).status,200);assert.equal((await call(e,'/status?project_id=another_project','GET',undefined,token)).status,401);assert.equal((await call(e,'/relay','POST',{base_version:1,ops:[]},token)).status,503);assert.equal((await call(e,'/revoke','POST',{project_id:project},secret)).status,200);assert.equal((await call(e,'/relay','POST',{base_version:1,ops:[]},token)).status,401);});
test('backup is private and project-bound',async()=>{const e=environment();assert.equal((await call(e,'/backup','POST',{project_id:project,version:1,project_json:JSON.stringify({id:project,version:1})},secret)).status,200);assert.equal((await call(e,`/backup/${project}/latest`)).status,401);const p=await call(e,'/pair','POST',{project_id:project},secret);const x=await call(e,'/exchange','POST',{code:(await p.json()).code});const token=(await x.json()).token;assert.equal((await call(e,`/backup/${project}/latest`,'GET',undefined,token)).status,200);assert.equal((await call(e,'/backup/another_project/latest','GET',undefined,token)).status,401);});

const digest=async value=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))].map(b=>b.toString(16).padStart(2,'0')).join('');
test('backup validates the op hash chain and rejects rollback',async()=>{
  const e=environment(),entry={prev_hash:'genesis',seq:0,summary_tr:'a</b\n',version:1};entry.hash=await digest('genesis'+JSON.stringify(entry));
  const body={project_id:project,version:1,project_json:JSON.stringify({id:project,version:1}),op_log:[entry]};
  assert.equal((await call(e,'/backup','POST',body,secret)).status,200);
  assert.equal((await call(e,'/backup','POST',{...body,version:0,project_json:JSON.stringify({id:project,version:0})},secret)).status,409);
  assert.equal((await call(e,'/backup','POST',{...body,op_log:[{...entry,hash:'a'.repeat(64)}]},secret)).status,409);
  assert.equal((await call(e,'/backup','POST',{...body,project_id:'another_project'},secret)).status,409);
});

test('backup accepts a valid non-genesis log tail',async()=>{
  const e=environment(),entry={prev_hash:'b'.repeat(64),seq:27,version:2};entry.hash=await digest(entry.prev_hash+JSON.stringify(entry));
  const body={project_id:project,version:2,project_json:JSON.stringify({id:project,version:2}),op_log:[entry]};
  assert.equal((await call(e,'/backup','POST',body,secret)).status,200);
});
