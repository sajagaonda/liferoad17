import { $, $$, esc, pick, shuffle, keyOn, tag, timebar, loop } from '../common/helpers.js';
export function feed(sp,api){const T=api.easy?24:20;let el=0,spawn=0,rows=[],rep=0,wrong=0,missed=0,bads=0;const stop=[];
  api.stage.innerHTML=__LR_TEMPLATE__("src/minigames/stage-16/game.html");const box=$('.mg-feed',api.stage),bar=timebar(api.stage);
  stop.push(loop(dt=>{el+=dt;spawn+=dt;if(spawn>(api.easy?1.25:.95)&&el<T-2){spawn=0;const bad=Math.random()<.5;if(bad)bads++;const r={y:1,bad,el:document.createElement('div')};r.el.className='mg-post';r.el.innerHTML=__LR_TEMPLATE__("src/minigames/stage-16/game-02.html");$('button',r.el).onclick=()=>{if(r.done)return;r.done=true;if(r.bad){rep++;api.good();r.el.classList.add('yes')}else{wrong++;api.bad();r.el.classList.add('no')}};box.append(r.el);rows.push(r)}
   for(const r of rows){r.y-=dt*(api.easy?.16:.21);r.el.style.top=r.y*100+'%';if(r.y<-.2&&!r.gone){r.gone=true;if(r.bad&&!r.done)missed++;r.el.remove()}}rows=rows.filter(r=>!r.gone);bar(1-el/T);api.score(`신고 ${rep} · 잘못 누름 ${wrong} · 놓침 ${missed}`);if(el>=T)api.finish(bads?Math.max(0,(rep-wrong)/bads):0)}));
  api.onEnd(()=>stop.forEach(f=>f()))}
