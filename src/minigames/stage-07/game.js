import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function align(sp,api){const T=api.easy?22:18;let ang=0,wind=40,el=0,good=0,turn=0,nextShift=2;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-07/game.html");
  const wg=$('.wind',api.stage),rg=$('.rotor',api.stage),bar=timebar(api.stage);
  const hold=(d)=>()=>{turn=d},rel=()=>{turn=0};
  for(const [c,d] of [['.mg-l',-1],['.mg-r',1]]){const b=$(c,api.stage);b.addEventListener('pointerdown',hold(d));b.addEventListener('pointerup',rel);b.addEventListener('pointerleave',rel)}
  stop.push(keyOn(e=>{if(e.key==='ArrowLeft'){e.preventDefault();turn=-1}if(e.key==='ArrowRight'){e.preventDefault();turn=1}}));const ku=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')turn=0};document.addEventListener('keyup',ku);stop.push(()=>document.removeEventListener('keyup',ku));
  stop.push(loop(dt=>{el+=dt;if(el>nextShift){nextShift=el+1.6+Math.random()*2.2;wind+=(Math.random()<.5?-1:1)*(40+Math.random()*70)}ang+=turn*dt*(api.easy?110:140);const diff=Math.abs(((ang-wind)%360+540)%360-180);if(diff<18)good+=dt;wg.setAttribute('transform',`rotate(${wind})`);rg.setAttribute('transform',`rotate(${ang})`);rg.classList.toggle('on',diff<18);bar(1-el/T);api.score(`바람을 받은 시간 ${Math.round(good)}초`);if(el>=T)api.finish(Math.min(1,good/(T*.7)))}));
  api.pad({left:()=>{turn=-1;setTimeout(rel,180)},right:()=>{turn=1;setTimeout(rel,180)}});api.onEnd(()=>stop.forEach(f=>f()))}
