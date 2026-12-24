import {copyFile,mkdir,readdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
const root=new URL('.',import.meta.url).pathname;
await mkdir(path.join(root,'dist'),{recursive:true});
for(const f of ['audit.mjs','app.mjs','index.html','style.css','readiness-icon.svg']) await copyFile(path.join(root,'src',f),path.join(root,'dist',f));
const samples={};for(const name of ['carbon','clarity','before','after']) {const base=path.join(root,'samples',name);samples[name]={};for(const e of await readdir(base,{recursive:true,withFileTypes:true})){if(e.isFile()&&!e.name.endsWith('.html')){const f=path.join(e.parentPath,e.name);samples[name][path.relative(base,f).replaceAll('\\','/')]=await readFile(f,'utf8')}}}
await writeFile(path.join(root,'dist','samples.json'),JSON.stringify(samples));

for(const [source,target] of [["samples/carbon-provenance.json","dist/carbon-provenance.json"],["samples/carbon/LICENSE","dist/carbon-LICENSE.txt"],["samples/clarity-provenance.json","dist/clarity-provenance.json"],["samples/clarity/LICENSE","dist/clarity-LICENSE.txt"],["samples/clarity/Clarity_NOTICE.txt","dist/clarity-NOTICE.txt"]])await copyFile(path.join(root,source),path.join(root,target));
