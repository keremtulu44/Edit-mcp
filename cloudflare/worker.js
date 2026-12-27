import manifests from '../catalog/catalog/manifests.json' with { type: 'json' };
import { SessionHub } from './durable_object.js';
export { SessionHub };

const CORS={'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,OPTIONS','access-control-allow-headers':'content-type,authorization,mcp-session-id,accept','access-control-max-age':'86400'};
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{...CORS,'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const err=(error,status=400)=>json({error},status);
const idValid=value=>typeof value==='string'&&/^[a-zA-Z0-9_-]{8,96}$/.test(value);
const transferValid=value=>typeof value==='string'&&/^[a-zA-Z0-9_-]{8,96}$/.test(value);
const hashValid=value=>typeof value==='string'&&/^[a-fA-F0-9]{64}$/.test(value);
const object=value=>value&&typeof value==='object'&&!Array.isArray(value)?value:{};
const limit=env=>Math.min(1048576,Math.max(131072,Number(env.MAX_OP_PAYLOAD_BYTES)||524288));
const hub=env=>{if(!env.SESSION_HUB)throw Object.assign(new Error('SESSION_HUB_MISSING'),{status:503});return env.SESSION_HUB.get(env.SESSION_HUB.idFromName('clipmcp-primary'));};
const internal=(stub,path,body)=>stub.fetch(`https://hub${path}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
const asResponse=async response=>json(await response.json(),response.status);
const configured=env=>typeof env.CLIPMCP_BRIDGE_TOKEN==='string'&&env.CLIPMCP_BRIDGE_TOKEN.length>0&&env.CLIPMCP_BRIDGE_TOKEN.length<=256&&!/[\s\u0000-\u001f\u007f]/.test(env.CLIPMCP_BRIDGE_TOKEN);
function authorized(request,env) {
  if(!configured(env))return 503;
  const match=/^Bearer ([^\s]+)$/i.exec(request.headers.get('authorization')||'');
  if(!match||match[1].length>256)return 401;
  const a=new TextEncoder().encode(match[1]),b=new TextEncoder().encode(env.CLIPMCP_BRIDGE_TOKEN);
  if(a.length!==b.length)return 401;let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];return diff?401:200;
}
function authError(request,env){const status=authorized(request,env);return status===200?null:err(status===503?'BRIDGE_TOKEN_NOT_CONFIGURED':'UNAUTHORIZED',status);}
async function read(request,max=524288) {
  const declared=Number(request.headers.get('content-length')||0);if(declared>max)throw Object.assign(new Error('PAYLOAD_TOO_LARGE'),{status:413});
  if(!request.body)return {};
  const reader=request.body.getReader(),chunks=[];let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>max){await reader.cancel();throw Object.assign(new Error('PAYLOAD_TOO_LARGE'),{status:413});}chunks.push(value);}
  const bytes=new Uint8Array(size);let pos=0;for(const c of chunks){bytes.set(c,pos);pos+=c.byteLength;}
  try{return JSON.parse(new TextDecoder().decode(bytes));}catch{throw Object.assign(new Error('INVALID_JSON'),{status:400});}
}
function facets() {
  const count=key=>Object.entries(manifests.reduce((a,m)=>{const v=m[key];if(v)a[v]=(a[v]||0)+1;return a;},{})).map(([value,n])=>({[key]:value,n}));
  return {category:count('category'),performance:count('performance'),mood:Object.entries(manifests.flatMap(m=>m.moods||[]).reduce((a,v)=>(a[v]=(a[v]||0)+1,a),{})).map(([mood,n])=>({mood,n}))};
}
function list(params) {
  const q=(params.get('q')||'').toLocaleLowerCase('tr').trim(),cat=params.get('category'),perf=params.get('performance'),mood=params.get('mood');
  const effects=manifests.filter(m=>(!cat||m.category===cat)&&(!perf||m.performance===perf)&&(!mood||(m.moods||[]).includes(mood))&&(!q||[m.name_tr,m.description_tr,...(m.keywords_tr||[]),...(m.keywords_en||[]),...(m.tags||[])].join(' ').toLocaleLowerCase('tr').includes(q))).slice(0,100);
  return {effects,facets:facets(),total:effects.length};
}

const projectProperty={type:'string',description:'İsteğe bağlı; tek aktif proje için gerekmez.'};
const transferProperty={type:'string',description:'Telefonun döndürdüğü transfer_id.'};
const mediaMode={type:'string',enum:['preview','metadata','raw'],default:'preview'};
const tool=(name,description,properties={},required=[])=>({name,description,inputSchema:{type:'object',properties,required,additionalProperties:false}});
const tools=[
  tool('search_effects','Katalogda metin ve facet araması',{q:{type:'string'},category:{type:'string'},performance:{type:'string'},mood:{type:'string'}}),
  tool('get_effect','Tek efekt manifesti',{id:{type:'string'}},['id']),
  tool('list_facets','Kategori, performans ve ruh hali sayıları'),
  tool('get_bridge_status','Tek telefonun çevrimiçi durumunu ve aktif proje ID’sini getirir'),
  tool('get_project','Aktif projenin tamamını telefondan talep eder',{project_id:projectProperty}),
  tool('get_op_log','Telefonun işlem günlüğünü getirir; since_seq ile delta okuma',{limit:{type:'integer',minimum:1,maximum:200,default:25},since_seq:{type:'integer',minimum:0},project_id:projectProperty}),
  tool('get_capabilities','Motor, sürüm, hash ve cihaz yeteneklerini getirir',{project_id:projectProperty}),
  tool('get_frames','Proje karelerini telefondan getirir; en fazla 4 kare ve 640 piksel',{times:{type:'array',items:{type:'integer',minimum:0},minItems:1,maxItems:4},max_size:{type:'integer',minimum:64,maximum:640,default:480},format:{type:'string',enum:['jpeg','png'],default:'jpeg'},project_id:projectProperty},['times']),
  tool('verify_parity','Önizleme ve export paritesini ölçer',{times:{type:'array',items:{type:'integer',minimum:0},minItems:1,maxItems:4},project_id:projectProperty},['times']),
  tool('list_media','Yalnızca projeye eklenmiş medya varlıklarını listeler',{project_id:projectProperty}),
  tool('get_media','Medya önizlemesi (varsayılan), metadata veya açıkça istenen ham dosya transferi',{asset_id:{type:'string'},mode:mediaMode,time_ms:{type:'integer',minimum:0},max_size:{type:'integer',minimum:64,maximum:640,default:480},project_id:projectProperty},['asset_id']),
  tool('get_media_chunk','Ham medya parçası getirir; 64 KiB, offset bayt cinsinden',{transfer_id:transferProperty,offset:{type:'integer',minimum:0},length:{type:'integer',minimum:1,maximum:65536,default:65536}},['transfer_id','offset']),
  tool('upload_media','Dışarıdan görsel/video/ses gönderir. 64 KiB’a kadar content_base64 ile tek adım; daha büyük dosyalar için chunk kullanılır. Varsayılan 100 MB.',{name:{type:'string'},mime_type:{type:'string'},size_bytes:{type:'integer',minimum:1,maximum:104857600},sha256:{type:'string'},add_to_timeline:{type:'boolean',default:true},content_base64:{type:'string'},project_id:projectProperty},['name']),
  tool('upload_media_chunk','Dışarıdan gelen ham medya parçasını telefona yazar; sıralı offset kullanın',{transfer_id:transferProperty,offset:{type:'integer',minimum:0},data_base64:{type:'string'}},['transfer_id','offset','data_base64']),
  tool('finish_media_upload','Aktarımı doğrular ve medyayı uygulama içi proje alanına kaydeder',{transfer_id:transferProperty},['transfer_id']),
  tool('cancel_media_transfer','Yarım kalan veya tamamlanan geçici transferi temizler',{transfer_id:transferProperty},['transfer_id']),
  tool('relay_ops','Telefona sürümlü op paketi gönderir; onay eşiği aşan paketler APPROVAL_REQUIRED döner',{base_version:{type:'integer',minimum:0},ops:{type:'array',maxItems:100,items:{type:'object'}},summary_tr:{type:'string'},approval_token:{type:'string'},project_id:projectProperty},['base_version','ops']),
  tool('preview_ops','Op paketini geçici kopyada uygular ve kare görüntülerini döndürür; proje kaydedilmez (dry-run, invariants hatası kodla döner)',{ops:{type:'array',maxItems:100,items:{type:'object'}},times:{type:'array',items:{type:'integer',minimum:0,maximum:86400000},minItems:1,maxItems:4},max_size:{type:'integer',minimum:64,maximum:640,default:480},project_id:projectProperty},['ops','times']),
  tool('request_approval','Yıkıcı op paketi için telefon onayı ister; karar approved alanıyla döner (zaman aşımı 120 sn)',{summary_tr:{type:'string'},op_types:{type:'array',items:{type:'string'},maxItems:12},affected_count:{type:'integer',minimum:0},project_id:projectProperty},['summary_tr']),
  tool('render_still','Projeden yüksek çözünürlüklü tek kare üretir (kapak/thumbnail)',{time_ms:{type:'integer',minimum:0,maximum:86400000},width:{type:'integer',minimum:64,maximum:2160,default:1280},project_id:projectProperty},['time_ms']),
  tool('get_export_file','Bitmiş export MP4 transferini başlatır; get_media_chunk ile parçalanır',{job_id:{type:'string'},project_id:projectProperty},['job_id']),
  tool('undo','Son işlemi geri alır',{project_id:projectProperty}),
  tool('redo','Geri alınan işlemi yeniden uygular',{project_id:projectProperty}),
  tool('start_export','Telefonda MP4 export başlatır',{fps:{type:'integer',minimum:1,maximum:60,default:24},project_id:projectProperty}),
  tool('get_export_status','Export işinin durumunu getirir',{job_id:{type:'string'}},['job_id']),
  tool('cancel_export','Export işini iptal eder',{job_id:{type:'string'}},['job_id']),
  tool('backup_project','Yalnızca açıkça çağrıldığında proje JSON ve op log yedekler; medya yedeklenmez',{limit:{type:'integer',minimum:1,maximum:200,default:25},project_id:projectProperty}),
  tool('get_backup','Açıkça alınmış proje yedeğini getirir',{version:{type:['integer','string'],default:'latest'},project_id:projectProperty}),
  tool('save_template','Aktif projeyi adlandırılmış şablon olarak kaydeder; medya slotları otomatik çıkarılır',{name:{type:'string'},note:{type:'string'},project_id:projectProperty},['name']),
  tool('list_templates','Kayıtlı şablonları listeler',{project_id:projectProperty}),
  tool('load_template','Şablon projesini okur; uygulamak için import_template kullanın',{name:{type:'string'},project_id:projectProperty},['name']),
  tool('delete_template','Şablonu siler (kalıcı)',{name:{type:'string'},project_id:projectProperty},['name']),
  tool('import_template','Şablonu telefondaki projeye uygular; asset_map slot→gerçek asset_id eşlemesi ister; telefon onayı gerektirir',{project_json:{type:'string'},asset_map:{type:'object'},project_id:projectProperty},['project_json','asset_map']),
  tool('install_shader','AI’ın yazdığı AGSL shader’ı cihaza kurar; telefon onayı ister (16 KB kaynak, kota 50, uniform↔param eşleşmesi)',{id:{type:'string'},name_tr:{type:'string'},agsl:{type:'string'},params:{type:'array',maxItems:16,items:{type:'object'}},category:{type:'string'},project_id:projectProperty},['id','agsl']),
  tool('list_user_shaders','Kullanıcı shader’larını listeler',{project_id:projectProperty}),
  tool('remove_user_shader','Kullanıcı shader’ını siler; telefon onayı ister',{id:{type:'string'},project_id:projectProperty},['id']),
];
const actionNames=new Set(['get_project','get_op_log','get_capabilities','get_frames','verify_parity','preview_ops','request_approval','render_still','get_export_file','list_media','get_media','get_media_chunk','upload_media','upload_media_chunk','finish_media_upload','cancel_media_transfer','undo','redo','start_export','get_export_status','cancel_export','backup_project','import_template','install_shader','list_user_shaders','remove_user_shader']);
const templateNameValid=value=>typeof value==='string'&&/^[a-zA-Z0-9_-]{1,48}$/.test(value);
function base64Bytes(value){if(typeof value!=='string'||value.length%4!==0||!/^[A-Za-z0-9+/]*={0,2}$/.test(value))return -1;const n=value.length/4*3-(value.endsWith('==')?2:value.endsWith('=')?1:0);try{if(btoa(atob(value))!==value)return -1;}catch{return -1;}return n;}
function validate(action,b) {
  if(b.project_id!==undefined&&!idValid(b.project_id))return 'INVALID_PROJECT_ID';
  if(action==='relay_ops'&&(!Number.isInteger(b.base_version)||b.base_version<0||!Array.isArray(b.ops)||b.ops.length>100||b.ops.some(x=>!x||typeof x!=='object'||typeof x.type!=='string')||(b.summary_tr!==undefined&&(typeof b.summary_tr!=='string'||b.summary_tr.length>1000))||(b.approval_token!==undefined&&(typeof b.approval_token!=='string'||b.approval_token.length>128))))return 'INVALID_OP_PAYLOAD';
  if(action==='preview_ops'){if(!Array.isArray(b.ops)||b.ops.length<1||b.ops.length>100||b.ops.some(x=>!x||typeof x!=='object'||typeof x.type!=='string'))return 'INVALID_OP_PAYLOAD';if(!Array.isArray(b.times)||b.times.length<1||b.times.length>4||b.times.some(t=>!Number.isInteger(t)||t<0||t>86400000))return 'INVALID_TIMES';if(b.max_size!==undefined&&(!Number.isInteger(b.max_size)||b.max_size<64||b.max_size>640))return 'INVALID_SIZE';}
  if(action==='request_approval'){if(typeof b.summary_tr!=='string'||!b.summary_tr.trim()||b.summary_tr.length>1000)return 'INVALID_OP_PAYLOAD';if(b.op_types!==undefined&&(!Array.isArray(b.op_types)||b.op_types.length>12||b.op_types.some(x=>typeof x!=='string')))return 'INVALID_OP_PAYLOAD';if(b.affected_count!==undefined&&(!Number.isInteger(b.affected_count)||b.affected_count<0))return 'INVALID_OP_PAYLOAD';}
  if(action==='render_still'){if(!Number.isInteger(b.time_ms)||b.time_ms<0||b.time_ms>86400000)return 'INVALID_TIMES';if(b.width!==undefined&&(!Number.isInteger(b.width)||b.width<64||b.width>2160))return 'INVALID_SIZE';}
  if(action==='get_export_file'&&(typeof b.job_id!=='string'||!b.job_id||b.job_id.length>128))return 'INVALID_JOB';
  if((action==='get_frames'||action==='verify_parity')&&(!Array.isArray(b.times)||b.times.length<1||b.times.length>4||b.times.some(t=>!Number.isInteger(t)||t<0)))return 'INVALID_TIMES';
  if(action==='install_shader'){if(typeof b.id!=='string'||!b.id||b.id.length>64)return 'INVALID_SHADER';if(typeof b.agsl!=='string'||!b.agsl||b.agsl.length>16384)return 'INVALID_SHADER';if(b.params!==undefined&&(!Array.isArray(b.params)||b.params.length>16||b.params.some(x=>!x||typeof x!=='object'||typeof x.name!=='string')))return 'INVALID_SHADER';}
  if(action==='remove_user_shader'&&(typeof b.id!=='string'||!b.id||b.id.length>64))return 'INVALID_SHADER';
  if(action==='save_template'||action==='load_template'||action==='delete_template')if(!templateNameValid(b.name))return 'INVALID_TEMPLATE_NAME';
  if(action==='import_template'){if(typeof b.project_json!=='string'||!b.project_json||b.project_json.length>524288)return 'INVALID_TEMPLATE';let tpl;try{tpl=JSON.parse(b.project_json);}catch{return 'INVALID_TEMPLATE';}if(!tpl||typeof tpl!=='object'||Array.isArray(tpl))return 'INVALID_TEMPLATE';if(!b.asset_map||typeof b.asset_map!=='object'||Array.isArray(b.asset_map))return 'INVALID_TEMPLATE';}
  if(action==='get_op_log'){if(b.limit!==undefined&&(!Number.isInteger(b.limit)||b.limit<1||b.limit>200))return 'INVALID_LIMIT';if(b.since_seq!==undefined&&(!Number.isInteger(b.since_seq)||b.since_seq<0))return 'INVALID_LIMIT';}
  if(action==='backup_project')if(b.limit!==undefined&&(!Number.isInteger(b.limit)||b.limit<1||b.limit>200))return 'INVALID_LIMIT';
  if(action==='get_frames'||action==='get_media')if(b.max_size!==undefined&&(!Number.isInteger(b.max_size)||b.max_size<64||b.max_size>640))return 'INVALID_SIZE';
  if(action==='get_frames'&&b.format!==undefined&&!['jpeg','png'].includes(b.format))return 'INVALID_FORMAT';
  if(action==='get_media')if(typeof b.asset_id!=='string'||!b.asset_id||b.asset_id.length>128||(b.mode!==undefined&&!['preview','metadata','raw'].includes(b.mode))||(b.time_ms!==undefined&&(!Number.isInteger(b.time_ms)||b.time_ms<0)))return 'INVALID_MEDIA';
  if(action==='list_media'||action==='get_project'||action==='get_capabilities'||action==='undo'||action==='redo')return null;
  if(action==='get_media_chunk'||action==='upload_media_chunk'||action==='finish_media_upload'||action==='cancel_media_transfer')if(!transferValid(b.transfer_id))return 'INVALID_TRANSFER';
  if(action==='get_media_chunk'||action==='upload_media_chunk')if(!Number.isInteger(b.offset)||b.offset<0||b.offset>104857600)return 'INVALID_OFFSET';
  if(action==='get_media_chunk'&&b.length!==undefined&&(!Number.isInteger(b.length)||b.length<1||b.length>65536))return 'INVALID_CHUNK';
  if(action==='upload_media_chunk'){const n=base64Bytes(b.data_base64);if(n<0||n>65536||n===0)return 'INVALID_CHUNK';}
  if(action==='upload_media'){
    if(typeof b.name!=='string'||!b.name.trim()||b.name.length>255||(b.mime_type!==undefined&&(typeof b.mime_type!=='string'||b.mime_type.length>100))||(b.sha256!==undefined&&!hashValid(b.sha256))||(b.add_to_timeline!==undefined&&typeof b.add_to_timeline!=='boolean'))return 'INVALID_MEDIA';
    if(b.content_base64!==undefined){const n=base64Bytes(b.content_base64);if(n<=0||n>65536||(b.size_bytes!==undefined&&b.size_bytes!==n))return 'INVALID_CHUNK';}
    else if(!Number.isInteger(b.size_bytes)||b.size_bytes<1||b.size_bytes>104857600)return 'INVALID_SIZE';
  }
  if(action==='start_export'&&b.fps!==undefined&&(!Number.isInteger(b.fps)||b.fps<1||b.fps>60))return 'INVALID_FPS';
  if((action==='get_export_status'||action==='cancel_export')&&(typeof b.job_id!=='string'||!b.job_id||b.job_id.length>128))return 'INVALID_JOB';
  return null;
}
async function relayAction(request,env,action,args) {
  const denied=authError(request,env);if(denied)return denied;
  const b=object(args),invalid=validate(action,b);if(invalid)return err(invalid,invalid==='INVALID_SIZE'&&action==='upload_media'?413:400);
  const payload={...b};if(action==='get_op_log'||action==='backup_project')payload.limit??=25;
  if(action==='get_frames'){payload.max_size??=480;payload.format??='jpeg';}
  if(action==='preview_ops'){payload.max_size??=480;}
  if(action==='render_still'){payload.width??=1280;}
  if(action==='get_media'){payload.mode??='preview';payload.max_size??=480;payload.time_ms??=0;}
  if(action==='get_media_chunk')payload.length??=65536;
  if(action==='upload_media'){payload.add_to_timeline??=true;if(payload.content_base64!==undefined)payload.size_bytes=base64Bytes(payload.content_base64);}
  if(action==='start_export')payload.fps??=24;
  const response=await internal(hub(env),'/relay',{type:action==='relay_ops'?'op':'request',action,project_id:b.project_id,payload});
  if(action==='backup_project'&&response.ok){const snapshot=await response.json();return backup(request,env,snapshot);}
  return asResponse(response);
}
async function status(request,env) {
  const denied=authError(request,env);if(denied)return denied;
  return asResponse(await hub(env).fetch('https://hub/status'));
}
async function backup(request,env,body) {
  const denied=authError(request,env);if(denied)return denied;
  const b=object(body);if(!idValid(b.project_id))return err('INVALID_PROJECT_ID',400);
  return asResponse(await internal(hub(env),'/backup',b));
}
async function getBackup(request,env,project,version='latest') {
  const denied=authError(request,env);if(denied)return denied;
  if(project===undefined||project===null||project===''){const r=await hub(env).fetch('https://hub/status');project=(await r.json()).project_id;}
  if(!idValid(project))return err('NOT_FOUND',404);
  if(!/^latest$|^\d{1,9}$/.test(String(version)))return err('INVALID_VERSION',400);
  return asResponse(await hub(env).fetch(`https://hub/backup/${version}?project_id=${encodeURIComponent(project)}`));
}
async function toolCall(name,args,request,env) {
  const a=object(args);
  if(name==='search_effects')return list(new URLSearchParams(Object.entries(a).filter(([,v])=>typeof v==='string')));
  if(name==='get_effect'){const m=manifests.find(x=>x.id===a.id);return m||{error:'NOT_FOUND',status:404};}
  if(name==='list_facets')return facets();
  if(name==='get_bridge_status'){const r=await status(request,env);return {status:r.status,...await r.json()};}
  if(name==='get_backup'){const r=await getBackup(request,env,a.project_id,a.version??'latest');return {status:r.status,...await r.json()};}
  if(name==='save_template'){
    const denied=authError(request,env);if(denied)return denied;
    const relay=await internal(hub(env),'/relay',{type:'request',action:'backup_project',payload:{limit:25,project_id:a.project_id}});
    const snap=await relay.json();
    if(!snap.project_id||!snap.project_json)return {status:relay.status,...snap};
    let project;try{project=JSON.parse(snap.project_json);}catch{return {error:'INVALID_JSON',status:400};}
    if(!Array.isArray(project.assets))return {error:'INVALID_TEMPLATE',status:400};
    const r=await internal(hub(env),'/template/save',{project_id:snap.project_id,name:a.name,note:a.note,project_json:snap.project_json});
    return {status:r.status,...await r.json()};
  }
  if(name==='list_templates'){
    const denied=authError(request,env);if(denied)return denied;
    let project=a.project_id;
    if(!project){const r=await hub(env).fetch('https://hub/status');project=(await r.json()).project_id;}
    if(!project)return {error:'NOT_FOUND',status:404};
    const r=await hub(env).fetch(`https://hub/templates?project_id=${encodeURIComponent(project)}`);
    return {status:r.status,...await r.json()};
  }
  if(name==='load_template'){
    const denied=authError(request,env);if(denied)return denied;
    let project=a.project_id;
    if(!project){const r=await hub(env).fetch('https://hub/status');project=(await r.json()).project_id;}
    if(!project)return {error:'NOT_FOUND',status:404};
    const r=await hub(env).fetch(`https://hub/template/${encodeURIComponent(a.name)}?project_id=${encodeURIComponent(project)}`);
    return {status:r.status,...await r.json()};
  }
  if(name==='delete_template'){
    const denied=authError(request,env);if(denied)return denied;
    let project=a.project_id;
    if(!project){const r=await hub(env).fetch('https://hub/status');project=(await r.json()).project_id;}
    if(!project)return {error:'NOT_FOUND',status:404};
    const r=await internal(hub(env),'/template/delete',{project_id:project,name:a.name});
    return {status:r.status,...await r.json()};
  }
  if(name==='relay_ops'||actionNames.has(name)){
    const r=await relayAction(request,env,name,a),data=await r.json();
    return {status:r.status,...(Array.isArray(data)?{items:data}:data)};
  }
  return {error:'UNKNOWN_TOOL',status:400};
}
const landing='<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>ClipMcp Köprüsü</title><body style="font:16px system-ui;background:#0b1020;color:#edf5ff;padding:32px"><h1>ClipMcp Köprüsü</h1><p>Cloudflare yalnızca telefona yönlendirir; AI Arena ajanıdır.</p><p><a style="color:#62e3ff" href="/health">Köprü durumu</a> · <a style="color:#62e3ff" href="/mcp">MCP</a></p></body></html>';

export default {async fetch(request,env={}) {
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:CORS});
  const url=new URL(request.url),p=url.pathname;
  try{
    if(p==='/health'&&request.method==='GET')return json({service:'clipmcp-bridge',status:'ok',version:'1.1.0',catalog:manifests.length,tools:tools.length,token_configured:configured(env),durable_object_configured:!!env.SESSION_HUB});
    if(['/pair','/exchange','/revoke'].includes(p))return err(p==='/revoke'?'TOKEN_MANAGED_IN_DASHBOARD':'PAIRING_DISABLED',410);
    if(p==='/ws'&&request.headers.get('upgrade')?.toLowerCase()==='websocket'){
      const project=url.searchParams.get('project_id');
      const denied=authError(request,env);
      let reason=null;
      if(denied)reason=denied.status===503?'BRIDGE_TOKEN_NOT_CONFIGURED':'UNAUTHORIZED';
      else if(!idValid(project))reason='INVALID_PROJECT_ID';
      if(reason){
        try{await internal(hub(env),'/handshake',{project_id:project||'',reason,at:Date.now()});}catch{}
        return reason==='INVALID_PROJECT_ID'?err('INVALID_PROJECT_ID',400):denied;
      }
      return hub(env).fetch(new Request('https://hub/ws',{headers:{upgrade:'websocket','x-project-id':project}}));
    }
    if(p==='/status'&&request.method==='GET'){
      const project=url.searchParams.get('project_id');if(project&&!idValid(project))return err('INVALID_PROJECT_ID',400);
      const r=await status(request,env);if(project&&r.ok){const data=await r.json();if(data.project_id&&data.project_id!==project)return err('PROJECT_MISMATCH',409);return json(data);}
      return r;
    }
    if(p==='/relay'&&request.method==='POST'){
      const b=await read(request,limit(env));if(b?.action&&actionNames.has(b.action))return relayAction(request,env,b.action,{...(b.payload||b),...(b.project_id?{project_id:b.project_id}:{})});
      return relayAction(request,env,'relay_ops',b);
    }
    if(p==='/project'&&request.method==='GET')return relayAction(request,env,'get_project',{project_id:url.searchParams.get('project_id')||undefined});
    if(p==='/op-log'&&request.method==='GET')return relayAction(request,env,'get_op_log',{limit:url.searchParams.has('limit')?Number(url.searchParams.get('limit')):undefined});
    if(p==='/capabilities'&&request.method==='GET')return relayAction(request,env,'get_capabilities',{});
    if(p==='/frames'&&request.method==='POST')return relayAction(request,env,'get_frames',await read(request,limit(env)));
    if(p==='/media'&&request.method==='GET')return relayAction(request,env,'list_media',{});
    if(p==='/media/chunk'&&request.method==='POST')return relayAction(request,env,'get_media_chunk',await read(request,limit(env)));
    if(p==='/media/upload'&&request.method==='POST')return relayAction(request,env,'upload_media',await read(request,limit(env)));
    if(p==='/media/upload/chunk'&&request.method==='POST')return relayAction(request,env,'upload_media_chunk',await read(request,limit(env)));
    if(p==='/media/upload/finish'&&request.method==='POST')return relayAction(request,env,'finish_media_upload',await read(request,limit(env)));
    if(p==='/media/transfer/cancel'&&request.method==='POST')return relayAction(request,env,'cancel_media_transfer',await read(request,limit(env)));
    if(p.startsWith('/media/')&&request.method==='GET')return relayAction(request,env,'get_media',{asset_id:decodeURIComponent(p.slice(7)),mode:url.searchParams.get('mode')||undefined,time_ms:url.searchParams.has('time_ms')?Number(url.searchParams.get('time_ms')):undefined,max_size:url.searchParams.has('max_size')?Number(url.searchParams.get('max_size')):undefined});
    if(p==='/backup'&&request.method==='POST')return backup(request,env,await read(request,limit(env)));
    if(p==='/backup'&&request.method==='GET')return getBackup(request,env,url.searchParams.get('project_id')||undefined,url.searchParams.get('version')||'latest');
    if(p.startsWith('/backup/')&&request.method==='GET'){const parts=p.slice(8).split('/');return getBackup(request,env,parts[0],parts[1]||'latest');}
    if(p==='/effects'&&request.method==='GET')return json(list(url.searchParams));
    if(p==='/facets'&&request.method==='GET')return json(facets());
    if(p.startsWith('/effects/')&&request.method==='GET'){const m=manifests.find(x=>x.id===decodeURIComponent(p.slice(9)));return m?json(m):err('NOT_FOUND',404);}
    if(p==='/mcp'&&request.method==='GET')return json({service:'clipmcp',transport:'streamable-http',endpoint:'/mcp',protocolVersion:'2025-03-26',authentication:'Authorization: Bearer <CLIPMCP_BRIDGE_TOKEN>',phone_required:true});
    if(p==='/mcp'&&request.method==='POST'){
      const m=object(await read(request,limit(env))),id=m.id??null;
      if(m.method==='initialize')return json({jsonrpc:'2.0',id,result:{protocolVersion:'2025-03-26',capabilities:{tools:{}},serverInfo:{name:'ClipMcp',version:'1.0.0'}}});
      if(m.method==='notifications/initialized')return new Response(null,{status:202,headers:CORS});
      if(m.method==='tools/list')return json({jsonrpc:'2.0',id,result:{tools}});
      if(m.method==='tools/call'){const result=await toolCall(m.params?.name,m.params?.arguments,request,env);return json({jsonrpc:'2.0',id,result:{content:[{type:'text',text:JSON.stringify(result)}],isError:!!result.error}});}
      return json({jsonrpc:'2.0',id,error:{code:-32601,message:'Method not found'}},400);
    }
    if(p==='/catalog'&&request.method==='GET')return json({manifests:manifests.length,all:'/catalog/all_manifests.json',schema:'/catalog/manifest.schema.json',shaders:'/catalog/sksl/'});
    if(p==='/catalog/manifests.json'&&request.method==='GET')return json(manifests);
    if(p.startsWith('/catalog/')&&env.ASSETS)return env.ASSETS.fetch(request);
    if(p==='/'&&env.ASSETS)return env.ASSETS.fetch(request);
    if(p==='/'&&request.method==='GET')return new Response(landing,{headers:{...CORS,'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});
    if(p==='/clipmcp-icon.png'&&env.ASSETS)return env.ASSETS.fetch(request);
    return err('NOT_FOUND',404);
  }catch(e){return err(['PAYLOAD_TOO_LARGE','INVALID_JSON','SESSION_HUB_MISSING'].includes(e.message)?e.message:'INTERNAL_ERROR',e.status||500);}
}};
