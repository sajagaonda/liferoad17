import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function tap(sp,api){const T=api.easy?22:18,show=api.easy?1.3:.95;let hits=0,miss=0,total=0,el=0,spawn=0;const cells=Array(9).fill(null);const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-15/game.html");
  const btns=$$('.mg-grid button',api.stage),bar=timebar(api.stage);
  function hit(k){const c=cells[k];if(!c)return;if(c.bad){hits++;api.good();btns[k].className='yes'}else{miss++;api.bad();btns[k].className='no'}cells[k]=null;setTimeout(()=>{btns[k].textContent='';btns[k].className=''},180);api.score(`뗀 진드기 ${hits} · 놀란 벌 ${miss}`)}
  btns.forEach(b=>b.onclick=()=>hit(+b.dataset.k));const map=['7','8','9','4','5','6','1','2','3'];stop.push(keyOn(e=>{const k=map.indexOf(e.key);if(k>=0){e.preventDefault();hit(k)}}));
  stop.push(loop(dt=>{el+=dt;spawn+=dt;const now=el;cells.forEach((c,k)=>{if(c&&now>c.until){cells[k]=null;btns[k].textContent='';btns[k].className=''}});if(spawn>(api.easy?.65:.48)){spawn=0;const free=cells.map((c,k)=>c?-1:k).filter(k=>k>=0);if(free.length){const k=pick(free),bad=Math.random()<.62;if(bad)total++;cells[k]={bad,until:now+show};btns[k].textContent=pick(bad?sp.bad:sp.good);btns[k].className='up '+(bad?'mite':'bee')}}bar(1-el/T);if(el>=T)api.finish(total?Math.max(0,(hits-miss)/total):0)}));
  api.score('뗀 진드기 0');api.onEnd(()=>stop.forEach(f=>f()))}
