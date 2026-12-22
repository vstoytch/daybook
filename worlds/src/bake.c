// Light simulation for The Moonlit Washroom: for every texel of the light atlas, direct moon and candle light
// with soft shadows plus several bounces of indirect light. gcc -O3 -march=native -ffast-math -fopenmp bake.c -o bake -lm
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <omp.h>
#include <immintrin.h>
typedef struct{float x,y,z;}V;
static inline V v3(float a,float b,float c){V r={a,b,c};return r;}
static inline V add(V a,V b){return v3(a.x+b.x,a.y+b.y,a.z+b.z);}static inline V sub(V a,V b){return v3(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float s){return v3(a.x*s,a.y*s,a.z*s);}static inline V had(V a,V b){return v3(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static inline V cross(V a,V b){return v3(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline V nz(V a){return mul(a,1.f/sqrtf(dot(a,a)+1e-20f));}
static inline float lum(V a){return .3f*a.x+.59f*a.y+.11f*a.z;}
typedef struct{V a,e1,e2,n;int p;}Tri;typedef struct{float lo[4],hi[4];int l,r,s,c;}Node;   // c>0 leaf
static int nT,nP,nX,nL,nW,S;static Tri*T;static float*TV,*PT,*TX,*LG,*WN;static int*TP,*TI;static Node*N;static int nN;static int*O;static V*C;
static unsigned long long nrays;
static void build(int id,int s,int c){Node*n=&N[id];float lo[3]={1e9,1e9,1e9},hi[3]={-1e9,-1e9,-1e9},cl[3]={1e9,1e9,1e9},ch[3]={-1e9,-1e9,-1e9};
 for(int i=s;i<s+c;i++){float*t=TV+9*O[i];for(int k=0;k<9;k++){lo[k%3]=fminf(lo[k%3],t[k]);hi[k%3]=fmaxf(hi[k%3],t[k]);}float*q=(float*)&C[O[i]];for(int k=0;k<3;k++){cl[k]=fminf(cl[k],q[k]);ch[k]=fmaxf(ch[k],q[k]);}}
 for(int k=0;k<3;k++){n->lo[k]=lo[k]-1e-5f;n->hi[k]=hi[k]+1e-5f;}n->lo[3]=-1e30f;n->hi[3]=1e30f;n->s=s;n->c=c;if(c<=4)return;
 float best=1e30f;int ba=-1,bb=0;enum{B=16};
 for(int a=0;a<3;a++){float w=ch[a]-cl[a];if(w<1e-6f)continue;int cn[B]={0};float bl[B][3],bh[B][3];for(int i=0;i<B;i++)for(int k=0;k<3;k++){bl[i][k]=1e9;bh[i][k]=-1e9;}
  for(int i=s;i<s+c;i++){int b=(int)((((float*)&C[O[i]])[a]-cl[a])/w*B*.9999f);cn[b]++;float*t=TV+9*O[i];for(int k=0;k<9;k++){bl[b][k%3]=fminf(bl[b][k%3],t[k]);bh[b][k%3]=fmaxf(bh[b][k%3],t[k]);}}
  float ra[B];int rc[B];float l[3]={1e9,1e9,1e9},h[3]={-1e9,-1e9,-1e9};int m=0;
  for(int i=B-1;i>0;i--){m+=cn[i];for(int k=0;k<3;k++){l[k]=fminf(l[k],bl[i][k]);h[k]=fmaxf(h[k],bh[i][k]);}float x=h[0]-l[0],y=h[1]-l[1],z=h[2]-l[2];ra[i]=m?x*y+y*z+z*x:0;rc[i]=m;}
  for(int k=0;k<3;k++){l[k]=1e9;h[k]=-1e9;}m=0;
  for(int i=0;i<B-1;i++){m+=cn[i];for(int k=0;k<3;k++){l[k]=fminf(l[k],bl[i][k]);h[k]=fmaxf(h[k],bh[i][k]);}if(!m||!rc[i+1])continue;float x=h[0]-l[0],y=h[1]-l[1],z=h[2]-l[2];float co=(x*y+y*z+z*x)*m+ra[i+1]*rc[i+1];if(co<best){best=co;ba=a;bb=i;}}}
 int mid;if(ba<0)mid=s+c/2;else{float w=ch[ba]-cl[ba];int i=s,j=s+c-1;while(i<=j){int b=(int)((((float*)&C[O[i]])[ba]-cl[ba])/w*B*.9999f);if(b<=bb)i++;else{int t=O[i];O[i]=O[j];O[j]=t;j--;}}mid=i;if(mid==s||mid==s+c)mid=s+c/2;}
 int L=nN;nN+=2;n->l=L;n->r=L+1;n->c=0;build(L,s,mid-s);build(L+1,mid,s+c-mid);}
static inline float slab(const Node*n,__m128 o,__m128 inv,float tm){__m128 a=_mm_mul_ps(_mm_sub_ps(_mm_loadu_ps(n->lo),o),inv),b=_mm_mul_ps(_mm_sub_ps(_mm_loadu_ps(n->hi),o),inv);__m128 lo=_mm_min_ps(a,b),hi=_mm_max_ps(a,b);
 float l[4],h[4];_mm_storeu_ps(l,lo);_mm_storeu_ps(h,hi);float t0=fmaxf(fmaxf(l[0],l[1]),fmaxf(l[2],0)),t1=fminf(fminf(h[0],h[1]),fminf(h[2],tm));return t0<=t1?t0:1e30f;}
static int trace(V o,V d,float*tm,int any){float e=1e-9f;V dd=v3(fabsf(d.x)<e?e:d.x,fabsf(d.y)<e?e:d.y,fabsf(d.z)<e?e:d.z);__m128 O4=_mm_set_ps(0,o.z,o.y,o.x),I=_mm_set_ps(1,1/dd.z,1/dd.y,1/dd.x);int st[64],sp=0,cur=0,hit=-1;float t=*tm;
 for(;;){Node*n=&N[cur];if(n->c){for(int i=n->s;i<n->s+n->c;i++){Tri*q=&T[i];V p=cross(d,q->e2);float det=dot(q->e1,p);if(fabsf(det)<1e-14f)continue;float iv=1/det;V s=sub(o,q->a);float u=dot(s,p)*iv;if(u<0||u>1)continue;V r=cross(s,q->e1);float w=dot(d,r)*iv;if(w<0||u+w>1)continue;float tt=dot(q->e2,r)*iv;if(tt>1e-5f&&tt<t){t=tt;hit=i;if(any){*tm=t;return hit;}}}}
  else{float a=slab(&N[n->l],O4,I,t),b=slab(&N[n->r],O4,I,t);int l=n->l,r=n->r;if(a>b){float q=a;a=b;b=q;int k=l;l=r;r=k;}if(a<1e29f){if(b<1e29f)st[sp++]=r;cur=l;continue;}}
  if(!sp)break;cur=st[--sp];}
 *tm=t;return hit;}
typedef struct{unsigned long long s;}R;static inline float rnd(R*r){r->s=r->s*6364136223846793005ULL+1442695040888963407ULL;unsigned x=(unsigned)((r->s>>22^r->s)>>(22+(r->s>>61)));return (x>>8)*(1.f/16777216.f);}
static V MD;static const V MC={.62f,.80f,1.0f},SC={.40f,.62f,1.0f},FC={1.f,.545f,.20f};
static V hsv(int k){k%=4;return k==0?v3(.62f,.045f,.05f):k==1?v3(.80f,.42f,.07f):k==2?v3(.06f,.16f,.55f):v3(.10f,.38f,.16f);}
// must match glassTint() in the viewer
static V glass(float s,float y,float w,float h,int big){float a=fabsf(s),e=y<h?w*.5f-a:w-hypotf(a+w*.5f,y-h);if(e<0||y<0)return v3(0,0,0);e=fminf(e,y);
 if(big&&y>h-.10f){float r=hypotf(s,y-(h+w*.40f)),R=w*.185f;if(r<R){int k=(int)floorf((atan2f(s,y-(h+w*.40f))+3.14159f)/6.28318f*8);return r<R*.35f?hsv(1):(k&1?hsv(0):hsv(2));}return r<R+.10f?v3(.78f,.86f,.74f):hsv(2);}
 float cx=big?w*.25f:0,q=big?fabsf(s)-cx:s,ww=big?w*.5f:w;float ee=big?fminf(e,ww*.5f-fabsf(q)):e;if(ee<.115f)return hsv((int)floorf(y/.17f)+(int)(s>0)*2+400);
 float cy=h*.55f,r=hypotf(q,y-cy);if(r<.07f)return hsv(1);if(r<.155f)return hsv(((int)floorf((atan2f(q,y-cy)+3.14159f)/6.28318f*6)&1)?0:2);if(r<.18f)return hsv(1);
 return v3(.80f,.90f,.80f);}
static V through(V o,V d){for(int i=0;i<nW;i++){float*w=WN+7*i;float t,s;if(w[0]<.5f){if(d.z>-1e-4f)continue;t=(-8-w[5]-o.z)/d.z;s=o.x+d.x*t-w[1];}else{if(d.x>-1e-4f)continue;t=(-5-w[5]-o.x)/d.x;s=o.z+d.z*t-w[1];}if(t<0)continue;float y=o.y+d.y*t-w[2];if(fabsf(s)>w[3]*.5f||y<0||y>w[4]+w[3])continue;V g=glass(s,y,w[3],w[4],(int)w[6]);if(g.y>0)return g;}return v3(0,0,0);}
static void basis(V n,V*a,V*b){float s=n.z>=0?1:-1,q=-1/(s+n.z),c=n.x*n.y*q;*a=v3(1+s*n.x*n.x*q,s*c,-s*n.x);*b=v3(c,s+n.y*n.y*q,-n.y);}
static V moonray(V p,V n,R*r,V*dir){V a,b;basis(MD,&a,&b);float u=6.2832f*rnd(r),q=.010f*sqrtf(rnd(r));V d=nz(add(MD,add(mul(a,cosf(u)*q),mul(b,sinf(u)*q))));*dir=d;float c=dot(n,d);if(c<=0)return v3(0,0,0);V g=through(p,d);if(g.y<=0)return g;float t=1e9;if(trace(p,d,&t,1)>=0)return v3(0,0,0);return mul(had(MC,g),c);}
static float lightray(V p,V n,int i,R*r,V*dir){float*l=LG+4*i;V q=v3(l[0]+(rnd(r)-.5f)*.014f,l[1]+(rnd(r)-.5f)*.034f,l[2]+(rnd(r)-.5f)*.014f);V d=sub(q,p);float d2=dot(d,d),D=sqrtf(d2);d=mul(d,1/D);*dir=d;float c=dot(n,d);if(c<=0)return 0;float t=D-.012f;if(t>0&&trace(p,d,&t,1)>=0)return 0;return c*l[3]/(d2+.0006f);}
static void put(float*o,V c,V d){o[0]+=c.x;o[1]+=c.y;o[2]+=c.z;float l=lum(c);o[3]+=d.x*l;o[4]+=d.y*l;o[5]+=d.z*l;}
int main(int ac,char**av){int K=ac>1?atoi(av[1]):16;FILE*f=fopen("/tmp/wr/bake.in","rb");int h[6];if(fread(h,4,6,f)!=6)return 1;nT=h[0];nP=h[1];nX=h[2];nL=h[3];nW=h[4];S=h[5];
#define RD(p,n) p=malloc((size_t)(n)*4);if(fread(p,4,n,f)!=(size_t)(n))return 1
 RD(TV,nT*9);RD(TP,nT);RD(PT,nP*4);RD(TX,(size_t)nX*6);RD(TI,nX*2);RD(LG,nL*4);RD(WN,nW*7);fclose(f);
 MD=nz(v3(-.42f,.45f,-.79f));O=malloc(nT*4);C=malloc(nT*sizeof(V));for(int i=0;i<nT;i++){O[i]=i;float*t=TV+9*i;C[i]=v3((t[0]+t[3]+t[6])/3,(t[1]+t[4]+t[7])/3,(t[2]+t[5]+t[8])/3);}
 N=malloc(sizeof(Node)*nT*2);nN=1;build(0,0,nT);T=malloc(sizeof(Tri)*nT);for(int i=0;i<nT;i++){float*t=TV+9*O[i];V a=v3(t[0],t[1],t[2]);T[i].a=a;T[i].e1=sub(v3(t[3],t[4],t[5]),a);T[i].e2=sub(v3(t[6],t[7],t[8]),a);T[i].n=nz(cross(T[i].e1,T[i].e2));T[i].p=TP[O[i]];}
 fprintf(stderr,"bvh %d nodes\n",nN);size_t A=(size_t)S*S;float*D=calloc(A*12,4),*I=calloc(A*12,4);int*pid=malloc(A*4);memset(pid,-1,A*4);unsigned char*ok=calloc(A,1);double t0=omp_get_wtime();int done=0;
#pragma omp parallel for schedule(dynamic,2048)
 for(int x=0;x<nX;x++){float*q=TX+6*(size_t)x;V n=nz(v3(q[3],q[4],q[5])),p0=v3(q[0],q[1],q[2]),p=add(p0,mul(n,.0015f));size_t at=TI[2*x];pid[at]=TI[2*x+1];R r={x*7919ULL+12345};rnd(&r);rnd(&r);float*d=D+12*at,*in=I+12*at;float a[12]={0};
  int nm=0;for(int k=0;k<4;k++){V dr;V c=moonray(p,n,&r,&dr);put(a,c,dr);nm++;}if(a[0]>0){for(int k=0;k<20;k++){V dr;V c=moonray(p,n,&r,&dr);put(a,c,dr);nm++;}}for(int k=0;k<6;k++)d[k]=a[k]/nm;
  for(int i=0;i<nL;i++){float*l=LG+4*i;V e=sub(v3(l[0],l[1],l[2]),p);float w=l[3]/dot(e,e);if(dot(e,n)<=0)continue;int m=w>1.f?14:w>.15f?7:w>.03f?3:1;float b[6]={0};for(int k=0;k<m;k++){V dr;float c=lightray(p,n,i,&r,&dr);if(c>0)put(b,mul(FC,c),dr);}for(int k=0;k<6;k++)d[6+k]+=b[k]/m;}
  V ta,tb;basis(n,&ta,&tb);int back=0;
  for(int k=0;k<K;k++){float u=(k+rnd(&r))/K,ph=6.28318f*rnd(&r),s=sqrtf(u);V dir=nz(add(add(mul(ta,cosf(ph)*s),mul(tb,sinf(ph)*s)),mul(n,sqrtf(1-u)))),first=dir,o=p,th=v3(1,1,1);V M=v3(0,0,0),F=v3(0,0,0);
   for(int b=0;b<5;b++){float t=1e9;int hi=trace(o,dir,&t,0);if(hi<0){V g=through(o,dir);M=add(M,mul(had(th,had(g,SC)),.030f));break;}Tri*q=&T[hi];float*pt=PT+4*q->p;V nn=q->n;if(dot(nn,dir)>0){if(pt[3]<.5f){if(!b)back++;break;}nn=mul(nn,-1);}
    th=had(th,v3(pt[0],pt[1],pt[2]));V hp=add(add(o,mul(dir,t)),mul(nn,.0015f)),dr;M=add(M,had(th,mul(moonray(hp,nn,&r,&dr),.31831f)));
    float cw[64],W=0;for(int i=0;i<nL;i++){float*l=LG+4*i;V e=sub(v3(l[0],l[1],l[2]),hp);float d2=dot(e,e)+.0006f,c=dot(e,nn);W+=c>0?l[3]*c/(d2*sqrtf(d2)):0;cw[i]=W;}
    if(W>0){float z=rnd(&r)*W;int i=0;while(i<nL-1&&cw[i]<z)i++;float pr=(cw[i]-(i?cw[i-1]:0))/W;float c=lightray(hp,nn,i,&r,&dr);if(c>0&&pr>0)F=add(F,mul(had(th,FC),fminf(c/pr,40.f)*.31831f));}
    float pc=fmaxf(th.x,fmaxf(th.y,th.z));if(b>1){if(rnd(&r)>pc)break;th=mul(th,1/pc);}V a2,b2;basis(nn,&a2,&b2);float u2=rnd(&r),p2=6.28318f*rnd(&r),s2=sqrtf(u2);dir=nz(add(add(mul(a2,cosf(p2)*s2),mul(b2,sinf(p2)*s2)),mul(nn,sqrtf(1-u2))));o=hp;}
   put(in,mul(M,3.14159f/K),first);put(in+6,mul(F,3.14159f/K),first);}
  ok[at]=back<K*.3f;
  if((x&0x3ffff)==0){fprintf(stderr,"%.0f%% %.0fs\n",100.*x/nX,omp_get_wtime()-t0);}}
 fprintf(stderr,"traced %.0fs\n",omp_get_wtime()-t0);
 // smooth the indirect part inside each patch, then combine
 float*Q=calloc(A*12,4);int rad=K>=48?3:4;float sg=K>=48?1.7f:2.4f;
#pragma omp parallel for schedule(dynamic,8)
 for(int y=0;y<S;y++)for(int x=0;x<S;x++){size_t a=(size_t)y*S+x;if(pid[a]<0||!ok[a])continue;float w=0,s[12]={0};for(int j=-rad;j<=rad;j++)for(int i=-rad;i<=rad;i++){int X=x+i,Y=y+j;if(X<0||Y<0||X>=S||Y>=S)continue;size_t b=(size_t)Y*S+X;if(pid[b]!=pid[a]||!ok[b])continue;float g=expf(-(i*i+j*j)/(2*sg*sg));w+=g;for(int k=0;k<12;k++)s[k]+=g*I[b*12+k];}for(int k=0;k<12;k++)Q[a*12+k]=D[a*12+k]+s[k]/w;}
 for(int it=0;it<24;it++){unsigned char*o2=malloc(A);memcpy(o2,ok,A);
#pragma omp parallel for
  for(int y=0;y<S;y++)for(int x=0;x<S;x++){size_t a=(size_t)y*S+x;if(ok[a])continue;float w=0,s[12]={0};for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){int X=x+i,Y=y+j;if(X<0||Y<0||X>=S||Y>=S)continue;size_t b=(size_t)Y*S+X;if(!ok[b])continue;if(pid[a]>=0&&pid[b]>=0&&pid[b]!=pid[a])continue;if(pid[a]<0&&it>3)continue;w+=1;for(int k=0;k<12;k++)s[k]+=Q[b*12+k];}if(w>0){for(int k=0;k<12;k++)Q[a*12+k]=s[k]/w;o2[a]=1;}}
  memcpy(ok,o2,A);free(o2);}
 f=fopen("/tmp/wr/bake.out","wb");fwrite(Q,4,A*12,f);fclose(f);fprintf(stderr,"done %.0fs\n",omp_get_wtime()-t0);return 0;}
