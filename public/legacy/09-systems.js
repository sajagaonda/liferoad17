// LifeRoad17 v0.14 — 돌아오는 결과 · 우체부 · 별자리 편지 · 예감 · 쉼표/일 미니게임 · 고비 · 숨은 결말 · 갈림길 지도 · 도전 과제 · 저장/설정/지난 이야기/패드
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

// ───────── 설정
const SET_KEY='lr17-settings';
const SET=Object.assign({text:'m',speed:'fast',hint:'dir',mini:true,easy:false,full:false},LS.get(SET_KEY,{}));
function saveSet(){LS.set(SET_KEY,SET);applySet()}
function applySet(){document.body.dataset.text=SET.text;document.body.classList.toggle('hint-num',SET.hint==='num')}

// ───────── 이번 판 기록(갈림길·쉼·미니게임)
let RS=newRS();
function newRS(){return {path:[],rest:0,restDone:false,work:{},bonus:[],letters:[],seed:0,calls:0}}
function countedRng(seed,skip=0){const r=lrRng(seed);let n=0;const f=()=>{n++;RS.calls=n;return r()};for(let i=0;i<skip;i++)f();return f}

// ───────── 오래 남는 기록
const ACH=[
 ['first_end','첫 번째 삶','한 사람의 이야기를 끝까지 살아 보았습니다.'],
 ['first_hope','첫 희망의 별','처음으로 희망의 별을 되찾았습니다.'],
 ['hope_5','다섯 개의 별','희망의 별 다섯 개를 되찾았습니다.'],
 ['hope_17','열일곱 개의 별','모든 별을 되찾았습니다.'],
 ['broken_1','멈춘 길에서','멈춘 길의 결말을 처음 보았습니다. 그것도 누군가의 현실입니다.'],
 ['secret_1','숨은 결말','희망 너머의 결말을 처음 찾았습니다.'],
 ['secret_5','함께 여는 문','숨은 결말 다섯 개를 찾았습니다.'],
 ['all_ends','한 사람의 네 갈래','한 사람의 네 가지 결말을 모두 보았습니다.'],
 ['rest_found','숨어 있던 쉼표','쉼을 고른 끝에 숨은 쉼표를 찾았습니다.'],
 ['rest_5','쉬어 가는 법','다섯 사람의 삶에서 쉼표를 찾았습니다.'],
 ['work_first','손끝으로','미니게임을 처음 해 보았습니다.'],
 ['work_perfect','손끝의 달인','미니게임에서 만점을 받았습니다.'],
 ['work_10','열 가지 일','열 사람의 일을 손으로 해 보았습니다.'],
 ['crisis_ok','고비를 넘다','고비에서 불확실한 길이 열렸습니다.'],
 ['bond_1','우체부와의 첫 인사','우체부와 처음 이야기를 나누었습니다.'],
 ['bond_5','우체부의 단골','다섯 사람의 삶에서 우체부와 인연을 맺었습니다.'],
 ['bond_17','우체부의 수첩','열일곱 사람 모두의 이야기가 우체부의 수첩에 적혔습니다.'],
 ['letter_1','첫 소포','다른 삶으로 첫 소포를 보냈습니다.'],
 ['letter_17','이어진 별자리','열일곱 개의 소포가 모두 오갔습니다.'],
 ['explore_half','갈림길 탐험가','한 사람의 갈림길 절반 이상을 걸어 보았습니다.']];
function achGot(){return LS.get('lr17-ach',{})}
function ach(id){const g=achGot();if(g[id])return;g[id]=Date.now();LS.set('lr17-ach',g);const a=ACH.find(x=>x[0]===id);if(a)toast('도전 과제 달성',a[1]);try{window.lr17Steam?.activate?.(id)}catch(e){}}
function endsSeen(id){return LS.get('lr17-ends-'+id,[])}
function addEnd(id,k){const a=endsSeen(id);if(!a.includes(k)){a.push(k);LS.set('lr17-ends-'+id,a)}}
function bondSet(){return LS.get('lr17-bond',[])}
function lettersSent(){return LS.get('lr17-letters',[])}
function restSet(){return LS.get('lr17-rest',[])}
function workSet(){return LS.get('lr17-work',[])}
function explored(id){return LS.get('lr17-explore-'+id,[])}
function stageChoiceTotal(st){return new Set(st.slots.flat()).size*3}

