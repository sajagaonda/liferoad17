// 별자리: 오간 소포를 금빛 선으로
function decorateMap(){const svg=$('.constellation svg',root);if(!svg)return;const s=lettersSent();svg.insertAdjacentHTML('beforeend',s.map(k=>{const [a,b]=k.split('>').map(Number);const A=POS[a-1],B=POS[b-1];return A&&B?__LR_TEMPLATE__("src/systems/extended/constellation-effects/constellation-effects-01.html"):''}).join(''));
 const intro=$('.mapintro',root);if(intro&&!$('.map-extra',intro))$('.mapprogressbar',intro)?.insertAdjacentHTML('afterend',__LR_TEMPLATE__("src/systems/extended/constellation-effects/constellation-effects-02.html"))}

