# Builds every object of The Moonlit Washroom as parametric patches, packs a light atlas,
# and writes mesh data for the viewer plus input for the light simulation (bake.c).
import numpy as np, json, math, sys
W='/tmp/wr/';rng=np.random.default_rng(7);pi=math.pi
STONE,VAULT,FLOOR,TILE,WOOD,TRIM,SMOOTH,METAL,CLOTH,GLASS,WATER,MIRROR,WAX=range(13)
MEAN=json.load(open('means.json'));NM=['stone','vault','floor','tiles','wood','trim','smooth','metal','cloth']
A=np.array;PATCH=[];FL=[];SOLID=[];TS=[]            # TS = transform stack
X,Z,SPR,RISE=5.,8.,3.3,3.4
nrm=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
class at:
    def __init__(s,t=(0,0,0),ry=0,rz=0,rx=0,sc=1.):
        c,q=math.cos(ry),math.sin(ry);R=A([[c,0,q],[0,1,0],[-q,0,c]]);c,q=math.cos(rz),math.sin(rz);R=R@A([[c,-q,0],[q,c,0],[0,0,1]]);c,q=math.cos(rx),math.sin(rx);s.R=R@A([[1,0,0],[0,c,-q],[0,q,c]]);s.t=A(t,float);s.s=sc
    def __enter__(s):TS.append(s)
    def __exit__(s,*a):TS.pop()
def grid(P,mat,ref=None,N=None,uv=None,tint=(1,1,1),rough=1.,dens=.02,two=False,closed=False,bake=True,mx=4000):
    P=np.asarray(P,float);nu,nv=P.shape[:2]
    if N is None:
        if closed:du=np.roll(P[:-1],-1,0)-np.roll(P[:-1],1,0);du=np.concatenate([du,du[:1]])
        else:du=np.gradient(P,axis=0)
        dv=np.gradient(P,axis=1);N=np.cross(du,dv);l=np.linalg.norm(N,axis=-1);bad=l<1e-10
        if bad.any():
            for j in range(nv):
                if bad[:,j].all():N[:,j]=N[:,j-1 if j else 1].mean(0)
        N=nrm(N)
        if ref is not None:
            R=np.broadcast_to(ref,P.shape)
            if (N*R).sum(-1).mean()<0:N=-N
    else:N=nrm(np.broadcast_to(np.asarray(N,float),P.shape))
    lu=np.linalg.norm(np.diff(P,axis=0),axis=-1).mean(1);lv=np.linalg.norm(np.diff(P,axis=1),axis=-1).mean(0)
    cu=np.r_[0,np.cumsum(lu)];cv=np.r_[0,np.cumsum(lv)]
    if uv is None:
        o=rng.random(2)*3 if mat in(WOOD,TRIM,METAL,SMOOTH,CLOTH,WAX) and mat!=WAX else (0,0);uv=np.stack(np.broadcast_arrays(cu[:,None]+o[0],cv[None]+o[1]),-1)
    sc=1.
    for t in reversed(TS):P=(P*t.s)@t.R.T+t.t;N=N@t.R.T;sc*=t.s
    cu=cu*sc;cv=cv*sc
    # winding follows the normals
    g=np.cross(P[1:,:-1]-P[:-1,:-1],P[:-1,1:]-P[:-1,:-1])+np.cross(P[1:,1:]-P[:-1,1:],P[1:,1:]-P[1:,:-1])
    flip=(g*(N[:-1,:-1]+N[1:,1:])).sum()<0
    PATCH.append(dict(P=P,N=N,uv=uv,mat=mat,tint=tint,rough=rough,cu=cu,cv=cv,w=int(np.clip(round(cu[-1]/dens)+1,3,mx)),h=int(np.clip(round(cv[-1]/dens)+1,3,mx)),two=two,flip=flip,bake=bake))
def spl(p,n=6):
    p=A(p,float);q=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]);o=[]
    for i in range(1,len(q)-2):
        for t in np.arange(n)/n:o.append(.5*(2*q[i]+(q[i+1]-q[i-1])*t+(2*q[i-1]-5*q[i]+4*q[i+1]-q[i+2])*t*t+(3*q[i]-q[i-1]-3*q[i+1]+q[i+2])*t**3))
    return np.vstack([o,p[-1]])
def hard(p,closed=False):
    """polyline -> duplicated points with one normal per segment (sharp edges)"""
    p=A(p,float);q=[];n=[]
    if closed:p=np.vstack([p,p[:1]])
    for a,b in zip(p[:-1],p[1:]):
        t=b-a;t=t/np.linalg.norm(t);q+=[a,b];n+=[(t[1],-t[0])]*2
    return A(q),A(n)
def rrect(w,h,r,k=3):
    r=min(r,w*.499,h*.499);q=[];n=[]
    for i,(sx,sy) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
        for t in np.linspace(i*pi/2,(i+1)*pi/2,k):q.append((sx*(w/2-r)+r*math.cos(t),sy*(h/2-r)+r*math.sin(t)));n.append((math.cos(t),math.sin(t)))
    return A(q+q[:1]),A(n+n[:1])
def sweep(path,side,up,prof,pn=None,mat=TRIM,ref=None,scale=None,**k):
    path=A(path,float);side=np.broadcast_to(A(side,float),path.shape);up=np.broadcast_to(A(up,float),path.shape);s=np.ones(len(path)) if scale is None else A(scale)
    prof=A(prof,float);P=path[:,None]+side[:,None]*prof[None,:,:1]*s[:,None,None]+up[:,None]*prof[None,:,1:]*s[:,None,None]
    N=None if pn is None else side[:,None]*pn[None,:,:1]+up[:,None]*pn[None,:,1:]
    grid(P,mat,N=N,ref=ref,**k)
def frames(p,closed=False):
    t=np.gradient(p,axis=0)
    if closed:t[0]=t[-1]=p[1]-p[-2]
    t=nrm(t);a=A([0,1,0.]) if abs(t[0,1])<.9 else A([1.,0,0]);s=[nrm(np.cross(t[0],a))]
    for i in range(1,len(p)):v=s[-1]-t[i]*np.dot(s[-1],t[i]);s.append(nrm(v))
    s=A(s);return s,np.cross(t,s)
def tube(p,r,mat=METAL,k=10,closed=False,cap=True,**kw):
    p=A(p,float);s,u=frames(p,closed);a=np.linspace(0,2*pi,k+1);c=np.stack([np.cos(a),np.sin(a)],-1);r=np.broadcast_to(r,(len(p),)).astype(float)
    if cap and not closed:
        t0=nrm(p[1]-p[0]);t1=nrm(p[-1]-p[-2]);p=np.vstack([p[:1]-t0*r[0]*.35,p[:1]-t0*r[0]*.25,p,p[-1:]+t1*r[-1]*.25,p[-1:]+t1*r[-1]*.35]);s=np.vstack([s[:1]]*2+[s]+[s[-1:]]*2);u=np.vstack([u[:1]]*2+[u]+[u[-1:]]*2);r=np.r_[r[0]*.05,r[0]*.8,r,r[-1]*.8,r[-1]*.05]
    P=p[:,None]+r[:,None,None]*(s[:,None]*c[None,:,:1]+u[:,None]*c[None,:,1:]);grid(P,mat,ref=P-p[:,None],**kw)
def lathe(c,prof,mat=TRIM,n=24,A_=0,B_=0,mod=None,sm=0,inside=False,hardp=False,a0=0,**k):
    """prof = (radius,y); A_,B_ add to the radius along x / z; mod(theta,y)->radius factor"""
    prof=A(prof,float);pn=None
    if sm:prof=spl(prof,sm)
    if hardp:prof,pn=hard(prof)
    a=np.linspace(0,2*pi,n+1)+a0;r=prof[None,:,0]*np.ones((n+1,1));y=prof[None,:,1]*np.ones((n+1,1))
    if mod is not None:r=r*mod(a[:,None],y)
    P=np.stack([c[0]+np.cos(a)[:,None]*(r+A_),c[1]+y,c[2]+np.sin(a)[:,None]*(r+B_)],-1)
    N=None
    if pn is not None:N=np.stack([np.cos(a)[:,None]*pn[None,:,0],np.ones((n+1,1))*pn[None,:,1],np.sin(a)[:,None]*pn[None,:,0]],-1)
    if N is None:
        # orientation: profile runs bottom->top on an outside surface
        t=np.gradient(prof,axis=0);ref=np.stack([np.cos(a)[:,None]*t[None,:,1],-np.ones((n+1,1))*t[None,:,0],np.sin(a)[:,None]*t[None,:,1]],-1);grid(P,mat,ref=ref,closed=True,**k)
    else:grid(P,mat,N=N,closed=True,**k)