// ───────── 알림
function toast(kicker,text){const n=document.createElement('div');n.className='lr-toast';n.setAttribute('role','status');n.innerHTML=`<small>${esc(kicker)}</small><span>${esc(text)}</span>`;document.body.append(n);setTimeout(()=>n.classList.add('out'),3200);setTimeout(()=>n.remove(),3800)}
function sfx(kind){try{if(typeof ctx==='undefined'||!ctx||ctx.state!=='running'||!cfg.on)return;const t=ctx.currentTime+.01;const T=(n,d,a,w,k)=>tone(n,t+d,fx,a,w,k);
 if(kind==='good'){T(76,0,.05,.35,'marimba');T(83,.07,.04,.4,'marimba')}else if(kind==='bad'){T(50,0,.05,.4,'pluck')}else if(kind==='tick'){T(88,0,.02,.12,'pluck')}
 else if(kind==='crisis'){T(38,0,.07,2.4,'pad');T(45,.25,.05,2,'pad');T(57,.5,.03,1.2,'bell')}else if(kind==='secret'){[60,64,67,71,74,79].forEach((n,i)=>T(n,i*.12,.05,2.2,'bell'))}
 else if(kind==='rest'){[67,71,74,79].forEach((n,i)=>T(n,i*.22,.045,2.6,'bell'));T(43,0,.04,3,'padsine')}else if(kind==='letter'){T(79,0,.04,.6,'bell');T(84,.12,.04,.8,'bell')}}catch(e){}}

// ───────── 미니게임 틀 (놀이 자체는 minigames.js)
const {WORK,REST,KIT,RESTKIT}=window.LRMG;
const MG={active:null};
function lowestIdx(){let k=0;stats.forEach((v,i)=>{if(v<stats[k])k=i});return k}
function bump(idx,n,why){if(!n)return;const old=[...stats];stats=clampStats(stats,[0,1,2,3].map(j=>j===idx?n:0));deltas=stats.map((x,j)=>x-old[j]);const nz=fmtDelta(old,stats,true);if(nz){RS.bonus.push(why+' · '+nz);history.push(['↳',why,nz]);lastNote=(lastNote?lastNote+' · ':'')+why+' · '+nz}}
function openMini(spec,isRest,done){
 const box=document.createElement('div');box.className='mg-overlay'+(isRest?' mg-rest':'');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',spec.title);
 box.innerHTML=`<div class="mg-card"><p class="mg-kicker">${isRest?'쉼표':'손으로 하는 일'} <span>${esc(isRest?labels[1]:labels[spec.idx]||'')}</span></p><h2>${esc(spec.title)}</h2><p class="mg-how">${esc(spec.how)}</p><div class="mg-stage"></div><div class="mg-foot"><span class="mg-score" aria-live="polite"></span><button class="mg-skip" type="button">${isRest?'그냥 쉰다':'건너뛴다'}</button></div></div>`;
 document.body.append(box);root.inert=true;MG.active=box;const stage=$('.mg-stage',box),scoreEl=$('.mg-score',box);let finished=false,cleanup=()=>{};
 function finish(ratio){if(finished)return;finished=true;cleanup();ratio=Math.max(0,Math.min(1,ratio||0));const card=$('.mg-card',box);
  let reward;if(isRest){const n=3+Math.round(ratio*5);reward=n;}else reward=ratio>=.999?5:Math.round(ratio*4);
  card.insertAdjacentHTML('beforeend',`<div class="mg-result"><p>${isRest?(ratio>=.6?'숨이 고르다. 어깨가 조금 내려간다.':'숨이 자꾸 짧다. 그래도 잠시 멈췄다.'):ratio>=.999?'손이 먼저 안다.':ratio>=.6?'손이 크게 헛돌지 않았다.':ratio>0?'몇 번은 손이 늦었다.':'오늘은 손이 따라 주지 않았다.'}</p><span>${isRest?esc(labels[1])+' +'+reward:reward?esc(labels[spec.idx])+' +'+reward:'변화 없음'}</span><button class="mg-ok" type="button">계속</button></div>`);
  $('.mg-skip',box).hidden=true;const ok=$('.mg-ok',box);ok.focus();ok.onclick=()=>{box.remove();root.inert=false;MG.active=null;done(ratio,reward)}}
 $('.mg-skip',box).onclick=()=>finish(isRest?.4:0);
 const api={stage,score:t=>{scoreEl.textContent=t},finish,onEnd:f=>{cleanup=f},easy:SET.easy,good:()=>sfx('good'),bad:()=>sfx('bad'),tick:()=>sfx('tick'),rest:()=>sfx('rest'),pad:o=>{MG.pad=o}};
 (isRest?RESTKIT:KIT)[spec.kind](spec,api);
 MG.pad=MG.pad||null;setTimeout(()=>($('.mg-stage button',box)||$('.mg-skip',box))?.focus(),50);
}
// ───────── 놀이 화면 꾸미기: 돌아오는 결과 · 우체부 · 소포 · 고비 · 예감
const HINT=[['◈','돈'],['♧','몸'],['◇','사람'],['✿','내일']];
function hintFor(v){const ds=v.risk?[v.risk.ok.d,v.risk.fail.d]:[v.d];const out=[];for(let j=0;j<4;j++){const vals=ds.map(d=>d[j]);const big=vals.some(x=>Math.abs(x)>=5);if(!big)continue;let dir;if(v.risk&&Math.sign(vals[0])!==Math.sign(vals[1]))dir='?';else{const m=vals.reduce((a,b)=>a+b,0)/vals.length;dir=m>0?'▲':'▼'}
  out.push(`<i class="h-${dir==='▲'?'up':dir==='▼'?'down':'q'}" style="color:${SCOL[j]}" title="${esc(labels[j])}">${ICONS[j]} ${esc(labels[j])} ${dir}${SET.hint==='num'&&!v.risk?' '+(vals[0]>0?'+':'')+vals[0]:''}</i>`)}
 return `<span class="impact foresee" aria-label="${out.length?'예감: '+out.map(x=>x.replace(/<[^>]+>/g,'')).join(', '):'큰 변화 없음'}">${out.join('')}</span>`}
