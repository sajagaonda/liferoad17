// @order 0056
function bars(){const colors=['#e5ba7e','#8eb9d5','#b8a2db','#8bc4a9'],icons=['◈','♧','◇','✿'];return __LR_TEMPLATE__("src/components/resources/bars.html")}

// @order 0057
const ICONS=['◈','♧','◇','✿'],SCOL=['#e5ba7e','#8eb9d5','#b8a2db','#8bc4a9'];

// @order 0059
function fmtDelta(o,n,skipZero){return labels.map((x,j)=>skipZero&&n[j]===o[j]?'':`${x} ${n[j]-o[j]>=0?'+':''}${n[j]-o[j]}`).filter(Boolean).join(' / ')}
