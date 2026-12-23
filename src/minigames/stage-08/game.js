import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function spot(sp,api){const T=api.easy?32:25;const cells=shuffle([...sp.bad.map(x=>[x,1]),...shuffle(sp.good).slice(0,7).map(x=>[x,0])]);let found=0,miss=0,el=0;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-08/game.html");
  const bar=timebar(api.stage);
  $$('.mg-spot button',api.stage).forEach(b=>b.onclick=()=>{if(b.disabled)return;const c=cells[+b.dataset.k];b.disabled=true;if(c[1]){found++;b.classList.add('yes');api.good()}else{miss++;b.classList.add('no');api.bad()}api.score(`찾은 곳 ${found} / ${sp.bad.length} · 헛짚음 ${miss}`);if(found===sp.bad.length)api.finish(Math.max(0,1-miss*.15))});
  stop.push(loop(dt=>{el+=dt;bar(1-el/T);if(el>=T)api.finish(Math.max(0,found/sp.bad.length-miss*.1))}));api.score(`찾은 곳 0 / ${sp.bad.length}`);api.onEnd(()=>stop.forEach(f=>f()))}
