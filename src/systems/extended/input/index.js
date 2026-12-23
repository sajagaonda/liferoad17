// ───────── 키보드 · 게임 패드
function focusables(){const scope=$('.lr-menu')||MG.active||$('.cinematic-overlay')||root;return $$('button:not([disabled]),a[href],summary',scope).filter(b=>b.offsetParent!==null&&!b.closest('[hidden]'))}
function move(dir){const f=focusables();if(!f.length)return;const cur=f.indexOf(document.activeElement);const n=cur<0?0:(cur+dir+f.length)%f.length;f[n].focus()}
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='Escape'){if($('.lr-menu')){e.preventDefault();closeModal();return}if(MG.active||$('.cinematic-overlay'))return;if(['play','intro','ending','map','atlas'].includes(view)){e.preventDefault();menu()}return}
 if($('.lr-menu')||MG.active){if(e.key==='ArrowDown'||e.key==='ArrowRight'&&!MG.active){e.preventDefault();move(1)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'&&!MG.active){e.preventDefault();move(-1)}return}
 if((e.key==='l'||e.key==='L')&&view==='play'){e.preventDefault();backlog();return}
 if(e.key==='ArrowDown'){e.preventDefault();move(1)}if(e.key==='ArrowUp'){e.preventDefault();move(-1)}});
let padPrev=[],padRaf=0;
function padLoop(){const gp=(navigator.getGamepads?.()||[]).find(Boolean);if(!gp){padRaf=0;return}const b=gp.buttons.map(x=>x.pressed);const ax=gp.axes||[];const pressed=i=>b[i]&&!padPrev[i],released=i=>!b[i]&&padPrev[i];
 const up=pressed(12)||(ax[1]<-.6&&!(padPrev.ay<-.6)),down=pressed(13)||(ax[1]>.6&&!(padPrev.ay>.6)),left=pressed(14)||(ax[0]<-.6&&!(padPrev.ax<-.6)),right=pressed(15)||(ax[0]>.6&&!(padPrev.ax>.6));
 if(MG.active&&MG.pad){if(up&&MG.pad.up)MG.pad.up();if(down&&MG.pad.down)MG.pad.down();if(left&&MG.pad.left)MG.pad.left();if(right&&MG.pad.right)MG.pad.right();if(pressed(0)&&MG.pad.a)MG.pad.a();if(pressed(0)&&MG.pad.aDown)MG.pad.aDown();if(released(0)&&MG.pad.aUp)MG.pad.aUp()}
 if(!(MG.active&&MG.pad)){if(up||left)move(-1);if(down||right)move(1)}
 if(pressed(0)&&!(MG.active&&MG.pad&&(MG.pad.a||MG.pad.aDown))){const a=document.activeElement;if(a&&a!==document.body)a.click();else move(1)}
 if(pressed(1)){if($('.lr-menu'))closeModal();else if(view==='play')backlog()}
 if(pressed(9)){if($('.lr-menu'))closeModal();else menu()}
 padPrev=b;padPrev.ax=ax[0];padPrev.ay=ax[1];padRaf=requestAnimationFrame(padLoop)}
window.addEventListener('gamepadconnected',()=>{toast('게임 패드','연결되었습니다. 십자키로 이동, A로 선택합니다.');if(!padRaf)padRaf=requestAnimationFrame(padLoop)});
// 미니게임이 끝나면 패드 전용 동작을 지운다
new MutationObserver(()=>{if(!MG.active)MG.pad=null}).observe(document.body,{childList:true});

