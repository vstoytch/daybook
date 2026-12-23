/* Where & when: the daily puzzle */
import {SCENES,ORDER} from './scenes.js';
import {viewer} from './view.js';
const $=id=>document.getElementById(id),D=Math.PI/180,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),NOW=new Date().getFullYear(),yl=y=>y<0?-y+' BC':y<1000?y+' AD':''+y;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dayNo=()=>{const n=new Date();return Math.round((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(2026,11,23))/864e5)+1};
const today=Math.max(1,dayNo()),q=+new URLSearchParams(location.search).get('n'),no=q>=1&&q<=today?Math.floor(q):today,sc=SCENES.find(s=>s.id===ORDER[(no-1)%ORDER.length]),[pn,pla,plo,py]=sc.p;
let DB={};try{DB=JSON.parse(localStorage.getItem('ww')||'{}')}catch(e){}const put=()=>{try{localStorage.setItem('ww',JSON.stringify(DB))}catch(e){}};
const st=DB[no]&&Array.isArray(DB[no].g)?DB[no]:{g:[],done:0},MAXG=4;
$('no').textContent=`Puzzle ${no}`+(no===today?' · today':'');

/* scoring */
const dist=(a,b,c,d)=>{const s=Math.sin((c-a)*D/2)**2+Math.cos(a*D)*Math.cos(c*D)*Math.sin((d-b)*D/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(s)))};
const bear=(a,b,c,d)=>{const y=Math.sin((d-b)*D)*Math.cos(c*D),x=Math.cos(a*D)*Math.sin(c*D)-Math.sin(a*D)*Math.cos(c*D)*Math.cos((d-b)*D);return(Math.atan2(y,x)/D+360)%360};
const age=NOW-py,YT=[Math.max(6,age*.03),Math.max(25,age*.10),Math.max(90,age*.28)],KT=[400,1500,4000],EM=['🟩','🟨','🟧','⬛'];
const grade=(v,t)=>v<=t[0]?0:v<=t[1]?1:v<=t[2]?2:3;
const judge=g=>{const km=dist(g[0],g[1],pla,plo),dy=g[2]-py;return{km,dy,a:grade(km,KT),b:grade(Math.abs(dy),YT)}};
const DIR=['north','north-east','east','south-east','south','south-west','west','north-west'];

/* map */
const mc=$('map'),mx=mc.getContext('2d'),im=new Image();let Z=1,cx=.5,cy=.45,pin=null;im.onload=()=>map();im.src='globe/day2k.jpg';
const W=()=>mc.clientWidth,H=()=>mc.clientHeight,X=lo=>((lo+180)/360-cx)*W()*Z+W()/2,Y=la=>((90-la)/180-cy)*H()*Z+H()/2;
function map(){const d=Math.min(devicePixelRatio||1,2),w=W(),h=H();if(!w)return;if(mc.width!==Math.round(w*d)){mc.width=Math.round(w*d);mc.height=Math.round(h*d)}mx.setTransform(d,0,0,d,0,0);cy=cl(cy,.5/Z,1-.5/Z);cx=cl(cx,.5/Z,1-.5/Z);mx.fillStyle='#0c2347';mx.fillRect(0,0,w,h);if(im.complete&&im.naturalWidth){mx.filter='brightness(1.35)';mx.drawImage(im,X(-180),Y(90),w*Z,h*Z);mx.filter='none'}
 const mark=(la,lo,c,t)=>{const x=X(lo),y=Y(la);mx.beginPath();mx.moveTo(x,y);mx.bezierCurveTo(x-13,y-15,x-12,y-31,x,y-31);mx.bezierCurveTo(x+12,y-31,x+13,y-15,x,y);mx.fillStyle=c;mx.fill();mx.lineWidth=2;mx.strokeStyle='#fff';mx.stroke();mx.fillStyle='#fff';if(t){mx.font='800 13px "Public Sans",sans-serif';mx.textAlign='center';mx.fillText(t,x,y-15)}};
 if(st.done){mx.setLineDash([6,5]);mx.strokeStyle='#ffd23f';mx.lineWidth=2;for(const g of st.g){mx.beginPath();mx.moveTo(X(g[1]),Y(g[0]));mx.lineTo(X(plo),Y(pla));mx.stroke()}mx.setLineDash([])}
 st.g.forEach((g,i)=>mark(g[0],g[1],['#2ea44f','#c79a00','#d9721c','#30364a'][judge(g).a],i+1));if(st.done)mark(pla,plo,'#1d3fbb','★');else if(pin)mark(pin[0],pin[1],'#d6303a','')}
