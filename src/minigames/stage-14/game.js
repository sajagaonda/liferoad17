import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function catchGame(sp,api){const L=5,T=api.easy?24:20;let lane=2,el=0,drops=[],spawn=0,got=0,miss=0,fish=0;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-14/game.html");
  const sea=$('.mg-sea',api.stage),lanes=$$('.mg-lanes button',api.stage),bar=timebar(api.stage);
  const setLane=k=>{lane=Math.max(0,Math.min(L-1,k));lanes.forEach((b,j)=>{b.classList.toggle('net',j===lane);b.textContent=j===lane?'그물':''})};setLane(2);
  lanes.forEach(b=>b.onclick=()=>setLane(+b.dataset.k));stop.push(keyOn(e=>{if(e.key==='ArrowLeft'){e.preventDefault();setLane(lane-1)}if(e.key==='ArrowRight'){e.preventDefault();setLane(lane+1)}}));
  stop.push(loop(dt=>{el+=dt;spawn+=dt;if(spawn>(api.easy?.95:.75)&&el<T-1.5){spawn=0;const bad=Math.random()<.62;const d={lane:Math.floor(Math.random()*L),y:0,bad,el:document.createElement('span')};d.el.className='mg-drop '+(bad?'trash':'fish');d.el.textContent=pick(bad?sp.bad:sp.good);d.el.style.left=(d.lane+.5)/L*100+'%';sea.append(d.el);drops.push(d)}
   for(const d of drops){d.y+=dt*(api.easy?.32:.42);d.el.style.top=d.y*100+'%';if(d.y>=.9&&!d.done){d.done=true;if(d.lane===lane){if(d.bad){got++;api.good()}else{fish++;api.bad()}d.el.classList.add(d.bad?'yes':'no')}else if(d.bad)miss++;setTimeout(()=>d.el.remove(),200)}}
   drops=drops.filter(d=>!d.done||d.y<1);bar(1-el/T);api.score(`건진 쓰레기 ${got} · 걸린 물고기 ${fish}`);if(el>=T){const tot=got+miss;api.finish(tot?Math.max(0,(got-fish)/tot):0)}}));
  api.pad({left:()=>setLane(lane-1),right:()=>setLane(lane+1)});api.onEnd(()=>stop.forEach(f=>f()))}
