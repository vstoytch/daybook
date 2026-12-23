/* Time Machine and Live Earth: one 3D globe, two views. */
import * as T from '../lib/three.min.js';
import {EVENTS,CITIES,ROUTES,SPOTS} from './data.js';
const $=id=>document.getElementById(id),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),D=Math.PI/180,HERE=new URL('.',import.meta.url).href;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const vec=(la,lo,r=1)=>new T.Vector3(Math.cos(la*D)*Math.cos(lo*D)*r,Math.sin(la*D)*r,-Math.cos(la*D)*Math.sin(lo*D)*r);
const geo=v=>{const n=v.clone().normalize();return[Math.asin(n.y)/D,Math.atan2(-n.z,n.x)/D]};
const NOW=new Date().getFullYear(),yl=y=>y<0?`${-y} BC`:y<1000?`${y} AD`:String(y);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let R;try{R=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch(e){noGL();throw e}
/* no 3D on this device: say so, and still give the live numbers as text */
async function noGL(){const m=$('msg'),t=[],show=()=>m.innerText=['This page needs a browser with 3D graphics (WebGL 2) turned on.',...t].join('\n');show();const get=async(n,u,f)=>{try{const r=await fetch(u);if(!r.ok)throw r.status;t.push(f(await r.json()))}catch(e){t.push(n+' can’t be reached ('+(typeof e==='number'?e:'blocked')+').')}show()};
 await get('Earthquake data','https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson',j=>`${j.features.length} earthquakes of magnitude 2.5 or more in the last 24 hours`);
 await get('Space station data','https://api.wheretheiss.at/v1/satellites/25544/positions?timestamps='+[0,60].map(k=>Math.floor(Date.now()/1000)-k).join()+'&units=kilometers',j=>`Space station: ${j[0].latitude.toFixed(1)}°, ${j[0].longitude.toFixed(1)}°, ${Math.round(j[0].altitude)} km up`);
 await get('airplanes.live','https://api.airplanes.live/v2/point/47/8/250',j=>`${(j.ac||[]).length} planes around Switzerland (airplanes.live)`);await get('adsb.lol','https://api.adsb.lol/v2/point/47/8/250',j=>`${(j.ac||[]).length} planes around Switzerland (adsb.lol)`);
 const d=new Date();await get('Wikipedia',`https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')}`,j=>{const l=j.selected||[];return`On this day: ${l.length} events, ${l.filter(e=>(e.pages||[]).some(p=>p.coordinates)).length} with a place on the map`})}
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.outputColorSpace=T.SRGBColorSpace;
const S=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.01,100),world=new T.Group();S.add(world);
const big=R.capabilities.maxTextureSize>=4096,phone=matchMedia('(pointer:coarse)').matches;

/* ---------- textures ---------- */
const TL=new T.TextureLoader(),blank=new T.DataTexture(new Uint8Array([8,14,34,255]),1,1);blank.needsUpdate=true;
const pic=(u,ok)=>TL.load(HERE+u,t=>{t.colorSpace=T.NoColorSpace;t.anisotropy=8;t.needsUpdate=true;ok&&ok(t)});
const U={day:{value:blank},night:{value:blank},topo:{value:blank},water:{value:blank},bA:{value:blank},bB:{value:blank},pA:{value:blank},pB:{value:blank},mixv:{value:0},bord:{value:1},live:{value:0},sun:{value:new T.Vector3(1,0,0)},eye:{value:new T.Vector3()},sel:{value:-1}};
const load1=new Promise(ok=>pic('day2k.jpg',t=>{U.day.value=t;ok()}));
pic('topo.jpg',t=>U.topo.value=t);pic('water.png',t=>U.water.value=t);
load1.then(()=>{if(big)pic('day.jpg',t=>U.day.value=t)});
let nightReq=false;const needNight=()=>{if(!nightReq){nightReq=true;pic('night.jpg',t=>U.night.value=t)}};

/* ---------- earth ---------- */
const VS=`varying vec3 P;varying vec2 vU;void main(){P=normalize(position);vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const earth=new T.Mesh(new T.SphereGeometry(1,160,96),new T.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:`
varying vec3 P;varying vec2 vU;uniform sampler2D day,night,topo,water,bA,bB,pA,pB;uniform float mixv,bord,live,sel;uniform vec3 sun,eye;
/* id texture -> colour of the nearest area with smooth outlines (rgb*a, a), e = how close the outline is */
vec4 lay(sampler2D m,sampler2D p,out float e){vec2 q=vec2(vU.x,1.-vU.y)*vec2(4096.,2048.)-.5;ivec2 i=ivec2(floor(q));vec2 f=fract(q);float w[4];w[0]=(1.-f.x)*(1.-f.y);w[1]=f.x*(1.-f.y);w[2]=(1.-f.x)*f.y;w[3]=f.x*f.y;float ids[4];
 for(int k=0;k<4;k++){ivec2 o=i+ivec2(k%2,k/2);o.x=(o.x+4096)%4096;o.y=clamp(o.y,0,2047);ids[k]=floor(texelFetch(m,o,0).r*255.+.5);}
 float s1=-1.,s2=0.,d1=0.,d2=0.;for(int a=0;a<4;a++){float s=0.;for(int b=0;b<4;b++)if(ids[a]==ids[b])s+=w[b];if(s>s1){if(d1!=ids[a]){s2=max(s1,0.);d2=d1;}s1=s;d1=ids[a];}else if(ids[a]!=d1&&s>s2){s2=s;d2=ids[a];}}
 float px=clamp(fwidth(q.x)+fwidth(q.y),.12,1.2),g=s1-s2;if(s2<=0.){d2=d1;g=1.;}vec4 A=texelFetch(p,ivec2(int(d1),0),0),C=texelFetch(p,ivec2(int(d2),0),0);if(sel>0.){if(d1==sel)A=vec4(mix(A.rgb,vec3(1.),.35),max(A.a,.75));if(d2==sel)C=vec4(mix(C.rgb,vec3(1.),.35),max(C.a,.75));}
 A.rgb*=A.a;C.rgb*=C.a;e=(1.-smoothstep(.0,min(.35+px,1.),g))*max(A.a,C.a);return mix(C,A,.5+.5*smoothstep(0.,px,g));}
