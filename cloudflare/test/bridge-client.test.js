import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createHash,randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const hash=data=>createHash('sha256').update(data).digest('hex');
function run(args,env){return new Promise((resolve,reject)=>{const child=spawn(process.execPath,[path.join(root,'scripts/bridge-client.mjs'),...args],{cwd:root,env});let out='',err='';child.stdout.on('data',d=>out+=d);child.stderr.on('data',d=>err+=d);child.on('error',reject);child.on('exit',code=>resolve({code,out,err}));});}

test('Bash helper uploads and downloads chunked media without printing the token',async()=>{
  const token=randomUUID(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'clipmcp-client-'));const input=path.join(dir,'image.png'),output=path.join(dir,'copy.png');
  const data=Buffer.alloc(70000);for(let i=0;i<data.length;i++)data[i]=i%251;fs.writeFileSync(input,data);let uploaded=Buffer.alloc(0);let expected=0;
  const server=http.createServer(async(req,res)=>{
    assert.equal(req.headers.authorization,`Bearer ${token}`);let body='';for await(const chunk of req)body+=chunk;const b=body?JSON.parse(body):{};let result={};
    if(req.url==='/media/upload'){expected=b.size_bytes;result={transfer_id:'xfer_upload',chunk_size:65536};}
    else if(req.url==='/media/upload/chunk'){const bytes=Buffer.from(b.data_base64,'base64');assert.equal(b.offset,uploaded.length);uploaded=Buffer.concat([uploaded,bytes]);result={next_offset:uploaded.length};}
    else if(req.url==='/media/upload/finish'){assert.equal(uploaded.length,expected);result={asset_id:'asset_fixture',sha256:hash(uploaded)};}
    else if(req.url==='/media/asset_fixture?mode=raw'){result={transfer_id:'xfer_download',size_bytes:uploaded.length,sha256:hash(uploaded)};}
    else if(req.url==='/media/chunk'){const bytes=uploaded.subarray(b.offset,b.offset+b.length);result={offset:b.offset,bytes:bytes.length,next_offset:b.offset+bytes.length,data_base64:bytes.toString('base64')};}
    else if(req.url==='/media/transfer/cancel'){result={cancelled:true};}
    else {res.statusCode=404;result={error:'NOT_FOUND'};}
    res.setHeader('content-type','application/json');res.end(JSON.stringify(result));
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const port=server.address().port;const env={...process.env,BRIDGE_URL:`http://127.0.0.1:${port}`,CLIPMCP_BRIDGE_TOKEN:token};
  try{
    const up=await run(['upload',input],env);assert.equal(up.code,0,up.err);assert.ok(!up.out.includes(token));assert.equal(JSON.parse(up.out).asset_id,'asset_fixture');
    const down=await run(['download','asset_fixture',output],env);assert.equal(down.code,0,down.err);assert.ok(!down.out.includes(token));assert.deepEqual(fs.readFileSync(output),data);
  }finally{await new Promise(resolve=>server.close(resolve));fs.rmSync(dir,{recursive:true,force:true});}
});
