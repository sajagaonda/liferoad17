// @order 0027
function goalPage(i){if(STAGES[i]){atlas(i);return}mode('atlas');bg(null);root.innerHTML=__LR_TEMPLATE__("src/pages/atlas/goalPage.html")}

// @order 0028
function atlasIndex(){mode('atlas');bg(null);root.style.backgroundImage=`url("./assets/common/map-background.webp")`;root.innerHTML=__LR_TEMPLATE__("src/pages/atlas/atlasIndex.html")}

// @order 0067
function atlas(i=SID){const st=STAGES[i];mode('atlas');if(st?.art==='painted')bg('bg3');else if(st){const e=st.ev[[].concat(st.slots[0])[0]];root.style.backgroundImage=`url("${sceneURI(e.scene,'',SDG_COLORS[i-1])}")`}root.innerHTML=__LR_TEMPLATE__("src/pages/atlas/atlas.html")}