new ResizeObserver(map).observe(mc);
const pts=new Map();let mv=0,pd=0;const zoom=(k,x=W()/2,y=H()/2)=>{const u=cx+(x-W()/2)/(W()*Z),v=cy+(y-H()/2)/(H()*Z);Z=cl(Z*k,1,14);cx=u-(x-W()/2)/(W()*Z);cy=v-(y-H()/2)/(H()*Z);map()};
mc.addEventListener('pointerdown',e=>{mc.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1)mv=0;pd=0});
mc.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()],q=Math.hypot(a[0]-b[0],a[1]-b[1]),r=mc.getBoundingClientRect();if(pd)zoom(q/pd,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);pd=q;mv=99;return}mv+=Math.abs(dx)+Math.abs(dy);if(mv>7){cx-=dx/(W()*Z);cy-=dy/(H()*Z);map()}});
const up=e=>{if(!pts.delete(e.pointerId))return;if(e.type==='pointerup'&&mv<=7&&!pts.size&&!st.done){const r=mc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;pin=[90-(cy+(y-H()/2)/(H()*Z))*180,(cx+(x-W()/2)/(W()*Z))*360-180];ui()}};mc.addEventListener('pointerup',up);mc.addEventListener('pointercancel',up);
mc.addEventListener('wheel',e=>{e.preventDefault();const r=mc.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.002),e.clientX-r.left,e.clientY-r.top)},{passive:false});$('zi').onclick=()=>zoom(1.7,pin?X(pin[1]):undefined,pin?Y(pin[0]):undefined);$('zo').onclick=()=>zoom(1/1.7);

/* year */
const KEY=[[0,-3000],[250,1],[450,1000],[650,1500],[820,1800],[1000,NOW]];const t2y=t=>{for(let i=1;i<KEY.length;i++)if(t<=KEY[i][0]){const[a,b]=KEY[i-1],[c,d]=KEY[i],y=Math.round(b+(d-b)*(t-a)/(c-a)),s=y<1000?10:y<1500?5:1;return Math.round(y/s)*s||1}return NOW},y2t=y=>{for(let i=1;i<KEY.length;i++)if(y<=KEY[i][1]){const[a,b]=KEY[i-1],[c,d]=KEY[i];return a+(c-a)*(y-b)/(d-b)}return 1000};
let yr=st.g.length?st.g[st.g.length-1][2]:1000;const setY=(y,s)=>{yr=cl(y,-3000,NOW)||1;if(!s)$('y').value=y2t(yr);$('yv').textContent=yl(yr);$('y').setAttribute('aria-valuetext',yl(yr))};
$('y').oninput=e=>setY(t2y(+e.target.value),1);for(const[id,s]of[['ym',-1],['yp',1]]){let a,b;const go=()=>{const k=yr<1000?10:yr<1500?5:1;let y=yr+s*k;if(y===0||(yr===1&&s<0))y=s<0?-10:1;setY(y)};const e=$(id);e.onpointerdown=v=>{v.preventDefault();go();a=setTimeout(()=>b=setInterval(go,60),380)};e.onpointerup=e.onpointerleave=e.onpointercancel=()=>{clearTimeout(a);clearInterval(b)};e.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();go()}}}