void main(){vec3 N=normalize(P),V=normalize(eye-P);float h=texture2D(topo,vU).r;vec2 px=vec2(1./2048.,1./1024.);
 float hx=texture2D(topo,vU+vec2(px.x,0.)).r-texture2D(topo,vU-vec2(px.x,0.)).r,hy=texture2D(topo,vU+vec2(0.,px.y)).r-texture2D(topo,vU-vec2(0.,px.y)).r;
 vec3 E=normalize(vec3(N.z,0.,-N.x)+vec3(1e-5)),No=cross(N,E);vec3 B=normalize(N-E*hx*1.6-No*hy*1.6);
 vec3 c=texture2D(day,vU).rgb;c=pow(c,vec3(1.9))*1.28;float w=texture2D(water,vU).r;
 vec3 L=normalize(mix(normalize(V*1.+vec3(0.,.45,0.)+cross(V,vec3(0.,1.,0.))*-.75),sun,live));float nl=dot(B,L),gl=dot(N,L);
 float lit=mix(.30+.95*max(nl,0.),smoothstep(-.10,.32,gl)*(.35+.85*max(nl,0.)),live);
 vec3 o=c*lit;vec3 H=normalize(L+V);o+=w*pow(max(dot(N,H),0.),70.)*vec3(.55,.5,.4)*mix(.5,1.,live)*step(0.,gl);
 vec3 ng=texture2D(night,vU).rgb;ng=pow(ng,vec3(1.7));o+=live*((1.-smoothstep(-.16,.10,gl))*(ng*vec3(3.4,2.75,1.85)+c*.025));
 float dusk=live*smoothstep(-.16,0.,gl)*(1.-smoothstep(0.,.2,gl));o+=dusk*vec3(.20,.07,.02)*.5;
 if(live<.5&&bord>.01){float ea,eb;vec4 a=lay(bA,pA,ea),b=lay(bB,pB,eb);vec4 k=mix(a,b,mixv);float e=mix(ea,eb,mixv);k*=bord;o=o*(1.-k.a*.62)+k.rgb*(.30+.62*max(nl,.12))*.95;o=mix(o,vec3(1.,.96,.84),clamp(e,0.,1.)*.55*bord);}
 float fr=pow(1.-max(dot(N,V),0.),3.);o+=vec3(.16,.36,.80)*fr*mix(.75,smoothstep(-.25,.35,gl),live);
 o=o/(1.+o*.18);gl_FragColor=vec4(pow(o,vec3(1./2.2)),1.);}`}));world.add(earth);
const air=new T.Mesh(new T.SphereGeometry(1.16,96,64),new T.ShaderMaterial({uniforms:U,side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`varying vec3 W;void main(){W=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec3 W;uniform vec3 eye,sun;uniform float live;void main(){vec3 d=normalize(W-eye);float b=dot(eye,d);float r=length(eye-d*b);vec3 q=normalize(eye-d*b);float a=smoothstep(1.155,.99,r);a=pow(a,3.2);float s=mix(.8,smoothstep(-.35,.4,dot(q,sun)),live);gl_FragColor=vec4(vec3(.25,.52,1.)*a*s*1.15,1.);}`}));world.add(air);
{const n=2600,p=new Float32Array(n*3),c=new Float32Array(n*3);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){const u=r()*2-1,a=r()*6.283,k=Math.sqrt(1-u*u);p.set([k*Math.cos(a)*50,u*50,k*Math.sin(a)*50],i*3);const b=.25+.75*Math.pow(r(),4),h=r();c.set([b*(.85+.15*h),b*.92,b*(1-.2*h)],i*3)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));S.add(new T.Points(g,new T.PointsMaterial({size:1.7,sizeAttenuation:false,vertexColors:true,depthWrite:false})))}

/* ---------- camera ---------- */
const V={la:25,lo:18,d:4.2,vla:0,vlo:0,fly:null,idle:0};const minD=1.22,maxD=7;
const fitD=()=>innerWidth<innerHeight?cl(3.3*innerHeight/innerWidth/1.45,3.6,6.2):3.5;V.d=fitD();
function flyTo(la,lo,d=2.3,ms=1700){let dl=((lo-V.lo+540)%360+360)%360-180;V.vla=V.vlo=0;if(calm)ms=1;V.fly={t:performance.now(),ms,a:[V.la,V.lo,V.d],b:[cl(la,-85,85),V.lo+dl,d]}}
const pts=new Map();let moved=0,pinch=0;const cv=$('c');
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1)moved=0;V.fly=null;V.idle=0;V.vla=V.vlo=0;follow=false;if(pts.size===2){const[a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);moved=99}});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
 if(pts.size===2){const[a,b]=[...pts.values()],q=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch>0&&q>0)V.d=cl(1+(V.d-1)*pinch/q,minD,maxD);pinch=q;return}
 const k=(V.d-1)*42/innerHeight,c=Math.max(.35,Math.cos(V.la*D));V.lo-=dx*k/c;V.la=cl(V.la+dy*k,-85,85);V.vlo=-dx*k/c;V.vla=dy*k});
const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(e.type==='pointerup'&&moved<9&&!pts.size)tap(e.clientX,e.clientY)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();V.fly=null;V.idle=0;V.d=cl(1+(V.d-1)*Math.exp(e.deltaY*.0012),minD,maxD)},{passive:false});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k={ArrowLeft:[0,-6],ArrowRight:[0,6],ArrowUp:[5,0],ArrowDown:[-5,0]}[e.key];if(k){V.la=cl(V.la+k[0],-85,85);V.lo+=k[1];V.idle=0}else if(e.key==='+')V.d=cl(V.d*.9,minD,maxD);else if(e.key==='-')V.d=cl(V.d*1.1,minD,maxD);else if(e.key==='Escape'){closeCard();document.body.classList.remove('clean')}});
function size(){R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',size);size();

/* ---------- time ---------- */
const KEY=[[0,-3000],[200,1],[400,1000],[600,1500],[800,1800],[1000,NOW]];
const t2y=t=>{for(let i=1;i<KEY.length;i++)if(t<=KEY[i][0]){const[a,b]=KEY[i-1],[c,d]=KEY[i];const y=Math.round(b+(d-b)*(t-a)/(c-a));return y===0?1:y}return NOW};
const y2t=y=>{for(let i=1;i<KEY.length;i++)if(y<=KEY[i][1]){const[a,b]=KEY[i-1],[c,d]=KEY[i];return a+(c-a)*(y-b)/(d-b)}return 1000};
let year=117,tt=y2t(117),mode='time',playing=false,B=null,sliceA=null,sliceB=null,mixAt=0;const maps=new Map(),sliceOf=y=>{let r=B.years[0];for(const s of B.years)if(s<=y)r=s;const nx=B.years[B.years.indexOf(r)+1];return nx&&nx-y<(nx-r)*.18?nx:r};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const GROUP=[[/^(Roman|Rome|Western Roman|Eastern Roman|Byzantine)/,[.80,.10,.09]],[/Ottoman/,[.12,.52,.30]],[/^(Qin$|Qin |Han$|Han |Tang|Song|Ming|Jin$|Jin |Sui|Qing|China|Chinese|Yuan|Zhou|Republic of China)/,[.90,.58,.08]],[/Golden Horde/,[.16,.42,.82]],[/Ilkhan/,[.12,.60,.66]],[/Chagatai/,[.42,.40,.85]],[/Mongol/,[.20,.45,.80]],[/^(United Kingdom|British|England|Great Britain|UK|.*\(UK\))/,[.82,.20,.38]],[/^(France|French|Kingdom of France|Frankish|Carolingian)/,[.20,.32,.85]],[/^(Spain|Spanish|Viceroyalty of (Peru|New)|Viceroyalty of the R)/,[.93,.72,.12]],[/Portug|Brazil/,[.10,.58,.36]],[/Russia|USSR|Muscov|Moscow/,[.42,.20,.62]],[/Egypt/,[.88,.66,.20]],[/Achaemenid|Persia|Sasanian|Parthian|Safavid|Iran/,[.50,.18,.60]],[/Umayyad|Abbasid|Fatimid|Ayyubid|Mamluk/,[.06,.45,.42]],[/Empire of Alexander/,[.25,.50,.85]],[/^(United States)/,[.18,.38,.72]],[/^Bulgar/,[.12,.62,.40]],[/Maurya|Gupta|Mughal|^India/,[.92,.45,.12]],[/Inca|Aztec|Maya/,[.72,.22,.14]]];
function colour(it){const n=it[0],s=it[1]||n;for(const[r,c]of GROUP)if(r.test(n)||r.test(s))return[...c,.92];const h=hash(s)%360,c=new T.Color().setHSL(h/360,.52,.42);return[c.r,c.g,c.b,it[2]?.80:.10]}
function map(y){if(!maps.has(y)){const pd=new Uint8Array(1024);B.p[y].forEach((it,i)=>{const c=colour(it);for(let k=0;k<4;k++)pd[(i+1)*4+k]=Math.round(c[k]*255)});const pal=new T.DataTexture(pd,256,1);pal.needsUpdate=true;
 const m={y,pal,tex:null,img:null};m.ready=new Promise(ok=>{const im=new Image();im.onload=()=>{const t=new T.Texture(im);t.flipY=false;t.generateMipmaps=false;t.minFilter=t.magFilter=T.NearestFilter;t.format=T.RedFormat;t.colorSpace=T.NoColorSpace;t.needsUpdate=true;m.tex=t;m.img=im;ok(m)};im.onerror=()=>{maps.delete(y);ok(null)};im.src=HERE+'borders/'+y+'.png'});maps.set(y,m);
 if(maps.size>4)for(const[k,o]of maps)if(k!==y&&k!==sliceA&&k!==sliceB){o.tex&&o.tex.dispose();o.pal.dispose();maps.delete(k);break}}return maps.get(y)}
let want=null,busy=false;
async function borders(){if(!B)return;want=sliceOf(year);if(busy||want===sliceB)return;busy=true;const y=want,m=await map(y).ready;if(m&&m.tex){if(sliceB!=null){const p=maps.get(sliceB);if(p&&p.tex){U.bA.value=p.tex;U.pA.value=p.pal}sliceA=sliceB}else{U.bA.value=m.tex;U.pA.value=m.pal}U.bB.value=m.tex;U.pB.value=m.pal;sliceB=y;mixAt=performance.now();U.mixv.value=0;U.sel.value=-1;labelSet();
  const nx=B.years[B.years.indexOf(y)+1];if(nx)map(nx)}busy=false;if(want!==sliceB&&m)borders()}
const pcv=document.createElement('canvas');pcv.width=pcv.height=1;const pcx=pcv.getContext('2d',{willReadFrequently:true});
async function whoAt(la,lo,y=B&&sliceOf(year)){if(y==null)return null;const m=await map(y).ready;if(!m||!m.img)return null;pcx.clearRect(0,0,1,1);pcx.drawImage(m.img,cl(Math.floor((lo+180)/360*4096),0,4095),cl(Math.floor((90-la)/180*2048),0,2047),1,1,0,0,1,1);const id=pcx.getImageData(0,0,1,1).data[0];return id?{id,it:B.p[y][id-1]}:null}
const spanOf=y=>y<-500?170:y<1000?70:y<1500?35:y<1800?14:7;
const ERA=[[-1200,'Bronze Age'],[-500,'Iron Age'],[500,'Classical world'],[1000,'Early Middle Ages'],[1450,'Late Middle Ages'],[1750,'Age of sail'],[1914,'Age of industry'],[1946,'World wars'],[1991,'Cold War'],[9999,'Our time']];
function setYear(y,from){year=y;if(from!=='t')tt=y2t(y);$('t').value=tt;$('yr').firstChild.textContent=yl(y);$('yr').lastChild.textContent=ERA.find(e=>y<e[0])[1];$('t').setAttribute('aria-valuetext',yl(y));borders();marks()}

/* ---------- pins, cities, routes ---------- */
const dotMat=(sz,ring)=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:1},t:{value:0}},vertexShader:`attribute vec3 color;attribute float a;varying vec3 C;varying float A;uniform float k;void main(){C=color;vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normalize(position));A=a*smoothstep(.0,.15,dot(n,normalize(-m.xyz)));gl_PointSize=${sz.toFixed(1)}*k*(.5+.5*a);gl_Position=projectionMatrix*m;}`,
fragmentShader:`varying vec3 C;varying float A;uniform float t;void main(){if(A<.01)discard;float r=length(gl_PointCoord-.5)*2.;${ring?`float q=fract(t*.45);float o=smoothstep(.34,.26,r)+.85*exp(-r*r*7.)*.6+smoothstep(.09,.0,abs(r-(.3+q*.65)))*(1.-q)*.8;`:`float o=smoothstep(.5,.3,r)+exp(-r*r*5.)*.45;`}if(r>1.)discard;gl_FragColor=vec4(C,clamp(o,0.,1.)*A);}`});
function dots(list,mat,r){const n=list.length,g=new T.BufferGeometry(),p=new Float32Array(n*3),c=new Float32Array(n*3),a=new Float32Array(n);list.forEach((e,i)=>p.set(vec(e.la,e.lo,r).toArray(),i*3));g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));g.setAttribute('a',new T.BufferAttribute(a,1));const o=new T.Points(g,mat);o.frustumCulled=false;return o}
const ev=EVENTS.map(e=>({y:e[0],la:e[1],lo:e[2],n:e[3],x:e[4],r:e[5],w:e[6]})).sort((a,b)=>a.y-b.y),ct=CITIES.map(c=>({n:c[0],la:c[1],lo:c[2],a:c[3],b:c[4]||9999}));
{const seen={};for(const e of ev){const k=e.la+','+e.lo;e.pla=e.la;e.plo=e.lo;seen[k]=1}}
const timeG=new T.Group(),liveG=new T.Group();world.add(timeG,liveG);
const evP=dots(ev,dotMat(46,true),1.006),ctP=dots(ct,dotMat(13,false),1.003);timeG.add(ctP,evP);
ev.forEach((e,i)=>evP.geometry.attributes.color.array.set([1,.80,.18],i*3));ct.forEach((e,i)=>ctP.geometry.attributes.color.array.set([1,.95,.82],i*3));
function slerp(a,b,t){const w=a.angleTo(b);if(w<1e-5)return a.clone();return a.clone().multiplyScalar(Math.sin((1-t)*w)/Math.sin(w)).add(b.clone().multiplyScalar(Math.sin(t*w)/Math.sin(w)))}
const rts=ROUTES.map(r=>{const q=[];for(let i=0;i<r.p.length-1;i++){const a=vec(...r.p[i]),b=vec(...r.p[i+1]),n=Math.max(4,Math.ceil(a.angleTo(b)*40));for(let k=0;k<n;k++)q.push(slerp(a,b,k/n).multiplyScalar(1.004))}q.push(vec(...r.p[r.p.length-1],1.004));
 let len=0;for(let i=1;i<q.length;i++)len+=q[i].distanceTo(q[i-1]);const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q),q.length*2,.0034,5),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T.Color(r.c)},t:{value:0},o:{value:0},l:{value:len}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform vec3 c;uniform float t,o,l;void main(){float s=fract(u.x*l*9.-t*.5);float d=.50+.9*smoothstep(.45,1.,s);gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.85,1.,s)*.6),min(d,1.)*o);}'}));m.visible=false;timeG.add(m);return{...r,m,mid:geo(q[Math.floor(q.length*.42)])}});
function marks(){const s=spanOf(year),a=evP.geometry.attributes.a,c=ctP.geometry.attributes.a;ev.forEach((e,i)=>{const d=Math.abs(e.y-year);a.array[i]=e===cur?1:d>s?0:1-.75*d/s});ct.forEach((e,i)=>c.array[i]=year>=e.a&&year<=e.b?1:0);a.needsUpdate=c.needsUpdate=true}

/* ---------- labels ---------- */
const LB=$('labels');let names=[],pool=[];
function labelSet(){names=(B.p[sliceB]||[]).filter(i=>i[2]&&i[5]>250).slice(0,34).map(i=>({n:i[0],la:i[3],lo:i[4],km:i[5],v:vec(i[3],i[4],1.01)}))}
ev.forEach(e=>e.v=vec(e.la,e.lo,1.01));ct.forEach(e=>e.v=vec(e.la,e.lo,1.01));rts.forEach(r=>r.v=vec(...r.mid,1.01));
const pv=new T.Vector3();
function proj(v){const f=v.dot(U.eye.value)-1.02;if(f<=0)return null;pv.copy(v).project(cam);if(Math.abs(pv.x)>1.1||Math.abs(pv.y)>1.1)return null;return[(pv.x*.5+.5)*innerWidth,(-pv.y*.5+.5)*innerHeight,cl(f*1.6,0,1)]}
function labels(){const out=[],box=document.body.classList.contains('clean')?[]:[[0,0,innerWidth,58],[0,58,170,140]];if(!$('card').hidden){const r=$('card').getBoundingClientRect();box.push([r.left,r.top,r.right,r.bottom])}if(!document.body.classList.contains('clean')){const r=$(mode==='live'?'ctlL':'ctlT').getBoundingClientRect();box.push([r.left,r.top,r.right,r.bottom])}const put=(txt,p,cls,fs,col,op,dy=0,force)=>{const w=txt.length*fs*.56,h=fs*1.2,x=p[0]-w/2,y=p[1]+dy-h/2;if(!force&&(x<2||x+w>innerWidth-2))return;if(!force)for(const b of box)if(x<b[2]+4&&x+w>b[0]-4&&y<b[3]+2&&y+h>b[1]-2)return;box.push([x,y,x+w,y+h]);out.push([txt,x,y,cls,fs,col,op*p[2]])};
 if(mode==='time'){const a=evP.geometry.attributes.a.array,l=ev.map((e,i)=>[a[i],e]).filter(q=>q[0]>.3).sort((p,q)=>q[0]-p[0]);let n=0;for(const[k,e]of l){const p=proj(e.v);if(p&&n<(phone?5:9)){n++;put(e.n,p,'ev',13,'',1,20,e===cur)}}
  if(U.bord.value>.5)for(const q of names){const p=proj(q.v);if(p){const fs=cl(Math.sqrt(q.km)*.30*3.2/(V.d-.35)*Math.min(1,innerHeight/900+.2),10,34);if(q.km*Math.pow(3.5/V.d,3)>900)put(q.n,p,'',fs,'#fff',.92)}}
  if(routes)for(const r of rts)if(r.m.visible){const p=proj(r.v);if(p)put(r.n,p,'city',12,'#'+r.c.toString(16).padStart(6,'0'),.95)}
  if(V.d<3)for(const c of ct)if(year>=c.a&&year<=c.b){const p=proj(c.v);if(p)put(c.n,p,'city',11,'',.9,11)}}
 else{if(iss.v&&show.iss){const p=proj2(iss.m.position);if(p)put('Space station',p,'city',13,'#9be8ff',1,18)}}
 while(pool.length<out.length){const s=document.createElement('span');LB.appendChild(s);pool.push(s)}
 pool.forEach((s,i)=>{const o=out[i];if(!o){if(s.style.display!=='none')s.style.display='none';return}s.style.display='';if(s.textContent!==o[0])s.textContent=o[0];if(s.className!==o[3])s.className=o[3];s.style.fontSize=o[4].toFixed(1)+'px';s.style.color=o[5];s.style.opacity=o[6].toFixed(2);s.style.transform=`translate(${o[1].toFixed(1)}px,${o[2].toFixed(1)}px)`;if(!o[3])s.style.fontFamily='Fraunces,Georgia,serif';else s.style.fontFamily=''})}
/* like proj, for things that float above the ground */
function proj2(w){const e=U.eye.value,d=w.clone().sub(e),L=d.length();d.divideScalar(L);const b=e.dot(d),q=b*b-(e.lengthSq()-1);if(q>0&&-b-Math.sqrt(q)<L&&-b>0)return null;pv.copy(w).project(cam);return Math.abs(pv.x)>1.1||Math.abs(pv.y)>1.1?null:[(pv.x*.5+.5)*innerWidth,(-pv.y*.5+.5)*innerHeight,1]}

/* ---------- cards ---------- */
let cur=null,routes=true,todays=[];
function card(h){const c=$('card');c.innerHTML='<button class="x" aria-label="Close">×</button>'+h;c.hidden=false;c.scrollTop=0;c.querySelector('.x').onclick=closeCard}
function closeCard(){$('card').hidden=true;cur=null;U.sel.value=-1;marks()}
const off=()=>{const h=$('card').hidden?0:$('card').offsetHeight;return h};
async function wiki(title){const u='https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title.replace(/ /g,'_'));const r=await fetch(u);if(!r.ok)throw 0;return r.json()}
const ago=y=>{const n=NOW-y-(y<0?1:0);return n<1?'this year':n===1?'last year':n.toLocaleString('en-GB')+' years ago'};
function openEvent(e,fly=true){stop();cur=e;if(year!==e.y)setYear(e.y);else marks();const i=ev.indexOf(e),nx=i>=0?ev[i+1]:todays[todays.indexOf(e)+1];
 card(`<p class="k">${e.today?'On this day in ':''}${yl(e.y)} · ${ago(e.y)}</p><h2>${esc(e.n)}</h2><div id="cimg"></div><p>${esc(e.x)}</p><p><a id="cw" target="_blank" rel="noopener" href="${esc(e.url||'https://en.wikipedia.org/wiki/'+encodeURIComponent(e.w.replace(/ /g,'_')))}">Read more on Wikipedia</a></p>${nx?`<button class="nextev">Next: ${esc(nx.n.length>34?nx.n.slice(0,32)+'…':nx.n)}</button>`:''}`);
 if(nx)$('card').querySelector('.nextev').onclick=()=>openEvent(nx);if(fly)flyTo(e.la-(innerWidth<700?11:3),e.lo,innerWidth<700?2.7:2.2);
 const im=s=>{if(cur===e&&s)$('cimg').innerHTML=`<img src="${esc(s)}" alt="">`};if(e.img)im(e.img);else if(e.w)wiki(e.w).then(j=>im(j.thumbnail&&j.thumbnail.source)).catch(()=>{})}
async function meanwhile(){stop();cur=null;const s=Math.max(spanOf(year)*1.6,12),by={};for(const e of ev){const d=Math.abs(e.y-year);if(d<=s&&(!by[e.r]||d<Math.abs(by[e.r].y-year)))by[e.r]=e}const L=Object.values(by).sort((a,b)=>a.y-b.y);
 const own=[];for(const[n,la,lo]of SPOTS){const w=await whoAt(la,lo);if(w)own.push([n,w.it[0]+(w.it[1]&&w.it[1]!==w.it[0]&&!w.it[0].includes(w.it[1])?` (${w.it[1]})`:'')])}
 card(`<p class="k">Meanwhile, around ${yl(year)}</p><h2>What else was going on?</h2>${L.length?`<ul>${L.map(e=>`<li><button data-i="${ev.indexOf(e)}"><b>${yl(e.y)}</b><span><strong>${esc(e.n)}</strong><br>${esc(e.r)}</span></button></li>`).join('')}</ul>`:'<p>No big event saved near this year. Try sliding a little.</p>'}${own.length?`<h3>Who held the land where these cities are today?</h3><dl>${own.map(o=>`<dt>${esc(o[0])}</dt><dd>${esc(o[1])}</dd>`).join('')}</dl><p style="font-size:13px;color:#5a5f70">Map of ${yl(sliceOf(year))}. Old borders are approximate.</p>`:''}`);
 $('card').querySelectorAll('li button').forEach(b=>b.onclick=()=>openEvent(ev[+b.dataset.i]));flyTo(V.la,V.lo,fitD(),900)}
async function onThisDay(auto){const d=new Date(),m=String(d.getMonth()+1).padStart(2,'0'),q=String(d.getDate()).padStart(2,'0');
 try{if(!todays.length){const g=async k=>{for(const h of['https://en.wikipedia.org/api/rest_v1/feed/onthisday','https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday'])try{const r=await fetch(`${h}/${k}/${m}/${q}`);if(r.ok)return(await r.json())[k]||[]}catch(e){}return[]};
  const pick=l=>l.map(e=>{const p=(e.pages||[]).find(p=>p.coordinates);return p&&typeof e.year==='number'?{y:e.year,la:p.coordinates.lat,lo:p.coordinates.lon,n:(p.titles&&p.titles.normalized)||p.title,x:e.text,img:p.thumbnail&&p.thumbnail.source,url:p.content_urls&&p.content_urls.desktop.page,today:1}:null}).filter(Boolean);
  let l=pick(await g('selected'));if(l.length<2)l=l.concat(pick(await g('events')).slice(0,8));l.sort((a,b)=>a.y-b.y);l.forEach(e=>e.v=vec(e.la,e.lo,1.01));todays=l}
  if(auto&&(touched||mode!=='time'))return;if(!todays.length){if(!auto)card('<h2>Nothing to show</h2><p>Wikipedia has no place for today’s events right now. Try again later.</p>');return}
  const s=d.getDate()+NOW;openEvent(todays[auto?s%todays.length:0])}catch(e){if(!auto)card('<h2>Could not load today’s events</h2><p>Check your connection and try again.</p>')}}
let touched=false;addEventListener('pointerdown',()=>touched=true,{once:true,capture:true});addEventListener('keydown',()=>touched=true,{once:true,capture:true});

function hit(x,y){const b=cv.getBoundingClientRect(),r=new T.Raycaster();r.setFromCamera(new T.Vector2((x-b.left)/b.width*2-1,-(y-b.top)/b.height*2+1),cam);const e=r.ray.origin,d=r.ray.direction,k=e.dot(d),q=k*k-(e.lengthSq()-1);return q<0?null:geo(e.clone().addScaledVector(d,-k-Math.sqrt(q)))}
async function tap(x,y){let best=null,bd=26;
 if(mode==='live')return liveTap(x,y);
 const a=evP.geometry.attributes.a.array;ev.forEach((e,i)=>{if(a[i]<.2)return;const p=proj(e.v);if(!p)return;const d=Math.min(Math.hypot(p[0]-x,p[1]-y),Math.abs(p[0]-x)<e.n.length*3.6&&Math.abs(p[1]+20-y)<13?10:99);if(d<bd||(d===bd&&a[i]>a[ev.indexOf(best)])){bd=d;best=e}});
 if(best)return openEvent(best);const g=hit(x,y);if(!g)return closeCard();const w=await whoAt(...g);if(!w)return closeCard();stop();cur=null;marks();U.sel.value=w.id;
 const near=ev.map(e=>[vec(e.la,e.lo).angleTo(vec(...g))*6371,e]).filter(q=>q[0]<1500).sort((p,q)=>Math.abs(p[1].y-year)-Math.abs(q[1].y-year)).slice(0,3);
 card(`<p class="k">Around ${yl(sliceB)}</p><h2>${esc(w.it[0])}</h2>${w.it[1]&&w.it[1]!==w.it[0]?`<p>Under: <strong>${esc(w.it[1])}</strong></p>`:''}${w.it[2]?'':'<p>A people or culture, not a state with fixed borders.</p>'}<p><a target="_blank" rel="noopener" href="https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(w.it[0]+' history')}">Look it up on Wikipedia</a></p>${near.length?`<h3>Happened nearby</h3><ul>${near.map(([,e])=>`<li><button data-i="${ev.indexOf(e)}"><b>${yl(e.y)}</b><span>${esc(e.n)}</span></button></li>`).join('')}</ul>`:''}<p style="font-size:13px;color:#5a5f70;margin-top:8px">Old borders are approximate. Data: <a target="_blank" rel="noopener" href="https://github.com/aourednik/historical-basemaps">historical-basemaps</a>, GPL-3.0.</p>`);
 $('card').querySelectorAll('li button').forEach(b=>b.onclick=()=>openEvent(ev[+b.dataset.i]))}

/* ---------- controls ---------- */
function stop(){playing=false;$('play').textContent='▶';$('play').setAttribute('aria-label','Play history')}
$('t').addEventListener('input',e=>{stop();$('card').hidden=true;cur=null;tt=+e.target.value;setYear(t2y(tt),'t')});
$('play').onclick=()=>{if(playing)return stop();closeCard();if(tt>=999)tt=0;playing=true;$('play').textContent='❚❚';$('play').setAttribute('aria-label','Pause')};
$('mean').onclick=meanwhile;$('today').onclick=()=>onThisDay(false);
const tog=(b,f)=>b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);f(v)};
let bt=1;tog($('bord'),v=>bt=v?1:0);tog($('rout'),v=>routes=v);
$('full').onclick=async()=>{const on=document.body.classList.toggle('clean');try{if(on&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else if(!on&&document.fullscreenElement)await document.exitFullscreen()}catch(e){}};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.body.classList.remove('clean')});
document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{location.hash=b.dataset.m==='live'?'live':''});
function setMode(){mode=location.hash==='#live'?'live':'time';document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));const l=mode==='live';$('ctlL').hidden=!l;$('ctlT').hidden=l;$('yr').hidden=l;$('card').hidden=true;cur=null;timeG.visible=!l;liveG.visible=l;U.live.value=l?1:0;follow=false;if(l){stop();needNight();liveStart()}else setYear(year)}
addEventListener('hashchange',setMode);

/* ---------- Live Earth ---------- */
const show={planes:true,quakes:true,iss:true};let follow=false,liveOn=false;
document.querySelectorAll('[data-l]').forEach(b=>tog(b,v=>{show[b.dataset.l]=v;closeCard()}));
function sunAt(ms){const n=ms/864e5+2440587.5-2451545,g=(357.529+.98560028*n)*D,q=280.459+.98564736*n,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*D,e=23.439*D,ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/D,de=Math.asin(Math.sin(e)*Math.sin(L))/D,gm=(280.46062+360.98564737*n)%360;return[de,((ra-gm)%360+540)%360-180]}
/* planes */
const MAXP=6000,pg=new T.BufferGeometry();{const s=[0,0,1,-.13,0,.35,.13,0,.35, -.13,0,.35,-.13,0,-.7,.13,0,.35, .13,0,.35,-.13,0,-.7,.13,0,-.7, -.1,0,.3,-.95,0,-.25,-.1,0,-.15, .1,0,.3,.1,0,-.15,.95,0,-.25, 0,0,-.45,-.4,0,-.85,.4,0,-.85];pg.setAttribute('position',new T.Float32BufferAttribute(s,3))}
const pm=new T.InstancedMesh(pg,new T.MeshBasicMaterial({color:0xffd23f,side:T.DoubleSide}),MAXP);pm.frustumCulled=false;pm.count=0;liveG.add(pm);
const planes=new Map(),done=[];let pErr=0,pBusy=false,pLast=0,src=0;
const SRC=[(a,o)=>`https://api.airplanes.live/v2/point/${a}/${o}/250`,(a,o)=>`https://api.adsb.lol/v2/point/${a}/${o}/250`];
const HUB=[[47,8],[51.5,-1],[50,14],[41,-4],[42,13],[42.5,24],[39,31],[57,14],[25,53],[28.6,77],[19,75],[13.8,100.5],[2,104],[23,113],[31,121],[35.6,138],[37,127],[-7,109],[-34,150],[41,-74],[42,-87],[34,-84],[28,-82],[32,-97],[39.5,-105],[36,-118],[46,-122],[19.5,-99],[-23,-46],[-26,28],[30,31],[6,3]];
async function planeStep(){if(mode!=='live'||!show.planes||document.hidden||pBusy)return;const now=Date.now();if(now-pLast<(pErr>2?20000:1300))return;const ok=(a,o,age)=>!done.some(d=>now-d.t<age&&vec(a,o).angleTo(vec(d.a,d.o))<4.1*D*.8);
 let g=V.d<3.4&&!V.fly&&Math.abs(V.la)<75&&ok(V.la,V.lo,45000)?[V.la,V.lo]:HUB.find(h=>ok(h[0],h[1],150000));if(!g)return;const a=+g[0].toFixed(2),o=+((((g[1]+180)%360+360)%360)-180).toFixed(2);pBusy=true;pLast=now;
 try{const r=await fetch(SRC[src](a,o));if(!r.ok)throw r.status;const j=await r.json();pErr=0;done.push({a,o,t:Date.now()});if(done.length>90)done.shift();for(const p of j.ac||j.aircraft||[]){if(typeof p.lat!=='number'||p.alt_baro==='ground')continue;if(p.dbFlags&1)continue;planes.set(p.hex,{la:p.lat,lo:p.lon,tr:p.track??p.true_heading??0,gs:p.gs||0,alt:p.alt_baro||p.alt_geom||0,f:(p.flight||'').trim(),ty:p.t||'',ds:p.desc||'',rg:p.r||'',t:Date.now()-(p.seen_pos||0)*1000,hex:p.hex})}}
 catch(e){pErr++;src=(src+1)%SRC.length}pBusy=false;note()}
