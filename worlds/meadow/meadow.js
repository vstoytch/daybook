{
const $=i=>document.getElementById(i),cv=$('c'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const STILL=location.hash==='#still',coarse=matchMedia('(pointer:coarse)').matches,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
const MN=norm([-.42,.40,-1]),S1=[0,-1,0],S2=[0,-1,0]; // towards the moon; this world has no sun
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const MOOD={night:{light:[0,0,.30],cov:.335,amb:[.0100,.0145,.0215],storm:0}};

/* ================= the land: smooth hills that never repeat; the same sum in the shader and here ================= */
const sin=Math.sin,cos=Math.cos;
function land(x,z){return 15*sin(.0031*x+.9*sin(.0024*z))*sin(.0027*z+1+.6*sin(.0019*x))+4.4*sin(.0142*x+1.7*sin(.0063*z+.5))*cos(.0117*z+1.1*sin(.0081*x))+1.7*sin(.031*x+.017*z+1.3*sin(.021*z))+.55*sin(.071*x-.052*z+sin(.043*x))+.16*sin(.23*x+.8*sin(.13*z))*sin(.19*z+.7*sin(.17*x))}
const LAND=`float land(vec2 p){float x=p.x,z=p.y;return 15.*sin(.0031*x+.9*sin(.0024*z))*sin(.0027*z+1.+.6*sin(.0019*x))+4.4*sin(.0142*x+1.7*sin(.0063*z+.5))*cos(.0117*z+1.1*sin(.0081*x))+1.7*sin(.031*x+.017*z+1.3*sin(.021*z))+.55*sin(.071*x-.052*z+sin(.043*x))+.16*sin(.23*x+.8*sin(.13*z))*sin(.19*z+.7*sin(.17*x));}
vec3 landN(vec2 p,float e){return normalize(vec3(land(p-vec2(e,0))-land(p+vec2(e,0)),2.*e,land(p-vec2(0,e))-land(p+vec2(0,e))));}`;

/* ================= shaders ================= */
const HEAD=`#version 300 es
precision highp float;precision highp sampler3D;out vec4 o;
vec3 fin(vec3 c){return any(isnan(c))||any(isinf(c))?vec3(.045,.080,.055):clamp(c,0.,60.);}
float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
const float EXPO=3.8;const vec3 S1=vec3(${S1}),S2=vec3(${S2}),MN=vec3(${MN});
`;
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

/* shared by ground and grass. N2: r soft patches, g rounded clumps, b fine grain */
const COM=`float sst(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
uniform sampler2D N2;uniform vec3 Eye;uniform float T;uniform vec2 Wd;
${LAND}
/* light from the sky, measured from the painted map once and written down here */
const vec3 UP=vec3(0.00285,0.00488,0.00854),FRONT=vec3(0.02214,0.02979,0.03243);
vec3 rim(vec2 q){float l=max(length(q),1e-4),t=dot(q/l,vec2(-.38723,-.92198)),u=max(t,0.);u*=u;return vec3(0.01884,0.02342,0.02186)+vec3(-0.00625,-0.00729,-0.00616)*t+vec3(0.04149,0.04493,0.03707)*u*u;}
float p2(float x){return x*x;}float p3(float x){return x*x*x;}float p5(float x){float y=x*x;return y*y*x;}
bool bad(vec3 c){return !(c.r>=0.&&c.r<100.&&c.g>=0.&&c.g<100.&&c.b>=0.&&c.b<100.);}
float cloudShade(vec2 w){float n=textureLod(N2,(w+Wd*T*2.4)/620.,1.).r*.7+textureLod(N2,(w+Wd*T*2.4)/210.+.3,1.).r*.3;return mix(.64,1.,sst(.34,.60,n));}
float gust(vec2 w){float a=textureLod(N2,(w-Wd*T*4.2)/74.,0.).r,b=textureLod(N2,(w-Wd*T*5.4)/23.+.4,0.).r;return sst(.36,.74,a*.68+b*.32);}
/* patches of darker, yellower and longer grass */
vec3 tint(vec2 w){float a=textureLod(N2,w/61.,1.).r,b=textureLod(N2,w/13.7+.2,0.).r,c=textureLod(N2,w/2.9+.7,0.).g;vec3 g=mix(vec3(.050,.135,.030),vec3(.105,.190,.040),sst(.3,.7,a*.55+b*.45));return mix(g,vec3(.150,.175,.060),sst(.58,.82,b*.6+c*.4)*.55)*(.80+.40*c);}
float tall(vec2 w){return .72+.75*textureLod(N2,w/9.1+.1,0.).r*textureLod(N2,w/2.9+.7,0.).g*1.8;}
const vec3 MOONC=vec3(.82,.93,1.)*.265;
vec3 fog(vec3 c,vec3 v,float d){d=max(d,.01);vec3 r=v/d;float m=max(dot(r,MN),0.);
  /* mist lies in the low ground and thins out upwards */
  float x=clamp(r.y*d/3.4,-6.,6.),q=d*(abs(x)<.02?1.-.5*x:(1.-exp(-x))/x);float w=.62+.76*textureLod(N2,(Eye.xz+v.xz*.6+Wd*T*.7)/170.,2.).r;
  float a=1.-exp(-min(.021*w*exp(clamp(-(Eye.y+6.5)/3.4,-9.,3.))*q,6.)),b=1.-exp(-d*.00062);
  vec3 air=rim(r.xz),mist=air*.42+vec3(.0125,.0180,.0210)*(.50+1.9*p5(m));if(bad(c))c=vec3(.012,.021,.0145);vec3 f=mix(mix(c,air*.86,b),mist,a*.90);return bad(f)?c:f;}`;
const GROUND_V=`#version 300 es
precision highp float;const vec3 MN=vec3(${MN});layout(location=0) in vec2 g;uniform mat4 M;out vec3 P;${'${COM}'}
void main(){vec2 w=Eye.xz+vec2(sin(g.x),cos(g.x))*g.y;P=vec3(w.x,land(w)-g.y*g.y/12742000.,w.y)-Eye;gl_Position=M*vec4(P,1);}`.replace('${COM}',COM);
const GROUND_F=HEAD+COM+`in vec3 P;uniform float Reach;
void main(){float d=max(length(P),.01);vec3 v=-P/d;vec2 w=Eye.xz+P.xz;vec3 n=landN(w,max(.25,d*.01));float sh=cloudShade(w),g=gust(w);vec3 al=tint(w);
  vec4 f1=texture(N2,w/1.13),f2=texture(N2,w.yx/.31+.3),f3=texture(N2,w/5.3+.6);float tuft=f1.g*.45+f2.b*.30+f3.g*.25;
  /* tufts lean out of the slope: rough normals that calm down with distance */
  float e=.09;vec2 dn=vec2(texture(N2,(w+vec2(e,0))/1.13).g-f1.g,texture(N2,(w+vec2(0,e))/1.13).g-f1.g);vec3 nn=normalize(n+vec3(-dn.x,0,-dn.y)*2.6*ss(130.,8.,d));
  float nl=dot(nn,MN),dif=clamp((nl+.35)/1.35,0.,1.);float far=ss(Reach*.35,Reach*.95,d);
  float ao=mix(.42,.78+.55*(tuft-.5)*ss(700.,40.,d)*1.6,far);float back=p3(max(dot(-v,MN),0.));
  vec3 amb=UP*1.9;vec4 f4=texture(N2,w/.083),f5=texture(N2,w.yx/.21+.5);float thatch=ss(.25,.85,f4.g*.55+f5.g*.45);ao*=mix(mix(.28,1.25,thatch),1.,ss(3.,16.,d));vec3 c=al*(MOONC*sh*(dif*.95+back*.55)+amb)*ao;
  /* blades seen edge-on against the moon turn silver, most of all where the wind lays them down */
  float gr=p3(clamp(1.-dot(n,v),0.,1.));c+=vec3(.55,.70,.62)*MOONC*sh*gr*far*(.022+.20*back)*(.35+1.0*g)*(.55+.9*tuft);
  o=vec4(fin(fog(c,P,d)*EXPO),1);}`;
/* one blade: a strip of N points; instances are scattered in a square tile and thinned out with distance without popping */
const BLADE_V=`#version 300 es
precision highp float;const vec3 MN=vec3(${MN});layout(location=0) in vec4 a;uniform mat4 M;uniform vec4 Tile;uniform vec2 Sz;uniform float Seg,Cnt,Dens,Reach,Pix;uniform vec4 Feet;out vec3 P,Nn;out vec4 C;${'${COM}'}
void main(){float tw=Tile.w;vec2 u=a.xy;if(mod(tw,2.)>.5)u=u.yx;if(mod(floor(tw/2.),2.)>.5)u.x=1.-u.x;if(mod(floor(tw/4.),2.)>.5)u.y=1.-u.y;
  vec2 rel=Tile.xy+u*Sz.x,w=Eye.xz+rel;float y0=land(w)-Eye.y;vec3 b=vec3(rel.x,y0,rel.y);float d=length(b);
  float keep=min(1.,exp2(1.32*log2(3./max(d,3.)))),rank=float(gl_InstanceID)/Cnt;float grow=clamp((keep-rank)/(keep*.22),0.,1.)*sst(Reach,Reach*.70,d);
  int vi=gl_VertexID;float t=min(float(vi/2)/Seg,1.),s=(vi&1)==0?-1.:1.;if(float(vi)>=Seg*2.)s=0.;
  float ang=a.z*6.2831853+tw,tl=tall(w),h=(.050+.070*a.w*a.w+.03*fract(a.z*7.3))*tl*mix(.55,1.,grow);if(fract(a.w*91.)>.985)h*=1.75;
  float g=gust(w),fl=sin(T*(2.6+a.w*2.2)+a.z*40.+dot(w,vec2(1.3,.9)))*.10*(.4+g);
  vec2 dir=vec2(cos(ang),sin(ang)),lean=dir*(.30+.55*fract(a.w*13.))+Wd*(.10+.78*g+fl);
  vec2 ft=rel-Feet.xy;float fd=length(ft);lean+=ft/max(fd,.01)*sst(.22,.05,fd)*.7;h*=mix(1.,.8,sst(.20,.05,fd));
  float L=length(lean);lean*=min(1.,1.25/max(L,.01));L=min(L,1.25);
  vec3 up=normalize(mix(vec3(0,1,0),landN(w,.3),.6));vec3 l3=vec3(lean.x,0,lean.y);vec3 q=b+up*h*(t-.30*L*L*t*t)+l3*h*t*t*.85;
  vec3 tan=normalize(up*(1.-.60*L*L*t)+l3*1.7*t+1e-4);vec3 view=normalize(-q);vec3 sd=normalize(vec3(-dir.y,0,dir.x));
  /* never let a blade vanish when seen from its edge */
  vec3 sc=cross(tan,view);float sl=length(sc);sc=sl>.02?sc/sl:sd;sd=normalize(mix(dot(sd,sc)<0.?-sd:sd,sc,mix(.35,.9,sst(4.,16.,d))));
  float wid=(.0021+.0016*a.w)*(1.+.75*sst(3.5,1.2,d))*exp2(-.62*log2(max(keep,.0001)));wid=max(wid,d*Pix*.62)*grow*(1.-t*sqrt(max(t,.0001))*.96);
  P=q+sd*s*wid;vec3 n=cross(sd,tan);n/=max(length(n),1e-4);if(dot(n,view)<0.)n=-n;Nn=normalize(n+sd*s*.55);
  float fade=sst(Reach*.40,Reach*.92,d);C=vec4(tint(w)*(.72+.56*fract(a.z*17.)),t);C.rgb=mix(C.rgb,vec3(.20,.19,.085)*.9,step(.955,fract(a.z*53.))*.7*(1.-fade));
  gl_Position=M*vec4(P,1);}`.replace('${COM}',COM);
const BLADE_F=HEAD+COM+`in vec3 P,Nn;in vec4 C;uniform float Reach;
void main(){float d=max(length(P),.01);vec3 v=-P/d;vec2 w=Eye.xz+P.xz;float t=C.a,sh=cloudShade(w),g=gust(w);vec3 n=Nn/max(length(Nn),.001),hill=landN(w,1.);float fade=ss(Reach*.25,Reach*.9,d);n=normalize(mix(n,hill,.30+.5*fade));
  float ao=mix(mix(.30,1.45,sqrt(max(t,.0001))),1.0,fade*.8);float nl=dot(n,MN),dif=clamp((nl+.25)/1.25,0.,1.),thru=p2(clamp(-nl*.5+.5,0.,1.))*p2(max(dot(-v,MN),0.));
  vec3 amb=mix(FRONT*.75,UP*2.3,n.y*.5+.5);
  vec3 c=C.rgb*(MOONC*sh*(dif+thru*1.9)+amb)*ao;vec3 h=v+MN;h/=max(length(h),.001);float sp=exp2(38.*log2(max(dot(n,h),.01)))*(.04+.96*p5(clamp(1.-dot(v,h),0.,1.)));
  c+=MOONC*vec3(.80,1.,.88)*sh*sp*2.6*t*(1.-fade*.5);float back=p3(max(dot(-v,MN),0.)),gr=p3(clamp(1.-dot(hill,v),0.,1.));c+=vec3(.55,.70,.62)*MOONC*sh*gr*t*(.03+.22*back)*(.4+1.0*g);
  o=vec4(fin(fog(c,P,d)*EXPO),1);}`;
/* daisies: small, sparse, half closed for the night */
const DAISY_V=`#version 300 es
precision highp float;const vec3 MN=vec3(${MN});layout(location=0) in vec4 a;uniform mat4 M;uniform vec4 Tile;uniform vec2 Sz;uniform float Reach,Pix;out vec3 P;out vec2 U;out float K;${'${COM}'}
void main(){vec2 u=a.yx;float tw=Tile.w;if(mod(tw,2.)>.5)u.x=1.-u.x;if(mod(floor(tw/2.),2.)>.5)u.y=1.-u.y;vec2 rel=Tile.xy+u*Sz.x,w=Eye.xz+rel;float pt=sst(.55,.72,textureLod(N2,w/34.+.55,1.).r*.7+textureLod(N2,w/7.+.15,0.).r*.3);
  float on=step(fract(a.z*31.+tw*.37),pt*.85);vec3 b=vec3(rel.x,land(w)-Eye.y,rel.y);float d=length(b);on*=sst(Reach,Reach*.6,d);
  float g=gust(w),h=(.062+.05*a.w)*tall(w);vec3 top=b+vec3(Wd.x,0,Wd.y)*h*(.12+.45*g+.06*sin(T*3.+a.z*30.))+vec3(0,h*(1.-.12*g),0);
  vec3 n=normalize(vec3(cos(a.z*20.)*.5,1.,sin(a.z*20.)*.5)+vec3(Wd.x,0,Wd.y)*g*.5),x=normalize(cross(n,vec3(.3,.1,1))),z=cross(x,n);vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float r=max(.0085+.004*a.w,d*Pix*.8)*on;U=q;K=min(1.,(.0105/max(r,.0001))*1.1);
  P=top+(x*q.x+z*q.y)*r+n*r*.35*dot(q,q)*.5;gl_Position=M*vec4(P,1);}`.replace('${COM}',COM);
const DAISY_F=HEAD+COM+`in vec3 P;in vec2 U;in float K;void main(){float r=length(U),a=atan(U.y,U.x);float pet=.80+.20*cos(a*13.);if(r>pet)discard;float d=length(P);vec2 w=Eye.xz+P.xz;float sh=cloudShade(w);vec3 al=mix(vec3(.78,.80,.80)*(.72+.28*abs(cos(a*6.5))),vec3(.75,.50,.06),ss(.34,.27,r));vec3 c=al*(MOONC*sh*.62+UP*1.2);o=vec4(fog(c*mix(.35,1.,K),P,d)*EXPO,1);o.rgb=fin(o.rgb);}`;
const SKYDOME=HEAD+`uniform sampler2D M0;uniform sampler3D V;uniform mat4 IM;uniform vec2 R;uniform float T,Pix;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n3(vec3 p){return texture(V,p).r;}
vec2 crat(vec2 p,float s){p*=s;vec2 i=floor(p),f=fract(p),g=vec2(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=vec2(x,y),q=i+c;float a=h1(q+s);if(a<.62)continue;vec2 d=c+vec2(h1(q+3.1),h1(q+7.7))*.8+.1-f;float r=length(d),R=.16+.26*fract(a*37.);float k=r/R;if(k<1.35)g+=d/max(r,.001)*(ss(.35,.95,k)-1.9*ss(.92,1.32,k))*step(k,1.35)*.9;}return g;}
const float MR=.0400; /* the moon's radius, in radians */
vec4 moon(vec3 r,float blur){vec3 ux=normalize(cross(vec3(0,1,0),MN)),uy=cross(MN,ux);vec2 u=vec2(dot(r,ux),dot(r,uy))/MR;float d=length(u);if(dot(r,MN)<0.||d>1.+blur*2.)return vec4(0);
  vec3 n=vec3(u,sqrt(max(1.-d*d,.0)));vec3 s=normalize(vec3(-.42,.10,.90));if(blur>.02)return vec4(vec3(.62,.78,.68)*ss(-.1,.8,dot(n,s)),ss(1.+blur,1.-blur,d)*.8);
  vec2 p=u/(1.+n.z)*1.9;p+=(vec2(n3(vec3(p*.17,.2)),n3(vec3(p*.17,.8)))-.5)*.16;mat2 m1=mat2(.81,.59,-.59,.81),m2=mat2(.36,-.93,.93,.36),m3=mat2(-.62,.78,-.78,-.62);vec2 g=crat(m1*p,1.6)*m1*.30+crat(m2*p+3.,3.9)*m2*.42+crat(m3*p+9.,8.7)*m3*.42+crat(m1*p+5.,19.)*m1*.36+crat(m2*p+1.,41.)*m2*.25;float ma=n3(vec3(m2*p*.075+.37,.3))*.62+n3(vec3(m3*p*.21,.7))*.26+n3(vec3(m1*p*.8,.1))*.12;
  vec3 nn=normalize(n+vec3(g*.42,0));float l=pow(max(dot(nn,s),0.),.8)*ss(-.04,.10,dot(n,s));vec3 al=mix(vec3(.44,.45,.46),vec3(.95,.93,.88),ss(.40,.60,ma))*(.9+.12*length(g))*(.86+.28*n3(vec3(m2*p*2.3,.5)));return vec4(al*l,ss(1.,1.-Pix/MR*1.5,d));}

void main(){vec4 f=IM*vec4(gl_FragCoord.xy/R*2.-1.,1,1);vec3 r=normalize(f.xyz);r.y=max(r.y,0.);float el=asin(clamp(r.y,0.,1.));vec4 sk=textureLod(M0,vec2(atan(r.x,-r.z)/6.2831853,clamp(sqrt(el/1.5707963),.003,.997)),0.);vec3 c=sk.rgb;float cl=sk.a*sk.a*ss(.01,.22,r.y),md=1.-.9*pow(max(dot(r,MN),0.),40.);
  for(int L=0;L<2;L++){float S=L==0?170.:330.;vec3 i=floor(r*S);float k=h1(i.xy+i.z*17.3+float(L)*3.);if(k>(L==0?.984:.972)){vec3 q=vec3(h1(i.yz+1.),h1(i.zx+2.),h1(i.xy+4.))*.6+.2;float d=length(cross(r,normalize(i+q)))/max(Pix*.60,.00055);float mg=pow(h1(i.zx+k),L==0?7.:4.)*(L==0?1.:.16)+(L==0?.04:.02);c+=mix(vec3(1.,.80,.62),vec3(.70,.83,1.),h1(i.xz+9.))*mg*.26*exp(-d*d*.55)*(.82+.18*sin(T*3.+k*4000.))*cl*md;}}
  /* the milky way: a bright, uneven band split by dark dust */
  vec3 mk=normalize(vec3(-.55,.42,.72));float x=dot(r,mk);float w=n3(r*.41+.2)-.5,b1=(x+w*.16)*4.2,b2=(x+w*.10)*9.,bd=exp(-b1*b1),core=exp(-b2*b2);float du=ss(.42,.66,n3(r*.62+.6)*.6+n3(r*1.7)*.4);float glw=n3(r*3.1)*n3(r*1.3+.3)*2.2;
  c+=cl*md*(vec3(.0030,.0036,.0052)*bd*(.4+glw)+vec3(.0085,.0074,.0070)*core*(.35+glw)*(1.-.85*du));
  vec4 mo=moon(r,0.);c=mix(c,c*.97+mo.rgb*mo.rgb*vec3(1.,.97,.90)*.62*sk.a,mo.a);float g=max(dot(r,MN),0.);c+=vec3(.75,.88,1.)*(.010*pow(g,900.)+.0035*pow(g,90.))*(.3+.7*sk.a);
  c=mix(c,skyLow(r),ss(.05,.0,r.y)*.85);c*=EXPO;o=vec4(any(isnan(c))||any(isinf(c))?mix(vec3(.075,.092,.110),vec3(.014,.022,.040),ss(0.,.6,r.y)):clamp(c,0.,60.),1);}`.replace('void main(){vec4 f','vec3 skyLow(vec3 r){float l=max(length(r.xz),1e-4),t=dot(r.xz/l,vec2(-.38723,-.92198)),u=max(t,0.);u*=u;return (vec3(0.01884,0.02342,0.02186)+vec3(-0.00625,-0.00729,-0.00616)*t+vec3(0.04149,0.04493,0.03707)*u*u)*.86;}\nvoid main(){vec4 f');
const DOWN=HEAD+`uniform sampler2D I;uniform vec2 P;uniform float First;vec3 f(vec2 u){vec3 c=texture(I,u).rgb;return First>.5?c/(1.+max(c.r,max(c.g,c.b))*.12):c;}void main(){vec2 u=gl_FragCoord.xy*P*2.;o=vec4(f(u)*.25+(f(u+P*vec2(1.5,1.5))+f(u+P*vec2(-1.5,1.5))+f(u+P*vec2(1.5,-1.5))+f(u-P*1.5))*.1875,1);}`;
const UP=HEAD+`uniform sampler2D I;uniform vec2 P;uniform float K;void main(){vec2 u=gl_FragCoord.xy*P*.5;vec3 c=texture(I,u).rgb*4.;for(int i=-1;i<2;i+=2){float k=float(i);c+=2.*(texture(I,u+P*vec2(k,0)).rgb+texture(I,u+P*vec2(0,k)).rgb);c+=texture(I,u+P*vec2(k,1)).rgb+texture(I,u+P*vec2(k,-1)).rgb;}o=vec4(c/16.*K,1);}`;
const FILM=HEAD+`uniform sampler2D I,B;uniform vec2 R;uniform float T;float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 curve(vec3 x){x=max(x,0.);return (x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);}
void main(){vec2 u=gl_FragCoord.xy/R,z=u-.5;vec2 px=1./R;vec3 c=texture(I,u).rgb*1.,bl=(texture(I,u+vec2(px.x,0)).rgb+texture(I,u-vec2(px.x,0)).rgb+texture(I,u+vec2(0,px.y)).rgb+texture(I,u-vec2(0,px.y)).rgb)*.25;
  vec3 lc=c/(1.+c),lb=bl/(1.+bl);lc=clamp(mix(lb,lc,1.12),0.,.985);c=mix(c,lc/(1.-lc),.5);
  vec3 g=texture(B,u).rgb;c=mix(c,g*.42,mix(.115,.15,0.));c*=1.-.62*dot(z,z);
  float l=dot(c,vec3(.25,.65,.10));c=mix(c,vec3(l),.10+.25*ss(1.2,7.,l));c=curve(c*.92);
  c=pow(clamp(c,0.,1.),vec3(1./2.2));float m=dot(c,vec3(.333));c=mix(c,c*c*(3.-2.*c),.16);
  float gr=h1(gl_FragCoord.xy*.731+fract(T*7.)*91.)+h1(gl_FragCoord.xy*.913+fract(T*5.)*37.)-1.;c+=gr*(.012+.012*1.)*(1.1-m);o=vec4(c,1);}`;

const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x)+'\n'+s.slice(0,120));return x};
const FULL='#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,1,1);}';
function prog(fs,vs=FULL){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const U={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;U[k]=gl.getUniformLocation(p,k)}return{p,U}}

