// @order 0063
const END_KO={'Hopeful Road':'희망의 길','Surviving Road':'버텨낸 길','Broken Road':'멈춘 길'};

// @order 0064
function EK(){return CUR.endings[end==='Hopeful Road'?'hope':end==='Broken Road'?'broken':'survive']}

// @order 0066
function ending(){mode('ending');endingScene();const hi=CUR.hope.idx,broke=labels.filter((n,i)=>stats[i]<=CUR.limit),low=labels.filter((n,i)=>stats[i]<HOPE_FLOOR);root.innerHTML=__LR_TEMPLATE__("src/pages/ending/ending.html")}
