// @order 0058
function josa(w,a,b){const c=w.charCodeAt(w.length-1)-0xAC00;return w+(c>=0&&c<11172&&c%28?a:b)}

// @order 0060
function impact(v){const ds=v.risk?[v.risk.ok.d,v.risk.fail.d]:[v.d];const hit=[0,1,2,3].filter(j=>ds.some(d=>Math.abs(d[j])>=5));return __LR_TEMPLATE__("src/pages/gameplay/impact.html")}

// @order 0061
function play(){mode('play');const s=RUN[step];setScene(s);root.innerHTML=__LR_TEMPLATE__("src/pages/gameplay/gameplay.html")}