def ball(c,r,mat=METAL,n=10,m=7,sy=1.,**k):
    t=np.linspace(-pi/2,pi/2,m);lathe(c,np.stack([np.cos(t)*r+1e-5,np.sin(t)*r*sy],-1),mat,n,**k)
def bar(p0,p1,w,h,up=(0,1,0),r=.004,mat=WOOD,k=3,caps=True,bow=0,**kw):
    """rounded beam from p0 to p1; w across, h along 'up'"""
    p0=A(p0,float);p1=A(p1,float);t=nrm(p1-p0);u=A(up,float);u=nrm(u-t*np.dot(u,t));s=np.cross(t,u);q,n=rrect(w,h,r,k);e=min(r,np.linalg.norm(p1-p0)*.3)
    path=A([p0,p0+t*e*.35,p0+t*e,p1-t*e,p1-t*e*.35,p1]);m=[1-2*e/max(w,h),1-.6*e/max(w,h),1,1,1-.6*e/max(w,h),1-2*e/max(w,h)]
    sweep(path,s,u,q,n,mat,scale=m,**kw)
    if caps:
        for p,sg in((p0,-1),(p1,1)):
            a,b=w/2-e*w/max(w,h),h/2-e*h/max(w,h);grid([[p-s*a-u*b,p-s*a+u*b],[p+s*a-u*b,p+s*a+u*b]],mat,N=t*sg,**kw)
def box(x,y,z,w,h,d,mat=TRIM,r=.006,**k):
    if w>=d:bar((x-w/2,y+h/2,z),(x+w/2,y+h/2,z),d,h,r=r,mat=mat,**k)
    else:bar((x,y+h/2,z-d/2),(x,y+h/2,z+d/2),w,h,r=r,mat=mat,**k)
def post(x,y,z,w,h,d,mat=WOOD,r=.004,**k):bar((x,y,z),(x,y+h,z),w,d,up=(0,0,1),r=r,mat=mat,**k)   # vertical grain

# ---------- lancet arches, walls with openings ----------
def lancet(w,h,n=16,j=6):
    p=[(-w/2,y) for y in np.linspace(0,h,j)[:-1]];p+=[(w/2-w*math.cos(t),h+w*math.sin(t)) for t in np.linspace(0,pi/3,n)];p+=[(-w/2+w*math.cos(t),h+w*math.sin(t)) for t in np.linspace(pi/3,0,n)[1:]]
    return A(p+[(w/2,y) for y in np.linspace(h,0,j)[1:]])
def top(s,w,h):return h+np.sqrt(np.maximum(w*w-(np.abs(s)+w/2)**2,0))
TOP=6.95
def wallbay(M,s0,s1,hole=None,y0=1.45,tile=True,base=0.):
    """M(s,y,d)->world; hole=(centre,w,h,y)"""
    inn=nrm(M(0,0,-1)-M(0,0,0))
    def pl(a,b,c,d,mat,nu=2,nv=2,dens=.03):
        s,y=np.meshgrid(np.linspace(a,b,nu),np.linspace(c,d,nv),indexing='ij');grid(M(s,y,0*s),mat,N=inn,uv=np.stack([s,y],-1),dens=dens)
    if hole is None:pl(s0,s1,y0,TOP,STONE);(tile and pl(s0,s1,0,y0,TILE,dens=.025));return
    c,w,h,yb=hole;pl(s0,c-w/2,y0,TOP,STONE);pl(c+w/2,s1,y0,TOP,STONE)
    if yb>y0:pl(c-w/2,c+w/2,y0,yb,STONE)
    if tile:
        if yb>=y0:pl(s0,s1,0,y0,TILE,dens=.025)
        else:pl(s0,c-w/2,0,y0,TILE,dens=.025);pl(c+w/2,s1,0,y0,TILE,dens=.025)
    s=np.concatenate([lancet(w,0)[5:-5,0]]);lo=yb+top(s,w,h);t=np.linspace(0,1,8);S=np.repeat(s[:,None],8,1);Y=lo[:,None]+(TOP-lo[:,None])*t[None];grid(M(c+S,Y,0*S),STONE,N=inn,uv=np.stack([c+S,Y],-1),dens=.03)
def ring(M,c,yb,w,h,prof,pn,d,mat=TRIM,ref=None,**k):
    o=lancet(w,h,20,4);t=np.gradient(o,axis=0);t=nrm(t);nn=np.stack([-t[:,1],t[:,0]],-1);p=M(c+o[:,0],yb+o[:,1],0*o[:,0]+d);q=M(c+o[:,0]+nn[:,0],yb+o[:,1]+nn[:,1],0*o[:,0]+d)-p;dp=M(0,0,1)-M(0,0,0)
    sweep(p,q,np.broadcast_to(-dp,p.shape),prof,pn,mat,ref=ref,**k)      # profile x = outwards from opening, y = towards the room
def roll(r,x=0,y=0,k=9):
    t=np.linspace(-.35*pi,1.35*pi,k);return A([(x+r*math.cos(a),y+r*math.sin(a)) for a in t]),A([(math.cos(a),math.sin(a)) for a in t])
def window(M,c,yb,w,h,sp=.42,dep=.42,big=False):
    wi=w+sp;o=lancet(wi,h+.1,16,6);g=lancet(w,h,16,6);yi=yb-.14;t=np.linspace(0,1,7)
    P=np.stack([M(c+o[:,0]*(1-q)+g[:,0]*q,yi+(o[:,1])*(1-q)+(g[:,1]+.14)*q,0*o[:,0]+dep*q) for q in t],1);inn=M(0,0,-1)-M(0,0,0)
    cen=M(A([c]),A([yb+h*.5]),A([dep*.5]))[0];grid(P,TRIM,ref=cen-P,dens=.022)
    s=np.linspace(-1,1,5);P=np.stack([M(c+s*(wi*(1-q)+w*q)/2,0*s+yi+.14*q,0*s+dep*q) for q in t],1);grid(P,TRIM,ref=(0,1,0),dens=.022)      # sloping sill
    q,n=roll(.045);ring(M,c,yi,wi+.02,h+.1,q,n,0,dens=.02);q,n=roll(.022);ring(M,c,yi,wi+.17,h+.1,q,n,0,dens=.02)
    box_=lambda s,y0,y1,ww,dd,mat=TRIM:bar(M(A(s),A(y0),A(dep-.03)),M(A(s),A(y1),A(dep-.03)),ww,dd,up=inn,r=ww*.3,mat=mat,dens=.02)
    q,n=rrect(.09,.10,.03);ring(M,c,yb,w-.03,h,q,n,dep-.03,dens=.02)
    bx=lambda a,b,y:bar(M(A(a),A(y),A(dep-.06)),M(A(b),A(y),A(dep-.06)),.014,.014,up=(0,1,0),r=.004,mat=METAL,tint=(.07,.065,.06),rough=1.6)
    if big:
        box_(c,yb,yb+h-.10,.085,.10);q,n=rrect(.06,.08,.022);sw=w/2-.05
        for sg in(-1,1):ring(M,c+sg*(w/4-.012),yb,sw,h-sw*.55,q,n,dep-.03,dens=.02)
        a=np.linspace(0,2*pi,33);R=w*.185;yo=yb+h+w*.40;p=M(c+R*np.cos(a),yo+R*np.sin(a),0*a+dep-.03);u=M(c+2*R*np.cos(a),yo+2*R*np.sin(a),0*a+dep-.03)-p;sweep(p,nrm(u),inn,q,n,TRIM,closed=False,dens=.02)
    for y in np.arange(yb+.5,yb+h,.52):bx(c-w/2,c+w/2,y)
    s=lancet(w,0)[5:-5,0];tt=np.linspace(0,1,3);S=np.repeat(s[:,None],3,1);Y=(top(s,w,h))[:,None]*tt[None];grid(M(c+S,yb+Y,0*S+dep),GLASS,N=inn,uv=np.stack([S,Y],-1),tint=(w/4,h/8,1 if big else 0),bake=False)
    WIN.append(dict(c=c,y=yb,w=w,h=h,dep=dep,big=big,plane='z' if abs(inn[2])>.5 else 'x'))
