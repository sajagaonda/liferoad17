// @order 0003
function buildRun(rand){return stageRun(CUR,rand)}

// @order 0004
function endingOf(s,done){return stageEnding(CUR,s,done)}

// @order 0005
function useStage(id){document.body.dataset.stage=String(id).padStart(2,'0');SID=id;CUR=STAGES[id];START=CUR.start;HOPE_ADAPT=CUR.hope.min;HOPE_FLOOR=CUR.hope.floor;labels=CUR.labels;document.body.classList.toggle('stage-flat',CUR.art!=='painted');document.documentElement.style.setProperty('--stage',SDG_COLORS[id-1]);for(const u of Object.values(EXPR[id]||{})){const im=new Image();im.src=u;im.decode?.().catch(()=>{})}if(FULLBODY[id]){const im=new Image();im.src=FULLBODY[id]}}

// @order 0039
function resumeGame(){if(!end&&step<10)play()}

// @order 0049
function playStage(i){if(!STAGES[i])return;if(SID!==i){step=0;history=[];end='';last='';lastNote='';previousRigPose=null}useStage(i);intro()}

// @order 0053
function firstEv(){return CUR.ev[[].concat(CUR.slots[0])[0]]}

// @order 0055
function start(){previousRigPose=null;lastOutcome=null;step=0;stats=[...START];history=[];last='';lastNote='';end='';deltas=[0,0,0,0];flags={};RNG=lrRng((Math.random()*4294967296)>>>0);RUN=buildRun(RNG);play()}

// @order 0062
function choose(i){const ev=RUN[step],c=ev.c[i],v=choiceView(c,flags);let d=v.d,r=v.r,rk='';if(v.risk){const o=RNG()<v.risk.p?v.risk.ok:v.risk.fail;rk=o===v.risk.ok?'ok':'fail';d=o.d;r=o.r}lastOutcome={risk:rk,sum:d.reduce((a,b)=>a+b,0),hope:d[CUR.hope.idx]};const old=stats;stats=clampStats(stats,d);if(c.set)flags[c.set]=1;last=r+' · '+fmtDelta(old,stats);history.push([step+1,v.l,last]);step++;lastNote='';if(step<10&&!endingOf(stats,false)){for(const e of RUN[step].enter||[])if(flags[e.if]){const b=stats;stats=clampStats(stats,e.d);const nz=fmtDelta(b,stats,true);lastNote=e.note+(nz?' · '+nz:'');history.push(['↳',e.note,nz])}}deltas=stats.map((x,j)=>x-old[j]);end=endingOf(stats,step===10);if(end){unlocked=end;try{localStorage.setItem('lr17-ending-'+SID,end);if(SID===13)localStorage.setItem('lr17-ending',end);if(end==='Hopeful Road')localStorage.setItem('lr17-hope-'+SID,'1')}catch(e){};ending()}else play()}
