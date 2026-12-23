// @order 0068
document.addEventListener("keydown",e=>{if(document.querySelector(".cinematic-overlay")||e.target.closest?.(".audio-panel")||view!=="play"||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==="BUTTON"&&e.key==="Enter")return;const i=["a","b","c"].indexOf(e.key.toLowerCase());const n=["1","2","3"].indexOf(e.key);if(i>=0||n>=0){e.preventDefault();choose(i>=0?i:n)}});