const M4=new T.Matrix4(),vx=new T.Vector3(),vy=new T.Vector3(),vz=new T.Vector3(),NP=new T.Vector3(0,1,0);let pick=[];
function planePos(p,now){const s=(now-p.t)/1000,a=p.gs*.514444*s/6371000/D,la=cl(p.la+a*Math.cos(p.tr*D),-89,89),lo=p.lo+a*Math.sin(p.tr*D)/Math.max(.05,Math.cos(la*D));return[la,lo]}
function planeDraw(){const now=Date.now();let i=0;pick=[];const sz=.0062*cl((V.d-1)/1.6,.16,1.25);if(show.planes)for(const[k,p]of planes){if(now-p.t>420000){planes.delete(k);continue}if(i>=MAXP)break;const[la,lo]=planePos(p,now);vy.copy(vec(la,lo));vx.crossVectors(NP,vy).normalize();vz.crossVectors(vy,vx);const c=Math.cos(p.tr*D),s=Math.sin(p.tr*D),f=vz.multiplyScalar(c).addScaledVector(vx,s),r=new T.Vector3().crossVectors(vy,f);const pos=vy.clone().multiplyScalar(1.004+(+p.alt||0)*4e-7);M4.makeBasis(r.multiplyScalar(sz),vy.clone().multiplyScalar(sz),f.clone().multiplyScalar(sz));M4.setPosition(pos);pm.setMatrixAt(i++,M4);pick.push([pos,p])}pm.count=i;pm.instanceMatrix.needsUpdate=true;$('nP').textContent=planes.size?planes.size.toLocaleString('en-GB'):''}
/* earthquakes */
let quakes=[],qP=null,qT=0,qErr=false;
async function quakeLoad(){qT=Date.now();try{const j=await(await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson')).json();quakes=j.features.filter(f=>f.geometry).map(f=>({la:f.geometry.coordinates[1],lo:f.geometry.coordinates[0],z:f.geometry.coordinates[2],m:f.properties.mag,p:f.properties.place,t:f.properties.time,u:f.properties.url,v:vec(f.geometry.coordinates[1],f.geometry.coordinates[0],1.01)}));qErr=false;if(qP){liveG.remove(qP);qP.geometry.dispose()}
 qP=dots(quakes,dotMat(74,true),1.005);quakes.forEach((q,i)=>{qP.geometry.attributes.a.array[i]=cl((q.m-1.5)/5,.12,1);qP.geometry.attributes.color.array.set(q.m>=5?[1,.18,.12]:q.m>=4?[1,.42,.16]:[1,.62,.28],i*3)});liveG.add(qP);$('nQ').textContent=quakes.length}catch(e){qErr=true}note()}
/* space station: two measured positions give the orbit, the rest is worked out */
const iss={m:new T.Group(),v:null,t:0};{const b=new T.Mesh(new T.BoxGeometry(.004,.004,.022),new T.MeshBasicMaterial({color:0xffffff}));iss.m.add(b);for(const s of[-1,1])for(const k of[-.008,.008]){const q=new T.Mesh(new T.BoxGeometry(.018,.0008,.006),new T.MeshBasicMaterial({color:0x7fb8ff}));q.position.set(s*.013,0,k);iss.m.add(q)}iss.m.visible=false;liveG.add(iss.m)}
const trail=new T.Line(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array(361*3),3)),new T.LineBasicMaterial({color:0x7fe0ff,transparent:true,opacity:.75}));trail.frustumCulled=false;trail.visible=false;liveG.add(trail);
const WE=360/86164.1;/* Earth turn, degrees per second */
async function issLoad(){iss.t=Date.now();try{const s=Math.floor(Date.now()/1000),j=await(await fetch(`https://api.wheretheiss.at/v1/satellites/25544/positions?timestamps=${s-60},${s},${s+60}&units=kilometers`)).json();const inert=q=>vec(q.latitude,q.longitude+WE*(q.timestamp-s)),a=inert(j[0]),b=inert(j[1]),c=inert(j[2]);iss.v={ax:new T.Vector3().crossVectors(a,c).normalize(),p:b,s,w:a.angleTo(c)/120,alt:j[1].altitude,sp:j[1].velocity};iss.err=false}catch(e){iss.err=true}note()}
function issPos(sec){const v=iss.v,d=sec-v.s,p=v.p.clone().applyAxisAngle(v.ax,v.w*d),[la,lo]=geo(p);return[la,lo-WE*d]}
function issDraw(){const on=show.iss&&!!iss.v;iss.m.visible=trail.visible=on;if(!on)return;const s=Date.now()/1000,r=1+iss.v.alt/6371*1.25,[la,lo]=issPos(s);iss.m.position.copy(vec(la,lo,r));const[l2,o2]=issPos(s+5);iss.m.up.copy(iss.m.position).normalize();iss.m.lookAt(vec(l2,o2,r));iss.m.scale.setScalar(cl((V.d-1)/1.4,.3,2.1));if(follow){V.fly=null;V.la+=(cl(la,-85,85)-V.la)*.06;V.lo+=(((lo-V.lo+540)%360+360)%360-180)*.06}
 if(s-(iss.d||0)>1){iss.d=s;const a=trail.geometry.attributes.position;for(let i=0;i<=360;i++){const[q,w]=issPos(s-1400+i*4200/360);a.array.set(vec(q,w,r).toArray(),i*3)}a.needsUpdate=true}}
