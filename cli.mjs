import {readFile,readdir,stat} from 'node:fs/promises';
import path from 'node:path';import {audit} from './dist/audit.mjs';
const root=process.argv[2];if(!root){console.error('Usage: node cli.mjs <folder> [--complete]');process.exit(2)}
const data={};let skipped=0;
const walk=async(dir)=>{for(const entry of await readdir(dir,{withFileTypes:true})){if(['node_modules','.git','dist','build','coverage'].includes(entry.name))continue;const p=path.join(dir,entry.name);if(entry.isSymbolicLink()){skipped++;continue;}if(entry.isDirectory())await walk(p);else if(entry.isFile()&&(/\.(?:[cm]?[jt]sx?|mdx?|json|css|scss|vue|svelte|txt)$/i.test(p)||['LICENSE','NOTICE'].includes(entry.name))&&(await stat(p)).size<=1e6&&Object.keys(data).length<1500)data[path.relative(root,p).replaceAll('\\','/')]=await readFile(p,'utf8');else skipped++;}};
await walk(root);console.log(JSON.stringify(audit(data,{name:path.basename(path.resolve(root)),scope:process.argv.includes('--complete')?'complete':'partial',skipped}),null,2));
