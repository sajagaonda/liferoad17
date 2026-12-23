const {WORK,REST,KIT,RESTKIT}=window.LRMG;
const MG={active:null};
function lowestIdx(){let k=0;stats.forEach((v,i)=>{if(v<stats[k])k=i});return k}
function bump(idx,n,why){if(!n)return;const old=[...stats];stats=clampStats(stats,[0,1,2,3].map(j=>j===idx?n:0));deltas=stats.map((x,j)=>x-old[j]);const nz=fmtDelta(old,stats,true);if(nz){RS.bonus.push(why+' · '+nz);history.push(['↳',why,nz]);lastNote=(lastNote?lastNote+' · ':'')+why+' · '+nz}}
function openMini(spec,isRest,done){
 const box=document.createElement('div');box.className='mg-overlay'+(isRest?' mg-rest':'');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',spec.title);
 box.innerHTML=__LR_TEMPLATE__("src/systems/extended/minigame-modal/minigame-modal-01.html");
 document.body.append(box);root.inert=true;MG.active=box;const stage=$('.mg-stage',box),scoreEl=$('.mg-score',box);let finished=false,cleanup=()=>{};
 function finish(ratio){if(finished)return;finished=true;cleanup();ratio=Math.max(0,Math.min(1,ratio||0));const card=$('.mg-card',box);
  let reward;if(isRest){const n=3+Math.round(ratio*5);reward=n;}else reward=ratio>=.999?5:Math.round(ratio*4);
  card.insertAdjacentHTML('beforeend',__LR_TEMPLATE__("src/systems/extended/minigame-modal/minigame-modal-02.html"));
  $('.mg-skip',box).hidden=true;const ok=$('.mg-ok',box);ok.focus();ok.onclick=()=>{box.remove();root.inert=false;MG.active=null;done(ratio,reward)}}
 $('.mg-skip',box).onclick=()=>finish(isRest?.4:0);
 const api={stage,score:t=>{scoreEl.textContent=t},finish,onEnd:f=>{cleanup=f},easy:SET.easy,good:()=>sfx('good'),bad:()=>sfx('bad'),tick:()=>sfx('tick'),rest:()=>sfx('rest'),pad:o=>{MG.pad=o}};
 (isRest?RESTKIT:KIT)[spec.kind](spec,api);
 MG.pad=MG.pad||null;setTimeout(()=>($('.mg-stage button',box)||$('.mg-skip',box))?.focus(),50);
}
