import assert from 'node:assert/strict';
import {LRMG} from '../src/generated/minigames/index.js';
import {lrRng,stageRun,clampStats,stageEnding} from '../src/core/rules.js';
assert.equal(Object.keys(LRMG.KIT).length,17);
assert.equal(Object.keys(LRMG.RESTKIT).length,2);
for(let id=1;id<=17;id++){
  assert.equal(typeof LRMG.KIT[LRMG.WORK[id].kind],'function');
  assert.equal(typeof LRMG.RESTKIT[LRMG.REST[id].kind],'function');
}
assert.equal(typeof lrRng(42)(),'number');
assert.deepEqual(clampStats([10,20,30,40],[-15,0,90,0]),[0,20,100,40]);
console.log('OK: 17 work modules, 2 rest modules, core ES module');
