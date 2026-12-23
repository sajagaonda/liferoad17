// @order 0006
const SCENE_CACHE=new Map();

// @order 0007
function setScene(ev){if(ev.scene.startsWith('img:'))bg(ev.scene.slice(4));else{const k=ev.scene+'|'+(ev.fx||'')+'|'+SID;if(!SCENE_CACHE.has(k))SCENE_CACHE.set(k,sceneURI(ev.scene,ev.fx,SDG_COLORS[SID-1]));root.style.backgroundImage=`url("${SCENE_CACHE.get(k)}")`}root.dataset.fx=ev.fx||''}

// @order 0008
const INDOOR=['home','office','clinic','school','workshop','hall','img:bg1','img:bg2','room','center','sorting','smartfarm','counsel','meeting','exam','hospital','table','bedroom','ward','class_a','class_b','class_c','career','library','budget','interview','lobby','support','office','night_room','ppe_a','floor_a','floor_b','rest_a','rest_b','press_a','press_b','contract_a','contract_b','aid_a','office_b','office_c','packing','digital','grandma_room','kitchen','hall','home_office','training','prep_room','damaged_house','shelter','repair','refill','circulation','gear_shed','fish_meeting','v_room','v_screen','v_desk','v_cafe','v_center','v_law','v_corridor','v_counsel','t_studio','t_warehouse','t_meeting','t_coop','t_inspect','w_kitchen','w_hall','e_lab','m_hall','b_kitchen','b_hall'];

// @order 0009
// 스테이지 전용 그림을 설원해와 같은 깊이 움직임 장치에 올린다(가로등 불빛 없는 kind 5)
function artRig(sc){const k=(sc||'').startsWith('img:s')?sc.slice(4):'';if(!k||!ART_RATIO[k])return '';if(!cinematicScenes[k]){cinematicAssets[k+'-plate']=IMG[k];cinematicScenes[k]={ratio:ART_RATIO[k],kind:5}}return k}

// @order 0010
function sceneKind(sc){return /^img:s\d\d_/.test(sc||'')?sc.slice(8):sc}

// @order 0011
function isOutdoor(ev){return !!ev&&!INDOOR.includes(sceneKind(ev.scene))}

// @order 0037
function bg(k){root.style.backgroundImage=k?`url('${IMG[k]}')`:''}

// @order 0065
function endingScene(){if(CUR.art==='painted'){bg(end==='Broken Road'?'end0':end==='Hopeful Road'?'end1':'bg3');return}const lastEv=RUN[Math.max(0,Math.min(9,step-1))];setScene({scene:lastEv.scene,fx:end==='Hopeful Road'?'bright':end==='Broken Road'?'night':'dusk'})}