WIN=[]
ML=lambda s,y,d:np.stack(np.broadcast_arrays(-X-np.asarray(d,float),y,s),-1);MR=lambda s,y,d:np.stack(np.broadcast_arrays(X+np.asarray(d,float),y,s),-1)
MF=lambda s,y,d:np.stack(np.broadcast_arrays(s,y,-Z-np.asarray(d,float)),-1);MB=lambda s,y,d:np.stack(np.broadcast_arrays(s,y,Z+np.asarray(d,float)),-1)
BAYS=[-6,-2,2,6]
SW=(1.12,1.75,2.76)                                    # side window: width, spring height, sill
for z in BAYS:
    wallbay(ML,z-2,z+2,(z,SW[0]+.42,SW[1]+.1,SW[2]-.14));window(ML,z,SW[2],SW[0],SW[1]);wallbay(MR,z-2,z+2)
EW=[(-2.45,1.15,2.25),(0,1.62,3.0),(2.45,1.15,2.25)];ey=1.78
b=[-5,-1.45,1.45,5]
for i,(c,w,h) in enumerate(EW):wallbay(MF,b[i],b[i+1],(c,w+.42,h+.1,ey-.14));window(MF,c,ey,w,h,big=i==1)
DW,DH=1.75,1.75
wallbay(MB,-5,-1.6);wallbay(MB,1.6,5);wallbay(MB,-1.6,1.6,(0,DW+.3,DH+.05,0.))
s,y=np.meshgrid([-5.,5],[-8.,8],indexing='ij');grid(np.stack([s,0*s,y],-1),FLOOR,N=(0,1,0),uv=np.stack([s,y],-1),dens=.0155)

# ---------- vault ----------
gp=lambda t:np.maximum(1-np.abs(t)**1.4,0)**.6
def cs(n):t=np.linspace(-1,1,n);return np.sign(t)*(1-(1-np.abs(t))**1.6)
def vy(x,z):return SPR+RISE*np.maximum(gp(x/X),gp(z/2))
for zc in BAYS:
    x=cs(97)*X;z=cs(49)*2;xx,zz=np.meshgrid(x,z,indexing='ij');yy=vy(xx,zz);P=np.stack([xx,yy,zz+zc],-1)
    al=lambda t,s:np.r_[0,np.cumsum(np.hypot(np.diff(t),np.diff(SPR+RISE*gp(t/s))))]
    ax,az=al(x,X),al(z,2);ix=gp(xx/X)>gp(zz/2);uv=np.where(ix[...,None],np.stack([zz+zc,np.repeat(ax[:,None],49,1)],-1),np.stack([xx,np.repeat(az[None],97,0)],-1))
    grid(P,VAULT,ref=(0,-1,0),uv=uv,dens=.05)
