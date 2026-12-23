import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function gauges(sp,api){const T=api.easy?24:20;let v=sp.items.map(()=>.7+Math.random()*.3),rate=sp.items.map(()=>.05+Math.random()*.06),good=0,el=0;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-05/game.html");
  const btns=$$('.mg-gauges button',api.stage),fills=btns.map(b=>$('b',b)),bar=timebar(api.stage);
  const fill=k=>{v[k]=Math.min(1,v[k]+.42);api.tick();btns[k].classList.add('lit');setTimeout(()=>btns[k].classList.remove('lit'),150)};
  btns.forEach(b=>b.onclick=()=>fill(+b.dataset.k));stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=sp.items.length){e.preventDefault();fill(d-1)}}));
  stop.push(loop(dt=>{el+=dt;v=v.map((x,k)=>Math.max(0,x-rate[k]*dt*(1+el/T)));const allUp=v.every(x=>x>.06);if(allUp)good+=dt;fills.forEach((f,k)=>{f.style.width=v[k]*100+'%';btns[k].classList.toggle('empty',v[k]<=.06)});bar(1-el/T);api.score(`버틴 시간 ${Math.round(good)}초 / ${T}초`);if(el>=T)api.finish(good/T)}));
  api.onEnd(()=>stop.forEach(f=>f()))}
