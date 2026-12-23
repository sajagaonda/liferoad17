import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const root = new URL('../',import.meta.url);
const read = (p)=>fs.readFileSync(new URL(p,root),'utf8');
const ctx = vm.createContext({assert});
vm.runInContext(read('src/core/rules.js').replace(/^export /gm,'')+'\n'+read('public/runtime/02-episodes.generated.js'),ctx);
vm.runInContext(`
  assert.equal(Object.keys(STAGES).length,17);
  for (const st of Object.values(STAGES)) {
    for (let seed=0; seed<100; seed++) {
      const run=stageRun(st,lrRng(seed));
      assert.equal(run.length,10);
      for (let i=0;i<10;i++) {
        const keys=[].concat(st.slots[i]);
        assert.ok(keys.some(k=>st.ev[k]===run[i]));
      }
    }
    const high=[100,100,100,100];
    assert.equal(stageEnding(st,high,true),'Hopeful Road');
    assert.equal(stageEnding(st,high,false),'');
    const broken=[...high];broken[0]=st.limit;
    assert.equal(stageEnding(st,broken,false),'Broken Road');
    const survive=[...high];survive[st.hope.idx]=st.hope.min-1;
    if (survive[st.hope.idx]>st.limit) assert.equal(stageEnding(st,survive,true),'Surviving Road');
  }
  assert.equal(JSON.stringify(clampStats([1,99,50,10],[-5,5,0,-20])),'[0,100,50,0]');
  const base={l:'a',d:[0,0,0,0],alt:{if:'flag',l:'b'}};
  assert.equal(choiceView(base,{}).l,'a');
  assert.equal(choiceView(base,{flag:true}).l,'b');
`,ctx);
console.log('OK: 17 stages × 100 seeded runs; ending boundaries, clamping, conditional choice');
