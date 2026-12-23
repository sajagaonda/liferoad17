import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../../common/helpers.js';
export function breath(sp,api){const N=4;let n=0,good=0,hold=false,v=0;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/rest/breath/game.html");
  const ring=$('.mg-circle i',api.stage),lab=$('.mg-circle span',api.stage),dots=$$('.mg-dots i',api.stage),c=$('.mg-circle',api.stage);
  stop.push(loop(dt=>{v=hold?Math.min(1.25,v+dt/3):Math.max(0,v-dt/1.6);ring.style.transform=`scale(${.3+v*.7})`;ring.classList.toggle('full',v>=.92&&v<=1.12);lab.textContent=hold?(v>=.92?'놓는다':'들이쉰다'):(n>=N?'':'누른다')}));
  const down=e=>{e?.preventDefault?.();if(n<N)hold=true},up=()=>{if(!hold)return;hold=false;const ok=v>=.92&&v<=1.12;if(ok){good++;api.rest()}dots[n].className=ok?'on':'off';n++;api.score(`숨 ${n} / ${N}`);if(n>=N)setTimeout(()=>api.finish(good/N),700)};
  c.addEventListener('pointerdown',down);c.addEventListener('pointerup',up);c.addEventListener('pointerleave',up);
  stop.push(keyOn(e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();down()}}));const ku=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();up()}};document.addEventListener('keyup',ku);stop.push(()=>document.removeEventListener('keyup',ku));
  api.pad({aDown:down,aUp:up});api.score(`숨 0 / ${N}`);api.onEnd(()=>stop.forEach(f=>f()))}
