'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)]
  .map(match=>match[1])
  .filter(src=>!src.startsWith('vendor/'));

for(const file of ['index.html','css/game.css',...scripts]){
  test(file+' has no unresolved merge conflicts',()=>{
    const source=fs.readFileSync(path.join(root,file),'utf8');
    assert.doesNotMatch(source,/^(?:<{7}(?: |$)|={7}$|>{7}(?: |$)|\|{7}(?: |$))/m);
  });
}

test('all first-party page scripts parse together in browser load order',()=>{
  const source=scripts.map(file=>fs.readFileSync(path.join(root,file),'utf8')).join('\n;\n');
  assert.doesNotThrow(()=>new vm.Script(source,{filename:'page-scripts.js'}));
});