let typeTimer=0;
function typewrite(el){clearInterval(typeTimer);if(!el||SET.speed==='now')return;const full=el.textContent;let n=0;const per=SET.speed==='fast'?3:1;el.textContent='';el.classList.add('typing');
 const fin=()=>{clearInterval(typeTimer);el.textContent=full;el.classList.remove('typing');el.removeEventListener('click',fin)};el.addEventListener('click',fin);
 typeTimer=setInterval(()=>{n+=per;el.textContent=full.slice(0,n);if(n>=full.length)fin()},28)}
function decoratePlay(){const ev=RUN[step];if(!ev)return;const dlg=$('.dialogue',root);if(!dlg)return;const copy=$('.story-copy',dlg);
 typewrite(copy);
 if(lastNote&&!$('.feedback',root))$('.hud',root)?.insertAdjacentHTML('afterend',`<div class="feedback" role="status"><span class="enter-note">✧ ${esc(lastNote)}</span></div>`);
 const extra=[];
 if(step===0&&RS.letters.length)for(const L of RS.letters)extra.push(`<div class="letter-card"><b>소포 · ${esc(names[L.from-1]==='피해자'?'한 사람':names[L.from-1])}에게서</b><p>${esc(L.text)}</p><small>${esc(L.item)} · ${esc(L.gain)}</small></div>`);
 for(const x of ev.echo||[])if(flags[x.if])extra.push(`<p class="echo">${esc(x.text)}</p>`);
 if(ev.yun)extra.push(`<div class="yun-card"><b>우체부의 수첩</b><p>${esc(ev.yun.text)}</p></div>`);
 if(extra.length)copy.insertAdjacentHTML('afterend',extra.join(''));
 if(ev.crisis){dlg.classList.add('is-crisis');$('h2',dlg)?.insertAdjacentHTML('beforebegin','<span class="crisis-tag">고비</span>')}
 $$('.choice',dlg).forEach((b,i)=>{const c=ev.c[i],v=choiceView(c,flags);const imp=$('.impact',b);if(imp&&SET.hint!=='icon')imp.outerHTML=hintFor(v);const lab=$('.clabel',b);if(c.bond)lab.insertAdjacentHTML('beforeend','<small class="ctag yun">우체부와 함께</small>');if(c.rest&&RS.rest>=1&&!RS.restDone)lab.insertAdjacentHTML('beforeend','<small class="ctag rest">쉼</small>')});
 const h=$$('.hint',dlg).find(x=>!x.classList.contains('impact'));if(h)h.textContent='A B C 또는 1 2 3으로 고른다 · ▲ 오를 듯 ▼ 줄 듯 ? 알 수 없음';
 const hud=$('.hud',root);if(hud&&!$('.hud-tools',hud))hud.insertAdjacentHTML('beforeend','<div class="hud-tools"><button type="button" onclick="lr17.backlog()">지난 이야기 L</button></div>');
 if(ev.crisis&&!RS['crisis'+step]){RS['crisis'+step]=1;sfx('crisis');if(!document.body.classList.contains('motion-off')){root.classList.add('shake');setTimeout(()=>root.classList.remove('shake'),700)}}
 // 손으로 하는 순간
 const W=WORK[SID];if(W&&W.ev===ev.id&&!RS.work[ev.id]&&SET.mini&&!MG.active){setTimeout(()=>{if(view!=='play'||RUN[step]!==ev||MG.active||RS.work[ev.id]||$('.lr-menu')||$('.cinematic-overlay'))return;RS.work[ev.id]=1;openMini(W,false,(ratio,reward)=>{bump(W.idx,reward,`${W.title}`);const ws=workSet();if(!ws.includes(SID)){ws.push(SID);LS.set('lr17-work',ws)}ach('work_first');if(ratio>=.999)ach('work_perfect');if(ws.length>=10)ach('work_10');saveRun();play()})},350)}
 saveRun()}

