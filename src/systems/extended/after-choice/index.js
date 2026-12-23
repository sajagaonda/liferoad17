// ───────── 고르기 이후: 쉼 · 우체부 · 기록
function afterChoose(ev,i,c){const rec={id:ev.id,t:ev.t,pick:i,l:choiceView(c,flags).l,risk:lastOutcome?.risk||'',crisis:!!ev.crisis,text:ev.text,res:last};RS.path.push(rec);
 const ex=explored(SID);const key=ev.id+':'+i;if(!ex.includes(key)){ex.push(key);LS.set('lr17-explore-'+SID,ex);if(ex.length>=stageChoiceTotal(CUR)/2)ach('explore_half')}
 if(ev.crisis&&lastOutcome?.risk==='ok')ach('crisis_ok');
 if(c.rest)RS.rest++;
 if(c.bond){const b=bondSet();const first=!b.includes(SID);if(first){b.push(SID);LS.set('lr17-bond',b)}ach('bond_1');if(b.length>=5)ach('bond_5');if(b.length>=17)ach('bond_17');
  if(view==='play'&&b.length>=3){const k=lowestIdx();bump(k,2,'우체부의 답장');play()}}
 if(view==='play'&&!RS.restDone&&(RS.rest>=2||RS.rest>=1&&stats[1]<=CUR.limit+25)&&SET.mini&&REST[SID]){RS.restDone=true;const R=Object.assign({idx:1},REST[SID]);sfx('rest');setTimeout(()=>{if(view!=='play'||MG.active){RS.restDone=false;return}openMini(R,true,(ratio,reward)=>{bump(1,reward,R.title);if(ratio>=.999){const k=lowestIdx();if(k!==1)bump(k,2,'푹 쉰 다음 날')}const rs=restSet();if(!rs.includes(SID)){rs.push(SID);LS.set('lr17-rest',rs)}toast('숨은 쉼표','쉼을 고른 끝에 쉼표 하나를 찾았다.');ach('rest_found');if(rs.length>=5)ach('rest_5');saveRun();play()})},450)}
 saveRun()}

