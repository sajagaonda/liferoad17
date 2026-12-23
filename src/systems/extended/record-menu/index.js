function achievements(){const g=achGot();modal(__LR_TEMPLATE__("src/systems/extended/record-menu/record-menu-01.html"),'ach')}
function notebook(){const b=bondSet();const rows=Object.entries(STAGES).map(([id,st])=>{const yev=Object.values(st.ev).find(e=>e.yun);return __LR_TEMPLATE__("src/systems/extended/record-menu/record-menu-02.html")}).join('');
 const all=b.length>=17?__LR_TEMPLATE__("src/systems/extended/record-menu/record-menu-03.html"):__LR_TEMPLATE__("src/systems/extended/record-menu/record-menu-04.html");
 modal(__LR_TEMPLATE__("src/systems/extended/record-menu/record-menu-05.html"),'note')}
function resetAll(){const m=modal(__LR_TEMPLATE__("src/systems/extended/record-menu/record-menu-06.html"),'confirm')}
function resetYes(){try{Object.keys(localStorage).filter(k=>k.startsWith('lr17-')&&k!==SET_KEY).forEach(k=>localStorage.removeItem(k))}catch(e){}closeModal();toast('기록','모두 지웠습니다.');map()}
function full(){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(e){}setTimeout(menu,200)}