// ───────── 고르기 이후: 쉼 · 우체부 · 기록
function afterChoose(ev,i,c){const rec={id:ev.id,t:ev.t,pick:i,l:choiceView(c,flags).l,risk:lastOutcome?.risk||'',crisis:!!ev.crisis,text:ev.text,res:last};RS.path.push(rec);
 const ex=explored(SID);const key=ev.id+':'+i;if(!ex.includes(key)){ex.push(key);LS.set('lr17-explore-'+SID,ex);if(ex.length>=stageChoiceTotal(CUR)/2)ach('explore_half')}
 if(ev.crisis&&lastOutcome?.risk==='ok')ach('crisis_ok');
 if(c.rest)RS.rest++;
 if(c.bond){const b=bondSet();const first=!b.includes(SID);if(first){b.push(SID);LS.set('lr17-bond',b)}ach('bond_1');if(b.length>=5)ach('bond_5');if(b.length>=17)ach('bond_17');
  if(view==='play'&&b.length>=3){const k=lowestIdx();bump(k,2,'우체부의 답장');play()}}
 if(view==='play'&&!RS.restDone&&(RS.rest>=2||RS.rest>=1&&stats[1]<=CUR.limit+25)&&SET.mini&&REST[SID]){RS.restDone=true;const R=Object.assign({idx:1},REST[SID]);sfx('rest');setTimeout(()=>{if(view!=='play'||MG.active){RS.restDone=false;return}openMini(R,true,(ratio,reward)=>{bump(1,reward,R.title);if(ratio>=.999){const k=lowestIdx();if(k!==1)bump(k,2,'푹 쉰 다음 날')}const rs=restSet();if(!rs.includes(SID)){rs.push(SID);LS.set('lr17-rest',rs)}toast('숨은 쉼표','쉼을 고른 끝에 쉼표 하나를 찾았다.');ach('rest_found');if(rs.length>=5)ach('rest_5');saveRun();play()})},450)}
 saveRun()}

// ───────── 엔딩: 숨은 결말 · 내가 남긴 것 · 소포 · 갈림길 지도
function secretNow(){const s=CUR.endings.secret;return end==='Hopeful Road'&&s&&s.need.every(f=>flags[f])}
const baseEK=EK;window.EK=function(){return secretNow()?CUR.endings.secret:baseEK()};
function pathMap(){const W=100,H=34;const xs=k=>6+k*9.8,ys=j=>7+j*10;const pts=RS.path.map((p,k)=>[xs(k),ys(p.pick)]);
 return `<figure class="path-map" aria-label="이번 판의 갈림길"><figcaption>걸어온 길 <small>이 사람의 갈림길 ${stageChoiceTotal(CUR)}개 가운데 ${explored(SID).length}개를 걸어 보았다</small></figcaption><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${Array.from({length:10},(_,k)=>[0,1,2].map(j=>`<circle cx="${xs(k)}" cy="${ys(j)}" r="1.1" class="pm-dot"/>`).join('')).join('')}<polyline points="${pts.map(p=>p.join(',')).join(' ')}" class="pm-line"/>${RS.path.map((p,k)=>`<circle cx="${pts[k][0]}" cy="${pts[k][1]}" r="${p.crisis?2.3:1.7}" class="pm-pick ${p.crisis?'crisis':''} ${p.risk}"/>`).join('')}</svg><ol>${RS.path.map((p,k)=>`<li class="${p.crisis?'crisis':''}"><b>${k+1}. ${esc(p.t)}</b> ${'ABC'[p.pick]} · ${esc(p.l)}${p.risk==='ok'?' <em>뜻대로</em>':p.risk==='fail'?' <em>뜻밖으로</em>':''}</li>`).join('')}</ol></figure>`}
