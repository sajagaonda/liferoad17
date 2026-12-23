// ───────── 메뉴(설정 · 기록 · 지난 이야기)
function modal(html,cls=''){closeModal();const m=document.createElement('div');m.className='lr-menu '+cls;m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.innerHTML=__LR_TEMPLATE__("src/systems/extended/menu/menu-01.html");document.body.append(m);root.inert=true;setTimeout(()=>$('button',m)?.focus(),30);m.addEventListener('pointerdown',e=>{if(e.target===m)closeModal()});return m}
function closeModal(){const m=$('.lr-menu');if(m){m.remove();root.inert=!!MG.active;root.querySelector('button')?.focus({preventScroll:true})}}
const opt=(k,v,label)=>__LR_TEMPLATE__("src/systems/extended/menu/menu-02.html");
function menu(){const inRun=view==='play'||(history.length&&!end);modal(__LR_TEMPLATE__("src/systems/extended/menu/menu-03.html"),'menu')}
function backlog(){const items=RS.path.map((p,k)=>__LR_TEMPLATE__("src/systems/extended/menu/menu-04.html")).join('');const cur=view==='play'&&RUN[step]?__LR_TEMPLATE__("src/systems/extended/menu/menu-05.html"):'';modal(__LR_TEMPLATE__("src/systems/extended/menu/menu-06.html"),'log');setTimeout(()=>{const o=$('.backlog');if(o)o.scrollTop=o.scrollHeight},40)}
