import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function pairs(sp,api){const cards=shuffle(sp.pairs.flatMap((p,k)=>[[p[0],k],[p[1],k]]));let open=[],done=0,moves=0,lock=false;
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-10/game.html");
  const btns=$$('.mg-pairs button',api.stage);
  btns.forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(lock||b.classList.contains('open'))return;b.classList.add('open');b.setAttribute('aria-label',cards[k][0]);api.tick();open.push(k);if(open.length===2){moves++;const [a,c]=open;if(cards[a][1]===cards[c][1]){done++;api.good();btns[a].classList.add('done');btns[c].classList.add('done');open=[];if(done===sp.pairs.length){const best=sp.pairs.length;api.finish(Math.max(.2,Math.min(1,(best+3)/moves)))}}else{lock=true;setTimeout(()=>{btns[a].classList.remove('open');btns[c].classList.remove('open');btns[a].setAttribute('aria-label','뒤집힌 카드');btns[c].setAttribute('aria-label','뒤집힌 카드');open=[];lock=false},700)}api.score(`짝 ${done} / ${sp.pairs.length} · 뒤집은 횟수 ${moves}`)}});
  api.score(`짝 0 / ${sp.pairs.length}`)}
