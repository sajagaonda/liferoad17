// @order 0041
const POS=[[10,15],[29,9],[48,15],[68,8],[88,16],[18,35],[39,34],[59,32],[80,36],[9,59],[29,56],[49,57],[70,55],[90,60],[20,82],[47,84],[78,83]];

// @order 0042
const EDGES=[[0,1],[1,2],[2,3],[3,4],[0,5],[1,6],[2,7],[3,8],[4,8],[5,6],[6,7],[7,8],[5,9],[6,10],[7,11],[8,12],[8,13],[9,10],[10,11],[11,12],[12,13],[9,14],[10,14],[11,15],[12,16],[13,16],[14,15],[15,16]];

// @order 0043
let selectedStar=13;

// @order 0046
function profile(i){return __LR_TEMPLATE__("src/pages/constellation/profile.html")}

// @order 0047
function crystal(i){return __LR_TEMPLATE__("src/pages/constellation/crystal.html")}

// @order 0048
function selectStar(i){selectedStar=i;document.querySelectorAll('.constellation .star').forEach((b,j)=>{b.classList.toggle('selected',j===i-1);b.setAttribute('aria-pressed',String(j===i-1))});const p=document.getElementById('star-inspector');if(!p)return;p.style.setProperty('--goal',SDG_COLORS[i-1]);const r=rec(i),ok=!!STAGES[i];p.innerHTML=__LR_TEMPLATE__("src/pages/constellation/selectStar.html")}

// @order 0050
function map(){mode('map');root.style.backgroundImage='';root.innerHTML=__LR_TEMPLATE__("src/pages/constellation/constellation.html");selectStar(selectedStar)}
