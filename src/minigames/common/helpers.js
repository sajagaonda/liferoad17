export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const pick=a=>a[Math.floor(Math.random()*a.length)];
export const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
export const keyOn=(f)=>{document.addEventListener('keydown',f);return ()=>document.removeEventListener('keydown',f)};
export const tag=(t,cls='')=>`<span class="mg-tag ${cls}">${esc(t)}</span>`;
// 공통 도구: 시간 막대
export function timebar(stage){stage.insertAdjacentHTML('beforeend','<div class="mg-time"><i></i></div>');const i=$('.mg-time i',stage);return p=>{i.style.width=Math.max(0,Math.min(100,p*100))+'%'}}
export function loop(f){let raf=0,last=0,on=true;const g=t=>{if(!on)return;const dt=last?Math.min(.05,(t-last)/1000):0;last=t;f(dt,t);raf=requestAnimationFrame(g)};raf=requestAnimationFrame(g);return ()=>{on=false;cancelAnimationFrame(raf)}}
