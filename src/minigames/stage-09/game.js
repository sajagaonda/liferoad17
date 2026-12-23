import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function pack(sp,api){const targets=api.easy?[1000,1200,1500]:[1100,1400,1700];let b=0,sum=0,ok=0;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-09/game.html");
  const ask=$('.mg-ask',api.stage),fill=$('.mg-scale b',api.stage),txt=$('.mg-scale span',api.stage);
  function show(){const tg=targets[b];fill.style.width=Math.min(100,sum/tg*100)+'%';fill.classList.toggle('over',sum>tg);txt.textContent=`${sum} / ${tg}그램`}
  function next(){if(b>=targets.length){api.finish(ok/targets.length);return}sum=0;ask.textContent=`${['첫','두','세'][b]} 번째 상자. 손님은 ${targets[b]}그램을 주문했다.`;show();api.score(`${b+1} / ${targets.length} 상자 · 맞춘 상자 ${ok}`)}
  const add=k=>{sum+=sp.packs[k];api.tick();show()};
  $$('.mg-shelf button',api.stage).forEach(x=>x.onclick=()=>add(+x.dataset.k));$('.mg-undo',api.stage).onclick=()=>{sum=0;show()};
  $('.mg-done',api.stage).onclick=()=>{if(!sum)return;if(sum===targets[b]){ok++;api.good()}else api.bad();b++;setTimeout(next,350)};
  stop.push(keyOn(e=>{const d=parseInt(e.key,10);if(d>=1&&d<=sp.packs.length){e.preventDefault();add(d-1)}if(e.key==='Enter'){e.preventDefault();$('.mg-done',api.stage).click()}if(e.key==='Backspace'){e.preventDefault();sum=0;show()}}));
  api.onEnd(()=>stop.forEach(f=>f()));next()}
