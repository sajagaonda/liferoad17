// ───────── 이번 판 기록(갈림길·쉼·미니게임)
let RS=newRS();
function newRS(){return {path:[],rest:0,restDone:false,work:{},bonus:[],letters:[],seed:0,calls:0}}
function countedRng(seed,skip=0){const r=lrRng(seed);let n=0;const f=()=>{n++;RS.calls=n;return r()};for(let i=0;i<skip;i++)f();return f}

