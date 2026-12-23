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
const _home=window.home;window.home=function(){_home();const r=LS.get('lr17-run',null);const menu=$('.homemenu',root);if(menu&&r&&r.v===14&&!(history.length&&!end)){menu.insertAdjacentHTML('afterbegin',__LR_TEMPLATE__("src/systems/extended/hooks/hooks-01.html"))}};
const _select=window.selectStar;window.selectStar=function(i){_select(i);const p=$('#star-inspector');if(!p||!STAGES[i])return;const seen=endsSeen(i),all=['hope','survive','broken','secret'];const nm={hope:'희망',survive:'버팀',broken:'멈춤',secret:'숨은 결말'};
 p.querySelector('.stage-title')?.insertAdjacentHTML('afterend',__LR_TEMPLATE__("src/systems/extended/hooks/hooks-02.html"))};

