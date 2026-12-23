import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../../common/helpers.js';
export function stars(sp,api){const N=7,pts=[];let tries=0;while(pts.length<N&&tries<400){tries++;const p=[8+Math.random()*84,10+Math.random()*78];if(pts.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>17))pts.push(p)}let at=0,miss=0;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/rest/stars/game.html");
  const line=$('polyline',api.stage),btns=$$('.mg-sky button',api.stage);
  function press(k){if(k===at){btns[k].classList.add('lit');api.rest();at++;line.setAttribute('points',pts.slice(0,at).map(p=>p.join(',')).join(' '));api.score(`별 ${at} / ${N}`);if(at===N)setTimeout(()=>api.finish(Math.max(.5,1-miss*.1)),800)}else{miss++;btns[k].classList.add('shake');setTimeout(()=>btns[k].classList.remove('shake'),300)}}
  btns.forEach(b=>b.onclick=()=>press(+b.dataset.k));stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=N){e.preventDefault();press(d-1)}}));api.score(`별 0 / ${N}`);api.onEnd(()=>stop.forEach(f=>f()))}
