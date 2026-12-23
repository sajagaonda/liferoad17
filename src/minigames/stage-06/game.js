import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function pour(sp,api){const N=5;let n=0,lv=0,hold=false,tank=1,target=.7,score=0,lock=false;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-06/game.html");
  const w=$('.mg-water',api.stage),line=$('.mg-line',api.stage),tk=$('.mg-tank b',api.stage),btn=$('.mg-main',api.stage);
  function next(){if(n>=N||tank<=.02){api.finish(score/N);return}lv=0;target=.45+Math.random()*.4;line.style.bottom=target*100+'%';lock=false;n++;api.score(`${n} / ${N} 그릇 · 남은 물 ${Math.round(tank*100)}`)}
  const down=e=>{e?.preventDefault?.();if(!lock)hold=true},up=()=>{if(!hold)return;hold=false;lock=true;const err=Math.abs(lv-target);const s=err<.04?1:err<.1?.6:err<.18?.3:0;score+=s;s>=.6?api.good():api.bad();setTimeout(next,450)};
  btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointerleave',up);
  stop.push(keyOn(e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();down()}}));const ku=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();up()}};document.addEventListener('keyup',ku);stop.push(()=>document.removeEventListener('keyup',ku));
  stop.push(loop(dt=>{if(hold&&tank>0){const d=dt*(api.easy?.32:.42);lv=Math.min(1,lv+d);tank=Math.max(0,tank-d*.32)}w.style.height=lv*100+'%';tk.style.width=tank*100+'%'}));
  api.pad({aDown:down,aUp:up});api.onEnd(()=>stop.forEach(f=>f()));next()}
