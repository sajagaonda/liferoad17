// LifeRoad17 v0.9: independent image planes with a small procedural joint/deformation rig.
const cinematicAssets={"bg0-lift":"./assets/cinematic/bg0-lift.webp","title-plate":"./assets/cinematic/title-plate.webp","title-person":"./assets/cinematic/title-person.webp","bg3-plate":"./assets/cinematic/bg3-plate.webp","bg0-plate":"./assets/cinematic/bg0-plate.webp","blank":"./assets/cinematic/blank.png"};
const cinematicImages={};
function cinematicImage(name){return cinematicImages[name]||(cinematicImages[name]=new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=cinematicAssets[name]}))}
const cinematicScenes={title:{ratio:1920/1080,kind:1,person:true},bg0:{ratio:706/511,kind:3,lift:true,pivot:[.314,.256]},bg3:{ratio:702/534,kind:4}};
const cinematicVert=`attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
const cinematicFrag=`precision mediump float;
varying vec2 v;uniform sampler2D plate,person,lift;uniform vec2 fit,cam,pivot;uniform float time,kind,motion;
vec2 rot(vec2 p,vec2 c,float a){vec2 q=p-c; q.x*=1.77778; q=mat2(cos(a),-sin(a),sin(a),cos(a))*q; q.x/=1.77778;return q+c;}
float bell(vec2 p,vec2 center,vec2 spread){vec2 d=(p-center)/spread;return exp(-dot(d,d));}
vec4 over(vec4 a,vec4 b){return vec4(mix(a.rgb,b.rgb,b.a),1.);}
void main(){vec2 q=(v-.5)*fit/1.017+.5;float t=time;float sea=step(.5,kind)*(1.-step(1.5,kind));float man=step(1.5,kind)*(1.-step(2.5,kind));
float depth=mix(.17,.93,smoothstep(.15,.98,q.y));if(sea>.5)depth=mix(.13,.90,smoothstep(.65,.99,q.y));
vec2 b=q-cam*depth;
// Continuous depth field: distant sky, mountains, nearby ground and foreground move at different speeds.
if(sea>.5){float w=smoothstep(.69,.90,q.y);b.x+=motion*w*(sin(q.y*210.+t*1.25)+.45*sin(q.y*390.-t*.8))*.0017;b.y+=motion*w*sin(q.x*46.+t*.9)*.00065;}
else {float sky=1.-smoothstep(.17,.42,q.y);b.x+=motion*sky*sin(t*.16)*.0018;}
vec4 col=texture2D(plate,clamp(b,0.,1.));
// Local lighting, not a global brightness pulse.
if(sea>.5){float light=bell(q,vec2(.49,.83),vec2(.065,.15));col.rgb+=vec3(.055,.034,.012)*light*(.45+.55*sin(q.y*260.+t*1.5))*motion;}
else {vec2 lamp=kind<2.5?vec2(.89,.535):vec2(.90,.58);float g=bell(q,lamp,vec2(.065,.04));col.rgb+=vec3(.038,.021,.005)*g*(.5+.5*sin(t*.74))*motion*(1.-step(4.5,kind));}
// Independent chairlift pendulum, hinged at the cable joint.
vec2 lp=q-cam*.47;lp=rot(lp,pivot,motion*(.024*sin(t*1.10)+.009*sin(t*1.7)));col=over(col,texture2D(lift,lp));
// Character rig: pelvis anchor, thorax breathing, neck rotation, independent forearm sway.
vec2 p=q-cam*(sea>.5?.77:.91);
if(man>.5){float breath=sin(t*1.38)*motion;float shoulder=bell(p,vec2(.19,.48),vec2(.16,.28));p.y+=breath*.0033*shoulder;p.x+=breath*.0017*shoulder;float head=1.-smoothstep(.29,.40,p.y);vec2 h=rot(p,vec2(.215,.34),motion*.019*sin(t*.44));p=mix(p,h,head);float arm=bell(p,vec2(.16,.69),vec2(.08,.18));vec2 a=rot(p,vec2(.15,.46),motion*.013*sin(t*.91+.4));p=mix(p,a,arm);}
if(sea>.5){float shoulder=bell(p,vec2(.50,.65),vec2(.045,.07));p.y+=motion*.0017*sin(t*1.35)*shoulder;float head=1.-smoothstep(.605,.643,p.y);p=mix(p,rot(p,vec2(.497,.619),motion*.028*sin(t*.51)),head);float arm=bell(p,vec2(.478,.644),vec2(.035,.045));p.x+=motion*.0012*sin(t*.83)*arm;}
col=over(col,texture2D(person,p));gl_FragColor=vec4(clamp(col.rgb,0.,1.),1.);}`;
