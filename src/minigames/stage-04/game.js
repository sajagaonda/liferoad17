import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function timing(sp,api){const R=5;let r=0,ok=0,pos=0,dir=1,zone=[0,0],speed=0,lock=false;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-04/game.html");
  const zEl=$('.mg-zone',api.stage),nEl=$('.mg-needle',api.stage),dots=$$('.mg-dots i',api.stage);
  function round(){if(r>=R){api.finish(ok/R);return}const w=(api.easy?24:18)-r*2;const a=8+Math.random()*(84-w);zone=[a,a+w];zEl.style.left=a+'%';zEl.style.width=w+'%';speed=(api.easy?.55:.75)+r*.12;lock=false;api.score(`${r+1} / ${R} · 잘 당긴 줄 ${ok}`)}
  function press(){if(lock||r>=R)return;lock=true;const g=pos>=zone[0]&&pos<=zone[1];g?(ok++,api.good()):api.bad();dots[r].className=g?'on':'off';r++;setTimeout(round,420)}
  stop.push(loop(dt=>{if(lock)return;pos+=dir*speed*dt*100;if(pos>100){pos=100;dir=-1}if(pos<0){pos=0;dir=1}nEl.style.left=pos+'%'}));
  $('.mg-main',api.stage).onclick=press;stop.push(keyOn(e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();press()}}));api.pad({a:press});api.onEnd(()=>stop.forEach(f=>f()));round()}
