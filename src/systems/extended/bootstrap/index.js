// ───────── 머리 메뉴에 단추 하나
const nav=$('header nav');if(nav&&!$('#lr-menu-btn'))nav.insertAdjacentHTML('beforeend','<button id="lr-menu-btn" onclick="lr17.menu()">메뉴</button>');
applySet();
setTimeout(()=>{if(view==='home')window.home()},0);
window.lr17={menu,backlog,achievements,notebook,close:closeModal,reset:resetAll,resetYes,full,load:()=>{if(!loadRun())toast('이어 하기','저장된 판을 불러오지 못했습니다.')},
 set(k,v){SET[k]=v;saveSet();if(k==='full')return;menu();if(view==='play')play()},WORK,REST,ACH,openMini,_rs:()=>RS};
