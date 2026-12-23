// LifeRoad17 v0.15 — 스테이지마다 다른 손놀이 17종 + 숨은 쉼표 2종. 그림 문자 없이 글자와 선으로만 그린다.
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const keyOn=(f)=>{document.addEventListener('keydown',f);return ()=>document.removeEventListener('keydown',f)};
const tag=(t,cls='')=>`<span class="mg-tag ${cls}">${esc(t)}</span>`;

// 스테이지마다 다른 놀이. idx는 보상이 가는 자원 칸.
const WORK={
 1:{ev:'offer',kind:'tray',idx:2,title:'경로당 점심 상',how:'어르신이 말하는 반찬을 쟁반에 올린다. 다 올리면 상이 나간다.',items:['밥','된장국','나물','생선','김치','두부']},
 2:{ev:'sorting',kind:'sort',idx:0,title:'양파 고르기',how:'단단한 것은 자루에, 무르거나 싹 난 것은 옆으로. 왼쪽 오른쪽 방향키도 된다.',good:['단단한 양파','껍질 고운 양파','묵직한 양파'],bad:['무른 양파','싹 난 양파','섞여 든 돌'],L:'자루에',R:'옆으로'},
 3:{ev:'checkup',kind:'memory',idx:3,title:'검진 가방',how:'불이 들어온 차례를 기억했다가 그대로 누른다.',items:['산모 수첩','신분증','물병','간식']},
 4:{ev:'nets',kind:'timing',idx:2,title:'그물 당기기',how:'줄이 짙은 칸에 들 때 당긴다. 스페이스나 단추.'},
 5:{ev:'chores',kind:'gauges',idx:2,title:'아침 여덟 시',how:'비어 가는 칸을 눌러 채운다. 어느 하나도 바닥나지 않게.',items:['도시락','준비물','머리끈','출근 가방']},
 6:{ev:'tap',kind:'pour',idx:0,title:'물 아껴 국수 삶기',how:'누르고 있으면 물이 찬다. 선에 닿을 때 손을 뗀다. 물통은 하나뿐이다.'},
 7:{ev:'lab',kind:'align',idx:3,title:'바람 맞추기',how:'바람이 오는 쪽으로 날개를 돌린다. 왼쪽 오른쪽 방향키나 단추.'},
 8:{ev:'first',kind:'spot',idx:3,title:'작업 전 둘러보기',how:'위험한 곳만 짚는다. 다섯 군데다.',bad:['덮개가 열린 기계','물이 고인 바닥','엉킨 전선','맨손으로 잡은 날','막힌 비상구'],good:['제자리의 소화기','걸어 둔 안전모','정리된 공구','돌아가는 환풍기','닫힌 약품장','표시된 통로','잠긴 전원 함']},
 9:{ev:'harvest',kind:'pack',idx:2,title:'표고 상자 채우기',how:'표고 묶음을 골라 주문한 무게에 꼭 맞춘다. 넘치면 다시 담는다.',packs:[200,300,400,500]},
 10:{ev:'proposal',kind:'pairs',idx:3,title:'문턱과 길',how:'막힌 곳과 그 해결을 짝지어 뒤집는다.',pairs:[['계단','경사로'],['높은 턱','턱 없앤 입구'],['좁은 문','넓힌 문'],['높은 단추','낮은 단추'],['무거운 문','자동문'],['좁은 화장실','넓은 화장실']]},
 11:{ev:'forecast',kind:'maze',idx:3,title:'대피 길',how:'물이 차오르기 전에 대피소로 간다. 방향키나 옆 칸을 누른다.'},
 12:{ev:'bins',kind:'bins',idx:3,title:'목요일 밤 분리배출',how:'알맞은 통에 넣는다. 숫자 1부터 4도 된다.',bins:['유리','캔','종이','일반'],items:[['헹군 유리병',0],['잼 병',0],['씻은 캔',1],['통조림 캔',1],['접은 상자',2],['신문지',2],['쓴 휴지',3],['기름 밴 상자',3],['빨대 꽂힌 팩',3],['깨진 그릇',3]]},
 13:{ev:'staff',kind:'hold',idx:0,title:'제설기 온도',how:'누르고 있으면 오르고 떼면 내려간다. 표시가 짙은 칸 안에 머물게.'},
 14:{ev:'first',kind:'catch',idx:3,title:'그물 속 쓰레기',how:'떨어지는 쓰레기만 받아 낸다. 물고기는 흘려보낸다.',bad:['폐그물','비닐','부표 조각','밧줄'],good:['고등어','꽃게','갈치']},
 15:{ev:'quiet',kind:'tap',idx:3,title:'진드기 떼기',how:'붉은 진드기만 떼어 낸다. 벌은 건드리지 않는다.',bad:['진드기'],good:['꿀벌','일벌']},
 16:{ev:'report',kind:'feed',idx:3,title:'신고하기',how:'퍼진 게시물만 신고한다. 응원과 안내는 남겨 둔다.',bad:['퍼진 사진 게시물','다시 올린 글','주소를 옮긴 글'],good:['괜찮냐는 친구의 글','지원센터 안내','삭제 완료 알림','같이 신고하겠다는 글']},
 17:{ev:'team',kind:'trace',idx:1,title:'박음질',how:'바늘이 실선을 따라가게 한다. 누르고 있으면 오르고, 떼면 내려간다.'}};
