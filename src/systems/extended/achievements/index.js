// ───────── 오래 남는 기록
const ACH=[
 ['first_end','첫 번째 삶','한 사람의 이야기를 끝까지 살아 보았습니다.'],
 ['first_hope','첫 희망의 별','처음으로 희망의 별을 되찾았습니다.'],
 ['hope_5','다섯 개의 별','희망의 별 다섯 개를 되찾았습니다.'],
 ['hope_17','열일곱 개의 별','모든 별을 되찾았습니다.'],
 ['broken_1','멈춘 길에서','멈춘 길의 결말을 처음 보았습니다. 그것도 누군가의 현실입니다.'],
 ['secret_1','숨은 결말','희망 너머의 결말을 처음 찾았습니다.'],
 ['secret_5','함께 여는 문','숨은 결말 다섯 개를 찾았습니다.'],
 ['all_ends','한 사람의 네 갈래','한 사람의 네 가지 결말을 모두 보았습니다.'],
 ['rest_found','숨어 있던 쉼표','쉼을 고른 끝에 숨은 쉼표를 찾았습니다.'],
 ['rest_5','쉬어 가는 법','다섯 사람의 삶에서 쉼표를 찾았습니다.'],
 ['work_first','손끝으로','미니게임을 처음 해 보았습니다.'],
 ['work_perfect','손끝의 달인','미니게임에서 만점을 받았습니다.'],
 ['work_10','열 가지 일','열 사람의 일을 손으로 해 보았습니다.'],
 ['crisis_ok','고비를 넘다','고비에서 불확실한 길이 열렸습니다.'],
 ['bond_1','우체부와의 첫 인사','우체부와 처음 이야기를 나누었습니다.'],
 ['bond_5','우체부의 단골','다섯 사람의 삶에서 우체부와 인연을 맺었습니다.'],
 ['bond_17','우체부의 수첩','열일곱 사람 모두의 이야기가 우체부의 수첩에 적혔습니다.'],
 ['letter_1','첫 소포','다른 삶으로 첫 소포를 보냈습니다.'],
 ['letter_17','이어진 별자리','열일곱 개의 소포가 모두 오갔습니다.'],
 ['explore_half','갈림길 탐험가','한 사람의 갈림길 절반 이상을 걸어 보았습니다.']];
function achGot(){return LS.get('lr17-ach',{})}
function ach(id){const g=achGot();if(g[id])return;g[id]=Date.now();LS.set('lr17-ach',g);const a=ACH.find(x=>x[0]===id);if(a)toast('도전 과제 달성',a[1]);try{window.lr17Steam?.activate?.(id)}catch(e){}}
function endsSeen(id){return LS.get('lr17-ends-'+id,[])}
function addEnd(id,k){const a=endsSeen(id);if(!a.includes(k)){a.push(k);LS.set('lr17-ends-'+id,a)}}
function bondSet(){return LS.get('lr17-bond',[])}
function lettersSent(){return LS.get('lr17-letters',[])}
function restSet(){return LS.get('lr17-rest',[])}
function workSet(){return LS.get('lr17-work',[])}
function explored(id){return LS.get('lr17-explore-'+id,[])}
function stageChoiceTotal(st){return new Set(st.slots.flat()).size*3}

