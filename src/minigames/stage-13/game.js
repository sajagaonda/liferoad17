import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function hold(sp,api){const T=api.easy?22:18;let y=.3,vy=0,hold=false,zc=.5,zt=.5,el=0,good=0;const zh=api.easy?.26:.2;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-13/game.html");
  const z=$('.mg-zone',api.stage),m=$('.mg-mark',api.stage),btn=$('.mg-main',api.stage),bar=timebar(api.stage);
  const down=e=>{e?.preventDefault?.();hold=true},up=()=>{hold=false};
  btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointerleave',up);
  stop.push(keyOn(e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();hold=true}}));const ku=e=>{if(e.key===' '||e.key==='Enter')hold=false};document.addEventListener('keyup',ku);stop.push(()=>document.removeEventListener('keyup',ku));
  stop.push(loop(dt=>{el+=dt;if(Math.random()<dt*.6)zt=zh/2+Math.random()*(1-zh);zc+=(zt-zc)*dt*1.2;vy+=(hold?1.4:-1.2)*dt;vy*=.96;y=Math.max(0,Math.min(1,y+vy*dt));if(y<=0||y>=1)vy=0;const inz=Math.abs(y-zc)<zh/2;if(inz)good+=dt;z.style.bottom=(zc-zh/2)*100+'%';z.style.height=zh*100+'%';m.style.bottom=y*100+'%';m.classList.toggle('on',inz);bar(1-el/T);api.score(`알맞은 온도 ${Math.round(good)}초`);if(el>=T)api.finish(Math.min(1,good/(T*.75)))}));
  api.pad({aDown:down,aUp:up});api.onEnd(()=>stop.forEach(f=>f()))}
