import * as rules from './core/rules.js';
import { LRMG } from './generated/minigames/index.js';

// Legacy screens use global function names (including inline onclick handlers).
// Keep that compatibility boundary while core rules/minigames are real ES modules.
Object.assign(window, rules);
window.LRMG = LRMG;
const runtime = [
  '02-stage-data.js', '02-episodes.generated.js', '03-scene-art.js',
  '04-game.js', '05-cinematic.js', '06-motion.js', '07-audio.js', '09-systems.js'
];
function loadClassic(file) {
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src=new URL('./runtime/'+file,document.baseURI).href;
    script.async=false;
    script.onload=resolve;
    script.onerror=()=>reject(new Error('게임 코드 로딩 실패: '+file));
    document.head.append(script);
  });
}
async function boot(){
  for(const file of runtime) await loadClassic(file);
  document.documentElement.dataset.gameReady='true';
}
boot().catch(error=>{
  console.error(error);
  document.getElementById('root').textContent='게임을 불러오지 못했습니다. 개발자 도구 콘솔을 확인해 주세요.';
});