const REST={
 1:{kind:'breath',title:'툇마루',how:'누르고 있는 동안 숨을 들이쉰다. 원이 차면 놓는다.'},
 2:{kind:'stars',title:'원두막의 밤',how:'번호 차례대로 별을 잇는다.'},
 3:{kind:'breath',title:'배 위에 손을 얹고',how:'누르고 있는 동안 숨을 들이쉰다. 원이 차면 놓는다.'},
 4:{kind:'stars',title:'선착장의 밤',how:'번호 차례대로 별을 잇는다.'},
 5:{kind:'breath',title:'혼자인 십 분',how:'누르고 있는 동안 숨을 들이쉰다. 원이 차면 놓는다.'},
 6:{kind:'stars',title:'평상에 누워',how:'번호 차례대로 별을 잇는다.'},
 7:{kind:'breath',title:'바닷바람',how:'누르고 있는 동안 숨을 들이쉰다. 원이 차면 놓는다.'},
 8:{kind:'breath',title:'쉬는 시간',how:'누르고 있는 동안 숨을 들이쉰다. 원이 차면 놓는다.'},
 9:{kind:'stars',title:'골짜기의 밤',how:'번호 차례대로 별을 잇는다.'},
 10:{kind:'breath',title:'창가',how:'누르고 있는 동안 숨을 들이쉰다. 원이 차면 놓는다.'},
 11:{kind:'stars',title:'갠 밤',how:'번호 차례대로 별을 잇는다.'},
 12:{kind:'breath',title:'식은 차 한 잔',how:'누르고 있는 동안 숨을 들이쉰다. 원이 차면 놓는다.'},
 13:{kind:'stars',title:'불 꺼진 슬로프',how:'번호 차례대로 별을 잇는다.'},
 14:{kind:'breath',title:'갑판 위',how:'누르고 있는 동안 숨을 들이쉰다. 원이 차면 놓는다.'},
 15:{kind:'stars',title:'들꽃 사이',how:'번호 차례대로 별을 잇는다.'},
 16:{kind:'breath',title:'강변',how:'누르고 있는 동안 숨을 들이쉰다. 원이 차면 놓는다.'},
 17:{kind:'stars',title:'작업장 창밖',how:'번호 차례대로 별을 잇는다.'}};

// 공통 도구: 시간 막대
function timebar(stage){stage.insertAdjacentHTML('beforeend','<div class="mg-time"><i></i></div>');const i=$('.mg-time i',stage);return p=>{i.style.width=Math.max(0,Math.min(100,p*100))+'%'}}
function loop(f){let raf=0,last=0,on=true;const g=t=>{if(!on)return;const dt=last?Math.min(.05,(t-last)/1000):0;last=t;f(dt,t);raf=requestAnimationFrame(g)};raf=requestAnimationFrame(g);return ()=>{on=false;cancelAnimationFrame(raf)}}