function decorateEnding(){const panel=$('.panel',root);if(!panel)return;const sec=secretNow();
 if(sec){panel.classList.add('is-secret');$('.endtag',panel)?.insertAdjacentHTML('afterend','<span class="secret-tag">숨은 결말</span>');sfx('secret')}
 const epi=(CUR.endings.epilogue||[]).filter(x=>flags[x.if]).slice(0,3);
 const L=CUR.letter;let sent='';if(L&&flags[L.if]){const s=lettersSent();const key=SID+'>'+L.to;const first=!s.includes(key);if(first){s.push(key);LS.set('lr17-letters',s)}ach('letter_1');if(s.length>=17)ach('letter_17');sent=`<p class="letter-sent">우체부가 소포를 받아 갔다. ${esc(L.item)}, ${esc(names[L.to-1]==='피해자'?'한 사람':names[L.to-1])}에게.${first?' <b>별자리에 선 하나가 생겼다.</b>':''}</p>`;if(first)sfx('letter')}
 const story=$('.story-copy',panel);if(story&&(epi.length||sent))story.insertAdjacentHTML('afterend',`${epi.length?`<div class="epilogue"><b>남은 것</b>${epi.map(x=>`<p>· ${esc(x.text)}</p>`).join('')}</div>`:''}${sent}${RS.bonus.length?`<p class="small bonus-note">이번 판의 덤 · ${RS.bonus.map(esc).join(' / ')}</p>`:''}`);
 const det=$('details',panel);if(det)det.insertAdjacentHTML('beforebegin',pathMap());
 const k=end==='Hopeful Road'?(sec?'secret':'hope'):end==='Broken Road'?'broken':'survive';addEnd(SID,k);if(sec)addEnd(SID,'hope');
 ach('first_end');if(end==='Hopeful Road')ach('first_hope');if(end==='Broken Road')ach('broken_1');if(hopeCount()>=5)ach('hope_5');if(hopeCount()>=17)ach('hope_17');
 const secN=Object.keys(STAGES).filter(i=>endsSeen(+i).includes('secret')).length;if(sec)ach('secret_1');if(secN>=5)ach('secret_5');if(['hope','survive','broken','secret'].every(x=>endsSeen(SID).includes(x)))ach('all_ends');
 LS.del('lr17-run')}

// ───────── 저장 · 이어 하기
function saveRun(){if(!RUN?.length||end||view!=='play'&&view!=='ending')return;if(end)return;LS.set('lr17-run',{v:14,SID,step,stats,history,flags,last,lastNote,deltas,ids:RUN.map(e=>e.id),RS,seed:RS.seed,calls:RS.calls,t:Date.now()})}
function loadRun(){const r=LS.get('lr17-run',null);if(!r||r.v!==14||!STAGES[r.SID])return false;useStage(r.SID);step=r.step;stats=r.stats;history=r.history;flags=r.flags;last=r.last;lastNote=r.lastNote;deltas=r.deltas||[0,0,0,0];end='';RUN=r.ids.map(id=>CUR.ev[id]);if(RUN.some(x=>!x))return false;RS=Object.assign(newRS(),r.RS);RNG=countedRng(r.seed,r.calls);lastOutcome=null;play();return true}

// ───────── 원래 함수 감싸기
const _start=window.start;window.start=function(){RS=newRS();_start();if(view!=='play'&&!RUN.length)return;afterStart()};
function afterStart(){RS.seed=(Math.random()*4294967296)>>>0;RNG=countedRng(RS.seed,0);
 // 다른 삶에서 온 소포
 const sent=lettersSent();for(const [id,st] of Object.entries(STAGES)){const L=st.letter;if(L&&L.to===SID&&sent.includes(id+'>'+SID)){const k=lowestIdx();const old=[...stats];stats=clampStats(stats,[0,1,2,3].map(j=>j===k?4:0));RS.letters.push({from:+id,text:L.text,item:L.item,gain:fmtDelta(old,stats,true)})}}
 if(RS.letters.length){sfx('letter');play()}saveRun()}