ribp=[(-.12,.02),(-.12,-.05),(-.085,-.075),(-.10,-.11),(-.055,-.125),(-.05,-.175),(0,-.20),(.05,-.175),(.055,-.125),(.10,-.11),(.085,-.075),(.12,-.05),(.12,.02)]
def rib(P,plan,k=1.,**kw):
    P=A(P);t=nrm(np.gradient(P,axis=0));side=np.broadcast_to(nrm(np.cross(A(plan,float),(0,1,0))),P.shape);up=np.cross(side,t);up=up*np.sign(up[len(up)//2,1]);q=spl(A(ribp)*k,2);c=P+up*.0;sweep(c,side,up,q,None,TRIM,ref=nrm(np.tile((side[:,None]*q[None,:,:1]+up[:,None]*(q[None,:,1:]+.03)),(1,1,1))),dens=.03,**kw)
tt=np.sign(np.linspace(-1,1,61))*(1-(1-np.abs(np.linspace(-1,1,61)))**1.7)
for z in[-8,-4,0,4,8]:rib(np.stack([tt*X,SPR+RISE*gp(tt),0*tt+np.clip(z,-7.93,7.93)],-1),(1,0,0),1.25)
for z in BAYS:
    for s in(-1,1):rib(np.stack([tt*X,SPR+RISE*gp(tt),z+s*tt*2],-1),(X,0,s*2),.85)
    lathe((0,SPR+RISE-.30,z),[(.001,0),(.05,.004),(.11,.03),(.17,.08),(.20,.15),(.17,.2),(.15,.3)],TRIM,40,sm=3,mod=lambda a,y:1+.16*np.abs(np.cos(4*a))*np.exp(-((y-.09)/.07)**2),dens=.02)
    for sx in(-1,1):
        q=np.linspace(-1,1,31);P=np.stack([0*q+sx*(X-.02),SPR+RISE*gp(q)-.03,z+q*2],-1);t=nrm(np.gradient(P,axis=0));sweep(P,(-sx,0,0),np.cross(t,(sx,0,0)),*roll(.05,0,0,9),mat=TRIM,dens=.03)
# ---------- piers ----------
def shaft(x,z,r,yt=SPR):
    b=r/.13;lathe((x,0,z),[(r*1.75,0),(r*1.75,.16),(r*1.62,.18),(r*1.66,.21),(r*1.62,.245),(r*1.3,.26),(r*1.22,.29),(r*1.32,.315),(r*1.36,.335),(r*1.3,.36),(r*1.02,.37),(r,.40)],TRIM,28,sm=3,dens=.022)
    lathe((x,0,z),[(r,.40),(r*.985,1.6),(r*.96,yt-.42)],TRIM,24,sm=4,dens=.025)
    lathe((x,yt-.42,z),[(r*.96,0),(r*1.14,.012),(r*1.16,.03),(r*.97,.045),(r*.99,.09),(r*1.12,.17),(r*1.5,.26),(r*1.72,.295),(r*1.6,.31)],TRIM,48,sm=3,mod=lambda a,y:1+.17*np.abs(np.cos(3*a))**.7*np.clip((y-.05)/.2,0,1)*np.clip((.30-y)/.03,0,1),dens=.018)
for z in[-7.82,-4,0,4,7.82]:
    for sx in(-1,1):
        shaft(sx*4.76,z,.13);zz=[-.21,.21] if abs(z)<7 else [-.2*np.sign(z)]
        for o in zz:shaft(sx*4.87,z+o,.07)
        c=z if abs(z)<7 else z;q,n=hard([(-.36,0),(.36,0),(.36,.05),(.40,.075),(.40,.115),(-.40,.115),(-.40,.075),(-.36,.05)],True)
        bar((sx*4.98,SPR-.05,c),(sx*4.46,SPR-.05,c),.80,.05,r=.012,mat=TRIM);bar((sx*4.98,SPR-.0,c),(sx*4.41,SPR-.0,c),.88,.07,r=.02,mat=TRIM)
        box(sx*4.80,0,c,.62,.10,.86,TRIM,r=.012);SOLID.append([sx*4.8-.4,sx*4.8+.4,z-.45,z+.45])
# ---------- skirting and tile cap ----------
capq,capn=hard([(.0,-.05),(.02,-.05),(.024,-.03),(.045,-.012),(.055,.0),(.055,.022),(.04,.035),(.0,.045)]);skq,skn=hard([(0,0),(.035,0),(.035,.13),(.022,.15),(.018,.165),(0,.17)])
def run(p,q,inn):
    p=A(p,float);q=A(q,float)
    for y,(a,b) in((1.45,(capq,capn)),(0,(skq,skn))):sweep([p+(0,y,0),q+(0,y,0)],inn,(0,1,0),a,b,TRIM,dens=.02,ref=None)
run((-5,0,-8),(-5,0,8),(1,0,0));run((5,0,-8),(5,0,8),(-1,0,0));run((-5,0,-8),(5,0,-8),(0,0,1));run((-5,0,8),(-1.1,0,8),(0,0,-1));run((1.1,0,8),(5,0,8),(0,0,-1))

BR=(.80,.52,.20);IR=(.075,.068,.062);CU=(.72,.34,.18);WH=(.93,.91,.86)
# ---------- candles ----------
def candle(x,y,z,r=.03,h=.16,pw=1.,pan=False,seed=None):
    q=np.random.default_rng(int(abs(x*917+z*331+y*77))+3);ph=q.random(5)*6.28;f=q.integers(2,6,5)
    def m(a,yy):
        d=sum(np.maximum(np.cos(f[i]*a*.5+ph[i]),0)**10*np.clip((yy/h-(.25+.6*((i*37%10)/10)))*6,0,1) for i in range(5));return 1+.13*np.clip(d,0,1.2)*(yy<h*.985)+.015*np.sin(a*2+ph[0])
    H=h;lathe((x,y,z),[(r*1.12,0),(r*1.03,h*.05),(r,h*.15),(r,h*.4),(r,h*.7),(r*.985,h*.93),(r*.94,h*.985),(r*.84,h),(r*.72,h*.975),(r*.4,h*.945),(r*.02,h*.94)],WAX,30,sm=2,mod=m,tint=(.93,.86,.72),dens=.009,rough=1.,uv=None)
    P=PATCH[-1];P['uv']=np.stack([P['uv'][...,0]*0+(h-(P['P'][...,1]-y)),P['uv'][...,1]],-1)
    tube([(x,y+h*.93,z),(x+.001,y+h*.96+.008,z),(x+.004,y+h*.96+.016,z)],.0016,SMOOTH,5,tint=(.03,.025,.02))
    FL.append(dict(p=[x,y+h+.030,z],s=.75+.3*q.random(),pw=pw))
    if pan:lathe((x,y-.012,z),[(.001,-.004),(.03,-.004),(.052,.004),(.060,.016),(.056,.017),(.045,.009),(.02,.006),(.001,.006)],METAL,24,sm=2,tint=BR,dens=.01)
def sconce(M,s,y,inn):
    inn=A(inn,float);b=M(A(s),A(y),A(-.012));t=nrm(np.cross(inn,(0,1,0)))
    a=np.linspace(0,2*pi,29);rr=np.array([.001,.02,.034,.044,.05,.052]);dd=[.022,.02,.013,.012,.008,-.01]
    grid(np.stack([b+t*np.cos(a)[:,None]*q+A([0,1,0])*np.sin(a)[:,None]*q*1.7+inn*d for q,d in zip(rr,dd)],1),METAL,ref=inn,closed=True,tint=BR,dens=.01)
    p=spl([b+inn*.0,b+inn*.05-A([0,.035,0]),b+inn*.10-A([0,.035,0]),b+inn*.135+A([0,.01,0]),b+inn*.135+A([0,.05,0])],6);tube(p,.0075,METAL,10,tint=BR,dens=.01);ball(p[len(p)//2],.012,tint=BR,dens=.01)
    e=b+inn*.135+A([0,.06,0]);candle(e[0],e[1],e[2],.0135,.17,1.,pan=True)
# ---------- basins + mirrors ----------
def oval(c,prof,Ax,Bz,mat,n=48,rise=0,sm=3,sq=2.4,**k):
    prof=spl(prof,sm) if sm else A(prof);a=np.linspace(0,2*pi,n+1);e=2/sq;cx=np.sign(np.cos(a))*np.abs(np.cos(a))**e;cz=np.sign(np.sin(a))*np.abs(np.sin(a))**e
    f=np.maximum(prof[None,:,0],-10);RX=np.maximum(Ax+f,.0005);RZ=np.maximum(Bz+f,.0005);y=prof[None,:,1]*np.ones((n+1,1));H=max(prof[:,1]);y=y+rise*((np.cos(a)[:,None]+1)/2)**1.6*np.clip(y/H,0,1)**2
    P=np.stack([c[0]+cx[:,None]*RX,c[1]+y,c[2]+cz[:,None]*RZ],-1);t=np.gradient(prof,axis=0);ref=np.stack([np.cos(a)[:,None]*t[None,:,1],-np.ones((n+1,1))*t[None,:,0],np.sin(a)[:,None]*t[None,:,1]],-1);grid(P,mat,ref=ref,closed=True,**k)
def cross_tap(x,y,z,s=1.,dirv=(1,0,0)):
    with at((x,y,z),ry=math.atan2(-dirv[2],dirv[0]),sc=s):
        lathe((0,0,0),[(.017,0),(.017,.004),(.012,.008),(.0095,.02),(.012,.034),(.0095,.04),(.007,.046),(.0085,.055)],METAL,18,sm=2,tint=BR,dens=.008)
        for a in range(4):
            c,q=math.cos(a*pi/2+.4),math.sin(a*pi/2+.4);tube([(0,.058,0),(c*.012,.058,q*.012),(c*.024,.058,q*.024),(c*.029,.058,q*.029)],[.0045,.0036,.0042,.0055],METAL,8,tint=BR,dens=.008)
        ball((0,.060,0),.0085,SMOOTH,sy=.7,tint=WH,dens=.008)
for z in BAYS:
    x=-4.70
    lathe((x-.04,0,z),[(.155,0),(.155,.03),(.14,.05),(.115,.08),(.098,.16),(.088,.35),(.092,.5),(.112,.62),(.15,.70)],SMOOTH,40,sm=4,tint=WH,dens=.015,mod=lambda a,y:1+.022*np.cos(12*a)*np.clip((y-.1)*8,0,1)*np.clip((.6-y)*8,0,1))
    oval((x+.0,0,z),[(-.17,.66),(-.10,.69),(-.03,.755),(.0,.82),(.012,.845),(.012,.865),(.0,.876),(-.018,.877),(-.034,.868),(-.05,.84),(-.075,.79),(-.12,.755),(-.18,.742),(-.27,.738)],.27,.33,SMOOTH,64,sq=2.6,tint=WH,dens=.012)
    box(-4.945,.80,z,.11,.13,.60,SMOOTH,r=.02,tint=WH,dens=.015);box(-4.978,.90,z,.035,.17,.56,SMOOTH,r=.014,tint=WH,dens=.015)
    lathe((x,.739,z),[(.001,.004),(.012,.004),(.02,.006),(.024,.002)],METAL,18,tint=BR,dens=.008)
    for s in(-1,1):cross_tap(-4.93,.93,z+s*.15,1.15)
    lathe((-4.93,.93,z),[(.02,0),(.02,.005),(.013,.012),(.011,.05),(.014,.06),(.010,.07)],METAL,18,sm=2,tint=BR,dens=.008)
    tube(spl([(-4.93,.99,z),(-4.93,1.06,z),(-4.905,1.11,z),(-4.86,1.115,z),(-4.82,1.085,z),(-4.812,1.045,z)],5),.0095,METAL,12,tint=BR,dens=.008);lathe((-4.812,1.03,z),[(.009,0),(.0125,.002),(.0125,.018),(.0095,.02)],METAL,14,tint=BR)
    # soap dish and soap
    oval((-4.60,.872,z-.27),[(-.05,.003),(-.01,.004),(.002,.014),(.0,.016),(-.012,.008),(-.05,.007)],.05,.036,SMOOTH,28,tint=(.55,.66,.60),dens=.008);oval((-4.60,.879,z-.27),[(-.04,0),(-.004,.002),(.0,.011),(-.004,.02),(-.018,.025),(-.04,.026)],.036,.024,SMOOTH,24,tint=(.86,.74,.52),rough=2.2,dens=.008)
    # mirror
    my,ha,hb=2.0,.335,.455;a=np.linspace(0,2*pi,73);rr=np.linspace(0,1,4)
    P=np.stack([np.stack([0*a-4.962,my+np.sin(a)*hb*q,z+np.cos(a)*ha*q],-1) for q in rr],1);uv=np.stack([np.stack([np.cos(a)*q,np.sin(a)*q],-1) for q in rr],1);grid(P,MIRROR,N=(1,0,0),uv=uv,dens=.03)
    P=np.stack([0*a-4.965,my+np.sin(a)*hb,z+np.cos(a)*ha],-1);o=nrm(np.stack([0*a,np.sin(a)/hb,np.cos(a)/ha],-1))
    fr=spl([(-.012,-.02),(-.012,.008),(-.004,.014),(.004,.010),(.012,.018),(.026,.036),(.040,.036),(.050,.024),(.056,.026),(.062,.018),(.064,-.03)],3);sweep(P,o,(1,0,0),fr,None,METAL,ref=(o[:,None]*(fr[None,:,:1]-.026)+A([1.,0,0])*(fr[None,:,1:]+.0)),tint=(.74,.50,.20),rough=1.25,dens=.012)
    for i in range(54):
        t=i/54*2*pi;n=nrm(A([0,math.sin(t)/hb,math.cos(t)/ha]));ball(A([-4.942,my+math.sin(t)*hb,z+math.cos(t)*ha])+n*.014,.0062,METAL,6,5,tint=(.80,.55,.22),dens=.03)
    for s in(-1,1):
        t=np.linspace(0,1,26);r=.062*(1-t*.86);an=pi*.95-t*2.5*pi;P=np.stack([0*t-4.945+.01*t,my+hb+.092+np.sin(an)*r,z+s*(.066+np.cos(an)*r)],-1);tube(P,.0105*(1-.45*t),METAL,8,tint=(.74,.50,.20),rough=1.2,dens=.01)
    lathe((-4.945,my+hb+.075,z),[(.001,0),(.02,.01),(.027,.04),(.018,.08),(.006,.115),(.001,.125)],METAL,16,sm=3,tint=(.74,.50,.20),dens=.01)
    for s in(-1,1):sconce(ML,z+s*.62,1.86,(1,0,0))
    SOLID.append([-5,-4.35,z-.42,z+.42])
# ---------- bath ----------
BZ=-4.55;BY=.24;BA,BB=.90,.41
box(0,0,BZ,3.3,.12,2.35,TRIM,r=.02,dens=.018);box(0,.12,BZ,2.8,.12,1.85,TRIM,r=.02,dens=.018)
out=[(-.42,.155),(-.30,.16),(-.18,.18),(-.10,.235),(-.055,.33),(-.025,.46),(-.004,.575),(.012,.60)];lip=[(.012,.60),(.040,.602),(.058,.618),(.060,.640),(.046,.657),(.02,.662),(-.006,.655),(-.022,.63),(-.032,.56),(-.05,.44),(-.085,.32),(-.15,.235),(-.25,.205),(-.41,.20)]
oval((0,BY,BZ),out,BA,BB,SMOOTH,72,rise=.0,tint=(.86,.84,.78),rough=1.2,dens=.015);oval((0,BY,BZ),lip,BA,BB,SMOOTH,96,rise=.0,sm=4,tint=(.95,.93,.88),dens=.013)
WY=BY+.515
a=np.linspace(0,2*pi,73);rr=np.linspace(.0004,1,14);e=2/2.4;cx=np.sign(np.cos(a))*np.abs(np.cos(a))**e;cz=np.sign(np.sin(a))*np.abs(np.sin(a))**e
P=np.stack([np.stack([cx*(BA-.037)*q,0*a+WY,BZ+cz*(BB-.037)*q],-1) for q in rr],1);grid(P,WATER,N=(0,1,0),dens=.03,uv=P[...,[0,2]])
for sx in(-1,1):
    for sz in(-1,1):
        with at((sx*.60,BY,BZ+sz*.27),ry=math.atan2(-sz*.55,sx*.8)):
            G=(.70,.46,.18);p=spl([(-.10,.215,0),(-.03,.225,0),(.035,.19,0),(.05,.135,0),(.03,.085,0),(.04,.05,0)],5);tube(p,np.interp(np.linspace(0,1,len(p)),[0,.2,.5,.8,1],[.045,.05,.036,.022,.026]),METAL,14,tint=G,dens=.01);ball((.055,.032,0),.032,METAL,16,10,tint=G,dens=.01)
            for q in(-.7,-.23,.23,.7):
                c,s_=math.cos(q),math.sin(q);tube(spl([(.035+c*.012,.066,s_*.014),(.045+c*.03,.062,s_*.034),(.05+c*.042,.035,s_*.044),(.05+c*.040,.008,s_*.042)],4),[.0085]*9+[.007,.006,.005,.003],METAL,8,tint=G,dens=.01)
# tap stand behind the bath
tz=BZ-BB-.16
for s in(-1,1):
    x=.12+s*.09;tube([(x,BY,tz),(x,BY+.3,tz),(x,BY+.82,tz)],.0125,METAL,14,tint=BR,dens=.012);lathe((x,BY,tz),[(.036,0),(.036,.004),(.022,.010),(.0145,.02)],METAL,20,sm=2,tint=BR);ball((x,BY+.82,tz),.021,METAL,14,9,tint=BR,dens=.01)
    lathe((x,BY+.4,tz),[(.0125,0),(.018,.005),(.018,.02),(.0125,.025)],METAL,16,sm=2,tint=BR)
    with at((x+s*.02,BY+.82,tz),rz=-s*pi/2):cross_tap(0,0,0,1.5)
tube([(.03,BY+.82,tz),(.12,BY+.82,tz),(.21,BY+.82,tz)],.017,METAL,16,tint=BR,dens=.01)
tube(spl([(.12,BY+.82,tz),(.12,BY+.93,tz),(.12,BY+.985,tz+.05),(.12,BY+.99,tz+.12),(.12,BY+.955,tz+.19),(.12,BY+.90,tz+.205)],6),.0145,METAL,16,tint=BR,dens=.01);lathe((.12,BY+.875,tz+.205),[(.013,0),(.0185,.003),(.0185,.028),(.0145,.032)],METAL,16,tint=BR)
tube(spl([(.12,BY+.83,tz),(.12,BY+1.0,tz-.01),(.12,BY+1.10,tz)],4),.008,METAL,10,tint=BR);tube([(.05,BY+1.12,tz),(.12,BY+1.115,tz),(.20,BY+1.12,tz)],[.010,.009,.012],METAL,12,tint=BR);tube([(.20,BY+1.12,tz),(.25,BY+1.125,tz),(.30,BY+1.13,tz)],.014,SMOOTH,14,tint=WH,dens=.01)
lathe((.03,BY+1.095,tz),[(.001,-.012),(.030,-.010),(.040,.0),(.036,.012),(.014,.022),(.010,.035)],METAL,24,sm=3,tint=BR,dens=.008)
tube(spl([(.30,BY+1.13,tz),(.37,BY+1.06,tz),(.40,BY+.80,tz-.02),(.36,BY+.48,tz-.02),(.27,BY+.45,tz),(.21,BY+.62,tz),(.20,BY+.80,tz)],9),.0065,METAL,8,tint=BR,rough=1.4,dens=.012)
SOLID.append([-1.65,1.65,BZ-1.18,BZ+1.18])
# towel over the bath's edge
u=np.linspace(0,1,40);pr=spl([(.088,.13),(.083,.30),(.079,.47),(.078,.60),(.072,.655),(.045,.684),(.0,.686),(-.035,.668),(-.048,.60),(-.056,.47)],5);L=np.linspace(0,1,len(pr))
P=np.zeros((40,len(pr),3));f=lambda s,l:.012*np.sin(s*19+1)+.007*np.sin(s*37+2)+.004*np.sin(s*60);hang=np.clip(1-L*1.75,0,1)
for i,s in enumerate(u):P[i,:,0]=-.66+s*.40+(s-.5)*.05*hang;P[i,:,1]=BY+pr[:,1]-.02*np.sin(s*5)*hang**2;P[i,:,2]=BZ+BB+pr[:,0]-.035*((abs(-.66+s*.4))/.9)**3*3+f(s,L)*(hang**.7)+.004
grid(P,CLOTH,ref=(0,.3,1),two=True,tint=(1.0,.95,.84),dens=.012);P2=P.copy();P2[...,2]-=.006
# candles on the steps, pooled in clusters
for x,z,r,h in[(-1.18,BZ+.72,.040,.23),(-1.07,BZ+.80,.032,.13),(-1.27,BZ+.82,.028,.17),(-1.16,BZ+.86,.022,.07),(1.20,BZ+.74,.040,.19),(1.09,BZ+.82,.030,.10),(1.29,BZ+.83,.034,.27),(-1.24,BZ-.74,.036,.20),(1.25,BZ-.72,.036,.24),(1.13,BZ-.80,.026,.12)]:candle(x,BY,z,r,h,1.)
for x,h,r in[(-.18,.20,.03),(-.03,.12,.026),(.2,.27,.034)]:candle(x,ey-.075,-8.26,r,h,.8)
# ---------- stool with bottles ----------
sx_,sz_=1.35,-2.95
with at((sx_,0,sz_),ry=.5):
    lathe((0,.44,0),[(.001,.0),(.13,.0),(.165,.006),(.172,.018),(.168,.031),(.15,.036),(.001,.034)],WOOD,40,sm=2,dens=.012)
    for i in range(3):
        t=i*2*pi/3;c,s=math.cos(t),math.sin(t);p=A([(c*(.185-.075*q),.45*q,s*(.185-.075*q)) for q in np.linspace(0,1,24)]);q=np.linspace(0,1,24);tube(p,.0125+.0045*np.sin(q*21)*(q>.12)*(q<.9)+.004*np.sin(q*pi),WOOD,12,dens=.015)
    a=np.linspace(0,2*pi,4);p=A([(math.cos(t)*.155,.16,math.sin(t)*.155) for t in a]);[tube([p[i],(p[i]+p[i+1])/2,p[i+1]],.008,WOOD,8,dens=.015) for i in range(3)]
def bottle(x,y,z,s,t,cork=True):
    with at((x,y,z),sc=s):
        lathe((0,0,0),[(.001,.004),(.030,.0),(.036,.006),(.037,.02),(.037,.085),(.034,.10),(.022,.118),(.0125,.13),(.0115,.155),(.0145,.158),(.0145,.166),(.011,.168)],SMOOTH,28,sm=3,tint=t,rough=.35,dens=.01)
        if cork:lathe((0,.162,0),[(.0105,0),(.0115,.012),(.0105,.018),(.001,.019)],WOOD,12,tint=(2.6,2.6,2.6),dens=.01)
bottle(sx_-.08,.475,sz_-.05,1.25,(.012,.055,.030));bottle(sx_+.01,.475,sz_-.09,.95,(.16,.055,.010));bottle(sx_-.10,.475,sz_+.055,.8,(.020,.030,.085));candle(sx_+.08,.476,sz_+.05,.030,.14,1.);SOLID.append([sx_-.2,sx_+.2,sz_-.2,sz_+.2])
# ---------- cubicles ----------
XF=3.42;CW=1.08;Z0=-2.35;NC=5
def door(w,h):
    t=.036;st=.10;box(0,0,0,.001,.001,.001,WOOD) if 0 else None
    for s in(-1,1):post(s*(w/2-st/2),0,0,st,h,t)
    for y,hh in((0,.20),(h*.43,.13),(h-.12,.12)):bar((-w/2+st,y+hh/2,0),(w/2-st,y+hh/2,0),t,hh)
    for y0,y1 in((.20,h*.43),(h*.43+.13,h-.12)):
        pw=w-2*st;post(0,y0,0,pw+.01,y1-y0,.012)
        m=.05
        for s in(-1,1):
            post(0,y0+m,s*.008,pw-2*m,y1-y0-2*m,.016,r=.006)
            for q in(-1,1):post(q*(pw/2-.006),y0,s*.011,.014,y1-y0,.012,r=.005,k=4)
            for yy in(y0+.006,y1-.006):bar((-pw/2,yy,s*.011),(pw/2,yy,s*.011),.012,.014,r=.005,k=4)
    for s in(-1,1):
        with at((w/2-.05,h*.47,s*.018),rx=s*pi/2):lathe((0,0,0),[(.028,0),(.028,.003),(.012,.006),(.009,.022),(.018,.032),(.024,.044),(.019,.055),(.001,.060)],METAL,22,sm=3,tint=BR,dens=.008)
    for y in(.22,h-.25):post(-w/2+.004,y,.0,.014,.10,.05,METAL,tint=BR)
for i in range(NC+1):
    z=Z0+i*CW;post(XF,0,z,.095,2.42,.095,r=.008,dens=.02);lathe((XF,2.52,z),[(.045,0),(.05,.012),(.03,.025),(.022,.04),(.04,.07),(.046,.095),(.032,.125),(.001,.138)],WOOD,20,sm=3,dens=.012);lathe((XF,0,z),[(.07,0),(.07,.12),(.055,.135),(.049,.14)],METAL,4,tint=BR,a0=pi/4,hardp=True) if 0 else None
    n=9;d=(5-XF-.05)/n
    for k in range(n):post(XF+.05+d*(k+.5),.17,z,d-.0035,2.13,.026,r=.005,dens=.03)
    for y in(.17,1.2,2.26):bar((XF+.04,y+.03,z),(4.99,y+.03,z),.046,.075,r=.006,dens=.03)
q,n=hard([(-.055,0),(.055,0),(.055,.045),(.07,.06),(.075,.085),(.09,.095),(.09,.115),(-.055,.115)],True)
sweep([(XF,2.40,Z0-.06),(XF,2.40,Z0+NC*CW+.06)],(-1,0,0),(0,1,0),q,n,WOOD,dens=.02)
AJ=3
for i in range(NC):
    z=Z0+(i+.5)*CW;w=CW-.105;h=2.16
    if i==AJ:
        an=1.35
        with at((XF,.19,z+w/2),ry=pi/2-an+pi*0):
            with at((-w/2*1,0,0)) if 0 else at((w/2,0,0),ry=pi):door(w,h)
    else:
        with at((XF,.19,z),ry=pi/2):door(w,h)
    # WC, seat, high cistern and pull chain
    oval((4.50,0,z),[(-.10,0),(-.095,.02),(-.12,.06),(-.13,.16),(-.09,.26),(-.02,.35),(.0,.385),(-.005,.40),(-.03,.40),(-.05,.37),(-.09,.28),(-.17,.22)],.245,.185,SMOOTH,48,sq=2.2,tint=WH,dens=.018)
    a=np.linspace(0,2*pi,41);q_,n_=rrect(.075,.02,.009);P=np.stack([4.50+np.cos(a)*.215,0*a+.412,z+np.sin(a)*.155],-1);sweep(P,nrm(np.stack([np.cos(a)/.215,0*a,np.sin(a)/.155],-1)),(0,1,0),q_,n_,WOOD,dens=.02)
    box(4.87,1.95,z,.20,.28,.44,SMOOTH,r=.02,tint=(.33,.40,.36),rough=1.5,dens=.02);tube([(4.90,.36,z),(4.90,1.2,z),(4.90,1.95,z)],.018,METAL,12,tint=CU,dens=.02)
    c=[(4.72,2.18,z+.18),(4.72,1.7,z+.18),(4.72,1.28,z+.18)];tube(c,.0025,METAL,5,tint=BR,dens=.03);lathe((4.72,1.16,z+.18),[(.001,0),(.014,.008),(.017,.03),(.011,.07),(.013,.10),(.004,.12)],SMOOTH,14,sm=3,tint=WH,dens=.012)
SOLID.append([XF-.08,5,Z0-.08,Z0+AJ*CW+.02]);SOLID.append([XF-.08,5,Z0+(AJ+1)*CW-.02,Z0+NC*CW+.08]);SOLID.append([4.0,5,Z0,Z0+NC*CW])
# ---------- lanterns ----------
def lantern(x,y,z):
    with at((x,y,z),ry=rng.random()):
        lathe((0,0,0),[(.001,-.035),(.02,-.03),(.03,-.015),(.10,-.008),(.115,.0),(.115,.012),(.10,.016),(.001,.016)],METAL,6,hardp=True,tint=IR,rough=1.5,dens=.012);lathe((0,.30,0),[(.125,0),(.13,.012),(.10,.045),(.05,.10),(.032,.12),(.034,.14),(.02,.15),(.012,.175)],METAL,6,hardp=True,tint=IR,rough=1.5,two=True,dens=.012);ball((0,.485,0),.016,tint=IR,rough=1.5)
        for i in range(6):
            t=i*pi/3;c,s=math.cos(t)*.105,math.sin(t)*.105;tube([(c,.012,s),(c,.15,s),(c*1.08,.305,s*1.08)],.0055,METAL,6,tint=IR,rough=1.5,dens=.012)
        a=np.linspace(0,2*pi,7);tube(np.stack([np.cos(a)*.108,0*a+.16,np.sin(a)*.108],-1),.004,METAL,6,closed=False,tint=IR,rough=1.5,dens=.012)
    candle(x,y+.018,z,.024,.11,5.2)
    yt=vy(x,0) if 1 else 0;k=0;yy=y+.51;a=np.linspace(0,2*pi,11)
    while yy<yt:
        r=.013*np.cos(a);P=np.stack([x+(r if k%2 else 0*a),yy+np.sin(a)*.025,z+(0*a if k%2 else r)],-1);tube(P,.0035,METAL,4,closed=True,tint=IR,rough=1.5,dens=.05);yy+=.040;k+=1
LAN=[(-2.35,3.05,-2.),(2.35,3.05,-2.),(-2.35,3.05,2.),(2.35,3.05,2.),(-2.35,3.05,6.),(2.35,3.05,6.)]
for p in LAN:lantern(*p)
# ---------- bench, towels ----------
with at((4.55,0,-5.95)):
    for k in range(4):box(-.18+k*.115,.43,0,.105,.03,1.55,WOOD,r=.007)
    for s in(-1,1):
        for q in(-1,1):post(q*.17,0,s*.66,.055,.43,.055)
        bar((-.2,.40,s*.66),(.2,.40,s*.66),.04,.06);bar((-.17,.12,s*.66),(.17,.12,s*.66),.028,.04)
    bar((0,.12,-.66),(0,.12,.66),.028,.04)
    def towels(z,cols):
        y=.46
        for i,c in enumerate(cols):
            with at((rng.uniform(-.012,.012),y,z+rng.uniform(-.012,.012)),ry=rng.uniform(-.06,.06)):
                for l in range(3):
                    t=.024;q_,n_=rrect(.30,t,t*.49,7);m=np.linspace(-1,1,21);P=np.stack([0*m,l*t*.94+t/2+.004*np.sin(m*3+i)+0*m,m*.20],-1);s=1-np.abs(m)**14*.10;s[0]=s[-1]=.02 if 0 else .9
                    q2=q_.copy();sweep(P,(1,0,0),(0,1,0),q2,n_,CLOTH,scale=s,tint=c,dens=.014)
                    for e in(0,-1):grid(np.stack([P[e]+A([w_*.13,0,0])+A([0,h_*t*.40,0]) for w_ in(-1,1) for h_ in(-1,1)]).reshape(2,2,3),CLOTH,N=(0,0,-1 if e==0 else 1),tint=c,dens=.02)
            y+=.071
    towels(-.42,[(.95,.88,.74),(.16,.24,.16),(.95,.88,.74),(.36,.055,.06)]);towels(.05,[(.36,.055,.06),(.95,.88,.74),(.95,.88,.74)]);bottle(-.02,.46,.42,1.2,(.16,.055,.010));candle(.05,.46,.60,.035,.17,1.)
SOLID.append([4.2,5,-6.8,-5.1])
# ---------- radiator and pipes ----------
rz=5.0
for i in range(17):
    z=rz+i*.062
    a=np.linspace(0,pi,9);P=np.vstack([[(4.80-.052*math.cos(t),.72+.052*math.sin(t),z) for t in a],[(4.80+.052*math.cos(t),.17-.052*math.sin(t),z) for t in a]]);P=np.vstack([P,P[:1]]);tube(P,.0235,SMOOTH,9,closed=True,tint=(.62,.58,.49),rough=1.5,dens=.02);tube([(4.80,.17,z),(4.80,.45,z),(4.80,.72,z)],.019,SMOOTH,8,tint=(.62,.58,.49),rough=1.5,dens=.02)
for y in(.72,.17):tube([(4.80,y,rz-.05),(4.80,y,rz+.5),(4.80,y,rz+1.045)],.026,SMOOTH,10,tint=(.62,.58,.49),rough=1.5,dens=.02)
for z in(rz,rz+.992):tube([(4.80,.0,z),(4.80,.06,z),(4.80,.13,z)],[.034,.02,.024],SMOOTH,10,tint=(.62,.58,.49),rough=1.5)
tube(spl([(4.80,.17,rz-.05),(4.80,.17,rz-.14),(4.88,.17,rz-.2),(4.94,.24,rz-.2),(4.94,1.4,rz-.2),(4.94,2.62,rz-.2),(4.94,2.72,rz-.3),(4.94,2.72,rz-.7),(4.94,2.72,1.),(4.94,2.72,-3.0)],6),.015,METAL,10,tint=CU,dens=.02);cross_tap(4.80,.17,rz-.11,1.3)
SOLID.append([4.6,5,rz-.3,rz+1.1])
for z in(-3.35,4.45):sconce(MR,z,1.95,(-1,0,0))
for x in(-2.0,2.0):sconce(MB,x,1.95,(0,0,-1))
# ---------- entrance door ----------
dep=.32;o=lancet(DW+.3,DH+.05,16,6);g=lancet(DW,DH,16,6);P=np.stack([MB(o[:,0]*(1-q)+g[:,0]*q,o[:,1]*(1-q)+g[:,1]*q,0*o[:,0]+dep*q) for q in np.linspace(0,1,5)],1);grid(P,TRIM,ref=A([0,1.5,8.1])-P,dens=.025);s,y=np.meshgrid([-1.03,1.03],[8.,8.4],indexing='ij');grid(np.stack([s,0*s+.002,y],-1),TRIM,N=(0,1,0),dens=.03)
q,n=roll(.05);ring(MB,0,0,DW+.32,DH+.05,q,n,0);q,n=roll(.025);ring(MB,0,0,DW+.5,DH+.05,q,n,0)
s=lancet(DW,0)[5:-5,0];Y=top(s,DW,DH)[:,None]*np.linspace(0,1,2)[None];S=np.repeat(s[:,None],2,1);grid(MB(S,Y,0*S+dep+.01),WOOD,N=(0,0,-1),tint=(.1,.1,.1),dens=.05)
np_=9;pw=DW/np_
for i in range(np_):
    a0=-DW/2+i*pw+.003;a1=a0+pw-.006;ss=A([a0,a0+.006,a0+.006]+list(np.linspace(a0+.03,a1-.03,4))+[a1-.006,a1-.006,a1]);dd=A([dep+.01,dep-.02,dep-.02]+[dep-.02]*4+[dep-.02,dep-.02,dep+.01]);nn=A([(-1,0,-1)]*2+[(0,0,-1)]*6+[(1,0,-1)]*2,float);Y=np.maximum(top(ss,DW,DH)-.004,.1)[:,None]*np.linspace(0,1,4)[None];S=np.repeat(ss[:,None],4,1);grid(MB(S,Y,np.repeat(dd[:,None],4,1)),WOOD,N=np.repeat(nn[:,None],4,1),uv=np.stack([Y+i*.7,S+i*.31],-1),dens=.025)
for y in(.45,1.75):
    bar((-DW/2+.02,y,Z+dep-.028),(DW/2-.25,y,Z+dep-.028),.012,.065,r=.004,mat=METAL,tint=IR,rough=1.6)
    for x in np.arange(-DW/2+.1,DW/2-.3,.16):ball((x,y,Z+dep-.036),.013,METAL,10,6,tint=IR,rough=1.5,dens=.02)
a=np.linspace(0,2*pi,25);tube(np.stack([.62+np.sin(a)*.055,1.05-.055+np.cos(a)*.055,0*a+Z+dep-.045],-1),.0075,METAL,8,closed=True,tint=IR,rough=1.4);ball((.62,1.05,Z+dep-.035),.024,METAL,12,8,tint=IR,rough=1.4)
# ---------- fern ----------
fx,fz=-1.95,-6.75
lathe((fx,0,fz),[(.15,0),(.155,.02),(.16,.05),(.20,.22),(.225,.36),(.235,.385),(.235,.41),(.215,.415),(.205,.39),(.19,.34),(.001,.335)],METAL,40,sm=3,tint=(.42,.22,.12),rough=1.3,dens=.015)
for i in range(46):
    az=i*2.39996+rng.uniform(-.2,.2);L=rng.uniform(.5,.95);el=rng.uniform(.55,1.35);t=np.linspace(0,1,72);d=A([math.cos(az),0,math.sin(az)]);rr=L*(t*math.cos(el)+t*t*.30);yy=.36+L*(t*math.sin(el)-t*t*(.62+.25*rng.random()));P=A([fx,0,fz])+d*(.05+rr)[:,None]+A([0,1,0])*yy[:,None];s=nrm(np.cross(d,(0,1,0)));w=.085*np.sin(np.clip(t*1.12+.02,0,1)*pi)**.7*(1-.55*t)*np.where(np.arange(72)%2==0,1,.18)*(t>.1)+.0016
    G=np.stack([P+s*w[:,None]*q-A([0,1,0])*(abs(q)*w*.35)[:,None] for q in(-1,-.5,0,.5,1)],1);c=rng.uniform(.75,1.2);grid(G,CLOTH,ref=(0,1,0),two=True,tint=(.13*c,.30*c,.075*c),dens=.03,rough=.55)
SOLID.append([fx-.35,fx+.35,fz-.35,fz+.35])
# floor drain
lathe((1.0,.001,-1.9),[(.001,.002),(.05,.002),(.06,.003),(.063,.0)],METAL,28,tint=BR,mod=None,dens=.01)

# ================= pack the light atlas and export =================
S=2048;ps=[p for p in PATCH if p['bake']];order=sorted(ps,key=lambda p:-min(p['w'],p['h']))
def pack(k):
    for p in ps:
        a,b=max(3,int(p['w']*k)),max(3,int(p['h']*k));p['rot']=a<b;a,b=(b,a) if p['rot'] else (a,b);p['aw'],p['ah']=min(a,S-2),min(b,S-2)
    x=y=hh=0
    for p in sorted(ps,key=lambda p:(-p['ah'],-p['aw'])):
        if x+p['aw']+2>S:x=0;y+=hh;hh=0
        if y+p['ah']+2>S:return None
        p['ax'],p['ay']=x+1,y+1;x+=p['aw']+2;hh=max(hh,p['ah']+2)
    return y+hh
k=1.6
while pack(k) is None:k*=.97
print('patches',len(PATCH),'atlas scale %.2f'%k,'texels',sum(p['aw']*p['ah'] for p in ps))
VB=[];IB={m:[] for m in range(13)};off=0;TV=[];TP=[];PT=[];TX=[];TI=[]
B0=A([-9.,-.5,-10.]);BS=20.
for pi_,p in enumerate(PATCH):
    P,N=p['P'],p['N'];nu,nv=P.shape[:2];m=p['mat'];su=p['cu']/max(p['cu'][-1],1e-9);sv=p['cv']/max(p['cv'][-1],1e-9)
    if p['bake']:
        a,b=(p['ah'],p['aw']) if p['rot'] else (p['aw'],p['ah']);U,V=np.meshgrid(su*(a-1)+.5,sv*(b-1)+.5,indexing='ij');lm=np.stack([V,U] if p['rot'] else [U,V],-1)+A([p['ax'],p['ay']]);lm=lm/S
        gi=np.interp(np.linspace(0,1,a),su,np.arange(nu));gj=np.interp(np.linspace(0,1,b),sv,np.arange(nv));i0=np.minimum(gi.astype(int),nu-2);j0=np.minimum(gj.astype(int),nv-2);fu=(gi-i0)[:,None,None];fv=(gj-j0)[None,:,None];I=np.ix_(i0,j0);bl=lambda Q:Q[i0][:,j0]*(1-fu)*(1-fv)+Q[i0+1][:,j0]*fu*(1-fv)+Q[i0][:,j0+1]*(1-fu)*fv+Q[i0+1][:,j0+1]*fu*fv
        q,n=bl(P),nrm(bl(N));ii,jj=np.meshgrid(np.arange(a),np.arange(b),indexing='ij');xx,yy=(jj,ii) if p['rot'] else (ii,jj);TX.append(np.concatenate([q,n],-1).reshape(-1,6).astype(np.float32));TI.append(np.stack([(yy+p['ay'])*S+xx+p['ax'],0*xx+pi_],-1).reshape(-1,2).astype(np.int32))
    else:lm=np.zeros((nu,nv,2))
    v=np.zeros(nu*nv,dtype=[('p','<u2',3),('r','<u2'),('n','i1',4),('uv','<f4',2),('lm','<u2',2),('c','u1',4)]);v['p']=np.clip((P.reshape(-1,3)-B0)/BS*65535+.5,0,65535);v['n'][:,:3]=np.round(N.reshape(-1,3)*127);v['uv']=p['uv'].reshape(-1,2);v['lm']=np.round(lm.reshape(-1,2)*65535);t=A(p['tint'],float);sc=1/max(1.,t.max());v['r']=0
    v['c'][:,:3]=np.round(np.sqrt(np.clip(t if t.max()<=1 else t/4 ,0,1))*255);v['n'][:,3]=0 if t.max()<=1 else 127;v['c'][:,3]=np.clip(p['rough']*100,0,255);VB.append(v)
    i=np.arange(nu*nv).reshape(nu,nv);a_,b_,c_,d_=i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:];T=np.stack([a_,b_,c_,a_,c_,d_],-1).reshape(-1,3)
    if p['flip']:T=T[:,::-1]
    Q=P.reshape(-1,3);ar=np.linalg.norm(np.cross(Q[T[:,1]]-Q[T[:,0]],Q[T[:,2]]-Q[T[:,0]]),axis=1);T=T[ar>1e-12]
    IB[m].append((T+off).astype(np.uint32));off+=nu*nv
    alb=(A(MEAN[NM[m]]) if m<9 else A({WATER:[.05,.12,.11],MIRROR:[.25,.25,.25],WAX:[1.,1,1],GLASS:[0,0,0]}[m]))*A(p['tint'],float)*(1 if m!=METAL else .55)
    PT.append([*np.clip(alb,0,.9),1. if p['two'] else 0.])
    if p['bake']:TV.append(Q[T].reshape(-1,9).astype(np.float32));TP.append(np.full(len(T),pi_,np.int32))
V=np.concatenate(VB);rg=[];I=[];c=0
for m in range(13):
    q=np.concatenate(IB[m]).ravel() if IB[m] else np.zeros(0,np.uint32);rg.append([c,len(q)]);I.append(q);c+=len(q)
I=np.concatenate(I)
import gzip
raw=V.tobytes()+I.tobytes();open('../washroom/mesh.bin','wb').write(gzip.compress(raw,9))
info=dict(nv=len(V),stride=V.dtype.itemsize,ni=len(I),ranges=rg,b0=B0.tolist(),bs=BS,flames=[[round(float(v),4) for v in f['p']]+[round(f['s'],3)] for f in FL],lanterns=LAN,solid=[[round(float(v),3) for v in s] for s in SOLID],win=WIN,side=SW,water=[WY,BZ],probe=[0,1.9,-1.6])
json.dump(info,open('../washroom/scene.json','w'),default=float)
TV=np.concatenate(TV);TP=np.concatenate(TP);TX=np.concatenate(TX);TI=np.concatenate(TI);PT=A(PT,np.float32)
LG=A([[*f['p'],f['pw']] for f in FL],np.float32);wn=A([[0 if w['plane']=='z' else 1,w['c'],w['y'],w['w'],w['h'],w['dep'],float(w['big'])] for w in WIN],np.float32)
with open(W+'bake.in','wb') as f:
    np.array([len(TV),len(PT),len(TX),len(LG),len(wn),S],np.int32).tofile(f);TV.tofile(f);TP.tofile(f);PT.tofile(f);TX.tofile(f);TI.tofile(f);LG.tofile(f);wn.tofile(f)
print('verts',len(V),'tris',len(I)//3,'bytes',len(raw),'lights',len(LG))