const TS=4,BMAX=coarse?15000:30000,REACH=coarse?38:58,SW=STILL?3072:coarse?2560:4096,SH=SW/4,SAM=4;let ok=false,sky,ground,blade,daisy,dome,down,up,film,vol,n2,map,mapF,vaoG,nG,vaoB,vaoE,chain=[],ms=null;
try{
  if(!gl)throw Error('no WebGL2');if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))throw Error('no float targets');gl.getExtension('OES_texture_float_linear');const an=gl.getExtension('EXT_texture_filter_anisotropic');
  sky=prog(SKY);ground=prog(GROUND_F,GROUND_V);blade=prog(BLADE_F,BLADE_V);daisy=prog(DAISY_F,DAISY_V);dome=prog(SKYDOME);down=prog(DOWN);up=prog(UP);film=prog(FILM);
  /* cloud noise: a small block that repeats */
  {const n=64,d=new Uint8Array(n**3*2),lat=q=>{const a=new Float32Array(q**3);for(let i=0;i<a.length;i++)a[i]=rnd();return a},O=[[5,.52],[11,.30],[23,.18]].map(([q,w])=>[q,w,lat(q)]),f=t=>t*t*t*(t*(t*6-15)+10);
    for(let z=0,i=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,i++){let s=0;for(const[q,w,a]of O){const X=x/n*q,Y=y/n*q,Z=z/n*q,x0=X|0,y0=Y|0,z0=Z|0,u=f(X-x0),v=f(Y-y0),k=f(Z-z0),x1=(x0+1)%q,y1=(y0+1)%q,z1=(z0+1)%q,g=(a0,b0,c0)=>a[(c0*q+b0)*q+a0],m=(p,r,t)=>p+(r-p)*t;
        s+=w*m(m(m(g(x0,y0,z0),g(x1,y0,z0),u),m(g(x0,y1,z0),g(x1,y1,z0),u),v),m(m(g(x0,y0,z1),g(x1,y0,z1),u),m(g(x0,y1,z1),g(x1,y1,z1),u),v),k)}d[i*2]=Math.max(0,Math.min(255,((s-.5)*1.7+.5)*255))}
    for(const[q,w]of[[5,.58],[10,.27],[20,.15]]){const P=new Float32Array(q**3*3).map(rnd);for(let z=0,i=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,i++){const X=x/n*q,Y=y/n*q,Z=z/n*q,a=X|0,b=Y|0,c=Z|0;let m=9;for(let k=-1;k<2;k++)for(let j=-1;j<2;j++)for(let h=-1;h<2;h++){const o=((((c+k+q)%q)*q+(b+j+q)%q)*q+(a+h+q)%q)*3,u=a+h+P[o]-X,v=b+j+P[o+1]-Y,t=c+k+P[o+2]-Z,l=u*u+v*v+t*t;if(l<m)m=l}d[i*2+1]+=w*255*Math.max(0,1-Math.sqrt(m)/1.05)}}
    vol=gl.createTexture();gl.bindTexture(gl.TEXTURE_3D,vol);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage3D(gl.TEXTURE_3D,0,gl.RG8,n,n,n,0,gl.RG,gl.UNSIGNED_BYTE,d);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.REPEAT],[gl.TEXTURE_WRAP_R,gl.REPEAT]])gl.texParameteri(gl.TEXTURE_3D,a,b)}
  
  /* flat noise with mipmaps for the land */
  {const n=512,d=new Uint8Array(n*n*4),f=t=>t*t*(3-2*t),val=(q)=>{const a=new Float32Array(q*q).map(rnd);return(x,y)=>{const X=x/n*q,Y=y/n*q,i=X|0,j=Y|0,u=f(X-i),v=f(Y-j),I=(i+1)%q,J=(j+1)%q;return(a[j*q+i]*(1-u)+a[j*q+I]*u)*(1-v)+(a[J*q+i]*(1-u)+a[J*q+I]*u)*v}},cel=q=>{const P=new Float32Array(q*q*2).map(rnd);return(x,y)=>{const X=x/n*q,Y=y/n*q,a=X|0,b=Y|0;let m=9;for(let j=-1;j<2;j++)for(let h=-1;h<2;h++){const o=(((b+j+q)%q)*q+(a+h+q)%q)*2,u=a+h+P[o]-X,v=b+j+P[o+1]-Y;m=Math.min(m,u*u+v*v)}return Math.max(0,1-Math.sqrt(m))}};
    const A=[[6,.5],[13,.27],[29,.15],[61,.08]].map(([q,w])=>[val(q),w]),B=[[9,.45],[23,.33],[53,.22]].map(([q,w])=>[cel(q),w]),C=[[64,.4],[128,.35],[256,.25]].map(([q,w])=>[val(q),w]);
    for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++,i+=4){let a=0,b=0,c=0;for(const[g,w]of A)a+=w*g(x,y);for(const[g,w]of B)b+=w*g(x,y);for(const[g,w]of C)c+=w*g(x,y);d[i]=Math.max(0,Math.min(255,((a-.5)*1.5+.5)*255));d[i+1]=Math.min(255,b*340);d[i+2]=c*255;d[i+3]=255}
    n2=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,n2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}
  map=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,map);gl.texStorage2D(gl.TEXTURE_2D,Math.floor(Math.log2(SW))+1,gl.RGBA16F,SW,SH);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);mapF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,mapF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,map,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  /* ground: rings around the walker, fine at the feet and wide at the horizon */
  {const A=coarse?200:300,B=coarse?120:170,v=[],ix=[];for(let j=0;j<=B;j++){const r=j?.35*Math.pow(5200/.35,(j-1)/(B-1)):0;for(let i=0;i<=A;i++)v.push(i/A*6.283185307,r)}for(let j=0;j<B;j++)for(let i=0;i<A;i++){const a=j*(A+1)+i;ix.push(a,a+1,a+A+1,a+1,a+A+2,a+A+1)}nG=ix.length;
    vaoG=gl.createVertexArray();gl.bindVertexArray(vaoG);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),gl.STATIC_DRAW)}
  {const d=new Float32Array(BMAX*4);for(let i=0;i<d.length;i++)d[i]=rnd();vaoB=gl.createVertexArray();gl.bindVertexArray(vaoB);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(0,1)}
  vaoE=gl.createVertexArray();gl.bindVertexArray(null);ok=true}catch(e){console.error(e);$('msg').textContent='This device could not draw the meadow. Try another browser or a newer device.'}

