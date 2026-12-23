import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function maze(sp,api){const S=7;const grid=Array.from({length:S*S},()=>0);const goal=S-1,startAt=S*(S-1);let walls;
  const nb0=k=>[k-S,k+S,k%S?k-1:-1,(k+1)%S?k+1:-1].filter(x=>x>=0&&x<S*S);
  const reach=()=>{const seen=new Set([startAt]),q=[startAt];while(q.length){const k=q.shift();if(k===goal)return true;for(const n of nb0(k))if(!walls.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}return false};
  do{walls=new Set();for(let k=0;k<11;k++)walls.add(1+Math.floor(Math.random()*(S*S-2)));[S*S-1,0,1,S,goal,startAt,goal+S,startAt-S,startAt+1,goal-1].forEach(k=>walls.delete(k))}while(!reach());
  let me=startAt,water=new Set([S*S-1]),el=0,spread=0,over=false;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-11/game.html");
  const cells=$$('.mg-maze button',api.stage);
  const nb=k=>[k-S,k+S,k%S?k-1:-1,(k+1)%S?k+1:-1].filter(x=>x>=0&&x<S*S);
  function draw(){cells.forEach((c,k)=>{c.className=walls.has(k)?'wall':water.has(k)?'water':'';c.textContent=k===goal?'대피소':k===me?'나':''});cells[me].classList.add('me');cells[goal].classList.add('goal')}
  function go(k){if(over||!nb(me).includes(k)||walls.has(k)||water.has(k))return;me=k;api.tick();draw();if(me===goal){over=true;api.good();api.finish(Math.max(.35,1-el/30))}}
  cells.forEach(c=>c.onclick=()=>go(+c.dataset.k));
  stop.push(keyOn(e=>{const m={ArrowUp:-S,ArrowDown:S,ArrowLeft:-1,ArrowRight:1}[e.key];if(m){e.preventDefault();const k=me+m;if(m===-1&&me%S===0||m===1&&(me+1)%S===0)return;go(k)}}));
  stop.push(loop(dt=>{if(over)return;el+=dt;spread+=dt;if(spread>(api.easy?2.4:1.7)){spread=0;const add=[];for(const w of water)for(const k of nb(w))if(!walls.has(k)&&k!==goal&&!water.has(k)&&Math.random()<.55)add.push(k);add.forEach(k=>water.add(k));draw();if(water.has(me)){over=true;api.bad();api.finish(.1)}}api.score(`걸린 시간 ${Math.round(el)}초`)}));
  api.pad({up:()=>go(me-S),down:()=>go(me+S),left:()=>me%S&&go(me-1),right:()=>(me+1)%S&&go(me+1)});draw();api.onEnd(()=>stop.forEach(f=>f()))}
