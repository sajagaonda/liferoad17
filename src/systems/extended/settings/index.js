// ───────── 설정
const SET_KEY='lr17-settings';
const SET=Object.assign({text:'m',speed:'fast',hint:'dir',mini:true,easy:false,full:false},LS.get(SET_KEY,{}));
function saveSet(){LS.set(SET_KEY,SET);applySet()}
function applySet(){document.body.dataset.text=SET.text;document.body.classList.toggle('hint-num',SET.hint==='num')}