const TX=16,TY=5;function paint(i){const c=MOOD.night,w=Math.ceil(SW/TX),h=Math.ceil(SH/TY);gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,mapF);gl.viewport(0,0,SW,SH);gl.enable(gl.SCISSOR_TEST);gl.scissor((i%TX)*w,Math.floor(i/TX)*h,w,h);gl.useProgram(sky.p);const U=sky.U;gl.uniform2f(U.M,SW,SH);gl.uniform3fv(U.Light,c.light);gl.uniform3fv(U.Amb,c.amb);gl.uniform1f(U.Cov,c.cov);gl.uniform1f(U.Storm,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_3D,vol);gl.uniform1i(U.V,0);gl.bindVertexArray(vaoE);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);if(i===TX*TY-1){gl.bindTexture(gl.TEXTURE_2D,map);gl.generateMipmap(gl.TEXTURE_2D)}}

/* ================= walking ================= */
const me={x:-60,z:-140,y:0,yaw:-.62,pitch:.03,ty:-.62,tp:.03,vx:0,vz:0,bob:0,step:0},key={};let stick=[0,0],T0=20,scale=coarse?.7:.9,lush=coarse?.7:.85,last=0,sum=0,cnt=0,cap=0,tries=0,base=0,best=null,idle=0,mw=0,mh=0;
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o};
function size(){const d=Math.min(devicePixelRatio||1,2)*scale,w=Math.max(2,Math.round(innerWidth*d)),h=Math.max(2,Math.round(innerHeight*d));if(w===mw&&h===mh)return;mw=w;mh=h;cv.width=w;cv.height=h;for(const c of chain){gl.deleteTexture(c.t);gl.deleteFramebuffer(c.f)}chain=[];if(ms){gl.deleteFramebuffer(ms.f);gl.deleteRenderbuffer(ms.c);gl.deleteRenderbuffer(ms.d)}gl.activeTexture(gl.TEXTURE0);
  for(let i=0,x=w,y=h;i<8&&(i<2||Math.min(x,y)>5);i++,x=Math.max(1,x>>1),y=Math.max(1,y>>1)){const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA16F,x,y);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);chain.push({t,f,x,y})}
  const s=Math.min(SAM,gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)?.[0]||0);ms={f:gl.createFramebuffer(),c:gl.createRenderbuffer(),d:gl.createRenderbuffer()};gl.bindFramebuffer(gl.FRAMEBUFFER,ms.f);gl.bindRenderbuffer(gl.RENDERBUFFER,ms.c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.RGBA16F,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,ms.c);gl.bindRenderbuffer(gl.RENDERBUFFER,ms.d);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,ms.d);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
