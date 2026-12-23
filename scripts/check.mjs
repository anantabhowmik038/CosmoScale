import { readdir, readFile, access } from 'node:fs/promises';
import { join, dirname, resolve, extname } from 'node:path';
import { spawnSync } from 'node:child_process';

async function walk(dir) {
  const entries=await readdir(dir,{withFileTypes:true});
  const result=[];
  for(const item of entries) {
    const p=join(dir,item.name);
    if(item.isDirectory())result.push(...await walk(p));
    else result.push(p);
  }
  return result;
}
const files = [...await walk('src'), ...await walk('scripts'), ...await walk('tests')].filter(p=>['.js','.mjs'].includes(extname(p)));
for(const f of files){
  const r=spawnSync(process.execPath,['--check',f],{encoding:'utf8'});
  if(r.status!==0)throw new Error(f+'\n'+r.stderr);
  const content=await readFile(f,'utf8');
  for(const match of content.matchAll(/(?:from\s+|import\s*\()(['"])(\.[^'"]+)\1/g)){await access(resolve(dirname(f),match[2]));}
}
const html=await readFile('index.html','utf8');
for (const match of html.matchAll(/(?:href|src)="(\.\/src\/[^"]+)"/g)) await access(match[1]);
console.log('PASS: syntax and relative module links for '+files.length+' files; HTML assets resolved.');
