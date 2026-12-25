import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const out=path.join(root,'artifacts','ClipMcp-kaynak.zip');
const state=spawnSync('git',['status','--porcelain'],{cwd:root,encoding:'utf8'});
if(state.status!==0) process.exit(state.status||1);
if(state.stdout.trim()) { console.error('Kaynak ZIP için önce değişiklikleri commit edin; arşiv yalnızca HEAD içerir.'); process.exit(1); }
fs.mkdirSync(path.dirname(out),{recursive:true});
const result=spawnSync('git',['archive','--format=zip','--output',out,'HEAD'],{cwd:root,stdio:'inherit'});
if(result.status!==0) process.exit(result.status||1);
console.log(out);
