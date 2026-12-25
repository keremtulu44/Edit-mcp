import manifests from '../catalog/catalog/manifests.json' with { type: 'json' };
import { SessionHub } from './durable_object.js';
export { SessionHub };

const CORS = {'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,OPTIONS','access-control-allow-headers':'content-type,authorization,mcp-session-id','access-control-max-age':'86400'};
const json = (value, status=200) => new Response(JSON.stringify(value), {status,headers:{...CORS,'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const err = (error,status=400) => json({error},status);
const idValid = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{8,96}$/.test(value);
const bearer = request => (request.headers.get('authorization') || '').replace(/^Bearer\s+/i,'').trim();
const hash = async value => [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const hub = (env,id) => env.SESSION_HUB.get(env.SESSION_HUB.idFromName(id));
const internal = (stub,path,body) => stub.fetch(`https://hub${path}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
const read = async (request,limit=524288) => {
  const declared=Number(request.headers.get('content-length') || 0); if(declared>limit) throw Object.assign(new Error('PAYLOAD_TOO_LARGE'),{status:413});
  const raw=await request.text(); if(new TextEncoder().encode(raw).length>limit) throw Object.assign(new Error('PAYLOAD_TOO_LARGE'),{status:413});
  try {return JSON.parse(raw);} catch {throw Object.assign(new Error('INVALID_JSON'),{status:400});}
};
async function device(env,project,secret) {
  if(!idValid(project) || typeof secret!=='string' || !/^[a-f0-9]{64}$/i.test(secret)) return false;
  const r=await internal(hub(env,project),'/device',{secret_hash:await hash(secret)}); return r.ok;
}
async function token(env,request) {
  const value=bearer(request); if(!value || value.length>256) return null;
  const h=await hash(value); const record=await hub(env,'pair-registry').fetch(`https://hub/token/${h}`);
  if(!record.ok) return null; return record.json();
}
function facets() {
  const count=key=>Object.entries(manifests.reduce((a,m)=>{const v=m[key]; if(v) a[v]=(a[v]||0)+1;return a;},{})).map(([value,n])=>({[key]:value,n}));
  return {category:count('category'),performance:count('performance'),mood:Object.entries(manifests.flatMap(m=>m.moods||[]).reduce((a,v)=>(a[v]=(a[v]||0)+1,a),{})).map(([mood,n])=>({mood,n}))};
}
function list(params) {
  const q=(params.get('q')||'').toLocaleLowerCase('tr').trim(),cat=params.get('category'),perf=params.get('performance'),mood=params.get('mood');
  const effects=manifests.filter(m=>(!cat||m.category===cat)&&(!perf||m.performance===perf)&&(!mood||(m.moods||[]).includes(mood))&&(!q||[m.name_tr,m.description_tr,...(m.keywords_tr||[]),...(m.keywords_en||[]),...(m.tags||[])].join(' ').toLocaleLowerCase('tr').includes(q))).slice(0,100);
  return {effects,facets:facets(),total:effects.length};
}
const tools=[
  {name:'search_effects',description:'Katalogda facet ve metin araması',inputSchema:{type:'object',properties:{q:{type:'string'},category:{type:'string'},performance:{type:'string'},mood:{type:'string'}}}},
  {name:'get_effect',description:'Tek efekt manifesti',inputSchema:{type:'object',required:['id'],properties:{id:{type:'string'}}}},
  {name:'list_facets',description:'Kategori, performans ve ruh hali sayıları',inputSchema:{type:'object',properties:{}}},
  {name:'relay_ops',description:'Telefona sürümlü op paketi gönder',inputSchema:{type:'object',required:['base_version','ops'],properties:{base_version:{type:'integer'},ops:{type:'array'},summary_tr:{type:'string'}}}},
];
async function relay(request,env,body) {
  const auth=await token(env,request); if(!auth) return err('UNAUTHORIZED',401);
  if(!Number.isInteger(body?.base_version)||!Array.isArray(body?.ops)||body.ops.length>100) return err('INVALID_OP_PAYLOAD',400);
  const response=await internal(hub(env,auth.project_id),'/relay',{...body,project_id:auth.project_id});
  return json(await response.json(),response.status);
}
async function toolCall(name,args,request,env) {
  if(name==='search_effects') return list(new URLSearchParams(args||{}));
  if(name==='get_effect') {const m=manifests.find(x=>x.id===args?.id);return m||{error:'NOT_FOUND'};}
  if(name==='list_facets') return facets();
  if(name==='relay_ops') {const r=await relay(request,env,args);return {status:r.status,...await r.json()};}
  return {error:'UNKNOWN_TOOL'};
}
export default {async fetch(request,env) {
  if(request.method==='OPTIONS') return new Response(null,{status:204,headers:CORS});
  const url=new URL(request.url),p=url.pathname;
  try {
    if(p==='/health'&&request.method==='GET') return json({service:'clipmcp-bridge',status:'ok',version:'1.0.0',catalog:manifests.length});
    if(p==='/pair'&&request.method==='POST') {
      const b=await read(request,4096); if(!idValid(b.project_id)||!await device(env,b.project_id,bearer(request))) return err('UNAUTHORIZED',401);
      const r=await internal(hub(env,'pair-registry'),'/register',{project_id:b.project_id,code:b.code}); return json(await r.json(),r.status);
    }
    if(p==='/exchange'&&request.method==='POST') {
      const b=await read(request,4096); if(!/^\d{6}$/.test(b.code||'')) return err('CODE_INVALID_OR_EXPIRED',401);
      const r=await internal(hub(env,'pair-registry'),'/exchange',{code:b.code}); return json(await r.json(),r.status);
    }
    if(p==='/revoke'&&request.method==='POST') {
      const b=await read(request,4096); const secret=bearer(request); const auth=await token(env,request);
      if(auth) {await internal(hub(env,'pair-registry'),'/revoke',{hash:await hash(secret)});return json({revoked:true});}
      if(!idValid(b.project_id)||!await device(env,b.project_id,secret)) return err('UNAUTHORIZED',401);
      await internal(hub(env,'pair-registry'),'/revoke-project',{project_id:b.project_id}); return json({revoked:true});
    }
    if(p==='/ws'&&request.headers.get('upgrade')?.toLowerCase()==='websocket') {
      const project=url.searchParams.get('project_id'); if(!idValid(project)||!await device(env,project,bearer(request))) return err('UNAUTHORIZED',401);
      return hub(env,project).fetch(new Request('https://hub/ws',{headers:{upgrade:'websocket','x-project-id':project}}));
    }
    if(p==='/relay'&&request.method==='POST') return relay(request,env,await read(request,Number(env.MAX_OP_PAYLOAD_BYTES||524288)));
    if(p==='/status'&&request.method==='GET') {
      const project=url.searchParams.get('project_id'); if(!project) return json({service:'clipmcp-bridge',status:'ok'});
      const auth=await token(env,request); if(!auth||auth.project_id!==project) return err('UNAUTHORIZED',401);
      const r=await hub(env,project).fetch('https://hub/status'); return json(await r.json(),r.status);
    }
    if(p==='/backup'&&request.method==='POST') {
      const b=await read(request,Number(env.MAX_OP_PAYLOAD_BYTES||524288)); if(!idValid(b.project_id)||!await device(env,b.project_id,bearer(request))) return err('UNAUTHORIZED',401);
      const r=await internal(hub(env,b.project_id),'/backup',b); return json(await r.json(),r.status);
    }
    if(p.startsWith('/backup/')&&request.method==='GET') {
      const parts=p.slice(8).split('/'); const project=parts[0],version=parts[1]||'latest'; const auth=await token(env,request);
      if(!auth||auth.project_id!==project||!idValid(project)||!/^latest$|^\d{1,9}$/.test(version)) return err('UNAUTHORIZED',401);
      const r=await hub(env,project).fetch(`https://hub/backup/${version}`); return json(await r.json(),r.status);
    }
    if(p==='/effects'&&request.method==='GET') return json(list(url.searchParams));
    if(p==='/facets'&&request.method==='GET') return json(facets());
    if(p.startsWith('/effects/')&&request.method==='GET') {const m=manifests.find(x=>x.id===decodeURIComponent(p.slice(9)));return m?json(m):err('NOT_FOUND',404);}
    if(p==='/mcp'&&request.method==='GET') return json({service:'clipmcp',transport:'streamable-http',endpoint:'/mcp',protocolVersion:'2025-03-26'});
    if(p==='/mcp'&&request.method==='POST') {
      const m=await read(request,Number(env.MAX_OP_PAYLOAD_BYTES||524288)); const id=m.id??null;
      if(m.method==='initialize') return json({jsonrpc:'2.0',id,result:{protocolVersion:'2025-03-26',capabilities:{tools:{}},serverInfo:{name:'ClipMcp',version:'1.0.0'}}});
      if(m.method==='notifications/initialized') return new Response(null,{status:202,headers:CORS});
      if(m.method==='tools/list') return json({jsonrpc:'2.0',id,result:{tools}});
      if(m.method==='tools/call') {const result=await toolCall(m.params?.name,m.params?.arguments,request,env);return json({jsonrpc:'2.0',id,result:{content:[{type:'text',text:JSON.stringify(result)}],isError:!!result.error}});}
      return json({jsonrpc:'2.0',id,error:{code:-32601,message:'Method not found'}},400);
    }
    if(p==='/catalog'&&request.method==='GET') return json({manifests:manifests.length,all:'/catalog/all_manifests.json',schema:'/catalog/manifest.schema.json',shaders:'/catalog/sksl/'});
    if(p.startsWith('/catalog/')&&env.ASSETS) return env.ASSETS.fetch(request);
    if(p==='/'&&env.ASSETS) return env.ASSETS.fetch(request);
    if(p==='/clipmcp-icon.png'&&env.ASSETS) return env.ASSETS.fetch(request);
    return err('NOT_FOUND',404);
  } catch(e) {return err(e.message==='PAYLOAD_TOO_LARGE'||e.message==='INVALID_JSON'?e.message:'INTERNAL_ERROR',e.status||500);}
}};
