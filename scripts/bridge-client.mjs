#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';

const CHUNK=65536,MAX=104857600;
const url=(process.env.BRIDGE_URL||'').trim().replace(/\/+$/,'');
const token=process.env.CLIPMCP_BRIDGE_TOKEN||process.env.BRIDGE_TOKEN||'';
const args=process.argv.slice(2),command=args[0];
const usage='Kullanım: BRIDGE_URL=https://... CLIPMCP_BRIDGE_TOKEN=<gizli> node scripts/bridge-client.mjs <status|project|media|preview|upload|download|mcp|backup> [argümanlar]\nTokenı komut satırına veya sohbete yazmayın; ortam değişkeni kullanın.';

function check(){
  if(!/^https:\/\/[^\s?#]+$/i.test(url)&&!/^http:\/\/(?:localhost|127\.0\.0\.1|10\.0\.2\.2)(?::[0-9]+)?(?:\/[^\s?#]*)?$/i.test(url))throw new Error('BRIDGE_URL geçerli bir HTTPS Worker adresi olmalı.');
  if(!token||token.length>256||/\s/.test(token))throw new Error('CLIPMCP_BRIDGE_TOKEN ortam değişkeni gerekli; tokenı sohbete yazmayın.');
}
async function request(route,method='GET',body){
  check();
  for(let attempt=0;attempt<3;attempt++){
    let response;
    try{response=await fetch(url+route,{method,headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)}),signal:AbortSignal.timeout(30000)});}
    catch(e){if(attempt===2)throw e;await new Promise(r=>setTimeout(r,500*(attempt+1)));continue;}
    const data=await response.json().catch(()=>({error:'INVALID_JSON'}));
    if(response.ok)return data;
    if([429,503,504].includes(response.status)&&attempt<2){await new Promise(r=>setTimeout(r,500*(attempt+1)));continue;}
    throw new Error(`${response.status} ${data.error||'REQUEST_FAILED'}`);
  }
}
function mime(name){const ext=path.extname(name).toLowerCase();return ({'.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.gif':'image/gif','.bmp':'image/bmp','.mp4':'video/mp4','.mov':'video/quicktime','.webm':'video/webm','.mkv':'video/x-matroska','.3gp':'video/3gpp','.m4v':'video/x-m4v'})[ext]||'application/octet-stream';}
async function fileHash(file){const h=createHash('sha256');for await(const chunk of fs.createReadStream(file,{highWaterMark:256*1024}))h.update(chunk);return h.digest('hex');}
async function upload(file){
  const stat=fs.statSync(file);if(!stat.isFile()||stat.size<1||stat.size>MAX)throw new Error('Dosya 1–104857600 bayt olmalı.');
  const name=path.basename(file),sha256=await fileHash(file),add_to_timeline=!args.includes('--no-timeline');
  if(stat.size<=CHUNK){const data=fs.readFileSync(file).toString('base64');return request('/media/upload','POST',{name,mime_type:mime(name),size_bytes:stat.size,sha256,add_to_timeline,content_base64:data});}
  const start=await request('/media/upload','POST',{name,mime_type:mime(name),size_bytes:stat.size,sha256,add_to_timeline});
  const id=start.transfer_id;let offset=0;
  try{
    const fd=fs.openSync(file,'r');try{while(offset<stat.size){const buffer=Buffer.alloc(Math.min(CHUNK,stat.size-offset));const n=fs.readSync(fd,buffer,0,buffer.length,offset);if(n!==buffer.length)throw new Error('Dosya okunamadı.');await request('/media/upload/chunk','POST',{transfer_id:id,offset,data_base64:buffer.toString('base64')});offset+=n;}}finally{fs.closeSync(fd);}
    return await request('/media/upload/finish','POST',{transfer_id:id});
  }catch(e){await request('/media/transfer/cancel','POST',{transfer_id:id}).catch(()=>{});throw e;}
}
async function download(asset,output){
  const start=await request(`/media/${encodeURIComponent(asset)}?mode=raw`),id=start.transfer_id;const hash=createHash('sha256');let offset=0;
  fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});const temp=output+'.part';const fd=fs.openSync(temp,'w');let complete=false;
  try{
    while(offset<start.size_bytes){const chunk=await request('/media/chunk','POST',{transfer_id:id,offset,length:Math.min(CHUNK,start.size_bytes-offset)});const bytes=Buffer.from(chunk.data_base64,'base64');if(!bytes.length||bytes.length!==chunk.bytes||chunk.offset!==offset)throw new Error('TRANSFER_CHUNK_MISMATCH');let written=0;while(written<bytes.length)written+=fs.writeSync(fd,bytes,written,bytes.length-written);hash.update(bytes);offset=chunk.next_offset;}
    if(hash.digest('hex')!==start.sha256)throw new Error('HASH_MISMATCH');complete=true;
    return {asset_id:asset,output,size_bytes:offset,sha256:start.sha256};
  }finally{fs.closeSync(fd);if(complete)fs.renameSync(temp,output);else fs.rmSync(temp,{force:true});await request('/media/transfer/cancel','POST',{transfer_id:id}).catch(()=>{});}
}
async function main(){
  if(!command||command==='help'||command==='--help'){console.log(usage);return;}
  let result;
  if(command==='status')result=await request('/status');
  else if(command==='project')result=await request('/project');
  else if(command==='media')result=await request('/media');
  else if(command==='preview'){if(!args[1])throw new Error('asset_id gerekli.');result=await request(`/media/${encodeURIComponent(args[1])}?mode=preview`);}
  else if(command==='upload'){if(!args[1])throw new Error('Dosya yolu gerekli.');result=await upload(args[1]);}
  else if(command==='download'){if(!args[1]||!args[2])throw new Error('asset_id ve çıktı yolu gerekli.');result=await download(args[1],args[2]);}
  else if(command==='backup')result=await request('/relay','POST',{action:'backup_project',payload:{limit:25}});
  else if(command==='mcp'){if(!args[1])throw new Error('MCP araç adı gerekli.');const params=args[2]?JSON.parse(args[2]):{};result=await request('/mcp','POST',{jsonrpc:'2.0',id:1,method:'tools/call',params:{name:args[1],arguments:params}});}
  else throw new Error(usage);
  console.log(JSON.stringify(result,null,2));
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
