// ───────── 저장 · 이어 하기
function saveRun(){if(!RUN?.length||end||view!=='play'&&view!=='ending')return;if(end)return;LS.set('lr17-run',{v:14,SID,step,stats,history,flags,last,lastNote,deltas,ids:RUN.map(e=>e.id),RS,seed:RS.seed,calls:RS.calls,t:Date.now()})}
function loadRun(){const r=LS.get('lr17-run',null);if(!r||r.v!==14||!STAGES[r.SID])return false;useStage(r.SID);step=r.step;stats=r.stats;history=r.history;flags=r.flags;last=r.last;lastNote=r.lastNote;deltas=r.deltas||[0,0,0,0];end='';RUN=r.ids.map(id=>CUR.ev[id]);if(RUN.some(x=>!x))return false;RS=Object.assign(newRS(),r.RS);RNG=countedRng(r.seed,r.calls);lastOutcome=null;play();return true}