/* bright light spreads: shrink the picture step by step, then add the steps back together */
function pass(P,to,from,set){gl.bindFramebuffer(gl.FRAMEBUFFER,to?to.f:null);gl.viewport(0,0,to?to.x:mw,to?to.y:mh);gl.useProgram(P.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,from.t);gl.uniform1i(P.U.I,0);if(P.U.P)gl.uniform2f(P.U.P,1/from.x,1/from.y);set&&set(P.U);gl.drawArrays(gl.TRIANGLES,0,3)}
function develop(){const n=chain.length;for(let i=1;i<n;i++)pass(down,chain[i],chain[i-1],U=>gl.uniform1f(U.First,i===1?1:0));gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=n-1;i>1;i--)pass(up,chain[i-1],chain[i],U=>gl.uniform1f(U.K,.82));gl.disable(gl.BLEND);
  pass(film,null,chain[0],U=>{gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,chain[1].t);gl.uniform1i(U.B,1);gl.uniform2f(U.R,mw,mh);gl.uniform1f(U.T,T0);gl.activeTexture(gl.TEXTURE0)})}

function move(dt){const k=1-Math.exp(-dt*12);me.yaw+=(me.ty-me.yaw)*k;me.pitch+=(me.tp-me.pitch)*k;let f=(key.f?1:0)-(key.b?1:0)-stick[1],s=(key.r?1:0)-(key.l?1:0)+stick[0];const n=Math.hypot(f,s);if(n>1){f/=n;s/=n}const sp=key.run?4.6:2.3,sy=sin(me.yaw),cy=cos(me.yaw),a=1-Math.exp(-dt*5);
  me.vx+=((sy*f+cy*s)*sp-me.vx)*a;me.vz+=((-cy*f+sy*s)*sp-me.vz)*a;me.x+=me.vx*dt;me.z+=me.vz*dt;const v=Math.hypot(me.vx,me.vz);me.bob+=v*dt*2.05;const g=land(me.x,me.z);me.y+=(g-me.y)*(1-Math.exp(-dt*14));if(Math.floor(me.bob/Math.PI)!==me.step){me.step=Math.floor(me.bob/Math.PI);if(v>.5)foot(v)}return v}
