import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function tray(sp,api){const N=6,T=api.easy?11:8;let n=0,ok=0,want=[],put=[],t0=0;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-01/game.html");
  const ask=$('.mg-ask',api.stage),plate=$('.mg-plate',api.stage),bar=timebar(api.stage);
  function next(){if(n>=N){api.finish(ok/N);return}want=shuffle(sp.items.map((_,k)=>k)).slice(0,2+Math.floor(Math.random()*2));put=[];ask.innerHTML=__LR_TEMPLATE__("src/minigames/stage-01/game-02.html");plate.innerHTML='';t0=performance.now();n++;api.score(`${n} / ${N} 상 · 차린 상 ${ok}`)}
  function add(k){if(!want.length)return;if(!want.includes(k)||put.includes(k)){api.bad();plate.classList.add('mg-no');setTimeout(()=>plate.classList.remove('mg-no'),250);return}put.push(k);plate.insertAdjacentHTML('beforeend',tag(sp.items[k]));api.good();if(put.length===want.length){ok++;want=[];setTimeout(next,450)}}
  $$('.mg-shelf button',api.stage).forEach(b=>b.onclick=()=>add(+b.dataset.k));
  stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=sp.items.length){e.preventDefault();add(d-1)}}));
  stop.push(loop(()=>{if(!want.length)return;const p=(performance.now()-t0)/1000/T;bar(1-p);if(p>=1){api.bad();want=[];setTimeout(next,350)}}));
  api.onEnd(()=>stop.forEach(f=>f()));next()}
