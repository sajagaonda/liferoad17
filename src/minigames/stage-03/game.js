import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function memory(sp,api){const rounds=api.easy?[3,3,4]:[3,4,5];let r=0,ok=0,seq=[],at=0,input=false;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-03/game.html");
  const say=$('.mg-ask',api.stage),btns=$$('.mg-shelf button',api.stage);
  const flash=k=>{btns[k].classList.add('lit');api.tick();setTimeout(()=>btns[k].classList.remove('lit'),380)};
  function round(){if(r>=rounds.length){api.finish(ok/rounds.length);return}seq=Array.from({length:rounds[r]},()=>Math.floor(Math.random()*sp.items.length));at=0;input=false;say.textContent='본다.';api.score(`${r+1} / ${rounds.length} · 맞힌 차례 ${ok}`);seq.forEach((k,j)=>setTimeout(()=>flash(k),600+j*650));setTimeout(()=>{input=true;say.textContent='이제 같은 차례로.'},600+seq.length*650)}
  function press(k){if(!input)return;flash(k);if(k===seq[at]){at++;if(at===seq.length){ok++;api.good();input=false;say.textContent='다 챙겼다.';r++;setTimeout(round,700)}}else{api.bad();input=false;say.textContent='하나가 빠졌다.';r++;setTimeout(round,800)}}
  btns.forEach(b=>b.onclick=()=>press(+b.dataset.k));stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=sp.items.length){e.preventDefault();press(d-1)}}));
  api.onEnd(()=>stop.forEach(f=>f()));round()}
