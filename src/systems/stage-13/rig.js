// @order 0069
const RIG14_POSES={"think": {"w": 228, "h": 718, "uri": "./assets/characters/stage-13/rig/poses/think.png"}, "look": {"w": 247, "h": 718, "uri": "./assets/characters/stage-13/rig/poses/look.png"}, "phone": {"w": 251, "h": 716, "uri": "./assets/characters/stage-13/rig/poses/phone.png"}, "point": {"w": 388, "h": 717, "uri": "./assets/characters/stage-13/rig/poses/point.png"}, "open": {"w": 411, "h": 723, "uri": "./assets/characters/stage-13/rig/poses/open.png"}}, RIG14_MOODS={"neutral": {"w": 400, "h": 470, "uri": "./assets/characters/stage-13/rig/moods/neutral.png"}, "worried": {"w": 404, "h": 470, "uri": "./assets/characters/stage-13/rig/moods/worried.png"}, "sad": {"w": 404, "h": 466, "uri": "./assets/characters/stage-13/rig/moods/sad.png"}, "determined": {"w": 422, "h": 488, "uri": "./assets/characters/stage-13/rig/moods/determined.png"}, "hopeful": {"w": 420, "h": 485, "uri": "./assets/characters/stage-13/rig/moods/hopeful.png"}};

// @order 0070
let previousRigPose=null,rigSerial=0;

// @order 0071
function rigMood(){return stageMood()}

// @order 0072
const RIG_POSE_BY_EVENT={first:'look',refund:'phone',staff:'think',cold:'look',warm:'look',offer:'phone',rain:'point',drought:'think',ledger:'think',meeting:'open',spring:'point',late:'open'};

// @order 0073
function rigPose(){if(view==='intro')return 'think';if(view==='ending')return end==='Hopeful Road'?'open':end==='Broken Road'?'think':'look';return RIG_POSE_BY_EVENT[RUN[step]?.id]||'think'}

// @order 0074
// Articulated cutout rig: polygon clips follow each approved pose. All coordinates normalized to its silhouette.
const RIG_JOINTS={
 think:{head:[[.32,0],[1,0],[1,.145],[.63,.17],[.47,.16],[.32,.14]],neck:[.60,.16],left:[[0,.17],[.34,.14],[.49,.28],[.85,.28],[.90,.36],[.42,.39],[0,.38]],ls:[.25,.19],right:[[.65,.13],[.93,.14],[1,.22],[1,.39],[.64,.39],[.57,.28]],rs:[.83,.20]},
 look:{head:[[.23,0],[.82,0],[.84,.15],[.64,.17],[.34,.16],[.23,.12]],neck:[.53,.16],left:[[0,.17],[.34,.15],[.46,.25],[.34,.43],[.05,.44],[0,.34]],ls:[.24,.19],right:[[.73,.15],[1,.18],[1,.42],[.77,.43],[.69,.29]],rs:[.79,.19]},
 phone:{head:[[.30,0],[.80,0],[.82,.13],[.68,.17],[.40,.17],[.30,.12]],neck:[.53,.16],left:[[0,.17],[.36,.15],[.48,.27],[.57,.32],[.39,.39],[0,.4]],ls:[.22,.19],right:[[.76,.11],[1,.13],[1,.4],[.69,.39],[.61,.24]],rs:[.82,.19]},
 point:{head:[[.15,0],[.52,0],[.52,.15],[.36,.17],[.18,.16]],neck:[.36,.16],left:[[0,.17],[.29,.15],[.42,.30],[.43,.39],[0,.42]],ls:[.17,.19],right:[[.48,.14],[1,.07],[1,.19],[.57,.28],[.47,.34]],rs:[.50,.19]},
 open:{head:[[.39,0],[.70,0],[.70,.15],[.59,.17],[.44,.17],[.39,.12]],neck:[.54,.16],left:[[0,.32],[.30,.15],[.43,.18],[.40,.34],[.12,.45],[0,.45]],ls:[.35,.19],right:[[.68,.16],[.83,.18],[1,.34],[1,.45],[.87,.44],[.67,.34]],rs:[.73,.19]}
};

// @order 0075
function rigSvg(key){const p=RIG14_POSES[key],j=RIG_JOINTS[key],id='r14'+(++rigSerial);const poly=pts=>pts.map(([x,y])=>`${x*p.w},${y*p.h}`).join(' ');const pivot=pt=>`${pt[0]*p.w}px ${pt[1]*p.h}px`;const image=__LR_TEMPLATE__("src/systems/stage-13/rigSvg.html");return __LR_TEMPLATE__("src/systems/stage-13/rigSvg-02.html")}

// @order 0076
function rigActor(){let key=rigPose(),prev=previousRigPose;previousRigPose=key;return __LR_TEMPLATE__("src/systems/stage-13/rigActor.html")}

// @order 0077
function rigPortrait(){return RIG14_MOODS[rigMood()].uri}
