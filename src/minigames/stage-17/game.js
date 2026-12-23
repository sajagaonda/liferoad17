import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function trace(sp,api){const T=api.easy?20:16;let el=0,y=.5,vy=0,hold=false,on=0,tot=0;const pts=[];const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-17/game.html");
  const cv=$('canvas',api.stage),c=cv.getContext('2d'),btn=$('.mg-main',api.stage),bar=timebar(api.stage);const ph=Math.random()*6;
  const seam=x=>.5+.28*Math.sin(x*2.1+ph)+.1*Math.sin(x*5.3+ph*2);
  const down=e=>{e?.preventDefault?.();hold=true},up=()=>{hold=false};btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointerleave',up);
  stop.push(keyOn(e=>{if(e.key===' '||e.key==='Enter'||e.key==='ArrowUp'){e.preventDefault();hold=true}}));const ku=e=>{if(e.key===' '||e.key==='Enter'||e.key==='ArrowUp')hold=false};document.addEventListener('keyup',ku);stop.push(()=>document.removeEventListener('keyup',ku));
  const ink=getComputedStyle(document.documentElement).getPropertyValue('--stage')||'#a33';
  stop.push(loop(dt=>{el+=dt;const x=el*.9;vy+=(hold?-1.5:1.3)*dt;vy*=.95;y=Math.max(.05,Math.min(.95,y+vy*dt));const d=Math.abs(y-seam(x));tot+=dt;if(d<.07)on+=dt;pts.push([x,y,d<.07]);if(pts.length>400)pts.shift();
   c.clearRect(0,0,520,200);c.setLineDash([6,5]);c.strokeStyle='#8e9bab';c.lineWidth=1.5;c.beginPath();for(let i=0;i<=520;i+=4){const xx=x-2.6+i/520*3.6;const yy=seam(xx)*200;i?c.lineTo(i,yy):c.moveTo(i,yy)}c.stroke();c.setLineDash([]);
   c.lineWidth=2.4;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];const xa=(a[0]-x+2.6)/3.6*520,xb=(b[0]-x+2.6)/3.6*520;if(xb<0)continue;c.strokeStyle=b[2]?'#e4c18b':'#5d6b7c';c.beginPath();c.moveTo(xa,a[1]*200);c.lineTo(xb,b[1]*200);c.stroke()}
   const nx=2.6/3.6*520;c.fillStyle='#f5eddf';c.fillRect(nx-1.5,y*200-14,3,14);c.beginPath();c.arc(nx,y*200,3.5,0,7);c.fill();
   bar(1-el/T);api.score(`실선 위 ${Math.round(on/Math.max(.01,tot)*100)}%`);if(el>=T)api.finish(Math.min(1,on/tot/.8))}));
  api.pad({aDown:down,aUp:up});api.onEnd(()=>stop.forEach(f=>f()))}