$('go').onclick=()=>{if(!pin||st.done)return;st.g.push([+pin[0].toFixed(2),+pin[1].toFixed(2),yr]);const j=judge(st.g[st.g.length-1]);if(j.a===0&&j.b===0)st.done=1;else if(st.g.length>=MAXG)st.done=2;DB[no]=st;put();if(st.done){pin=null;Z=1;cx=cy=.5}ui();(st.done?$('end'):$('hint')).scrollIntoView({block:'nearest',behavior:'smooth'})};
const km=k=>k<950?Math.round(k/10)*10+' km':(Math.round(k/100)*100).toLocaleString('en-GB')+' km';
function row(g,i){const j=judge(g),d=DIR[Math.round(bear(g[0],g[1],pla,plo)/45)%8],n=Math.abs(j.dy)-(g[2]*py<0?1:0);const far=n<=1?'the exact year or next to it':j.b===0?`only ${n} years off`:j.b===1?(j.dy>0?'a little earlier':'a little later'):j.b===2?(j.dy>0?'earlier':'later'):(j.dy>0?'much earlier':'much later');return`<li><span class="sq">${EM[j.a]}${EM[j.b]}</span><span>${j.a===0?`<b>Right place</b>`:`<b>${km(j.km)}</b> away, go ${d}`}<br>${yl(g[2])}: ${j.b===0?`<b>right time</b>, ${far}`:`the real year is <b>${far}</b>`}</span></li>`}
function stats(){const k=Object.keys(DB).map(Number).filter(n=>DB[n].done),w=k.filter(n=>DB[n].done===1);let s=0,n=DB[today]&&DB[today].done?today:today-1;while(DB[n]&&DB[n].done){s++;n--}return`<div class="stats"><span><b>${k.length}</b>played</span><span><b>${k.length?Math.round(w.length/k.length*100):0}%</b>solved</span><span><b>${s}</b>day streak</span></div>`}
function ui(){setY(yr);$('log').innerHTML=st.g.map(row).join('');const n=st.g.length;$('hint').hidden=!n||!!st.done;if(n&&!st.done)$('hint').textContent=`Hint ${n}: `+sc.h[n-1];$('where').textContent=st.done?'★ is the real place':pin?`${Math.abs(pin[0]).toFixed(0)}° ${pin[0]<0?'S':'N'}, ${Math.abs(pin[1]).toFixed(0)}° ${pin[1]<0?'W':'E'}`:'Tap the map';$('play').hidden=!!st.done;$('go').disabled=!pin;$('go').textContent=pin?`Guess ${n+1} of ${MAXG}`:'Tap the map first';
 $('end').hidden=!st.done;if(st.done){const b=st.g.map(judge).reduce((a,j)=>[Math.min(a[0],j.a),Math.min(a[1],j.b)],[3,3]);$('end').innerHTML=`<p class="k">${st.done===1?['Incredible, first try!','Excellent!','Well done!','Just in time!'][st.g.length-1]:b[0]===0?'You found the place, but not the year.':b[1]===0?'You found the year, but not the place.':'Not this time.'}</p><h2>${esc(sc.t)}</h2><p><b>${esc(pn)}, ${esc(sc.y2||(py<0||py===1000||py===1150||py===1330||py===1400||py===1450||py===350?'about ':'')+yl(py))}.</b> ${esc(sc.x)}</p><p><button class="btn p" id="sh">Share result</button><a class="btn" href="globe.html?at=${py},${pla},${plo}">See it in the Time Machine</a><a class="btn" target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/${encodeURIComponent(sc.w.replace(/ /g,'_'))}">Read more</a></p>${stats()}`;$('sh').onclick=share}
 const D0=[];for(let i=today;i>=Math.max(1,today-6);i--)if(i!==no)D0.push(`<a class="btn" href="guess.html${i===today?'':'?n='+i}">${i===today?'Today':'Puzzle '+i}${DB[i]&&DB[i].done?(DB[i].done===1?' ✓':' ·'):''}</a>`);$('days').innerHTML=D0.join('');map()}
async function share(){const t=`Daybook Where & when #${no} ${st.done===1?st.g.length:'X'}/${MAXG}\n${st.g.map(g=>{const j=judge(g);return EM[j.a]+EM[j.b]}).join('\n')}\n${location.origin+location.pathname}`+(no===today?'':'?n='+no);try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);$('sh').textContent='Copied'}}catch(e){if(e.name!=='AbortError')try{await navigator.clipboard.writeText(t);$('sh').textContent='Copied'}catch(_){prompt('Copy your result:',t)}}}
$('fs').onclick=()=>{const s=$('stage');if(document.fullscreenElement)document.exitFullscreen();else if(s.requestFullscreen)s.requestFullscreen().catch(()=>{});else{s.style.height=s.style.height?'':'88vh'}};
ui();setTimeout(()=>{try{viewer($('c'),sc);$('ld').hidden=true}catch(e){console.error(e);$('ld').textContent='This scene needs a browser with 3D graphics (WebGL 2) turned on.'}},60);