const _play=window.play;window.play=function(){_play();if(view==='play')decoratePlay()};
const _choose=window.choose;window.choose=function(i){if(MG.active||$('.lr-menu'))return;if(view!=='play'||!RUN[step]?.c?.[i])return _choose(i);const ev=RUN[step],c=ev.c[i];_choose(i);afterChoose(ev,i,c)};
const _ending=window.ending;window.ending=function(){_ending();Promise.resolve().then(decorateEnding)};
const _map=window.map;window.map=function(){_map();decorateMap()};
const _home=window.home;window.home=function(){_home();const r=LS.get('lr17-run',null);const menu=$('.homemenu',root);if(menu&&r&&r.v===14&&!(history.length&&!end)){menu.insertAdjacentHTML('afterbegin',`<button onclick="lr17.load()">이어 하기 <small>${esc(names[r.SID-1]==='피해자'?'한 사람':names[r.SID-1])} ${r.step+1} / 10</small></button>`)}};
const _select=window.selectStar;window.selectStar=function(i){_select(i);const p=$('#star-inspector');if(!p||!STAGES[i])return;const seen=endsSeen(i),all=['hope','survive','broken','secret'];const nm={hope:'희망',survive:'버팀',broken:'멈춤',secret:'숨은 결말'};
 p.querySelector('.stage-title')?.insertAdjacentHTML('afterend',`<p class="end-dex">결말 ${seen.length} / 4 · ${all.map(k=>`<span class="${seen.includes(k)?'got':''}">${seen.includes(k)||k!=='secret'?nm[k]:'숨은 결말'}</span>`).join('')}${bondSet().includes(i)?' <span class="got yun">우체부</span>':''}</p>`)};

// 별자리: 오간 소포를 금빛 선으로
function decorateMap(){const svg=$('.constellation svg',root);if(!svg)return;const s=lettersSent();svg.insertAdjacentHTML('beforeend',s.map(k=>{const [a,b]=k.split('>').map(Number);const A=POS[a-1],B=POS[b-1];return A&&B?`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" class="letter-line" vector-effect="non-scaling-stroke"/>`:''}).join(''));
 const intro=$('.mapintro',root);if(intro&&!$('.map-extra',intro))$('.mapprogressbar',intro)?.insertAdjacentHTML('afterend',`<div class="map-extra"><span>오간 소포 <b>${s.length} / 17</b></span><span>우체부의 수첩 <b>${bondSet().length} / 17</b></span><button type="button" onclick="lr17.notebook()">수첩 보기</button><button type="button" onclick="lr17.achievements()">도전 과제</button></div>`)}

// ───────── 메뉴(설정 · 기록 · 지난 이야기)
function modal(html,cls=''){closeModal();const m=document.createElement('div');m.className='lr-menu '+cls;m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.innerHTML=`<div class="lr-menu-card">${html}<button type="button" class="lr-close" onclick="lr17.close()" aria-label="닫기">✕</button></div>`;document.body.append(m);root.inert=true;setTimeout(()=>$('button',m)?.focus(),30);m.addEventListener('pointerdown',e=>{if(e.target===m)closeModal()});return m}
function closeModal(){const m=$('.lr-menu');if(m){m.remove();root.inert=!!MG.active;root.querySelector('button')?.focus({preventScroll:true})}}
const opt=(k,v,label)=>`<button type="button" class="opt ${SET[k]===v?'on':''}" aria-pressed="${SET[k]===v}" onclick="lr17.set('${k}',${JSON.stringify(v).replace(/"/g,"'")})">${label}</button>`;
function menu(){const inRun=view==='play'||(history.length&&!end);modal(`<h2>메뉴</h2>
 ${inRun?'<div class="row"><button class="primary" onclick="lr17.close()">계속하기</button><button onclick="lr17.backlog()">지난 이야기</button></div>':''}
 <h3>글</h3><div class="row"><span>글자 크기</span>${opt('text','m','보통')}${opt('text','l','크게')}${opt('text','xl','아주 크게')}</div>
 <div class="row"><span>글 나오는 속도</span>${opt('speed','now','바로')}${opt('speed','fast','빠르게')}${opt('speed','slow','천천히')}</div>
 <h3>선택지 예감</h3><div class="row">${opt('hint','dir','방향만 ▲▼')}${opt('hint','icon','기호만')}${opt('hint','num','숫자까지')}</div>
 <h3>미니게임</h3><div class="row">${opt('mini',true,'켜기')}${opt('mini',false,'끄기')}<span class="gap"></span>${opt('easy',false,'보통')}${opt('easy',true,'쉽게')}</div>
 <h3>화면과 소리</h3><div class="row"><button onclick="lr17.full()">${document.fullscreenElement?'전체 화면 끄기':'전체 화면'}</button><button onclick="document.querySelector('.audio-toggle,.sound-toggle,[aria-label^=\\'사운드\\']')?.click()">소리 설정</button></div>
 <h3>기록</h3><div class="row"><button onclick="lr17.achievements()">도전 과제 ${Object.keys(achGot()).length} / ${ACH.length}</button><button onclick="lr17.notebook()">우체부의 수첩</button><button onclick="lr17.reset()">기록 모두 지우기</button></div>
 <div class="row nav"><button onclick="lr17.close();map()">별자리로</button><button onclick="lr17.close();home()">처음 화면</button>${window.lr17Steam?.quit?'<button onclick="lr17Steam.quit()">게임 끝내기</button>':''}</div>
 <p class="small">조작 · 선택 A B C 또는 1 2 3 · 지난 이야기 L · 메뉴 Esc · 방향키로 이동, 엔터로 선택 · 게임 패드: 십자키 이동, A 선택, B 닫기, 시작 메뉴</p>`,'menu')}
