{
const $=i=>document.getElementById(i),cv=$('c'),gl=cv.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});
const STILL=location.hash==='#still',coarse=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
const S1=norm([.27,.066,-1]),S2=norm([-.13,.17,-1]),MN=norm([-.36,.30,-1]);
/* sun = strength of the big sun, small sun and moon; cov = cloud cover; wind in m/s; exp = camera exposure */
const MOOD={dusk:{light:[22,1.6,0],cov:.375,amb:[.10,.10,.17],wind:6.6,exp:.50,night:0,storm:0},
  night:{light:[0,0,.30],cov:.33,amb:[.003,.005,.009],wind:5.4,exp:3.6,night:1,storm:0},
  storm:{light:[0,5.0,0],cov:.60,amb:[.115,.135,.155],wind:17,exp:1.8,night:0,storm:1}};

/* ================= the waves: a wind-sea spectrum turned into a surface with an FFT, at two sizes ================= */
const N=128,LA=397,LB=37,LC=5.9,LAM=1.05,KC=.62,KD=7;
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,gauss=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.2831853*rnd());
const rev=new Uint8Array(N),TC=new Float64Array(N/2),TS=new Float64Array(N/2);for(let i=0;i<N;i++){let r=0;for(let b=0;b<7;b++)if(i>>b&1)r|=64>>b;rev[i]=r}for(let i=0;i<N/2;i++){TC[i]=Math.cos(6.283185307*i/N);TS[i]=Math.sin(6.283185307*i/N)}
const br=new Float64Array(N),bi=new Float64Array(N);
function line(re,im,o,s){for(let i=0;i<N;i++){const j=o+rev[i]*s;br[i]=re[j];bi[i]=im[j]}
  for(let n=2;n<=N;n<<=1){const h=n>>1,q=N/n;for(let i=0;i<N;i+=n)for(let j=0;j<h;j++){const c=TC[j*q],d=TS[j*q],a=i+j,b=a+h,x=br[b]*c-bi[b]*d,y=br[b]*d+bi[b]*c;br[b]=br[a]-x;bi[b]=bi[a]-y;br[a]+=x;bi[a]+=y}}
  for(let i=0;i<N;i++){const j=o+i*s;re[j]=br[i];im[j]=bi[i]}}
const fft=(re,im)=>{for(let i=0;i<N;i++)line(re,im,i*N,1);for(let i=0;i<N;i++)line(re,im,i,N)};
const spectrum=(kx,kz,U,swell)=>{const k=Math.hypot(kx,kz),g=9.81,w=Math.sqrt(g*k),wp=.87*g/U,s=w<=wp?.07:.09,G=3.3**Math.exp(-((w-wp)**2)/(2*s*s*wp*wp));
  const c=(kx*.52+kz*.854)/k,dir=c>0?c*c*.6366*(.35+.65*c*c)*1.5:.004;let S=.0081*g*g/w**5*Math.exp(-1.25*(wp/w)**4)*G*dir;
  const ws=.72,c2=(kx*-.33+kz*.944)/k;if(c2>0)S+=swell*.9*Math.exp(-((w-ws)**2)/(2*.055*.055))*c2**24*2.4; // a long, slow swell from far away
  return S*g/(2*w)/k};
function cascade(L,lo,hi){const o={L,kx:new Float32Array(N*N),kz:new Float32Array(N*N),k:new Float32Array(N*N),w:new Float32Array(N*N),gr:new Float32Array(N*N),gi:new Float32Array(N*N),a:{},A:new Float32Array(N*N),foam:new Float32Array(N*N),t0:new Float32Array(N*N*4),t1:new Float32Array(N*N*4),F:[0,1,2,3,4,5].map(()=>new Float64Array(N*N))};
  for(const m in MOOD)o.a[m]=new Float32Array(N*N);const dk=6.283185307/L;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const n=j*N+i,x=(i<64?i:i-N)*dk,z=(j<64?j:j-N)*dk,k=Math.hypot(x,z);o.kx[n]=x;o.kz[n]=z;o.k[n]=k;o.w[n]=Math.sqrt(9.81*k);o.gr[n]=gauss();o.gi[n]=gauss();
    if(k>lo&&k<=hi&&i!==64&&j!==64)for(const m in MOOD)o.a[m][n]=Math.sqrt(spectrum(x,z,MOOD[m].wind,m==='storm'?1.4:.5)*.5)*dk*.7071}
  return o}
const CA=cascade(LA,.001,KC),CB=cascade(LB,KC,KD),CC=cascade(LC,KD,99);let wkey='';
function blendWaves(w){const key=Object.values(w).map(v=>v.toFixed(3)).join();if(key===wkey)return;wkey=key;for(const c of[CA,CB,CC])for(let n=0;n<N*N;n++)c.A[n]=w.dusk*c.a.dusk[n]+w.night*c.a.night[n]+w.storm*c.a.storm[n]}
function waves(c,t,dt){const[a,b,d,e,f,g]=c.F,M=N-1;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const n=j*N+i,m=((N-j)&M)*N+((N-i)&M),k=c.k[n];if(!k||(c.A[n]===0&&c.A[m]===0)){a[n]=b[n]=d[n]=e[n]=f[n]=g[n]=0;continue}
    const p=c.w[n]*t,C=Math.cos(p),S=-Math.sin(p),r0=c.gr[n]*c.A[n],i0=c.gi[n]*c.A[n],r1=c.gr[m]*c.A[m],i1=-c.gi[m]*c.A[m];
    const hr=r0*C-i0*S+r1*C+i1*S,hi=r0*S+i0*C-r1*S+i1*C,x=c.kx[n]/k,z=c.kz[n]/k;
    a[n]=hr+hi*k;b[n]=hi-hr*k;d[n]=-hr*z-hi*x;e[n]=-hi*z+hr*x;f[n]=d[n]*k;g[n]=e[n]*k}
  if(c!==CC){fft(a,b);fft(d,e)}fft(f,g);if(c===CC){for(let n=0,q=0;n<N*N;n++,q+=4){const x=f[n],z=g[n];c.t1[q]=x;c.t1[q+1]=z;c.t1[q+2]=x*x;c.t1[q+3]=z*z}return}const keep=Math.exp(-dt/(c===CA?3.8:1.5)),T0=c.t0,T1=c.t1,thr=(c===CA?.20:.46)-W.storm*(c===CA?.10:.22);
  for(let n=0,q=0;n<N*N;n++,q+=4){const fo=Math.min(1,Math.max(0,(-b[n]*LAM-thr)*2.6));c.foam[n]=Math.max(c.foam[n]*keep,fo);T0[q]=a[n];T0[q+1]=d[n];T0[q+2]=e[n];T0[q+3]=c.foam[n];const x=f[n],z=g[n];T1[q]=x;T1[q+1]=z;T1[q+2]=x*x;T1[q+3]=z*z}}
