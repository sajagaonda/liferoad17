// ───────── 알림
function toast(kicker,text){const n=document.createElement('div');n.className='lr-toast';n.setAttribute('role','status');n.innerHTML=__LR_TEMPLATE__("src/systems/extended/notifications/notifications-01.html");document.body.append(n);setTimeout(()=>n.classList.add('out'),3200);setTimeout(()=>n.remove(),3800)}
function sfx(kind){try{if(typeof ctx==='undefined'||!ctx||ctx.state!=='running'||!cfg.on)return;const t=ctx.currentTime+.01;const T=(n,d,a,w,k)=>tone(n,t+d,fx,a,w,k);
 if(kind==='good'){T(76,0,.05,.35,'marimba');T(83,.07,.04,.4,'marimba')}else if(kind==='bad'){T(50,0,.05,.4,'pluck')}else if(kind==='tick'){T(88,0,.02,.12,'pluck')}
 else if(kind==='crisis'){T(38,0,.07,2.4,'pad');T(45,.25,.05,2,'pad');T(57,.5,.03,1.2,'bell')}else if(kind==='secret'){[60,64,67,71,74,79].forEach((n,i)=>T(n,i*.12,.05,2.2,'bell'))}
 else if(kind==='rest'){[67,71,74,79].forEach((n,i)=>T(n,i*.22,.045,2.6,'bell'));T(43,0,.04,3,'padsine')}else if(kind==='letter'){T(79,0,.04,.6,'bell');T(84,.12,.04,.8,'bell')}}catch(e){}}

// ───────── 미니게임 틀 (놀이 자체는 minigames.js)