function backlog(){const items=RS.path.map((p,k)=>`<li><b>${k+1}. ${esc(p.t)}</b><p>${esc(p.text)}</p><p class="pick">→ ${esc(p.l)}</p><p class="res">${esc(p.res)}</p></li>`).join('');const cur=view==='play'&&RUN[step]?`<li class="now"><b>${step+1}. ${esc(RUN[step].t)}</b><p>${esc(RUN[step].text)}</p></li>`:'';modal(`<h2>지난 이야기</h2><ol class="backlog">${items||'<li>아직 지나온 이야기가 없습니다.</li>'}${cur}</ol>`,'log');setTimeout(()=>{const o=$('.backlog');if(o)o.scrollTop=o.scrollHeight},40)}
function achievements(){const g=achGot();modal(`<h2>도전 과제 <small>${Object.keys(g).length} / ${ACH.length}</small></h2><ul class="achs">${ACH.map(a=>`<li class="${g[a[0]]?'got':''}"><b>${g[a[0]]?'✧':'·'} ${esc(a[1])}</b><span>${esc(a[2])}</span></li>`).join('')}</ul>`,'ach')}
function notebook(){const b=bondSet();const rows=Object.entries(STAGES).map(([id,st])=>{const yev=Object.values(st.ev).find(e=>e.yun);return `<li class="${b.includes(+id)?'got':''}"><b>${String(id).padStart(2,'0')} · ${esc(names[id-1]==='피해자'?'한 사람':names[id-1])}</b><span>${b.includes(+id)&&yev?esc(yev.yun.text):'아직 적히지 않은 쪽입니다.'}</span></li>`}).join('');
 const all=b.length>=17?`<div class="yun-final"><b>우체부의 편지</b><p>열일곱 개의 마을을 돌았습니다. 가방은 해마다 가벼워진다고들 했지만, 제 수첩은 점점 무거워졌습니다. 당신이 들려준 이야기들 덕분입니다. 편지는 줄어도, 사람이 사람에게 닿는 길은 줄지 않았으면 합니다. 내일도 이 길을 달리겠습니다.</p></div>`:`<p class="small">우체부와 인연을 맺은 삶 ${b.length} / 17 · 모두 채우면 우체부의 편지를 받습니다.</p>`;
 modal(`<h2>우체부의 수첩</h2><p class="small">우체부는 어느 마을에나 있습니다. 아무도 이름을 묻지 않았습니다. 빨간 이륜차와 낡은 가방, 그리고 "오늘 들은 말"을 적는 작은 수첩.</p>${all}<ol class="notebook">${rows}</ol>`,'note')}
function resetAll(){const m=modal(`<h2>기록 모두 지우기</h2><p>희망의 별, 결말, 소포, 우체부의 수첩, 도전 과제, 저장된 판이 모두 지워집니다. 되돌릴 수 없습니다.</p><div class="row"><button class="danger" onclick="lr17.resetYes()">모두 지우기</button><button onclick="lr17.menu()">그만두기</button></div>`,'confirm')}
function resetYes(){try{Object.keys(localStorage).filter(k=>k.startsWith('lr17-')&&k!==SET_KEY).forEach(k=>localStorage.removeItem(k))}catch(e){}closeModal();toast('기록','모두 지웠습니다.');map()}
function full(){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(e){}setTimeout(menu,200)}

