import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function sort(sp,api){const N=12,T=api.easy?3:2.2;let i=0,ok=0,cur=null,t0=0;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-02/game.html");
  const item=$('.mg-card-item',api.stage),bar=timebar(api.stage);
  function next(){if(i>=N){api.finish(ok/N);return}cur=Math.random()<.55?['g',pick(sp.good)]:['b',pick(sp.bad)];item.textContent=cur[1];item.className='mg-card-item in';t0=performance.now();i++;api.score(`${i} / ${N} · 바로 고른 것 ${ok}`)}
  function answer(side){if(!cur)return;const right=(side==='l')===(cur[0]==='g');if(right){ok++;api.good()}else api.bad();item.classList.add(right?'yes':'no',side==='l'?'go-l':'go-r');cur=null;setTimeout(next,280)}
  $('.mg-l',api.stage).onclick=()=>answer('l');$('.mg-r',api.stage).onclick=()=>answer('r');
  stop.push(keyOn(e=>{if(e.key==='ArrowLeft'){e.preventDefault();answer('l')}if(e.key==='ArrowRight'){e.preventDefault();answer('r')}}));
  stop.push(loop(()=>{if(!cur)return;const p=(performance.now()-t0)/1000/T;bar(1-p);if(p>=1){api.bad();item.classList.add('no');cur=null;setTimeout(next,280)}}));
  api.pad({left:()=>answer('l'),right:()=>answer('r')});api.onEnd(()=>stop.forEach(f=>f()));next()}
