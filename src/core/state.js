// @order 0001
for(const st of Object.values(STAGES))for(const k in st.ev)st.ev[k].id=k;

// @order 0002
let SID=13,CUR=STAGES[13],START=CUR.start,HOPE_ADAPT=CUR.hope.min,HOPE_FLOOR=CUR.hope.floor;

// @order 0014
let lastOutcome=null;

// @order 0031
let labels=CUR.labels;

// @order 0032
let step=0, stats=[...START],history=[],last='',end='',unlocked='',flags={},RNG=Math.random,RUN=buildRun(Math.random),lastNote='';

// @order 0033
let earnedHope=false;

// @order 0034
let view='map',deltas=[0,0,0,0];
