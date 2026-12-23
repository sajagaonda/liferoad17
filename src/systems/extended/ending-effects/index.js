// ───────── 엔딩: 숨은 결말 · 내가 남긴 것 · 소포 · 갈림길 지도
function secretNow(){const s=CUR.endings.secret;return end==='Hopeful Road'&&s&&s.need.every(f=>flags[f])}
const baseEK=EK;window.EK=function(){return secretNow()?CUR.endings.secret:baseEK()};
function pathMap(){const W=100,H=34;const xs=k=>6+k*9.8,ys=j=>7+j*10;const pts=RS.path.map((p,k)=>[xs(k),ys(p.pick)]);
 return __LR_TEMPLATE__("src/systems/extended/ending-effects/ending-effects-01.html")}
function decorateEnding(){const panel=$('.panel',root);if(!panel)return;const sec=secretNow();
 if(sec){panel.classList.add('is-secret');$('.endtag',panel)?.insertAdjacentHTML('afterend','<span class="secret-tag">숨은 결말</span>');sfx('secret')}
 const epi=(CUR.endings.epilogue||[]).filter(x=>flags[x.if]).slice(0,3);
 const L=CUR.letter;let sent='';if(L&&flags[L.if]){const s=lettersSent();const key=SID+'>'+L.to;const first=!s.includes(key);if(first){s.push(key);LS.set('lr17-letters',s)}ach('letter_1');if(s.length>=17)ach('letter_17');sent=__LR_TEMPLATE__("src/systems/extended/ending-effects/ending-effects-02.html");if(first)sfx('letter')}
 const story=$('.story-copy',panel);if(story&&(epi.length||sent))story.insertAdjacentHTML('afterend',`${epi.length?__LR_TEMPLATE__("src/systems/extended/ending-effects/ending-effects-03.html"):''}${sent}${RS.bonus.length?__LR_TEMPLATE__("src/systems/extended/ending-effects/ending-effects-04.html"):''}`);
 const det=$('details',panel);if(det)det.insertAdjacentHTML('beforebegin',pathMap());
 const k=end==='Hopeful Road'?(sec?'secret':'hope'):end==='Broken Road'?'broken':'survive';addEnd(SID,k);if(sec)addEnd(SID,'hope');
 ach('first_end');if(end==='Hopeful Road')ach('first_hope');if(end==='Broken Road')ach('broken_1');if(hopeCount()>=5)ach('hope_5');if(hopeCount()>=17)ach('hope_17');
 const secN=Object.keys(STAGES).filter(i=>endsSeen(+i).includes('secret')).length;if(sec)ach('secret_1');if(secN>=5)ach('secret_5');if(['hope','survive','broken','secret'].every(x=>endsSeen(SID).includes(x)))ach('all_ends');
 LS.del('lr17-run')}

