# Procedural, tileable surface textures for The Moonlit Washroom.
# Each material -> <name>_a.jpg (colour with cavity shading) and <name>_n.jpg (normal x, normal y, roughness)
import numpy as np, scipy.fft as sf, cv2, json, sys
from scipy.spatial import cKDTree
from PIL import Image
OUT='../washroom/'
def fb(n,beta=2.,lo=1,hi=1e9,seed=0,ax=1.,ay=1.):
    r=np.random.default_rng(seed);w=sf.rfft2(r.standard_normal((n,n)).astype(np.float32),workers=2)
    fy=np.fft.fftfreq(n,1/n)[:,None]*ay;fx=np.arange(n//2+1)[None]*ax;f=np.hypot(fx,fy)
    a=np.where((f>=lo)&(f<=hi),np.maximum(f,1e-3)**(-beta/2),0);a[0,0]=0
    o=sf.irfft2(w*a,(n,n),workers=2);return (o/o.std()).astype(np.float32)
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
blur=lambda a,s:cv2.GaussianBlur(np.tile(a,(1,1)),(0,0),s,borderType=cv2.BORDER_REFLECT) if s<1 else wrapblur(a,s)
def wrapblur(a,s):
    p=int(min(s*3+2,a.shape[0]));b=np.pad(a,p,mode='wrap');return cv2.GaussianBlur(b,(0,0),s)[p:-p,p:-p]
def worley(n,cnt,seed,k=2):
    r=np.random.default_rng(seed);P=r.random((cnt,2));m=min(n,1024);g=(np.arange(m)+.5)/m;X=np.stack(np.meshgrid(g,g),-1).reshape(-1,2)
    d,i=cKDTree(P,boxsize=1).query(X,k=k,workers=2);d=d.reshape(m,m,k).astype(np.float32);i=i.reshape(m,m,k)
    up=lambda a:cv2.resize(a,(n,n),interpolation=cv2.INTER_LINEAR)
    return np.stack([up(d[...,j]) for j in range(k)],-1),cv2.resize(i[...,0].astype(np.float32),(n,n),interpolation=cv2.INTER_NEAREST).astype(int)
def warp(a,dx,dy):
    n=a.shape[0];y,x=np.mgrid[0:n,0:n].astype(np.float32);return cv2.remap(a,(x+dx)%n,(y+dy)%n,cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
def save(name,col,h,rough,size,cav=.5,cavr=(3,14),q=86,out=None):
    """h in metres, size = metres covered by the texture"""
    n=h.shape[0];px=size/n;gx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*px);gy=(np.roll(h,-1,0)-np.roll(h,1,0))/(2*px)
    c=np.ones_like(h)
    for s in cavr:
        s=s*n/2048;d=(h-wrapblur(h,s))/(px*s);c*=np.clip(1+cav*1.5*np.minimum(d,0.12)*1.2,.3,1.12)
    col=np.clip(col*c[...,None],0,1);l=1/np.sqrt(1+gx*gx+gy*gy)
    N=np.stack([-gx*l*.5+.5,-gy*l*.5+.5,np.clip(rough,0,1)],-1)
    A=np.clip(col,0,1)**(1/2.2)
    a=Image.fromarray((A*255+.5).astype(np.uint8));b=Image.fromarray((np.clip(N,0,1)*255+.5).astype(np.uint8))
    big=out or n;nb=1024 if name in('vault','wood','tiles') else big
    for tag,sa,sb in(('',big,nb),('_s',min(big,1024),min(nb,1024 if name in('stone','floor') else 512))):
        R=lambda im,z:im if im.size[0]==z else im.resize((z,z),Image.LANCZOS)
        R(a,sa).save(OUT+name+tag+'_a.jpg',quality=q-4);R(b,sb).save(OUT+name+tag+'_n.jpg',quality=80,subsampling=0)
    m=col.reshape(-1,3).mean(0);print(name,'mean',m.round(3),flush=True);return m.tolist()
rgb=lambda *c:np.array(c,np.float32)
def mix(a,b,t):return a+(b-a)*t[...,None]

def stone(name,n,size,courses,wr,seed,base,q=86):
    r=np.random.default_rng(seed);px=size/n;y,x=np.mgrid[0:n,0:n].astype(np.float32)*px
    wx=fb(n,2.6,2,60,seed+1)*.0045+fb(n,1.6,30,400,seed+2)*.0016;wy=fb(n,2.6,2,60,seed+3)*.0045+fb(n,1.6,30,400,seed+4)*.0016
    X=(x+wx)%size;Y=(y+wy)%size;C=np.array(courses,float);C*=size/C.sum();E=np.r_[0,np.cumsum(C)]
    row=np.clip(np.searchsorted(E,Y,side='right')-1,0,len(C)-1);D=np.zeros((n,n),np.float32);ID=np.zeros((n,n),int);U=np.zeros((n,n),np.float32);Vv=np.zeros((n,n),np.float32);k=0
    for i in range(len(C)):
        m=max(2,int(round(size/(C[i]*r.uniform(*wr)))));w=r.uniform(.72,1.35,m);w*=size/w.sum();e=np.r_[0,np.cumsum(w)];off=r.random()*size
        s=row==i;xx=(X[s]+off)%size;j=np.clip(np.searchsorted(e,xx,side='right')-1,0,m-1)
        dx=np.minimum(xx-e[j],e[j+1]-xx);dy=np.minimum(Y[s]-E[i],E[i+1]-Y[s]);rr=.022
        ax=np.maximum(rr-dx,0);ay=np.maximum(rr-dy,0);D[s]=np.where((ax>0)&(ay>0),rr-np.hypot(ax,ay),np.minimum(dx,dy))
        ID[s]=k+j;U[s]=(xx-e[j])/w[j]-.5;Vv[s]=(Y[s]-E[i])/C[i]-.5;k+=m
    R=r.random((k,8)).astype(np.float32);R=R[ID]
    f1=fb(n,2.3,3,900,seed+5);f2=fb(n,1.5,30,1000,seed+6);bed=fb(n,2.2,2,700,seed+7,ax=5.,ay=1.);bed2=fb(n,1.7,14,900,seed+17,ax=9.)
    wear=.010+.010*sm(-.6,1.6,fb(n,2.4,3,200,seed+8));joint=.0055
    edge=sm(joint,joint+wear,D);chipn=fb(n,2.2,8,300,seed+9);chip=sm(.9,1.6,chipn)*sm(.075,.012,D)
    pit=sm(1.55,2.5,fb(n,1.1,60,500,seed+10))*sm(-.3,.8,fb(n,2.5,2,20,seed+11));gouge=sm(1.9,2.8,fb(n,1.8,18,220,seed+12))
    tool=np.sin((x*np.cos(.9)+y*np.sin(.9))*2*np.pi*40+fb(n,2.4,3,60,seed+13)*2.2+R[...,6]*9)*sm(.55,.75,R[...,5])
    surf=f1*.0011+f2*.00042+bed*.0006+tool*.00035+(R[...,0]-.5)*.010+U*(R[...,1]-.5)*.012+Vv*(R[...,2]-.5)*.010
    h=surf-pit*.003-gouge*.0032-chip*.009;mort=-.013+fb(n,1.7,20,900,seed+14)*.0009+.003*fb(n,2.4,4,40,seed+15)*.5
    h=mort+(h+.013-mort*0-.013+.013)*0+edge*(h-mort);
    t=R[...,3];col=mix(base*np.ones((n,n,3),np.float32),rgb(.47,.40,.31),sm(.55,1.,t)*.75);col=mix(col,rgb(.27,.275,.28),sm(.45,.0,t)*.55)
    col*=(1+.13*f1*.6+.075*f2+.055*bed+.045*bed2+(R[...,4]-.5)*.42)[...,None]
    iron=sm(.8,2.2,fb(n,2.6,3,120,seed+16)+bed*.35);col=mix(col,rgb(.36,.235,.13),iron*.40)
    dirt=sm(-.2,1.8,fb(n,2.5,2,60,seed+18));col*=(1-.32*dirt)[...,None]
    col*=(1-.45*pit-.25*gouge)[...,None];col=mix(col,col*1.35+.03,chip*.7)
    mc=rgb(.30,.275,.235)*(1+.12*fb(n,1.2,40,1000,seed+19)+.18*fb(n,2.4,3,40,seed+20))[...,None];col=mix(mc,col,sm(joint*.6,joint+.006,D))
    rough=.80+.05*f2-.06*sm(0,2,f1)+.1*(1-edge)
    return save(name,np.clip(col,.015,.95),h,rough,size,cav=.6,cavr=(3,10,30),q=q)

def floor():
    n=2048;size=2.;T=.5;px=size/n;y,x=np.mgrid[0:n,0:n].astype(np.float32)*px;r=np.random.default_rng(5)
    w=fb(n,2.2,4,300,1)*.0009;X=x+w;Y=y+fb(n,2.2,4,300,2)*.0009
    cx=np.floor(X/T).astype(int)%4;cy=np.floor(Y/T).astype(int)%4;u=np.abs(X/T-np.floor(X/T)-.5)*T;v=np.abs(Y/T-np.floor(Y/T)-.5)*T
    s=.088;cut=(T/2-u)+(T/2-v);oct_=np.minimum(np.minimum(T/2-u,T/2-v),(cut-s)/np.sqrt(2));dot=(s-cut)/np.sqrt(2);isd=dot>oct_;D=np.maximum(oct_,dot)
    dx=np.floor(X/T+.5).astype(int)%4;dy=np.floor(Y/T+.5).astype(int)%4;ID=np.where(isd,16+dy*4+dx,cy*4+cx);R=r.random((32,6)).astype(np.float32)[ID]
    # veined marble, a different piece of the slab for each tile
    q1=fb(n,2.6,2,200,11);q2=fb(n,2.4,2,400,12);dw=q2*42
    veins=0
    for k,(lo,sd,am) in enumerate([(2,21,.9),(4,22,.6),(9,23,.38)]):
        a=warp(fb(n,2.7,lo,90*lo,sd,ax=.7),dw,q1*36);veins=veins+am*np.exp(-np.abs(a)*(9-2*k))*sm(-.6,1.2,fb(n,2.6,2,14,sd+40))
    shift=np.zeros_like(veins);cloud=np.zeros_like(veins)
    for i in range(32):
        m=ID==i;ox,oy=r.integers(0,n,2);A=np.roll(veins,(ox,oy),(0,1));B=np.roll(q1,(oy,ox),(0,1))
        if i%3==1:A=A.T;B=B.T
        if i%4==2:A=A[::-1];B=B[::-1]
        shift[m]=A[m];cloud[m]=B[m]
    lite=mix(rgb(.56,.53,.47)*np.ones((n,n,3),np.float32),rgb(.47,.42,.35),sm(.3,1.,R[...,1])*.8);lite*=(1+.07*cloud+(R[...,0]-.5)*.30)[...,None];lite=mix(lite,rgb(.20,.185,.17),np.clip(shift*1.5,0,1)*.8)
    darkc=rgb(.050,.054,.060)*(1+.25*cloud+(R[...,0]-.5)*.6)[...,None];darkc=mix(darkc,rgb(.34,.33,.31),np.clip(shift-.25,0,1)*.5)
    col=np.where(isd[...,None],darkc,lite)
    f=fb(n,1.5,20,1000,31);big=fb(n,2.5,1,30,32);g=.0022;chipn=sm(.8,1.7,fb(n,2.0,14,300,33))*sm(.022,.003,D);edge=sm(g,g+.0032+.003*sm(0,2,big),D)
    d,idx=worley(n,9,8);wd=cv2.GaussianBlur(d[...,1]-d[...,0],(0,0),1.2)+fb(n,2.2,6,300,35)*.0035;crk=sm(.0026,.0006,np.abs(wd))*sm(.2,1.,fb(n,2.4,1,8,36))*sm(.45,.55,R[...,3])
    pits=sm(2.0,2.8,fb(n,1.2,60,600,37));scr=0
    for k in range(3):scr=scr+sm(2.1,3.4,fb(n,1.0,40,1000,50+k,ax=[.05,1,.4][k],ay=[1,.05,.5][k]))
    h=(R[...,2]-.5)*.0022+big*.0006+f*.00010-pits*.0009-chipn*.0022;h=-.0032+fb(n,1.6,40,1000,38)*.00022+edge*(h+.0032);h-=crk*.0016
    dirt=sm(.030,.002,D)*.5+sm(.2,2.2,fb(n,2.3,2,200,39))*.35;col=mix(col,col*rgb(.55,.47,.36),np.clip(dirt,0,1)*.8)
    col=mix(col,rgb(.12,.105,.085),np.clip(crk*.85+pits*.5+chipn*.35,0,1));gr=rgb(.13,.118,.10)*(1+.2*fb(n,1.3,40,1000,40))[...,None];col=mix(gr,col,sm(g*.7,g+.0016,D))
    rough=.23+.05*big+.05*sm(0,2,f)+.13*np.clip(dirt,0,1)+.10*np.clip(scr,0,1);rough=np.where(D<g+.001,.8,rough)+crk*.4
    return save('floor',np.clip(col,.01,.95),h,rough,size,cav=.45,cavr=(2,6),q=87)

def tiles():
    n=2048;size=1.2;px=size/n;y,x=np.mgrid[0:n,0:n].astype(np.float32)*px;r=np.random.default_rng(9);TW,TH=.2,.1
    X=x+fb(n,2.2,3,200,1)*.0006;Y=y+fb(n,2.2,3,200,2)*.0006;row=np.floor(Y/TH).astype(int)%12;xx=X+(row%2)*TW/2;c=np.floor(xx/TW).astype(int)%6
    u=(xx/TW)%1;v=(Y/TH)%1;dx=np.minimum(u,1-u)*TW;dy=np.minimum(v,1-v)*TH;rr=.006;ax=np.maximum(rr-dx,0);ay=np.maximum(rr-dy,0);D=np.where((ax>0)&(ay>0),rr-np.hypot(ax,ay),np.minimum(dx,dy))
    R=r.random((72,8)).astype(np.float32)[row*6+c];g=.0016;e=sm(g,g+.0065,D);pool=sm(.0,.016,D-g)
    f=fb(n,2.6,3,120,3);f2=fb(n,2.2,10,300,4)
    t=np.clip(.5+(R[...,0]-.5)*1.1+f*.14,0,1);col=mix(rgb(.012,.075,.058)*np.ones((n,n,3),np.float32),rgb(.035,.165,.115),t);col=mix(col,rgb(.045,.13,.15),sm(.72,1.,R[...,1])*.6)
    col=mix(col*1.9+rgb(.02,.03,.02),col,pool);col*=(.62+.07*f2)[...,None]
    d,_=worley(n,900,3);craz=sm(.0010,.0002,(d[...,1]-d[...,0])*1.0+np.abs(fb(n,2,20,300,6))*.0002)*sm(.35,.8,R[...,4]);col=mix(col,rgb(.012,.02,.016),craz*.55)
    chip=sm(1.1,1.7,fb(n,2.1,12,260,7))*sm(.016,.003,D)*sm(.6,.7,R[...,5]);col=mix(col,rgb(.42,.33,.25),chip)
    gr=rgb(.20,.185,.155)*(1+.18*fb(n,1.4,20,900,8)-.25*sm(0,2,fb(n,2.4,2,30,9)))[...,None];m=sm(g*.8,g+.0012,D);col=mix(gr,col,m)
    h=e*.0042+f*.00030+f2*.00005+((u-.5)*(R[...,2]-.5)*TW+(v-.5)*(R[...,3]-.5)*TH)*.035*1.0-chip*.002-craz*.00005;h=np.where(m>.01,h*m,0)+(1-m)*fb(n,1.6,40,900,10)*.00012
    rough=np.where(m>.5,.10+.05*R[...,6]+.05*np.clip(f2,0,2)+chip*.5,.82)+sm(.4,2.,fb(n,2.3,2,60,11))*.12*m
    return save('tiles',np.clip(col,.004,.9),h,rough,size,cav=.35,cavr=(2,6),q=88,out=2048)

def wood():
    n=2048;size=1.2;y,x=np.mgrid[0:n,0:n].astype(np.float32)/n        # grain runs along x
    w1=fb(n,2.6,1,40,1,ax=5.,ay=1.);w2=fb(n,2.2,2,200,2,ax=9.,ay=1.);p=y*26+w1*1.9+w2*.22
    ring=p-np.floor(p);early=sm(0,.65,ring)*sm(1.,.86,ring)
    fib=fb(n,1.1,30,1000,3,ax=26.,ay=1.);fib2=fb(n,1.5,8,500,4,ax=30.,ay=1.);pore=sm(1.2,2.3,fb(n,.9,60,1000,5,ax=16.,ay=1.))*(1-early*.7)
    ray=sm(1.7,2.7,fb(n,1.6,12,300,6,ax=4.,ay=1.4));big=fb(n,2.6,1,20,7,ax=3.)
    col=mix(rgb(.185,.092,.042)*np.ones((n,n,3),np.float32),rgb(.082,.036,.016),early*.75);col*=(1+.13*fib+.10*fib2+.16*big)[...,None];col=mix(col,rgb(.022,.011,.006),np.clip(pore*.85,0,1));col=mix(col,rgb(.27,.15,.075),ray*.25)
    dent=sm(2.,3.,fb(n,2.,6,120,8));scr=sm(2.5,3.6,fb(n,1.,30,900,9,ax=.3,ay=1.4));col=mix(col,rgb(.24,.14,.075),scr*.45);col*=(1-.35*sm(.3,2.2,fb(n,2.4,2,60,10)))[...,None]
    h=fib*.00005+fib2*.00005-early*.00012-pore*.00028-dent*.0005-scr*.0002+big*.0002
    rough=.42+.07*fib2*.5+.18*pore+.12*sm(0,2,fb(n,2.4,2,60,11))-.05*ray
    return save('wood',np.clip(col,.004,.9),h,rough,size,cav=.4,cavr=(2,5),q=86,out=2048)

def trim():
    n=1024;size=1.;f=fb(n,2.3,2,500,1);f2=fb(n,1.4,30,512,2);bed=fb(n,2.,2,400,3,ax=3.);pit=sm(1.5,2.4,fb(n,1.1,40,400,4));g=sm(1.8,2.8,fb(n,1.9,8,120,5))
    col=mix(rgb(.45,.415,.355)*np.ones((n,n,3),np.float32),rgb(.33,.295,.245),sm(-.5,2.,fb(n,2.6,2,40,6))*.8);col*=(1+.08*f+.07*f2+.07*bed)[...,None];col*=(1-.4*pit-.28*g-.28*sm(.2,2,fb(n,2.4,2,40,7)))[...,None]
    h=f*.0006+f2*.00022+bed*.0003-pit*.0016-g*.0022;return save('trim',np.clip(col,.01,.95),h,.76+.05*f2,size,cav=.5,cavr=(4,14),q=86)
def smooth():
    n=1024;size=.6;f=fb(n,2.4,2,60,1);sp=sm(2.2,3.,fb(n,1.4,30,400,2));d,_=worley(n,700,4);cz=sm(.0012,.0002,d[...,1]-d[...,0])*sm(.3,1.4,fb(n,2.4,1,8,3))
    col=np.ones((n,n,3),np.float32)*(.93+.025*f)[...,None];col=mix(col,rgb(.70,.62,.48),np.clip(sm(.7,2.4,fb(n,2.5,2,80,5))*.35+cz*.28+sp*.4,0,1))
    h=f*.00012+fb(n,2.2,8,200,6)*.00002;return save('smooth',np.clip(col,0,.97),h,.13+.03*np.clip(f,0,3)+.16*sm(.3,2,fb(n,2.2,3,200,7))+sp*.2,size,cav=0,cavr=(3,),q=86)
def metal():
    n=1024;size=.4;f=fb(n,2.3,2,300,1);f2=fb(n,1.4,20,512,2);t=np.clip(sm(-.2,1.8,fb(n,2.3,2,250,3))*.8+sm(.5,2.,f2)*.25,0,1);scr=sm(2.,3.2,fb(n,1,20,512,4,ax=.12))+sm(2.,3.2,fb(n,1,20,512,5,ay=.12))
    col=mix(np.ones((n,n,3),np.float32)*.92,rgb(.34,.27,.20),t*.85);col*=(1+.05*f2)[...,None];h=f*.00006+f2*.000018-scr*.00003-t*.00004
    return save('metal',np.clip(col,.02,.97),h,.20+.34*t+.08*np.clip(scr,0,1)+.03*f2,size,cav=0,cavr=(3,),q=86)
def cloth():
    n=1024;size=.16;m=64;y,x=np.mgrid[0:n,0:n].astype(np.float32)/n;a=fb(n,2,4,120,1)*.0028;b=fb(n,2,4,120,2)*.0028;r=np.random.default_rng(3)
    u=(x+a)*m;v=(y+b)*m;v=v+.5*(np.floor(u).astype(int)%2);loop=np.sqrt(np.clip(1-((u%1-.5)**2*5+(v%1-.5)**2*3.2),0,1));z=r.random((m,m)).astype(np.float32)[np.floor(v).astype(int)%m,np.floor(u).astype(int)%m]
    h=loop*(.0011+.0007*z)+fb(n,1.6,40,512,4)*.00012;col=np.ones((n,n,3),np.float32)*(.42+.42*loop*(.75+.4*z)+.03*fb(n,1.5,30,500,5))[...,None]
    return save('cloth',np.clip(col,.02,.95),h,.93+0*h,size,cav=.4,cavr=(4,10),q=84,out=512)
def noise():
    n=512;c=np.stack([np.clip(fb(n,b,l,h,s)*.18+.5,0,1) for b,l,h,s in[(2.4,2,100,1),(2.0,4,200,2),(2.8,1,30,3)]],-1);Image.fromarray((c*255).astype(np.uint8)).save(OUT+'noise.jpg',quality=92,subsampling=0)
if __name__=='__main__':
    W=sys.argv[1:];J={}
    try:J=json.load(open('means.json'))
    except Exception:pass
    jobs=dict(stone=lambda:stone('stone',2048,3.2,[.36,.30,.42,.34,.40,.30,.38,.44,.26],(1.2,2.1),100,rgb(.40,.365,.31)),
      vault=lambda:stone('vault',2048,2.4,[.2,.18,.21,.19,.2,.22,.18,.2,.19,.21,.2,.22],(1.4,2.4),300,rgb(.44,.405,.345)),floor=floor,tiles=tiles,wood=wood,trim=trim,smooth=smooth,metal=metal,cloth=cloth,noise=noise)
    for k in (W or jobs):
        m=jobs[k]()
        if m:J[k]=m
    json.dump(J,open('means.json','w'))