$('fIss').onclick=()=>{if(!iss.v)return note();follow=true;V.d=2.5;issCard()};
function issCard(){const[la,lo]=issPos(Date.now()/1000);card(`<p class="k">Live</p><h2>International Space Station</h2><dl><dt>Height</dt><dd>${Math.round(iss.v.alt)} km</dd><dt>Speed</dt><dd>${Math.round(iss.v.sp).toLocaleString('en-GB')} km/h</dd><dt>Now over</dt><dd>${Math.abs(la).toFixed(1)}° ${la<0?'S':'N'}, ${Math.abs(((lo+540)%360+360)%360-180).toFixed(1)}° ${(((lo+540)%360+360)%360-180)<0?'W':'E'}</dd><dt>One lap</dt><dd>${Math.round(2*Math.PI/iss.v.w/60)} minutes</dd></dl><p>The blue line is its path: about 23 minutes behind it and 47 ahead.</p>`)}
function note(){const p=[];if(pErr>2&&!planes.size)p.push('Live planes can’t be reached right now. I’ll keep trying.');else if(show.planes)p.push('Planes load area by area: zoom in anywhere to fill it in.');if(qErr)p.push('Earthquake data can’t be reached.');if(iss.err&&!iss.v)p.push('Space station data can’t be reached.');p.push('Day and night are where they are now. Sources: airplanes.live or adsb.lol, USGS (magnitude 2.5+, last 24 hours), wheretheiss.at.');$('lnote').textContent=p.join(' ')}
function liveStart(){if(!liveOn){liveOn=true;quakeLoad();issLoad();setInterval(planeStep,400);setInterval(()=>{if(mode!=='live'||document.hidden)return;if(Date.now()-qT>300000)quakeLoad();if(Date.now()-iss.t>(iss.err?20000:120000))issLoad()},5000)}note();const[,lo]=sunAt(Date.now());flyTo(34,10,fitD(),calm?1:1400)}
function liveTap(x,y){let b=null,bd=24;const t=(v,f)=>{const p=proj2(v);if(!p)return;const d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;b=f}};
 if(show.iss&&iss.v)t(iss.m.position,issCard);if(show.quakes)for(const q of quakes)t(q.v,()=>{card(`<p class="k">Earthquake · ${esc(rel(q.t))}</p><h2>Magnitude ${q.m.toFixed(1)}</h2><dl><dt>Where</dt><dd>${esc(q.p)}</dd><dt>Depth</dt><dd>${Math.round(q.z)} km</dd></dl><p><a target="_blank" rel="noopener" href="${esc(q.u)}">See it at USGS</a></p>`)});
 if(show.planes)for(const[v,p]of pick)t(v,()=>{card(`<p class="k">In the air now</p><h2>${esc(p.f||p.rg||p.hex)}</h2><dl>${p.ds||p.ty?`<dt>Aircraft</dt><dd>${esc(p.ds||p.ty)}</dd>`:''}<dt>Height</dt><dd>${Math.round(p.alt*.3048/10)*10||'–'} m</dd><dt>Speed</dt><dd>${Math.round(p.gs*1.852)} km/h</dd><dt>Heading</dt><dd>${['north','north-east','east','south-east','south','south-west','west','north-west'][Math.round(p.tr/45)%8]}</dd></dl>`)});
 b?b():closeCard()}
