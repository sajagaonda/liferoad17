import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function bins(sp,api){const N=12,T=api.easy?4:3;let i=0,ok=0,cur=null,t0=0;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-12/game.html");
  const item=$('.mg-card-item',api.stage),bar=timebar(api.stage);
  function next(){if(i>=N){api.finish(ok/N);return}cur=pick(sp.items);item.textContent=cur[0];item.className='mg-card-item in';t0=performance.now();i++;api.score(`${i} / ${N} · 바로 넣은 것 ${ok}`)}
  function put(k){if(!cur)return;const r=cur[1]===k;r?(ok++,api.good()):api.bad();item.classList.add(r?'yes':'no');cur=null;setTimeout(next,280)}
  $$('.mg-shelf button',api.stage).forEach(b=>b.onclick=()=>put(+b.dataset.k));stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=4){e.preventDefault();put(d-1)}}));
  stop.push(loop(()=>{if(!cur)return;const p=(performance.now()-t0)/1000/T;bar(1-p);if(p>=1){api.bad();item.classList.add('no');cur=null;setTimeout(next,280)}}));api.onEnd(()=>stop.forEach(f=>f()));next()}