function tap(c,x,z,ch){x=x/c.L*N;z=z/c.L*N;const i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,M=N-1,g=(a,b)=>c.t0[(((b&M)*N+(a&M))<<2)+ch];return(g(i,j)*(1-u)+g(i+1,j)*u)*(1-v)+(g(i,j+1)*(1-u)+g(i+1,j+1)*u)*v}
function level(x,z){let a=x,b=z;for(let i=0;i<3;i++){const dx=tap(CA,a,b,1)+tap(CB,a,b,1),dz=tap(CA,a,b,2)+tap(CB,a,b,2);a=x-LAM*dx;b=z-LAM*dz}return tap(CA,a,b,0)+tap(CB,a,b,0)}

/* ================= shaders ================= */
const HEAD=`#version 300 es
precision highp float;precision highp sampler3D;out vec4 o;
float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
const vec3 S1=vec3(${S1}),S2=vec3(${S2}),MN=vec3(${MN});
`;
/* the sky, painted once per mood into a map: light scattered by air, ozone and sea haze, then clouds as real volumes */
const SKY=HEAD+`uniform vec2 M;uniform vec3 Light,Amb;uniform float Cov,Storm;uniform sampler3D V;
const float RG=6360.,RT=6440.;const vec3 BR=vec3(5.8,13.5,33.1)*1e-3,OZ=vec3(.65,1.88,.085)*1e-3;
float exitS(vec3 p,vec3 d,float R){float b=dot(p,d);return -b+sqrt(max(b*b-dot(p,p)+R*R,0.));}
vec3 dens(float h){return vec3(exp(-h/8.),exp(-h/1.3),max(0.,1.-abs(h-25.)/15.));}
vec3 ext(vec3 od){return exp(-(BR*od.x+vec3(4.6e-3)*od.y+OZ*od.z));}
vec3 toSun(vec3 p,vec3 s){float b=dot(p,s),d=dot(p,p)-b*b;if(b<0.&&d<RG*RG){float k=sqrt(d);if(k<RG-9.)return vec3(0);}float L=exitS(p,s,RT);vec3 od=vec3(0);for(int i=0;i<10;i++){float a=(float(i)+.5)/10.;od+=dens(max(length(p+s*L*a*a)-RG,0.))*L*2.*a/10.;}return ext(od);}
float hg(float c,float g){return .0795775*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5);}
vec3 air(vec3 r,vec3 s,float E){if(E<=0.)return vec3(0);vec3 p=vec3(0,RG+.004,0),L=vec3(0),od=vec3(0);float D=exitS(p,r,RT),c=dot(r,s),pr=.0596831*(1.+c*c),pm=hg(c,.78);
  for(int i=0;i<26;i++){float a=(float(i)+.5)/26.,dl=D*2.*a/26.;vec3 q=p+r*D*a*a,d=dens(max(length(q)-RG,0.))*dl;od+=d*.5;L+=ext(od)*toSun(q,s)*(BR*(pr*d.x+.045*d.x)+4.e-3*d.y*(pm+.03));od+=d*.5;}return L*E;}
float shape(vec3 p,int q){float lo=mix(1.5,.8,Storm),hi=mix(3.3,3.6,Storm),h=(length(p+vec3(0,RG,0))-RG-lo)/(hi-lo);if(h<0.||h>1.)return 0.;
  float big=texture(V,p*.0125+.3).r,n=texture(V,p*vec3(.052,.07,.052)).r*.62+texture(V,p*.151+.4).r*.26;if(q>0)n+=texture(V,p*.46).r*.10+texture(V,p*1.33).r*.05;else n+=.075;
  vec3 dv=normalize(p);float gap=Light.x>0.?exp(-pow(length((dv-S1)*vec3(1.,1.6,1.))/.16,2.)):Light.z>0.?exp(-pow(length(dv-MN)/.24,2.)):0.;float pf=ss(0.,.09,h)*ss(1.,.32,h),d=clamp((n+(big-.5)*.55-(1.-Cov+gap*.20)*.98)*3.6,0.,1.)*pf;if(d<=0.)return 0.;
  float e=texture(V,p*.155).g*.55+(q>0?texture(V,p*.41+.2).g*.30+texture(V,p*1.07+.6).g*.15:.225);e=mix(1.-e,e*.6,ss(.35,.0,h));return clamp((d-e*.62*(1.-d*.55))/(1.-e*.5),0.,1.)*mix(1.,1.5,h);}
void main(){vec2 u=gl_FragCoord.xy/M;float az=u.x*6.2831853,el=u.y*u.y*1.5707963;vec3 r=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
  vec3 c=air(r,S1,Light.x)+air(r,S2,Light.y)+air(r,MN,Light.z);c+=Amb*.10*(1.-Storm);
  /* high, thin ice cloud */
  {float t=9./(r.y+.06);vec3 p=vec3(r.x*t,3.,r.z*t);float w=texture(V,vec3(p.x*.012,.2,p.z*.034)).r;float n=texture(V,vec3(p.x*.045+w*.5,.6,p.z*.13)).r*.6+texture(V,vec3(p.x*.13,.1,p.z*.42+w)).r*.4;float a=ss(.50,.80,n+(w-.5)*.6)*ss(.02,.16,r.y)*.42*(1.-Storm);
    vec3 lit=toSun(vec3(0,RG+9.,0),S1)*Light.x*(.05+hg(dot(r,S1),.6)*.55)+toSun(vec3(0,RG+9.,0),S2)*Light.y*(.05+hg(dot(r,S2),.6)*.4)+vec3(.8,.95,.9)*Light.z*(.04+hg(dot(r,MN),.6)*.3)+Amb*.6;c=mix(c,lit,a);}
  float T=1.;vec3 C=vec3(0);float lo=mix(1.5,.8,Storm),hi=mix(3.3,3.6,Storm);vec3 o0=vec3(0,RG+.004,0);float t0=exitS(o0,r,RG+lo),t1=min(exitS(o0,r,RG+hi),t0+mix(45.,24.,Storm));float jit=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  const int K=72;float dt=(t1-t0)/float(K),dist=0.,wt=0.;vec3 s=Light.x>0.?S1:Light.z>0.?MN:S2;float E=Light.x>0.?Light.x:Light.z>0.?Light.z:Light.y;vec3 sc=(Light.z>0.?vec3(.75,.95,.88):toSun(vec3(0,RG+2.2,0),s))*E;float mu=dot(r,s),ph=mix(hg(mu,.72),hg(mu,-.15),.45)+.02;
  for(int i=0;i<K;i++){float t=t0+(float(i)+mix(jit,.5,Storm*.8))*dt;vec3 p=r*t;float d=shape(p,1);if(d>.004){float hh=(length(p+vec3(0,RG,0))-RG-lo)/(hi-lo),od=0.;for(int j=0;j<5;j++){float l=.12*pow(1.9,float(j));od+=shape(p+s*l,0)*l*.9;}
      float sg=d*mix(7.,5.,Storm);vec3 li=sc*(exp(-od*6.)*ph+exp(-od*1.4)*.03)*1.9+Amb*mix(.45,1.35,hh)*mix(1.,mix(.16,1.35,hh)*(.55+.9*texture(V,p*.03+.1).r),Storm);float a=1.-exp(-sg*dt);C+=T*a*li;dist+=T*a*t;wt+=T*a;T*=1.-a;if(T<.01)break;}}
  if(wt>0.){float f=1.-exp(-dist/wt*mix(.016,.022,Storm));vec3 far=Storm>.5?Amb*vec3(1.75,1.8,1.75):c;C=mix(C,far*wt,f);}
  T=mix(T,1.,(1.-ss(0.,.018,r.y))*(1.-Storm));c=c*T+C;if(Storm>.5){float rs=texture(V,vec3(r.x*1.3,.4,r.z*1.3)).r;c=mix(c,Amb*vec3(1.35,1.42,1.42)*(.55+.8*rs),(1.-ss(0.,.13+.10*rs,r.y))*.92);}
  o=vec4(max(c,0.),T);}`;