const KIT={
 // 1 쟁반 차리기: 주문에 든 반찬만 쟁반에
 tray(sp,api){const N=6,T=api.easy?11:8;let n=0,ok=0,want=[],put=[],t0=0;const stop=[];
  api.stage.innerHTML=`<div class="mg-tray"><p class="mg-ask" aria-live="polite"></p><div class="mg-plate"></div><div class="mg-shelf">${sp.items.map((x,k)=>`<button type="button" data-k="${k}">${k+1} ${esc(x)}</button>`).join('')}</div></div>`;
  const ask=$('.mg-ask',api.stage),plate=$('.mg-plate',api.stage),bar=timebar(api.stage);
  function next(){if(n>=N){api.finish(ok/N);return}want=shuffle(sp.items.map((_,k)=>k)).slice(0,2+Math.floor(Math.random()*2));put=[];ask.innerHTML=`<b>${['첫','두','세','네','다섯','여섯','일곱','여덟'][n]} 번째 어르신</b> ${want.map(k=>esc(sp.items[k])).join(', ')} 주게.`;plate.innerHTML='';t0=performance.now();n++;api.score(`${n} / ${N} 상 · 차린 상 ${ok}`)}
  function add(k){if(!want.length)return;if(!want.includes(k)||put.includes(k)){api.bad();plate.classList.add('mg-no');setTimeout(()=>plate.classList.remove('mg-no'),250);return}put.push(k);plate.insertAdjacentHTML('beforeend',tag(sp.items[k]));api.good();if(put.length===want.length){ok++;want=[];setTimeout(next,450)}}
  $$('.mg-shelf button',api.stage).forEach(b=>b.onclick=()=>add(+b.dataset.k));
  stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=sp.items.length){e.preventDefault();add(d-1)}}));
  stop.push(loop(()=>{if(!want.length)return;const p=(performance.now()-t0)/1000/T;bar(1-p);if(p>=1){api.bad();want=[];setTimeout(next,350)}}));
  api.onEnd(()=>stop.forEach(f=>f()));next()},
 // 2 고르기: 왼쪽 오른쪽
 sort(sp,api){const N=12,T=api.easy?3:2.2;let i=0,ok=0,cur=null,t0=0;const stop=[];
  api.stage.innerHTML=`<div class="mg-sort"><div class="mg-card-item" aria-live="polite"></div><div class="mg-two"><button type="button" class="mg-l">← ${esc(sp.L)}</button><button type="button" class="mg-r">${esc(sp.R)} →</button></div></div>`;
  const item=$('.mg-card-item',api.stage),bar=timebar(api.stage);
  function next(){if(i>=N){api.finish(ok/N);return}cur=Math.random()<.55?['g',pick(sp.good)]:['b',pick(sp.bad)];item.textContent=cur[1];item.className='mg-card-item in';t0=performance.now();i++;api.score(`${i} / ${N} · 바로 고른 것 ${ok}`)}
  function answer(side){if(!cur)return;const right=(side==='l')===(cur[0]==='g');if(right){ok++;api.good()}else api.bad();item.classList.add(right?'yes':'no',side==='l'?'go-l':'go-r');cur=null;setTimeout(next,280)}
  $('.mg-l',api.stage).onclick=()=>answer('l');$('.mg-r',api.stage).onclick=()=>answer('r');
  stop.push(keyOn(e=>{if(e.key==='ArrowLeft'){e.preventDefault();answer('l')}if(e.key==='ArrowRight'){e.preventDefault();answer('r')}}));
  stop.push(loop(()=>{if(!cur)return;const p=(performance.now()-t0)/1000/T;bar(1-p);if(p>=1){api.bad();item.classList.add('no');cur=null;setTimeout(next,280)}}));
  api.pad({left:()=>answer('l'),right:()=>answer('r')});api.onEnd(()=>stop.forEach(f=>f()));next()},
 // 3 순서 기억
 memory(sp,api){const rounds=api.easy?[3,3,4]:[3,4,5];let r=0,ok=0,seq=[],at=0,input=false;const stop=[];
  api.stage.innerHTML=`<div class="mg-memory"><p class="mg-ask" aria-live="polite"></p><div class="mg-shelf four">${sp.items.map((x,k)=>`<button type="button" data-k="${k}">${k+1} ${esc(x)}</button>`).join('')}</div></div>`;
  const say=$('.mg-ask',api.stage),btns=$$('.mg-shelf button',api.stage);
  const flash=k=>{btns[k].classList.add('lit');api.tick();setTimeout(()=>btns[k].classList.remove('lit'),380)};
  function round(){if(r>=rounds.length){api.finish(ok/rounds.length);return}seq=Array.from({length:rounds[r]},()=>Math.floor(Math.random()*sp.items.length));at=0;input=false;say.textContent='본다.';api.score(`${r+1} / ${rounds.length} · 맞힌 차례 ${ok}`);seq.forEach((k,j)=>setTimeout(()=>flash(k),600+j*650));setTimeout(()=>{input=true;say.textContent='이제 같은 차례로.'},600+seq.length*650)}
  function press(k){if(!input)return;flash(k);if(k===seq[at]){at++;if(at===seq.length){ok++;api.good();input=false;say.textContent='다 챙겼다.';r++;setTimeout(round,700)}}else{api.bad();input=false;say.textContent='하나가 빠졌다.';r++;setTimeout(round,800)}}
  btns.forEach(b=>b.onclick=()=>press(+b.dataset.k));stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=sp.items.length){e.preventDefault();press(d-1)}}));
  api.onEnd(()=>stop.forEach(f=>f()));round()},
 // 4 타이밍
 timing(sp,api){const R=5;let r=0,ok=0,pos=0,dir=1,zone=[0,0],speed=0,lock=false;const stop=[];
  api.stage.innerHTML=`<div class="mg-timing"><div class="mg-track"><b class="mg-zone"></b><i class="mg-needle"></i></div><button type="button" class="mg-main">당긴다</button><div class="mg-dots">${'<i></i>'.repeat(R)}</div></div>`;
  const zEl=$('.mg-zone',api.stage),nEl=$('.mg-needle',api.stage),dots=$$('.mg-dots i',api.stage);
  function round(){if(r>=R){api.finish(ok/R);return}const w=(api.easy?24:18)-r*2;const a=8+Math.random()*(84-w);zone=[a,a+w];zEl.style.left=a+'%';zEl.style.width=w+'%';speed=(api.easy?.55:.75)+r*.12;lock=false;api.score(`${r+1} / ${R} · 잘 당긴 줄 ${ok}`)}
  function press(){if(lock||r>=R)return;lock=true;const g=pos>=zone[0]&&pos<=zone[1];g?(ok++,api.good()):api.bad();dots[r].className=g?'on':'off';r++;setTimeout(round,420)}
  stop.push(loop(dt=>{if(lock)return;pos+=dir*speed*dt*100;if(pos>100){pos=100;dir=-1}if(pos<0){pos=0;dir=1}nEl.style.left=pos+'%'}));
  $('.mg-main',api.stage).onclick=press;stop.push(keyOn(e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();press()}}));api.pad({a:press});api.onEnd(()=>stop.forEach(f=>f()));round()},
 // 5 비어 가는 칸 채우기
 gauges(sp,api){const T=api.easy?24:20;let v=sp.items.map(()=>.7+Math.random()*.3),rate=sp.items.map(()=>.05+Math.random()*.06),good=0,el=0;const stop=[];
  api.stage.innerHTML=`<div class="mg-gauges">${sp.items.map((x,k)=>`<button type="button" data-k="${k}"><span>${k+1} ${esc(x)}</span><i><b></b></i></button>`).join('')}</div>`;
  const btns=$$('.mg-gauges button',api.stage),fills=btns.map(b=>$('b',b)),bar=timebar(api.stage);
  const fill=k=>{v[k]=Math.min(1,v[k]+.42);api.tick();btns[k].classList.add('lit');setTimeout(()=>btns[k].classList.remove('lit'),150)};
  btns.forEach(b=>b.onclick=()=>fill(+b.dataset.k));stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=sp.items.length){e.preventDefault();fill(d-1)}}));
  stop.push(loop(dt=>{el+=dt;v=v.map((x,k)=>Math.max(0,x-rate[k]*dt*(1+el/T)));const allUp=v.every(x=>x>.06);if(allUp)good+=dt;fills.forEach((f,k)=>{f.style.width=v[k]*100+'%';btns[k].classList.toggle('empty',v[k]<=.06)});bar(1-el/T);api.score(`버틴 시간 ${Math.round(good)}초 / ${T}초`);if(el>=T)api.finish(good/T)}));
  api.onEnd(()=>stop.forEach(f=>f()))},
 // 6 물 붓기: 선에 맞춰 떼기, 물통은 한정
 pour(sp,api){const N=5;let n=0,lv=0,hold=false,tank=1,target=.7,score=0,lock=false;const stop=[];
  api.stage.innerHTML=`<div class="mg-pour"><div class="mg-pot"><i class="mg-water"></i><b class="mg-line"></b></div><div class="mg-tank"><span>남은 물</span><i><b></b></i></div><button type="button" class="mg-main">누르고 붓는다</button></div>`;
  const w=$('.mg-water',api.stage),line=$('.mg-line',api.stage),tk=$('.mg-tank b',api.stage),btn=$('.mg-main',api.stage);
  function next(){if(n>=N||tank<=.02){api.finish(score/N);return}lv=0;target=.45+Math.random()*.4;line.style.bottom=target*100+'%';lock=false;n++;api.score(`${n} / ${N} 그릇 · 남은 물 ${Math.round(tank*100)}`)}
  const down=e=>{e?.preventDefault?.();if(!lock)hold=true},up=()=>{if(!hold)return;hold=false;lock=true;const err=Math.abs(lv-target);const s=err<.04?1:err<.1?.6:err<.18?.3:0;score+=s;s>=.6?api.good():api.bad();setTimeout(next,450)};
  btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointerleave',up);
  stop.push(keyOn(e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();down()}}));const ku=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();up()}};document.addEventListener('keyup',ku);stop.push(()=>document.removeEventListener('keyup',ku));
  stop.push(loop(dt=>{if(hold&&tank>0){const d=dt*(api.easy?.32:.42);lv=Math.min(1,lv+d);tank=Math.max(0,tank-d*.32)}w.style.height=lv*100+'%';tk.style.width=tank*100+'%'}));
  api.pad({aDown:down,aUp:up});api.onEnd(()=>stop.forEach(f=>f()));next()},
 // 7 바람 맞추기
 align(sp,api){const T=api.easy?22:18;let ang=0,wind=40,el=0,good=0,turn=0,nextShift=2;const stop=[];
  api.stage.innerHTML=`<div class="mg-align"><svg viewBox="-60 -60 120 120" aria-hidden="true"><circle r="52" class="ring"/><g class="wind"><line x1="0" y1="-50" x2="0" y2="-30"/><path d="M-5 -36 L0 -30 L5 -36"/><text x="0" y="-53" text-anchor="middle">바람</text></g><g class="rotor"><line x1="0" y1="0" x2="0" y2="-40"/><line x1="0" y1="0" x2="34" y2="20"/><line x1="0" y1="0" x2="-34" y2="20"/><circle r="4"/></g></svg><div class="mg-two"><button type="button" class="mg-l">← 왼쪽으로</button><button type="button" class="mg-r">오른쪽으로 →</button></div></div>`;
  const wg=$('.wind',api.stage),rg=$('.rotor',api.stage),bar=timebar(api.stage);
  const hold=(d)=>()=>{turn=d},rel=()=>{turn=0};
  for(const [c,d] of [['.mg-l',-1],['.mg-r',1]]){const b=$(c,api.stage);b.addEventListener('pointerdown',hold(d));b.addEventListener('pointerup',rel);b.addEventListener('pointerleave',rel)}
  stop.push(keyOn(e=>{if(e.key==='ArrowLeft'){e.preventDefault();turn=-1}if(e.key==='ArrowRight'){e.preventDefault();turn=1}}));const ku=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')turn=0};document.addEventListener('keyup',ku);stop.push(()=>document.removeEventListener('keyup',ku));
  stop.push(loop(dt=>{el+=dt;if(el>nextShift){nextShift=el+1.6+Math.random()*2.2;wind+=(Math.random()<.5?-1:1)*(40+Math.random()*70)}ang+=turn*dt*(api.easy?110:140);const diff=Math.abs(((ang-wind)%360+540)%360-180);if(diff<18)good+=dt;wg.setAttribute('transform',`rotate(${wind})`);rg.setAttribute('transform',`rotate(${ang})`);rg.classList.toggle('on',diff<18);bar(1-el/T);api.score(`바람을 받은 시간 ${Math.round(good)}초`);if(el>=T)api.finish(Math.min(1,good/(T*.7)))}));
  api.pad({left:()=>{turn=-1;setTimeout(rel,180)},right:()=>{turn=1;setTimeout(rel,180)}});api.onEnd(()=>stop.forEach(f=>f()))},
 // 8 위험한 곳 짚기
 spot(sp,api){const T=api.easy?32:25;const cells=shuffle([...sp.bad.map(x=>[x,1]),...shuffle(sp.good).slice(0,7).map(x=>[x,0])]);let found=0,miss=0,el=0;const stop=[];
  api.stage.innerHTML=`<div class="mg-spot">${cells.map((c,k)=>`<button type="button" data-k="${k}">${esc(c[0])}</button>`).join('')}</div>`;
  const bar=timebar(api.stage);
  $$('.mg-spot button',api.stage).forEach(b=>b.onclick=()=>{if(b.disabled)return;const c=cells[+b.dataset.k];b.disabled=true;if(c[1]){found++;b.classList.add('yes');api.good()}else{miss++;b.classList.add('no');api.bad()}api.score(`찾은 곳 ${found} / ${sp.bad.length} · 헛짚음 ${miss}`);if(found===sp.bad.length)api.finish(Math.max(0,1-miss*.15))});
  stop.push(loop(dt=>{el+=dt;bar(1-el/T);if(el>=T)api.finish(Math.max(0,found/sp.bad.length-miss*.1))}));api.score(`찾은 곳 0 / ${sp.bad.length}`);api.onEnd(()=>stop.forEach(f=>f()))},
 // 9 무게 맞추기
 pack(sp,api){const targets=api.easy?[1000,1200,1500]:[1100,1400,1700];let b=0,sum=0,ok=0;const stop=[];
  api.stage.innerHTML=`<div class="mg-pack"><p class="mg-ask" aria-live="polite"></p><div class="mg-scale"><i><b></b></i><span></span></div><div class="mg-shelf four">${sp.packs.map((g,k)=>`<button type="button" data-k="${k}">${g}그램</button>`).join('')}</div><div class="mg-two"><button type="button" class="mg-undo">처음부터 다시</button><button type="button" class="mg-done">상자를 닫는다</button></div></div>`;
  const ask=$('.mg-ask',api.stage),fill=$('.mg-scale b',api.stage),txt=$('.mg-scale span',api.stage);
  function show(){const tg=targets[b];fill.style.width=Math.min(100,sum/tg*100)+'%';fill.classList.toggle('over',sum>tg);txt.textContent=`${sum} / ${tg}그램`}
  function next(){if(b>=targets.length){api.finish(ok/targets.length);return}sum=0;ask.textContent=`${['첫','두','세'][b]} 번째 상자. 손님은 ${targets[b]}그램을 주문했다.`;show();api.score(`${b+1} / ${targets.length} 상자 · 맞춘 상자 ${ok}`)}
  const add=k=>{sum+=sp.packs[k];api.tick();show()};
  $$('.mg-shelf button',api.stage).forEach(x=>x.onclick=()=>add(+x.dataset.k));$('.mg-undo',api.stage).onclick=()=>{sum=0;show()};
  $('.mg-done',api.stage).onclick=()=>{if(!sum)return;if(sum===targets[b]){ok++;api.good()}else api.bad();b++;setTimeout(next,350)};
  stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=sp.packs.length){e.preventDefault();add(d-1)}if(e.key==='Enter'){e.preventDefault();$('.mg-done',api.stage).click()}if(e.key==='Backspace'){e.preventDefault();sum=0;show()}}));
  api.onEnd(()=>stop.forEach(f=>f()));next()},
 // 10 짝 맞추기
 pairs(sp,api){const cards=shuffle(sp.pairs.flatMap((p,k)=>[[p[0],k],[p[1],k]]));let open=[],done=0,moves=0,lock=false;
  api.stage.innerHTML=`<div class="mg-pairs">${cards.map((c,k)=>`<button type="button" data-k="${k}" aria-label="뒤집힌 카드"><span>${esc(c[0])}</span></button>`).join('')}</div>`;
  const btns=$$('.mg-pairs button',api.stage);
  btns.forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(lock||b.classList.contains('open'))return;b.classList.add('open');b.setAttribute('aria-label',cards[k][0]);api.tick();open.push(k);if(open.length===2){moves++;const [a,c]=open;if(cards[a][1]===cards[c][1]){done++;api.good();btns[a].classList.add('done');btns[c].classList.add('done');open=[];if(done===sp.pairs.length){const best=sp.pairs.length;api.finish(Math.max(.2,Math.min(1,(best+3)/moves)))}}else{lock=true;setTimeout(()=>{btns[a].classList.remove('open');btns[c].classList.remove('open');btns[a].setAttribute('aria-label','뒤집힌 카드');btns[c].setAttribute('aria-label','뒤집힌 카드');open=[];lock=false},700)}api.score(`짝 ${done} / ${sp.pairs.length} · 뒤집은 횟수 ${moves}`)}});
  api.score(`짝 0 / ${sp.pairs.length}`)},
 // 11 물이 차오르는 길
 maze(sp,api){const S=7;const grid=Array.from({length:S*S},()=>0);const goal=S-1,startAt=S*(S-1);let walls;
  const nb0=k=>[k-S,k+S,k%S?k-1:-1,(k+1)%S?k+1:-1].filter(x=>x>=0&&x<S*S);
  const reach=()=>{const seen=new Set([startAt]),q=[startAt];while(q.length){const k=q.shift();if(k===goal)return true;for(const n of nb0(k))if(!walls.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}return false};
  do{walls=new Set();for(let k=0;k<11;k++)walls.add(1+Math.floor(Math.random()*(S*S-2)));[S*S-1,0,1,S,goal,startAt,goal+S,startAt-S,startAt+1,goal-1].forEach(k=>walls.delete(k))}while(!reach());
  let me=startAt,water=new Set([S*S-1]),el=0,spread=0,over=false;const stop=[];
  api.stage.innerHTML=`<div class="mg-maze" style="--n:${S}">${grid.map((_,k)=>`<button type="button" data-k="${k}" aria-label="칸"></button>`).join('')}</div>`;
  const cells=$$('.mg-maze button',api.stage);
  const nb=k=>[k-S,k+S,k%S?k-1:-1,(k+1)%S?k+1:-1].filter(x=>x>=0&&x<S*S);
  function draw(){cells.forEach((c,k)=>{c.className=walls.has(k)?'wall':water.has(k)?'water':'';c.textContent=k===goal?'대피소':k===me?'나':''});cells[me].classList.add('me');cells[goal].classList.add('goal')}
  function go(k){if(over||!nb(me).includes(k)||walls.has(k)||water.has(k))return;me=k;api.tick();draw();if(me===goal){over=true;api.good();api.finish(Math.max(.35,1-el/30))}}
  cells.forEach(c=>c.onclick=()=>go(+c.dataset.k));
  stop.push(keyOn(e=>{const m={ArrowUp:-S,ArrowDown:S,ArrowLeft:-1,ArrowRight:1}[e.key];if(m){e.preventDefault();const k=me+m;if(m===-1&&me%S===0||m===1&&(me+1)%S===0)return;go(k)}}));
  stop.push(loop(dt=>{if(over)return;el+=dt;spread+=dt;if(spread>(api.easy?2.4:1.7)){spread=0;const add=[];for(const w of water)for(const k of nb(w))if(!walls.has(k)&&k!==goal&&!water.has(k)&&Math.random()<.55)add.push(k);add.forEach(k=>water.add(k));draw();if(water.has(me)){over=true;api.bad();api.finish(.1)}}api.score(`걸린 시간 ${Math.round(el)}초`)}));
  api.pad({up:()=>go(me-S),down:()=>go(me+S),left:()=>me%S&&go(me-1),right:()=>(me+1)%S&&go(me+1)});draw();api.onEnd(()=>stop.forEach(f=>f()))},
 // 12 네 통에 나누기
 bins(sp,api){const N=12,T=api.easy?4:3;let i=0,ok=0,cur=null,t0=0;const stop=[];
  api.stage.innerHTML=`<div class="mg-bins"><div class="mg-card-item" aria-live="polite"></div><div class="mg-shelf four">${sp.bins.map((x,k)=>`<button type="button" data-k="${k}">${k+1} ${esc(x)}</button>`).join('')}</div></div>`;
  const item=$('.mg-card-item',api.stage),bar=timebar(api.stage);
  function next(){if(i>=N){api.finish(ok/N);return}cur=pick(sp.items);item.textContent=cur[0];item.className='mg-card-item in';t0=performance.now();i++;api.score(`${i} / ${N} · 바로 넣은 것 ${ok}`)}
  function put(k){if(!cur)return;const r=cur[1]===k;r?(ok++,api.good()):api.bad();item.classList.add(r?'yes':'no');cur=null;setTimeout(next,280)}
  $$('.mg-shelf button',api.stage).forEach(b=>b.onclick=()=>put(+b.dataset.k));stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=4){e.preventDefault();put(d-1)}}));
  stop.push(loop(()=>{if(!cur)return;const p=(performance.now()-t0)/1000/T;bar(1-p);if(p>=1){api.bad();item.classList.add('no');cur=null;setTimeout(next,280)}}));api.onEnd(()=>stop.forEach(f=>f()));next()},
 // 13 누르고 있기로 칸 안에 머물기
 hold(sp,api){const T=api.easy?22:18;let y=.3,vy=0,hold=false,zc=.5,zt=.5,el=0,good=0;const zh=api.easy?.26:.2;const stop=[];
  api.stage.innerHTML=`<div class="mg-hold"><div class="mg-col"><b class="mg-zone"></b><i class="mg-mark"></i></div><button type="button" class="mg-main">누르고 있는다</button></div>`;
  const z=$('.mg-zone',api.stage),m=$('.mg-mark',api.stage),btn=$('.mg-main',api.stage),bar=timebar(api.stage);
  const down=e=>{e?.preventDefault?.();hold=true},up=()=>{hold=false};
  btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointerleave',up);
  stop.push(keyOn(e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();hold=true}}));const ku=e=>{if(e.key===' '||e.key==='Enter')hold=false};document.addEventListener('keyup',ku);stop.push(()=>document.removeEventListener('keyup',ku));
  stop.push(loop(dt=>{el+=dt;if(Math.random()<dt*.6)zt=zh/2+Math.random()*(1-zh);zc+=(zt-zc)*dt*1.2;vy+=(hold?1.4:-1.2)*dt;vy*=.96;y=Math.max(0,Math.min(1,y+vy*dt));if(y<=0||y>=1)vy=0;const inz=Math.abs(y-zc)<zh/2;if(inz)good+=dt;z.style.bottom=(zc-zh/2)*100+'%';z.style.height=zh*100+'%';m.style.bottom=y*100+'%';m.classList.toggle('on',inz);bar(1-el/T);api.score(`알맞은 온도 ${Math.round(good)}초`);if(el>=T)api.finish(Math.min(1,good/(T*.75)))}));
  api.pad({aDown:down,aUp:up});api.onEnd(()=>stop.forEach(f=>f()))},
 // 14 받아 내기: 다섯 줄, 그물을 옮겨 쓰레기만
 catch(sp,api){const L=5,T=api.easy?24:20;let lane=2,el=0,drops=[],spawn=0,got=0,miss=0,fish=0;const stop=[];
  api.stage.innerHTML=`<div class="mg-catch"><div class="mg-sea"></div><div class="mg-lanes">${Array.from({length:L},(_,k)=>`<button type="button" data-k="${k}" aria-label="${k+1}번째 줄"></button>`).join('')}</div></div>`;
  const sea=$('.mg-sea',api.stage),lanes=$$('.mg-lanes button',api.stage),bar=timebar(api.stage);
  const setLane=k=>{lane=Math.max(0,Math.min(L-1,k));lanes.forEach((b,j)=>{b.classList.toggle('net',j===lane);b.textContent=j===lane?'그물':''})};setLane(2);
  lanes.forEach(b=>b.onclick=()=>setLane(+b.dataset.k));stop.push(keyOn(e=>{if(e.key==='ArrowLeft'){e.preventDefault();setLane(lane-1)}if(e.key==='ArrowRight'){e.preventDefault();setLane(lane+1)}}));
  stop.push(loop(dt=>{el+=dt;spawn+=dt;if(spawn>(api.easy?.95:.75)&&el<T-1.5){spawn=0;const bad=Math.random()<.62;const d={lane:Math.floor(Math.random()*L),y:0,bad,el:document.createElement('span')};d.el.className='mg-drop '+(bad?'trash':'fish');d.el.textContent=pick(bad?sp.bad:sp.good);d.el.style.left=(d.lane+.5)/L*100+'%';sea.append(d.el);drops.push(d)}
   for(const d of drops){d.y+=dt*(api.easy?.32:.42);d.el.style.top=d.y*100+'%';if(d.y>=.9&&!d.done){d.done=true;if(d.lane===lane){if(d.bad){got++;api.good()}else{fish++;api.bad()}d.el.classList.add(d.bad?'yes':'no')}else if(d.bad)miss++;setTimeout(()=>d.el.remove(),200)}}
   drops=drops.filter(d=>!d.done||d.y<1);bar(1-el/T);api.score(`건진 쓰레기 ${got} · 걸린 물고기 ${fish}`);if(el>=T){const tot=got+miss;api.finish(tot?Math.max(0,(got-fish)/tot):0)}}));
  api.pad({left:()=>setLane(lane-1),right:()=>setLane(lane+1)});api.onEnd(()=>stop.forEach(f=>f()))},
 // 15 아홉 칸 두더지
 tap(sp,api){const T=api.easy?22:18,show=api.easy?1.3:.95;let hits=0,miss=0,total=0,el=0,spawn=0;const cells=Array(9).fill(null);const stop=[];
  api.stage.innerHTML=`<div class="mg-grid">${cells.map((_,k)=>`<button type="button" data-k="${k}" aria-label="칸 ${k+1}"></button>`).join('')}</div>`;
  const btns=$$('.mg-grid button',api.stage),bar=timebar(api.stage);
  function hit(k){const c=cells[k];if(!c)return;if(c.bad){hits++;api.good();btns[k].className='yes'}else{miss++;api.bad();btns[k].className='no'}cells[k]=null;setTimeout(()=>{btns[k].textContent='';btns[k].className=''},180);api.score(`뗀 진드기 ${hits} · 놀란 벌 ${miss}`)}
  btns.forEach(b=>b.onclick=()=>hit(+b.dataset.k));const map=['7','8','9','4','5','6','1','2','3'];stop.push(keyOn(e=>{const k=map.indexOf(e.key);if(k>=0){e.preventDefault();hit(k)}}));
  stop.push(loop(dt=>{el+=dt;spawn+=dt;const now=el;cells.forEach((c,k)=>{if(c&&now>c.until){cells[k]=null;btns[k].textContent='';btns[k].className=''}});if(spawn>(api.easy?.65:.48)){spawn=0;const free=cells.map((c,k)=>c?-1:k).filter(k=>k>=0);if(free.length){const k=pick(free),bad=Math.random()<.62;if(bad)total++;cells[k]={bad,until:now+show};btns[k].textContent=pick(bad?sp.bad:sp.good);btns[k].className='up '+(bad?'mite':'bee')}}bar(1-el/T);if(el>=T)api.finish(total?Math.max(0,(hits-miss)/total):0)}));
  api.score('뗀 진드기 0');api.onEnd(()=>stop.forEach(f=>f()))},
 // 16 흘러가는 글에서 신고하기
 feed(sp,api){const T=api.easy?24:20;let el=0,spawn=0,rows=[],rep=0,wrong=0,missed=0,bads=0;const stop=[];
  api.stage.innerHTML=`<div class="mg-feed"></div>`;const box=$('.mg-feed',api.stage),bar=timebar(api.stage);
  stop.push(loop(dt=>{el+=dt;spawn+=dt;if(spawn>(api.easy?1.25:.95)&&el<T-2){spawn=0;const bad=Math.random()<.5;if(bad)bads++;const r={y:1,bad,el:document.createElement('div')};r.el.className='mg-post';r.el.innerHTML=`<span>${esc(pick(bad?sp.bad:sp.good))}</span><button type="button">신고</button>`;$('button',r.el).onclick=()=>{if(r.done)return;r.done=true;if(r.bad){rep++;api.good();r.el.classList.add('yes')}else{wrong++;api.bad();r.el.classList.add('no')}};box.append(r.el);rows.push(r)}
   for(const r of rows){r.y-=dt*(api.easy?.16:.21);r.el.style.top=r.y*100+'%';if(r.y<-.2&&!r.gone){r.gone=true;if(r.bad&&!r.done)missed++;r.el.remove()}}rows=rows.filter(r=>!r.gone);bar(1-el/T);api.score(`신고 ${rep} · 잘못 누름 ${wrong} · 놓침 ${missed}`);if(el>=T)api.finish(bads?Math.max(0,(rep-wrong)/bads):0)}));
  api.onEnd(()=>stop.forEach(f=>f()))},
 // 17 실선 따라 박기
 trace(sp,api){const T=api.easy?20:16;let el=0,y=.5,vy=0,hold=false,on=0,tot=0;const pts=[];const stop=[];
  api.stage.innerHTML=`<div class="mg-trace"><canvas width="520" height="200" aria-hidden="true"></canvas><button type="button" class="mg-main">누르고 있는다</button></div>`;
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
  api.pad({aDown:down,aUp:up});api.onEnd(()=>stop.forEach(f=>f()))}};

