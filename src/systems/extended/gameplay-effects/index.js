// ───────── 놀이 화면 꾸미기: 돌아오는 결과 · 우체부 · 소포 · 고비 · 예감
const HINT=[['◈','돈'],['♧','몸'],['◇','사람'],['✿','내일']];
function hintFor(v){const ds=v.risk?[v.risk.ok.d,v.risk.fail.d]:[v.d];const out=[];for(let j=0;j<4;j++){const vals=ds.map(d=>d[j]);const big=vals.some(x=>Math.abs(x)>=5);if(!big)continue;let dir;if(v.risk&&Math.sign(vals[0])!==Math.sign(vals[1]))dir='?';else{const m=vals.reduce((a,b)=>a+b,0)/vals.length;dir=m>0?'▲':'▼'}
  out.push(__LR_TEMPLATE__("src/systems/extended/gameplay-effects/gameplay-effects-01.html"))}
 return __LR_TEMPLATE__("src/systems/extended/gameplay-effects/gameplay-effects-02.html")}
let typeTimer=0;
function typewrite(el){clearInterval(typeTimer);if(!el||SET.speed==='now')return;const full=el.textContent;let n=0;const per=SET.speed==='fast'?3:1;el.textContent='';el.classList.add('typing');
 const fin=()=>{clearInterval(typeTimer);el.textContent=full;el.classList.remove('typing');el.removeEventListener('click',fin)};el.addEventListener('click',fin);
 typeTimer=setInterval(()=>{n+=per;el.textContent=full.slice(0,n);if(n>=full.length)fin()},28)}
function decoratePlay(){const ev=RUN[step];if(!ev)return;const dlg=$('.dialogue',root);if(!dlg)return;const copy=$('.story-copy',dlg);
 typewrite(copy);
 if(lastNote&&!$('.feedback',root))$('.hud',root)?.insertAdjacentHTML('afterend',__LR_TEMPLATE__("src/systems/extended/gameplay-effects/gameplay-effects-03.html"));
 const extra=[];
 if(step===0&&RS.letters.length)for(const L of RS.letters)extra.push(__LR_TEMPLATE__("src/systems/extended/gameplay-effects/gameplay-effects-04.html"));
 for(const x of ev.echo||[])if(flags[x.if])extra.push(__LR_TEMPLATE__("src/systems/extended/gameplay-effects/gameplay-effects-05.html"));
 if(ev.yun)extra.push(__LR_TEMPLATE__("src/systems/extended/gameplay-effects/gameplay-effects-06.html"));
 if(extra.length)copy.insertAdjacentHTML('afterend',extra.join(''));
 if(ev.crisis){dlg.classList.add('is-crisis');$('h2',dlg)?.insertAdjacentHTML('beforebegin','<span class="crisis-tag">고비</span>')}
 $$('.choice',dlg).forEach((b,i)=>{const c=ev.c[i],v=choiceView(c,flags);const imp=$('.impact',b);if(imp&&SET.hint!=='icon')imp.outerHTML=hintFor(v);const lab=$('.clabel',b);if(c.bond)lab.insertAdjacentHTML('beforeend','<small class="ctag yun">우체부와 함께</small>');if(c.rest&&RS.rest>=1&&!RS.restDone)lab.insertAdjacentHTML('beforeend','<small class="ctag rest">쉼</small>')});
 const h=$$('.hint',dlg).find(x=>!x.classList.contains('impact'));if(h)h.textContent='A B C 또는 1 2 3으로 고른다 · ▲ 오를 듯 ▼ 줄 듯 ? 알 수 없음';
 const hud=$('.hud',root);if(hud&&!$('.hud-tools',hud))hud.insertAdjacentHTML('beforeend','<div class="hud-tools"><button type="button" onclick="lr17.backlog()">지난 이야기 L</button></div>');
 if(ev.crisis&&!RS['crisis'+step]){RS['crisis'+step]=1;sfx('crisis');if(!document.body.classList.contains('motion-off')){root.classList.add('shake');setTimeout(()=>root.classList.remove('shake'),700)}}
 // 손으로 하는 순간
 const W=WORK[SID];if(W&&W.ev===ev.id&&!RS.work[ev.id]&&SET.mini&&!MG.active){setTimeout(()=>{if(view!=='play'||RUN[step]!==ev||MG.active||RS.work[ev.id]||$('.lr-menu')||$('.cinematic-overlay'))return;RS.work[ev.id]=1;openMini(W,false,(ratio,reward)=>{bump(W.idx,reward,`${W.title}`);const ws=workSet();if(!ws.includes(SID)){ws.push(SID);LS.set('lr17-work',ws)}ach('work_first');if(ratio>=.999)ach('work_perfect');if(ws.length>=10)ach('work_10');saveRun();play()})},350)}
 saveRun()}