const FS=HEAD+`uniform vec2 R,Off;uniform float T,Night,Storm,Exp,CamY,Roll,MixK,Drift,Pix,SW;uniform vec2 Look;uniform vec3 SunC,Sun2C,MoonC,Amb;uniform sampler2D A0,A1,B0,B1,C1,M0,M1;uniform sampler3D V;
const float LA=${LA}.,LB=${LB}.,LC=${LC},LAM=${LAM};
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n3(vec3 p){return texture(V,p).r;}
vec4 skyMap(vec3 r,float lod){float el=asin(clamp(r.y,0.,1.));vec2 u=vec2(atan(r.x,-r.z)/6.2831853+Drift,sqrt(el/1.5707963));u.y=clamp(u.y,.003,.997);return mix(textureLod(M0,u,lod),textureLod(M1,u,lod),MixK);}
vec2 crat(vec2 p,float s){p*=s;vec2 i=floor(p),f=fract(p),g=vec2(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=vec2(x,y),q=i+c;float a=h1(q+s);if(a<.62)continue;vec2 d=c+vec2(h1(q+3.1),h1(q+7.7))*.8+.1-f;float r=length(d),R=.16+.26*fract(a*37.);float k=r/R;if(k<1.35)g+=d/max(r,.001)*(ss(.35,.95,k)-1.9*ss(.92,1.32,k))*step(k,1.35)*.9;}return g;}
const float MR=.1500; /* the moon's radius, in radians */
vec4 moon(vec3 r,float blur){vec3 ux=normalize(cross(vec3(0,1,0),MN)),uy=cross(MN,ux);vec2 u=vec2(dot(r,ux),dot(r,uy))/MR;float d=length(u);if(dot(r,MN)<0.||d>1.+blur*2.)return vec4(0);
  vec3 n=vec3(u,sqrt(max(1.-d*d,.0)));vec3 s=normalize(vec3(.72,-.30,.55));if(blur>.02)return vec4(vec3(.62,.78,.68)*ss(-.1,.8,dot(n,s)),ss(1.+blur,1.-blur,d)*.8);
  vec2 p=u/(1.+n.z)*1.9;p+=(vec2(n3(vec3(p*.17,.2)),n3(vec3(p*.17,.8)))-.5)*.16;mat2 m1=mat2(.81,.59,-.59,.81),m2=mat2(.36,-.93,.93,.36),m3=mat2(-.62,.78,-.78,-.62);vec2 g=crat(m1*p,1.6)*m1*.30+crat(m2*p+3.,3.9)*m2*.42+crat(m3*p+9.,8.7)*m3*.42+crat(m1*p+5.,19.)*m1*.36+crat(m2*p+1.,41.)*m2*.25;float ma=n3(vec3(m2*p*.075+.37,.3))*.62+n3(vec3(m3*p*.21,.7))*.26+n3(vec3(m1*p*.8,.1))*.12;
  vec3 nn=normalize(n+vec3(g*.42,0));float l=pow(max(dot(nn,s),0.),.8)*ss(-.04,.10,dot(n,s));vec3 al=mix(vec3(.34,.47,.42),vec3(.80,.93,.80),ss(.40,.60,ma))*(.9+.12*length(g))*(.86+.28*n3(vec3(m2*p*2.3,.5)));return vec4(al*l,ss(1.,1.-Pix/MR*1.5,d));}
vec3 surf(vec2 p){vec2 q=p;for(int i=0;i<3;i++){q=p-LAM*(textureLod(A0,q/LA,0.).yz+textureLod(B0,q/LB,0.).yz);}return vec3(q,textureLod(A0,q/LA,0.).x+textureLod(B0,q/LB,0.).x);}
float quick(vec2 p,float t){vec2 q=p-LAM*textureLod(A0,p/LA,0.).yz;float h=textureLod(A0,q/LA,0.).x;if(t<140.)h+=textureLod(B0,(q-LAM*textureLod(B0,q/LB,0.).yz)/LB,0.).x;return h;}
/* a point or sun mirrored in facets whose slopes vary by v around s */
float glint(vec3 V0,vec3 S,vec2 s,vec2 v,float nv){vec3 H=normalize(V0+S);if(H.y<.05)return 0.;vec2 z=-H.xz/H.y-s;float hv=max(dot(H,V0),0.),F=.02+.98*pow(1.-hv,5.);return F*exp(-.5*(z.x*z.x/v.x+z.y*z.y/v.y))/(6.2832*sqrt(v.x*v.y))/(4.*max(nv,.06)*H.y*H.y*H.y*H.y);}
void main(){vec2 u=(gl_FragCoord.xy*2.-R)/min(R.y,R.x*1.35);float cr=cos(Roll),sr=sin(Roll);u=mat2(cr,sr,-sr,cr)*u;
  vec3 r=normalize(vec3(u,-1.75));float a=Look.y,b=Look.x;r.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*r.yz;r.xz=mat2(cos(b),sin(b),-sin(b),cos(b))*r.xz;
  vec3 p=vec3(0,CamY,0);float top=mix(1.7,7.5,Storm),t=0.,tp=0.;bool hit=false;float FAR=1400.;if(p.y>top&&r.y<0.)t=(p.y-top)/-r.y;
  if(r.y<.22){for(int i=0;i<104;i++){vec3 q=p+r*t;float g=q.y-quick(q.xz+Off,t);if(g<.0015*t){hit=true;break;}if(t>FAR||(r.y>0.&&q.y>top))break;tp=t;t+=max(g*.6,.0075*t+.01);}
    if(hit)for(int i=0;i<5;i++){float m=.5*(tp+t);vec3 q=p+r*m;if(q.y-quick(q.xz+Off,m)<0.)t=m;else tp=m;}}
  if(!hit&&r.y<-.0002){t=CamY/-r.y;hit=true;}
  vec3 c;
  if(hit){vec3 q=p+r*t;vec3 w3=surf(q.xz+Off);vec2 w=t<300.?w3.xy:q.xz+Off;vec2 f=normalize(r.xz),e=vec2(-f.y,f.x);float px=t*Pix;vec2 gx=f*px/clamp(-r.y+.05,.05,1.),gy=e*px;
    vec4 a1=textureGrad(A1,w/LA,gx/LA,gy/LA),b1=textureGrad(B1,w/LB,gx/LB,gy/LB);vec4 c1=textureGrad(C1,w/LC,gx/LC,gy/LC);mat2 rt=mat2(.80,.60,-.60,.80);float C2=LC/4.3;vec4 d1=textureGrad(C1,(rt*w+vec2(T*.09,T*.13))/C2,rt*gx/C2,rt*gy/C2);
    float gust=.55+.95*ss(.30,.72,n3(vec3((w+vec2(T*1.1,T*1.9))*.0085,.4))*.65+n3(vec3((w+vec2(T*.8,T*1.5))*.031,.8))*.35);
    vec2 s=a1.xy+b1.xy+(c1.xy+transpose(rt)*d1.xy*.45)*gust,v=max(a1.zw-a1.xy*a1.xy,0.)+max(b1.zw-b1.xy*b1.xy,0.)+(max(c1.zw-c1.xy*c1.xy,0.)+.2*max(d1.zw-d1.xy*d1.xy,0.))*gust*gust+vec2(.0014);
    float sg=sqrt(.5*(v.x+v.y));vec3 n=normalize(vec3(-s.x,1,-s.y)),vv=-r;float nv=dot(n,vv);if(nv<.02){n=normalize(n+vv*(.03-nv));nv=max(dot(n,vv),.02);}
    float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));vec3 rf=reflect(r,n);float below=ss(.03,-.22,rf.y),lowr=ss(.22,.0,abs(rf.y));rf.y=abs(rf.y)+sg*.6;rf=normalize(rf);float wh=clamp(w3.z/mix(1.0,4.2,Storm)*.5+.5,0.,1.);float occ=mix(1.,.30,below)*mix(1.,mix(.50,1.,wh),lowr*ss(400.,60.,t));
    float lod=log2(1.+sg*SW*.16);vec4 sk=skyMap(rf,lod);vec3 refl=sk.rgb;vec4 mo=moon(rf,.10+sg*1.6);refl+=mo.rgb*mo.a*MoonC*sk.a*Night*1.4;c=refl*F*occ;
    vec2 gv=v+.0004;c+=occ*min(glint(vv,S1,s,gv,nv)*.0016,14.)*SunC*skyMap(S1,3.).a+min(glint(vv,S2,s,gv,nv)*.0006,4.)*Sun2C*skyMap(S2,3.).a;
    /* light that goes into the water and comes back out, strongest through thin crests against the sun */
    vec3 dn=skyMap(normalize(vec3(.2,.7,.2)),6.).rgb*.8+skyMap(vec3(0,.25,-.97),6.).rgb*.35;vec3 body=mix(vec3(.010,.042,.052),vec3(.006,.022,.026),Storm);float hh=w3.z/mix(.9,3.,Storm);
    c+=(1.-F)*(body*dn*1.6+(vec3(.018,.085,.075)*(SunC*.05*pow(max(dot(r,S1),0.),4.)+Sun2C*.05*pow(max(dot(r,S2),0.),3.))+vec3(.02,.075,.07)*dn*(.4+.12*Storm))*clamp(hh+.25,0.,1.6)*clamp(.35+length(s)*1.2,0.,1.));
    /* whitecaps that linger and break up into lace */
    vec4 fA=textureGrad(A0,w/LA,gx/LA,gy/LA),fB=textureGrad(B0,w/LB,gx/LB,gy/LB);float fo=clamp(fA.w*1.15+fB.w*.65*(.25+.75*Storm),0.,1.);
    if(fo>.01){vec2 wd=vec2(.52,.854),z=vec2(dot(w,wd)*.62,dot(w,vec2(-wd.y,wd.x)))+s*.18;float n1=n3(vec3(z*.05,T*.006)),n2=n3(vec3(z*.19,.3+T*.01));vec2 zz=z+(vec2(n1,n2)-.5)*2.2;
      float w1=1.-texture(V,vec3(zz*.085,T*.012)).g,w2=1.-texture(V,vec3(zz.yx*.27,.4+T*.02)).g,w4=1.-texture(V,vec3(zz*.95,.7)).g;float web=w1*.45+w2*.35+w4*.20;float nf=ss(140.,12.,t);
      float mk=ss(.98-fo*.86,1.26-fo*.80,mix(.60,web*1.12+(n2-.5)*.40,nf)+fo*.08);float n4=w4;float th=mix(mk,fo*.40,ss(22.,150.,t));th*=ss(0.,.10,fo);
      vec3 fl=dn*1.05+(SunC*.05*max(dot(n,S1)+.1,0.)+Sun2C*.09*max(dot(n,S2),0.));c=mix(c,fl*mix(.58,.86,n4*w2*1.6),clamp(th,0.,1.)*.88);
      c+=Night*vec3(.006,.105,.130)*(mk*1.0+fo*fo*.35)*ss(300.,10.,t);}
    c+=Night*vec3(.004,.070,.090)*pow(clamp(b1.x*b1.x+b1.y*b1.y,0.,1.),1.6)*ss(.45,.75,n3(vec3(w*.018,T*.004)))*ss(120.,2.,t)*2.2;
    vec3 hz=skyMap(normalize(vec3(r.x,.004,r.z)),2.).rgb;float ms=.55+.9*n3(vec3(q.xz*.004+T*vec2(.004,.008),T*.004));c=mix(c,hz,1.-exp(-t*mix(.00034,.0040*ms,Storm)));
  }else{r.y=max(r.y,0.);vec4 sk=skyMap(r,0.);c=sk.rgb;float cl=sk.a;
    if(Night>.01){vec3 g=r*190.;vec3 i=floor(g);float k=h1(i.xy+i.z*17.3);if(k>.985){vec3 o3=vec3(h1(i.yz),h1(i.zx),h1(i.xy+4.))*.6+.2;float d=length(cross(r,normalize(i+o3)))/max(Pix*.62,.0006);float mg=pow(h1(i.zx+k),7.)*1.0+.035;c+=mix(vec3(1.,.82,.66),vec3(.72,.84,1.),h1(i.xz+9.))*mg*.20*exp(-d*d*.55)*(.85+.15*sin(T*3.+k*4000.))*Night*cl*cl*ss(.015,.22,r.y)*(1.-moon(r,.03).a);}
      vec3 mk=normalize(vec3(.62,.50,.60));float bx=dot(r,mk)*3.6,bd=exp(-bx*bx);c+=Night*cl*bd*vec3(.0042,.0050,.0068)*(.25+1.6*pow(n3(r*.55),2.)+.8*n3(r*1.9)*n3(r*.9))*ss(.02,.3,r.y);}
    vec4 mo=moon(r,0.);float fd=ss(-.01,.12,r.y);c=mix(c,c*.97+mo.rgb*mo.rgb*vec3(.80,1.,.86)*MoonC*.62*(.35+.65*fd)*cl,mo.a);
    float d1=acos(clamp(dot(r,S1),-1.,1.)),d2=acos(clamp(dot(r,S2),-1.,1.));c+=SunC*cl*(3.2*ss(.0175,.0158,d1)*(1.-.45*pow(clamp(d1/.017,0.,1.),4.)))+Sun2C*cl*(26.*ss(.0052,.0040,d2)*(1.-Storm));t=1e5;}
  /* glare in the lens */
  float g1=max(dot(r,S1),0.),g2=max(dot(r,S2),0.);c+=SunC*skyMap(S1,3.).a*(.006*pow(g1,60.)+.010*pow(g1,900.))+Sun2C*skyMap(S2,3.).a*(.02*pow(g2,3000.)+.004*pow(g2,200.));
  if(Storm>.02){float rn=0.;for(int i=0;i<4;i++){float k=float(i),sc=16.+k*13.;vec2 z=vec2((u.x+u.y*(.13+.02*k))*sc+k*9.,u.y*(.75+k*.45)+T*(6.+k*1.5));float id=floor(z.x);z.y+=h1(vec2(id,k*7.))*19.;float on=step(.86,h1(vec2(id,floor(z.y)+k*3.))),y=fract(z.y);rn+=on*ss(.16+.05*k,.0,abs(fract(z.x)-.5))*ss(0.,.4,y)*ss(1.,.6,y)*(.013-.002*k);}c+=rn*Storm*Amb*8.;}
  o=vec4(min(c*Exp,vec3(60.)),1);}`;

