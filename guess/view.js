/* shows one puzzle scene: sky, sun, shadows, look-around camera */
import {T,Kit,D,seed} from './kit.js';
import {Sky} from '../lib/three.min.js';
export function viewer(cv,sc,opt={}){
 const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'}),phone=matchMedia('(pointer:coarse)').matches;R.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.75:2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;
 const S=new T.Scene(),K=new Kit(S);seed(7);const v=sc.b(K);const tris=K.done();const cam=new T.PerspectiveCamera(v.fov||52,1,.3,6000);R.toneMappingExposure=(v.exp||.78)*(v.night?1:.74);S.fog=new T.FogExp2(v.fog[0],v.fog[1]);
 const target=new T.Vector3(...v.l),off=new T.Vector3(...v.c).sub(target),r0=off.length();let th=Math.atan2(off.x,off.z),ph=Math.asin(off.y/r0),r=r0,th0=th,ph0=ph;
 const night=!!v.night,[el,az]=v.sun||[30,0],dir=new T.Vector3(Math.cos(el*D)*Math.sin(az*D),Math.sin(el*D),-Math.cos(el*D)*Math.cos(az*D));
 if(night){S.background=new T.Color('#0a1020');S.add(new T.HemisphereLight('#3a4a78','#2a2420',.9));const m=new T.DirectionalLight('#8fa6e0',.5);m.position.set(-60,90,60);S.add(m)}
 else{const sky=new Sky();sky.scale.setScalar(5000);const u=sky.material.uniforms;u.turbidity.value=el<14?6:2.6;u.rayleigh.value=el<14?2.2:1.15;u.mieCoefficient.value=.004;u.mieDirectionalG.value=.82;u.sunPosition.value.copy(dir);if(u.cloudCoverage){u.cloudCoverage.value=.42;u.cloudDensity.value=.45}
  const g=new T.PMREMGenerator(R),q=new T.Scene();q.add(sky);S.environment=g.fromScene(q,0,.1,10000).texture;S.environmentIntensity=el<14?.42:.17;S.add(sky);
  const warm=T.MathUtils.clamp((el-4)/32,0,1),sun=new T.DirectionalLight(new T.Color('#ff9d55').lerp(new T.Color('#fff1dc'),warm),4.2+.6*warm);const span=Math.min(420,Math.max(34,r0*1.05));sun.position.copy(target).addScaledVector(dir,span*3);sun.target.position.copy(target);sun.castShadow=true;const c=sun.shadow.camera;c.left=c.bottom=-span;c.right=c.top=span;c.near=span*.4;c.far=span*7;sun.shadow.mapSize.setScalar(phone?2048:3072);sun.shadow.normalBias=span*.0022;sun.shadow.bias=-.0004;S.add(sun,sun.target);S.add(new T.HemisphereLight('#cfe0ff','#a08a68',el<14?.55:.42))}
 let still=0;
 const pts=new Map();let pinch=0,vt=0,idle=0,dead=false,last=0,t0=performance.now();const cl=T.MathUtils.clamp;
 const dn=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);pinch=0;vt=0;idle=0};
 const mv=e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);idle=0;if(pts.size===2){const[a,b]=[...pts.values()],q=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)r=cl(r*pinch/q,r0*.45,r0*1.25);pinch=q;return}th-=dx*.004;vt=-dx*.004;ph=cl(ph+dy*.003,Math.min(ph0,.03),Math.max(ph0+.25,.75))};
 const up=e=>{pts.delete(e.pointerId);pinch=0};cv.addEventListener('pointerdown',dn);cv.addEventListener('pointermove',mv);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();idle=0;r=cl(r*Math.exp(e.deltaY*.001),r0*.45,r0*1.25)},{passive:false});
 const size=()=>{const w=cv.clientWidth||1,h=cv.clientHeight||1;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?Math.min(84,(v.fov||52)*1.32):v.fov||52;cam.updateProjectionMatrix()};const ro=new ResizeObserver(size);ro.observe(cv);size();
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,range=v.range??.55;
 function frame(now){if(dead)return;requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(document.hidden)return;idle+=dt;const t=(now-t0)/1000;if(!pts.size){th+=vt;vt*=Math.pow(.03,dt);if(!calm&&idle>3)th+=(th0+Math.sin(t*.09)*.16-th)*dt*.25}
  th=cl(th,th0-range*1.6,th0+range*1.6);cam.position.set(target.x+r*Math.cos(ph)*Math.sin(th),Math.max(target.y+r*Math.sin(ph),v.floor??1.6),target.z+r*Math.cos(ph)*Math.cos(th));cam.lookAt(target);for(const a of K.anim)a(calm?0:t);R.render(S,cam);if(++still===3)R.shadowMap.autoUpdate=false}
 requestAnimationFrame(frame);
 return{tris,R,S,cam,stop(){dead=true;ro.disconnect();S.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)for(const m of[].concat(o.material))m.dispose()});R.dispose()}}}