function draw(dt){if(!still||STILL)T0+=dt;const v=move(dt);size();const b=Math.min(v/2.3,1.3),eye=[me.x,me.y+1.62+Math.abs(sin(me.bob))*.035*b,me.z],asp=mw/mh,ty=Math.tan((asp<1?1.20:.92)/2),tx=ty*asp,cp=cos(me.pitch),pp=sin(me.pitch),sy=sin(me.yaw),cy=cos(me.yaw),F=[sy*cp,pp,-cy*cp],Rr=[cy,0,sy],Uu=[-sy*pp,cp,cy*pp];
  const n=.06,f=9000,view=new Float32Array([Rr[0],Uu[0],-F[0],0,Rr[1],Uu[1],-F[1],0,Rr[2],Uu[2],-F[2],0,0,0,0,1]),proj=new Float32Array([1/tx,0,0,0,0,1/ty,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]),M=mul(proj,view),IM=new Float32Array([Rr[0]*tx,Rr[1]*tx,Rr[2]*tx,0,Uu[0]*ty,Uu[1]*ty,Uu[2]*ty,0,0,0,0,0,F[0],F[1],F[2],1]),pix=2*ty/mh;
  gl.bindFramebuffer(gl.FRAMEBUFFER,ms.f);gl.viewport(0,0,mw,mh);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,n2);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,map);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_3D,vol);
  const use=P=>{gl.useProgram(P.p);const U=P.U;gl.uniform1i(U.N2,0);gl.uniform1i(U.M0,1);if(U.V)gl.uniform1i(U.V,2);gl.uniform3fv(U.Eye,eye);gl.uniform1f(U.T,T0);gl.uniform2f(U.Wd,.86,.51);gl.uniform1f(U.Reach,REACH);gl.uniform1f(U.Pix,pix);if(U.M)gl.uniformMatrix4fv(U.M,false,M);return U};
  /* grass first, nearest tiles in front, so hidden ground costs little */
  const tiles=[],R=Math.ceil(REACH/TS)+1,cx=Math.floor(me.x/TS),cz=Math.floor(me.z/TS);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const x=(cx+i)*TS-me.x,z=(cz+j)*TS-me.z,mx=x+TS/2,mz=z+TS/2,near=Math.hypot(Math.max(0,Math.abs(mx)-TS/2),Math.max(0,Math.abs(mz)-TS/2));if(near>REACH)continue;const fo=mx*sy-mz*cy,si=Math.abs(mx*cy+mz*sy);if(near>3&&(fo<-3||si>(Math.max(fo,0)+3)*tx*1.12/Math.max(.35,cp)+4))continue;let h=((cx+i)*73856093^(cz+j)*19349663)>>>0;h=(h^h>>>13)&1023;tiles.push([x,z,near,h])}tiles.sort((a,b)=>a[2]-b[2]);
  let U=use(blade);gl.bindVertexArray(vaoB);gl.uniform2f(U.Sz,TS,0);gl.uniform4f(U.Feet,sin(me.bob)*.0,0,0,0);const cntAll=BMAX*lush;gl.uniform1f(U.Cnt,cntAll);let total=0;
  for(const t of tiles){const seg=t[2]<3.5?4:t[2]<11?2:1,c=Math.min(BMAX,Math.ceil(cntAll*Math.min(1,Math.pow(3/Math.max(3,Math.hypot(t[2],1.55)),1.32))));gl.uniform1f(U.Seg,seg);gl.uniform4f(U.Tile,t[0],t[1],0,t[3]);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,seg*2+1,c);total+=c}window.__blades=total;
  U=use(daisy);gl.uniform2f(U.Sz,TS,0);for(const t of tiles)if(t[2]<REACH*.8){gl.uniform4f(U.Tile,t[0],t[1],0,t[3]);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,130)}
  use(ground);gl.bindVertexArray(vaoG);gl.drawElements(gl.TRIANGLES,nG,gl.UNSIGNED_INT,0);
  U=use(dome);gl.bindVertexArray(vaoE);gl.uniformMatrix4fv(U.IM,false,IM);gl.uniform2f(U.R,mw,mh);gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true);gl.disable(gl.DEPTH_TEST);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,ms.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,chain[0].f);gl.blitFramebuffer(0,0,mw,mh,0,0,mw,mh,gl.COLOR_BUFFER_BIT,gl.NEAREST);develop()}