const DOWN=HEAD+`uniform sampler2D I;uniform vec2 P;uniform float First;vec3 f(vec2 u){vec3 c=texture(I,u).rgb;return First>.5?c/(1.+max(c.r,max(c.g,c.b))*.12):c;}void main(){vec2 u=gl_FragCoord.xy*P*2.;o=vec4(f(u)*.25+(f(u+P*vec2(1.5,1.5))+f(u+P*vec2(-1.5,1.5))+f(u+P*vec2(1.5,-1.5))+f(u-P*1.5))*.1875,1);}`;
const UP=HEAD+`uniform sampler2D I;uniform vec2 P;uniform float K;void main(){vec2 u=gl_FragCoord.xy*P*.5;vec3 c=texture(I,u).rgb*4.;for(int i=-1;i<2;i+=2){float k=float(i);c+=2.*(texture(I,u+P*vec2(k,0)).rgb+texture(I,u+P*vec2(0,k)).rgb);c+=texture(I,u+P*vec2(k,1)).rgb+texture(I,u+P*vec2(k,-1)).rgb;}o=vec4(c/16.*K,1);}`;
const FILM=HEAD+`uniform sampler2D I,B;uniform vec2 R;uniform float T,Night,Storm;float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 curve(vec3 x){x=max(x,0.);return (x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);}
void main(){vec2 u=gl_FragCoord.xy/R,z=u-.5;vec2 px=1./R;vec3 c=texture(I,u).rgb,bl=(texture(I,u+vec2(px.x,0)).rgb+texture(I,u-vec2(px.x,0)).rgb+texture(I,u+vec2(0,px.y)).rgb+texture(I,u-vec2(0,px.y)).rgb)*.25;
  vec3 lc=c/(1.+c),lb=bl/(1.+bl);lc=clamp(mix(lb,lc,1.12),0.,.985);c=mix(c,lc/(1.-lc),.5);
  vec3 g=texture(B,u).rgb;c=mix(c,g*.42,mix(.115,.15,Storm));c*=1.-.62*dot(z,z);
  float l=dot(c,vec3(.25,.65,.10));c=mix(c,vec3(l),.10+.25*ss(1.2,7.,l));c=curve(c*.92);
  c=pow(clamp(c,0.,1.),vec3(1./2.2));float m=dot(c,vec3(.333));c=mix(c,c*c*(3.-2.*c),.16);
  float gr=h1(gl_FragCoord.xy*.731+fract(T*7.)*91.)+h1(gl_FragCoord.xy*.913+fract(T*5.)*37.)-1.;c+=gr*(.012+.012*Night)*(1.1-m);o=vec4(c,1);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
function prog(fs){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const U={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');U[k]=gl.getUniformLocation(p,k)}return{p,U}}

let sky,sea,down,up,film,chain=[],vol,maps=[],wt=[],SW=coarse?2560:4096,SH=coarse?640:1024,ok=false;if(STILL){SW=3072;SH=768}
try{
  if(!gl)throw Error('no WebGL2');if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))throw Error('no float targets');gl.getExtension('OES_texture_float_linear');
  const an=gl.getExtension('EXT_texture_filter_anisotropic');sky=prog(SKY);sea=prog(FS);down=prog(DOWN);up=prog(UP);film=prog(FILM);
  /* cloud noise: a small block that repeats */
  {const n=64,d=new Uint8Array(n**3*2),lat=q=>{const a=new Float32Array(q**3);for(let i=0;i<a.length;i++)a[i]=rnd();return a},O=[[5,.52],[11,.30],[23,.18]].map(([q,w])=>[q,w,lat(q)]),f=t=>t*t*t*(t*(t*6-15)+10);
    for(let z=0,i=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,i++){let s=0;for(const[q,w,a]of O){const X=x/n*q,Y=y/n*q,Z=z/n*q,x0=X|0,y0=Y|0,z0=Z|0,u=f(X-x0),v=f(Y-y0),k=f(Z-z0),x1=(x0+1)%q,y1=(y0+1)%q,z1=(z0+1)%q,g=(a0,b0,c0)=>a[(c0*q+b0)*q+a0],m=(p,r,t)=>p+(r-p)*t;
        s+=w*m(m(m(g(x0,y0,z0),g(x1,y0,z0),u),m(g(x0,y1,z0),g(x1,y1,z0),u),v),m(m(g(x0,y0,z1),g(x1,y0,z1),u),m(g(x0,y1,z1),g(x1,y1,z1),u),v),k)}d[i*2]=Math.max(0,Math.min(255,((s-.5)*1.7+.5)*255))}
    for(const[q,w]of[[5,.58],[10,.27],[20,.15]]){const P=new Float32Array(q**3*3).map(rnd);for(let z=0,i=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,i++){const X=x/n*q,Y=y/n*q,Z=z/n*q,a=X|0,b=Y|0,c=Z|0;let m=9;for(let k=-1;k<2;k++)for(let j=-1;j<2;j++)for(let h=-1;h<2;h++){const o=((((c+k+q)%q)*q+(b+j+q)%q)*q+(a+h+q)%q)*3,u=a+h+P[o]-X,v=b+j+P[o+1]-Y,t=c+k+P[o+2]-Z,l=u*u+v*v+t*t;if(l<m)m=l}d[i*2+1]+=w*255*Math.max(0,1-Math.sqrt(m)/1.05)}}
    vol=gl.createTexture();gl.bindTexture(gl.TEXTURE_3D,vol);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage3D(gl.TEXTURE_3D,0,gl.RG8,n,n,n,0,gl.RG,gl.UNSIGNED_BYTE,d);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.REPEAT],[gl.TEXTURE_WRAP_R,gl.REPEAT]])gl.texParameteri(gl.TEXTURE_3D,a,b)}
  const T2=(w,h,wrapT)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,Math.floor(Math.log2(Math.max(w,h)))+1,gl.RGBA16F,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrapT);return t};
  for(let i=0;i<2;i++){const t=T2(SW,SH,gl.CLAMP_TO_EDGE),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);maps.push({t,f})}gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  for(let i=0;i<5;i++){wt.push(T2(N,N,gl.REPEAT));if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}
  ok=true}catch(e){console.error(e);$('msg').textContent='This device could not draw the ocean. Try another browser or a newer device.'}

/* paint the sky map in tiles, a few each frame, so nothing freezes */
const TX=16,TY=5;function paint(m,name,i){const c=MOOD[name],w=Math.ceil(SW/TX),h=Math.ceil(SH/TY);gl.bindFramebuffer(gl.FRAMEBUFFER,m.f);gl.viewport(0,0,SW,SH);gl.enable(gl.SCISSOR_TEST);gl.scissor((i%TX)*w,Math.floor(i/TX)*h,w,h);gl.useProgram(sky.p);const U=sky.U;gl.uniform2f(U.M,SW,SH);gl.uniform3fv(U.Light,c.light);gl.uniform3fv(U.Amb,c.amb);gl.uniform1f(U.Cov,c.cov);gl.uniform1f(U.Storm,c.storm);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_3D,vol);gl.uniform1i(U.V,0);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  if(i===TX*TY-1){gl.bindTexture(gl.TEXTURE_2D,m.t);gl.generateMipmap(gl.TEXTURE_2D)}}
/* colour of a sun after its light has crossed the air */
const thru=y=>{const m=1/(y+.15*(93.885-(90-Math.asin(y)*57.2958))**-1.253);return[5.8,13.5,33.1].map((b,i)=>Math.exp(-(b*.008+4.6*.0013+[.65,1.88,.085][i]*.012)*m))};
const c1=thru(S1[1]),c2=thru(S2[1]);

let mood='dusk',shown='dusk',job=null,fade=0,yaw=0,pit=-.02,ty=0,tp=-.02,drag=null,scale=coarse?.6:.8,sum=0,cnt=0,last=0,T0=40,cy=null,roll=0,idle=0,flip=0;
const W={dusk:1,night:0,storm:0};
const mixv=f=>{const o=[0,0,0];for(const m in W){const v=f(MOOD[m]);for(let i=0;i<3;i++)o[i]+=W[m]*v[i]}return o},mix1=k=>W.dusk*MOOD.dusk[k]+W.night*MOOD.night[k]+W.storm*MOOD.storm[k];
function size(){const d=Math.min(devicePixelRatio||1,2)*scale,w=Math.max(2,Math.round(innerWidth*d)),h=Math.max(2,Math.round(innerHeight*d));if(cv.width!==w||cv.height!==h||!chain.length){cv.width=w;cv.height=h;for(const c of chain){gl.deleteTexture(c.t);gl.deleteFramebuffer(c.f)}chain=[];gl.activeTexture(gl.TEXTURE0);
  for(let i=0,x=w,y=h;i<8&&(i<2||Math.min(x,y)>5);i++,x=Math.max(1,x>>1),y=Math.max(1,y>>1)){const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA16F,x,y);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);chain.push({t,f,x,y})}gl.bindFramebuffer(gl.FRAMEBUFFER,null)}}
/* bright light spreads: shrink the picture step by step, then add the steps back together */
function pass(P,to,from,set){gl.bindFramebuffer(gl.FRAMEBUFFER,to?to.f:null);gl.viewport(0,0,to?to.x:cv.width,to?to.y:cv.height);gl.useProgram(P.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,from.t);gl.uniform1i(P.U.I,0);if(P.U.P)gl.uniform2f(P.U.P,1/from.x,1/from.y);set&&set(P.U);gl.drawArrays(gl.TRIANGLES,0,3)}
function develop(){const n=chain.length;for(let i=1;i<n;i++)pass(down,chain[i],chain[i-1],U=>gl.uniform1f(U.First,i===1?1:0));gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=n-1;i>1;i--)pass(up,chain[i-1],chain[i],U=>gl.uniform1f(U.K,.82));gl.disable(gl.BLEND);
  pass(film,null,chain[0],U=>{gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,chain[1].t);gl.uniform1i(U.B,1);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,T0);gl.uniform1f(U.Night,W.night);gl.uniform1f(U.Storm,W.storm);gl.activeTexture(gl.TEXTURE0)})}
function put(i,d){gl.bindTexture(gl.TEXTURE_2D,wt[i]);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,N,N,gl.RGBA,gl.FLOAT,d);gl.generateMipmap(gl.TEXTURE_2D)}
function draw(dt){T0+=calm?0:dt;const k=Math.min(1,dt*.55);for(const m in W){const g=(m===shown&&!fade||m===mood&&fade)?1:0;W[m]+=(g-W[m])*k*2}const S=W.dusk+W.night+W.storm;for(const m in W)W[m]/=S;
  yaw+=(ty-yaw)*Math.min(1,dt*7);pit+=(tp-pit)*Math.min(1,dt*7);blendWaves(W);gl.activeTexture(gl.TEXTURE0);
  flip^=1;const both=!coarse||cy===null;if(both||flip){waves(CA,T0,both?dt:dt*2);put(0,CA.t0);put(1,CA.t1)}if(both||!flip){waves(CB,T0,both?dt:dt*2);put(2,CB.t0);put(3,CB.t1)}waves(CC,T0,dt);put(4,CC.t1);
  const ox=0,oz=-T0*.5,h=(level(ox,oz)+level(ox,oz-2)+level(ox,oz-5))/3,y=h+1.45+W.storm*1.5;cy=cy===null?y:cy+(y-cy)*Math.min(1,dt*2.6);const sl=(level(ox+2,oz)-level(ox-2,oz))/4;roll+=(sl*.25-roll)*Math.min(1,dt*1.3);
  size();gl.bindFramebuffer(gl.FRAMEBUFFER,chain[0].f);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(sea.p);const U=sea.U,e=mixv(m=>m.light);
  [...wt,maps[0].t,maps[1].t].forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)});gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_3D,vol);['A0','A1','B0','B1','C1','M0','M1','V'].forEach((n,i)=>gl.uniform1i(U[n],i));
  gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.Off,ox,oz);gl.uniform1f(U.T,T0);gl.uniform1f(U.Night,W.night);gl.uniform1f(U.Storm,W.storm);gl.uniform1f(U.Exp,Math.exp(W.dusk*Math.log(MOOD.dusk.exp)+W.night*Math.log(MOOD.night.exp)+W.storm*Math.log(MOOD.storm.exp)));gl.uniform1f(U.CamY,cy);gl.uniform1f(U.Roll,roll);gl.uniform1f(U.MixK,fade*fade*(3-2*fade));gl.uniform1f(U.Drift,STILL?0:0);gl.uniform1f(U.Pix,2/(1.75*Math.min(cv.height,cv.width*1.35)));gl.uniform1f(U.SW,SW);gl.uniform2f(U.Look,yaw,pit);
  gl.uniform3fv(U.SunC,c1.map(v=>v*e[0]));gl.uniform3fv(U.Sun2C,c2.map(v=>v*e[1]));gl.uniform3fv(U.MoonC,[.30,.33,.31].map(v=>v*(W.night+W.dusk*.35)));gl.uniform3fv(U.Amb,mixv(m=>m.amb));gl.drawArrays(gl.TRIANGLES,0,3);develop();gl.activeTexture(gl.TEXTURE0)}
function loop(t){t/=1000;const raw=t-last,dt=Math.min(.05,raw);last=t;
  if(!job&&!fade&&mood!==shown)job={name:mood,i:0};
  if(job){for(let n=0;n<(coarse?1:2)&&job.i<TX*TY;n++)paint(maps[1],job.name,job.i++);if(job.i>=TX*TY){mood===job.name?fade=1e-4:0;job=null}}
  if(fade){fade=Math.min(1,fade+dt/3.5);if(fade===1){maps.reverse();shown=fading;fade=0}}
  draw(dt);if(!job&&raw<.5){sum+=raw;if(++cnt===30){const f=sum/30;if(f>.024&&scale>.3)scale*=.85;else if(f<.0175&&scale<1)scale*=1.06;sum=cnt=0}}
  document.body.classList.toggle('calm',t-idle>9);requestAnimationFrame(loop)}
let fading='dusk';const wake=()=>idle=performance.now()/1000;for(const e of['pointerdown','pointermove','keydown'])addEventListener(e,wake);
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY,ty,tp];cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(drag){const s=2.1/Math.max(innerHeight,innerWidth);ty=drag[2]-(e.clientX-drag[0])*s;tp=Math.max(-.6,Math.min(.8,drag[3]+(e.clientY-drag[1])*s))}};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
addEventListener('keydown',e=>{const k={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];if(k){ty+=k[0];tp=Math.max(-.6,Math.min(.8,tp+k[1]))}});
/* sound: filtered noise that swells like surf, louder in the storm */
let ac,gn,lf,ns;function sound(on){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const n=ac.sampleRate*6,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let p=0;for(let i=0;i<n;i++){p=.985*p+(Math.random()*2-1)*.12;d[i]=p}for(let i=0;i<4000;i++)d[i]=d[i]*i/4000+d[n-4000+i]*(1-i/4000)}
    ns=ac.createBufferSource();ns.buffer=b;ns.loop=true;ns.loopEnd=6-4000/ac.sampleRate;lf=ac.createBiquadFilter();lf.type='lowpass';gn=ac.createGain();gn.gain.value=0;const sw=ac.createGain();sw.gain.value=.65;for(const[f,a]of[[.11,.22],[.073,.16]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=a;o.connect(g).connect(sw.gain);o.start()}ns.connect(lf).connect(sw).connect(gn).connect(ac.destination);ns.start()}
  ac.resume();tone(on)}catch(e){console.warn(e)}}
let sOn=false;function tone(on){if(!ac)return;const t=ac.currentTime;gn.gain.setTargetAtTime(on?(mood==='storm'?.95:mood==='night'?.4:.55):0,t,.8);lf.frequency.setTargetAtTime(mood==='storm'?1500:mood==='night'?480:760,t,1.2)}
$('snd').onclick=()=>{sOn=!sOn;$('snd').setAttribute('aria-pressed',sOn);sound(sOn)};
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{if(fade)return;if(job)job=null;mood=b.dataset.m;fading=mood;document.querySelectorAll('[data-m]').forEach(o=>o.setAttribute('aria-pressed',o===b));tone(sOn)});
if(ok){if(STILL){let was='';window.shot=(m,y=0,p=-.02,t=40)=>{if(was!==m){for(let i=0;i<TX*TY;i++)paint(maps[0],m,i);was=m}for(const k in W)W[k]=k===m?1:0;mood=shown=m;yaw=ty=y;pit=tp=p;cy=null;roll=0;scale=1;wkey='';for(let i=12;i>0;i--){blendWaves(W);waves(CA,t-i*.25,.25);waves(CB,t-i*.25,.25)}T0=t;draw(0);gl.finish()}}
  else{const text=$('msg').textContent;let i=0;$('msg').textContent='Painting the sky…';const first=()=>{for(let n=0;n<(coarse?2:4)&&i<TX*TY;n++)paint(maps[0],'dusk',i++);if(i<TX*TY)requestAnimationFrame(first);else{$('msg').textContent=text;requestAnimationFrame(t=>{last=t/1000;wake();loop(t)})}};requestAnimationFrame(first)}}
}