const RESTKIT={
 breath(sp,api){const N=4;let n=0,good=0,hold=false,v=0;const stop=[];
  api.stage.innerHTML=`<div class="mg-breath"><button type="button" class="mg-circle" aria-label="누르고 있기"><i></i><span>들이쉰다</span></button><div class="mg-dots">${'<i></i>'.repeat(N)}</div></div>`;
  const ring=$('.mg-circle i',api.stage),lab=$('.mg-circle span',api.stage),dots=$$('.mg-dots i',api.stage),c=$('.mg-circle',api.stage);
  stop.push(loop(dt=>{v=hold?Math.min(1.25,v+dt/3):Math.max(0,v-dt/1.6);ring.style.transform=`scale(${.3+v*.7})`;ring.classList.toggle('full',v>=.92&&v<=1.12);lab.textContent=hold?(v>=.92?'놓는다':'들이쉰다'):(n>=N?'':'누른다')}));
  const down=e=>{e?.preventDefault?.();if(n<N)hold=true},up=()=>{if(!hold)return;hold=false;const ok=v>=.92&&v<=1.12;if(ok){good++;api.rest()}dots[n].className=ok?'on':'off';n++;api.score(`숨 ${n} / ${N}`);if(n>=N)setTimeout(()=>api.finish(good/N),700)};
  c.addEventListener('pointerdown',down);c.addEventListener('pointerup',up);c.addEventListener('pointerleave',up);
  stop.push(keyOn(e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();down()}}));const ku=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();up()}};document.addEventListener('keyup',ku);stop.push(()=>document.removeEventListener('keyup',ku));
  api.pad({aDown:down,aUp:up});api.score(`숨 0 / ${N}`);api.onEnd(()=>stop.forEach(f=>f()))},
 stars(sp,api){const N=7,pts=[];let tries=0;while(pts.length<N&&tries<400){tries++;const p=[8+Math.random()*84,10+Math.random()*78];if(pts.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>17))pts.push(p)}let at=0,miss=0;const stop=[];
  api.stage.innerHTML=`<div class="mg-sky"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points=""/></svg>${pts.map((p,k)=>`<button type="button" style="left:${p[0]}%;top:${p[1]}%" data-k="${k}" aria-label="별 ${k+1}">${k+1}</button>`).join('')}</div>`;
  const line=$('polyline',api.stage),btns=$$('.mg-sky button',api.stage);
  function press(k){if(k===at){btns[k].classList.add('lit');api.rest();at++;line.setAttribute('points',pts.slice(0,at).map(p=>p.join(',')).join(' '));api.score(`별 ${at} / ${N}`);if(at===N)setTimeout(()=>api.finish(Math.max(.5,1-miss*.1)),800)}else{miss++;btns[k].classList.add('shake');setTimeout(()=>btns[k].classList.remove('shake'),300)}}
  btns.forEach(b=>b.onclick=()=>press(+b.dataset.k));stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=N){e.preventDefault();press(d-1)}}));api.score(`별 0 / ${N}`);api.onEnd(()=>stop.forEach(f=>f()))}};

window.LRMG={WORK,REST,KIT,RESTKIT};
})();