function loop(t){t/=1000;const raw=t-last,dt=Math.min(.05,raw);last=t;draw(dt);
  /* quality follows speed. If lowering it brings nothing, the device itself holds the frame rate (Low Power Mode): go back up and accept that rate */
  if(raw<.5){sum+=raw;if(++cnt===30){const f=sum/30;sum=cnt=0;
    if(cap&&f>cap*1.35)cap=0;
    if(f>(cap?cap*1.12:.025)){if(!tries){best=[lush,scale];base=f}tries++;if(lush>.5)lush*=.84;else if(scale>.45)scale*=.86;if(tries===4&&!cap&&f>base*.90){cap=f;[lush,scale]=best;tries=0}}
    else{if(tries&&!cap)tries=0;const room=cap?f<cap*1.04:f<.0175;if(room&&!cap){if(scale<1)scale=Math.min(1,scale*1.06);else if(lush<1)lush=Math.min(1,lush*1.08)}}}}
  document.body.classList.toggle('calm',t-idle>9);requestAnimationFrame(loop)}
/* ================= hands ================= */
const wake=()=>idle=performance.now()/1000;for(const e of['pointerdown','pointermove','keydown'])addEventListener(e,wake);let drag=null;
cv.onpointerdown=e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:me.ty,b:me.tp};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(drag&&e.pointerId===drag.id){const s=2.4/Math.max(innerHeight,innerWidth);me.ty=drag.a-(e.clientX-drag.x)*s;me.tp=Math.max(-1.35,Math.min(1.2,drag.b+(e.clientY-drag.y)*s))}};cv.onpointerup=cv.onpointercancel=()=>drag=null;
const st=$('stick'),kn=$('knob');let sid=null;const sm=e=>{const r=st.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}stick=[x,y];kn.style.transform=`translate(${x*36}px,${y*36}px)`};
st.onpointerdown=e=>{sid=e.pointerId;st.setPointerCapture(sid);sm(e)};st.onpointermove=e=>{if(e.pointerId===sid)sm(e)};st.onpointerup=st.onpointercancel=()=>{sid=null;stick=[0,0];kn.style.transform=''};
const KM={KeyW:'f',ArrowUp:'f',KeyS:'b',ArrowDown:'b',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',ShiftLeft:'run',ShiftRight:'run'};addEventListener('keydown',e=>{const k=KM[e.code];if(k){key[k]=1;if(k!=='run')e.preventDefault()}});addEventListener('keyup',e=>{const k=KM[e.code];if(k)key[k]=0});addEventListener('blur',()=>{for(const k in key)key[k]=0});
/* ================= sound: wind over grass, crickets near and far, soft steps ================= */
let ac,out,nb,sOn=false;function foot(v){if(!ac||!sOn)return;const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type='bandpass';f.frequency.value=900+Math.random()*700;f.Q.value=.6;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.10+.03*v,t+.05);g.gain.exponentialRampToValueAtTime(.0008,t+.30);s.connect(f).connect(g).connect(out);s.start(t,Math.random()*3,.35)}
function startSound(){ac=new(window.AudioContext||window.webkitAudioContext)();const sr=ac.sampleRate;out=ac.createGain();out.gain.value=0;out.connect(ac.destination);nb=ac.createBuffer(1,sr*5,sr);{const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const w=ac.createBufferSource(),lp=ac.createBiquadFilter(),wg=ac.createGain();w.buffer=nb;w.loop=true;lp.type='bandpass';lp.frequency.value=330;lp.Q.value=.35;wg.gain.value=.10;for(const[f,a]of[[.07,.045],[.19,.02]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=a;o.connect(g).connect(wg.gain);o.start()}w.connect(lp).connect(wg).connect(out);w.start();
  /* each cricket: a pure tone, pulsed fast, in short chirps */
  for(let c=0;c<7;c++){const n=Math.round(sr*(.62+Math.random()*.5)),b=ac.createBuffer(1,n,sr),d=b.getChannelData(0),f=4050+Math.random()*750,pu=3+(Math.random()*2|0),r=26+Math.random()*7;for(let i=0;i<n;i++){const t=i/sr,k=Math.floor(t*r);if(k<pu){const u=t*r-k;d[i]=Math.sin(6.2832*f*t)*Math.sin(Math.PI*Math.min(1,u*1.45))**2*(u<.69?1:0)}}const s=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();s.buffer=b;s.loop=true;g.gain.value=c<2?.020:.007;p.pan.value=Math.random()*1.8-.9;s.connect(g).connect(p).connect(out);s.start(ac.currentTime+Math.random())}}
$('snd').onclick=()=>{sOn=!sOn;$('snd').setAttribute('aria-pressed',sOn);try{if(!ac)startSound();ac.resume();out.gain.setTargetAtTime(sOn?.9:0,ac.currentTime,.7)}catch(e){console.warn(e)}};

if(ok){me.y=land(me.x,me.z);const hint=coarse?'Drag to look around. Use the stick to walk.':'Drag to look around. Walk with WASD or the arrows, Shift to run.';
  if(STILL){for(let i=0;i<TX*TY;i++)paint(i);window.shot=(x,z,yaw,p,t=20)=>{Object.assign(me,{x,z,y:land(x,z),yaw,ty:yaw,pitch:p,tp:p,vx:0,vz:0});T0=t;scale=1;draw(0);gl.finish();return[window.__blades,me.y]}}
  else{let i=0;$('msg').textContent='Painting the sky…';const first=()=>{for(let n=0;n<(coarse?2:4)&&i<TX*TY;n++)paint(i++);if(i<TX*TY)requestAnimationFrame(first);else{$('msg').textContent=hint;requestAnimationFrame(t=>{last=t/1000;wake();loop(t)})}};requestAnimationFrame(first)}}
}