const rel=t=>{const m=Math.round((Date.now()-t)/60000);return m<60?m+' min ago':Math.round(m/60)+' h ago'};

/* ---------- loop ---------- */
let last=performance.now(),lt=0;
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;V.idle+=dt;
 if(V.fly){const f=V.fly,k=cl((now-f.t)/f.ms,0,1),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;V.la=f.a[0]+(f.b[0]-f.a[0])*e;V.lo=f.a[1]+(f.b[1]-f.a[1])*e;V.d=f.a[2]+(f.b[2]-f.a[2])*e+Math.sin(Math.PI*k)*Math.min(.7,Math.abs(f.b[1]-f.a[1])/140);if(k>=1){V.fly=null;V.idle=0}}
 else if(!pts.size){V.lo+=V.vlo;V.la=cl(V.la+V.vla,-85,85);const q=Math.pow(.04,dt);V.vlo*=q;V.vla*=q;if(!calm&&$('card').hidden&&V.idle>(playing?.5:6)&&!follow)V.lo+=dt*(playing?3:1.6)*Math.min(1,(V.d-1)/2)}
 if(playing){tt=Math.min(1000,tt+dt*15);setYear(t2y(tt),'t');if(tt>=1000)stop()}
 const p=vec(V.la,V.lo,V.d);cam.position.copy(p);cam.up.set(0,1,0);cam.lookAt(0,0,0);cam.updateMatrixWorld();U.eye.value.copy(p);
 const ch=$('card').hidden?0:$('card').offsetHeight,sh=innerWidth<700?($('card').hidden?.03:.12):.02;cam.setViewOffset(innerWidth,innerHeight,0,innerHeight*sh,innerWidth,innerHeight);
 U.mixv.value=cl((now-mixAt)/650,0,1);U.bord.value+=(bt-U.bord.value)*Math.min(1,dt*6);
 evP.material.uniforms.t.value=now/1000;const pr=R.getPixelRatio(),zk=cl(3.6/V.d,.75,1.5)*pr;evP.material.uniforms.k.value=zk*.8;ctP.material.uniforms.k.value=zk;
 if(mode==='time')for(const r of rts){const on=routes&&year>=r.a&&year<=r.b?1:0,o=r.m.material.uniforms;o.o.value+=(on-o.o.value)*Math.min(1,dt*4);r.m.visible=o.o.value>.02;o.t.value=calm?0:now/1000}
 else{const s=sunAt(Date.now());U.sun.value.copy(vec(s[0],s[1]));if(qP){qP.visible=show.quakes;qP.material.uniforms.t.value=now/1000;qP.material.uniforms.k.value=zk*.75}if(now-lt>=0){planeDraw();issDraw()}}
 R.render(S,cam);labels()}
R.setAnimationLoop(frame);
fetch(HERE+'borders.json').then(r=>r.json()).then(j=>{for(const y in j.p)for(const i of j.p[y])i[0]=i[0][0].toUpperCase()+i[0].slice(1);B=j;borders()}).catch(()=>{});
setYear(year);setMode();
Promise.race([load1,new Promise(r=>setTimeout(r,9000))]).then(()=>{$('msg').hidden=true;const at=(new URLSearchParams(location.search).get('at')||'').split(',').map(Number);if(at.length===3&&at.every(isFinite)&&at[0]&&mode==='time'){setYear(cl(Math.round(at[0]),-3000,NOW));flyTo(at[1],at[2],2.3)}else if(mode==='time')onThisDay(true)});
window.__g={V,U,setYear,flyTo,openEvent,meanwhile,ev,planes,iss,frame,R,T,tap,proj,quakes:()=>quakes,B:()=>B};