// ───────── 키보드 · 게임 패드
function focusables(){const scope=$('.lr-menu')||MG.active||$('.cinematic-overlay')||root;return $$('button:not([disabled]),a[href],summary',scope).filter(b=>b.offsetParent!==null&&!b.closest('[hidden]'))}
function move(dir){const f=focusables();if(!f.length)return;const cur=f.indexOf(document.activeElement);const n=cur<0?0:(cur+dir+f.length)%f.length;f[n].focus()}
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='Escape'){if($('.lr-menu')){e.preventDefault();closeModal();return}if(MG.active||$('.cinematic-overlay'))return;if(['play','intro','ending','map','atlas'].includes(view)){e.preventDefault();menu()}return}
 if($('.lr-menu')||MG.active){if(e.key==='ArrowDown'||e.key==='ArrowRight'&&!MG.active){e.preventDefault();move(1)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'&&!MG.active){e.preventDefault();move(-1)}return}
 if((e.key==='l'||e.key==='L')&&view==='play'){e.preventDefault();backlog();return}
 if(e.key==='ArrowDown'){e.preventDefault();move(1)}if(e.key==='ArrowUp'){e.preventDefault();move(-1)}});
let padPrev=[],padRaf=0;
function padLoop(){const gp=(navigator.getGamepads?.()||[]).find(Boolean);if(!gp){padRaf=0;return}const b=gp.buttons.map(x=>x.pressed);const ax=gp.axes||[];const pressed=i=>b[i]&&!padPrev[i],released=i=>!b[i]&&padPrev[i];
 const up=pressed(12)||(ax[1]<-.6&&!(padPrev.ay<-.6)),down=pressed(13)||(ax[1]>.6&&!(padPrev.ay>.6)),left=pressed(14)||(ax[0]<-.6&&!(padPrev.ax<-.6)),right=pressed(15)||(ax[0]>.6&&!(padPrev.ax>.6));
 if(MG.active&&MG.pad){if(up&&MG.pad.up)MG.pad.up();if(down&&MG.pad.down)MG.pad.down();if(left&&MG.pad.left)MG.pad.left();if(right&&MG.pad.right)MG.pad.right();if(pressed(0)&&MG.pad.a)MG.pad.a();if(pressed(0)&&MG.pad.aDown)MG.pad.aDown();if(released(0)&&MG.pad.aUp)MG.pad.aUp()}
 if(!(MG.active&&MG.pad)){if(up||left)move(-1);if(down||right)move(1)}
 if(pressed(0)&&!(MG.active&&MG.pad&&(MG.pad.a||MG.pad.aDown))){const a=document.activeElement;if(a&&a!==document.body)a.click();else move(1)}
 if(pressed(1)){if($('.lr-menu'))closeModal();else if(view==='play')backlog()}
 if(pressed(9)){if($('.lr-menu'))closeModal();else menu()}
 padPrev=b;padPrev.ax=ax[0];padPrev.ay=ax[1];padRaf=requestAnimationFrame(padLoop)}
window.addEventListener('gamepadconnected',()=>{toast('게임 패드','연결되었습니다. 십자키로 이동, A로 선택합니다.');if(!padRaf)padRaf=requestAnimationFrame(padLoop)});
// 미니게임이 끝나면 패드 전용 동작을 지운다
new MutationObserver(()=>{if(!MG.active)MG.pad=null}).observe(document.body,{childList:true});

// ───────── 머리 메뉴에 단추 하나
const nav=$('header nav');if(nav&&!$('#lr-menu-btn'))nav.insertAdjacentHTML('beforeend','<button id="lr-menu-btn" onclick="lr17.menu()">메뉴</button>');
applySet();
setTimeout(()=>{if(view==='home')window.home()},0);
window.lr17={menu,backlog,achievements,notebook,close:closeModal,reset:resetAll,resetYes,full,load:()=>{if(!loadRun())toast('이어 하기','저장된 판을 불러오지 못했습니다.')},
 set(k,v){SET[k]=v;saveSet();if(k==='full')return;menu();if(view==='play')play()},WORK,REST,ACH,openMini,_rs:()=>RS};
})();
