/* The ear: turns a slice of sound into a note or a chord. No page or audio objects here, so it can be tested on its own. */
export const NN=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'],OPEN=[40,45,50,55,59,64];
const LO=74,HI=1400;
/* one note: how well does the sound match itself when shifted by one wave? */
export function pitch(b,sr,out={}){const mx=Math.min(Math.floor(sr/LO),b.length>>1),mn=Math.max(2,Math.floor(sr/HI)),W=b.length-mx-1,d=pitch.d&&pitch.d.length>mx+1?pitch.d:(pitch.d=new Float32Array(mx+2));let e1=0,e2=0,best=0;
  for(let i=0;i<W;i++){e1+=b[i]*b[i];const v=b[i+mn-1];e2+=v*v}if(e1<1e-7)return out.clear=0,0;
  for(let l=mn;l<=mx;l++){const a=b[l-1],c=b[l+W-1];e2+=c*c-a*a;let s=0;for(let i=0;i<W;i+=2)s+=b[i]*b[i+l];d[l]=4*s/(e1+e2+1e-12);if(d[l]>best)best=d[l]}
  out.clear=best;if(best<.5)return 0;let l=mn;while(l<mx&&d[l]>0)l++; // skip the slope around zero shift
  for(;l<mx;l++)if(d[l]>best*.90&&d[l]>=d[l-1]&&d[l]>d[l+1]){const p=d[l-1],q=d[l],r=d[l+1],k=(p-r)/(2*(p-2*q+r)||1);return sr/(l+k)}return 0}
/* several notes: energy per pitch class from a spectrum in dB, matched against chord patterns */
const KIND=[['',[0,4,7]],['m',[0,3,7]],['5',[0,7]],['7',[0,4,7,10]],['m7',[0,3,7,10]],['sus4',[0,5,7]]];
export function chord(db,sr,size){const ch=new Float32Array(12),bin=sr/size;let top=-200;const a=Math.ceil(75/bin),z=Math.floor(1300/bin);for(let i=a;i<z;i++)if(db[i]>top)top=db[i];if(top<-85)return null;
  const pk=[];for(let i=a;i<z;i++)if(db[i]>top-34&&db[i]>db[i-1]&&db[i]>=db[i+1]){const p=db[i-1],q=db[i],r=db[i+1],k=(p-r)/(2*(p-2*q+r)||1),f=(i+k)*bin,m=69+12*Math.log2(f/440),near=Math.round(m);if(Math.abs(m-near)>.42)continue;pk.push([m,10**((q-top)/55)])}
  if(pk.length<3)return null;for(const[m,w]of pk){let u=w;for(const[h,q]of[[12,.7],[19.02,0.75],[24,.8],[27.86,0.7],[31.02,.8],[33.69,.75]])if(pk.some(([n,v])=>Math.abs(m-h-n)<.35&&v>w*.5))u*=q;ch[((Math.round(m)%12)+12)%12]+=u} // overtones of a stronger lower note count less
  const mxv=Math.max(...ch);if(!mxv)return null;for(let i=0;i<12;i++)ch[i]/=mxv;const low=((Math.round(pk[0][0])%12)+12)%12;let best=null;
  for(let r=0;r<12;r++)for(const[n,t]of KIND){let on=0,off=0,min=1;for(let i=0;i<12;i++)if(t.includes(i)){const v=ch[(r+i)%12];on+=v;min=Math.min(min,v)}else off+=ch[(r+i)%12];const third=Math.max(ch[(r+3)%12],ch[(r+4)%12]);const s=on/t.length-off*0.3+min*0.7+(low===r?0.3:0)-(t.length===4?-0.02:0)-(n==='5'?0.1+third*0.3:0)-(n==='sus4'?.08:0);if(!best||s>best.score)best={root:r,kind:n,score:s,min,tones:t}}
  return best&&best.score>.62&&best.min>.16?best:null}
/* where a hand would hold it, low string first; -1 = not played */
const SH={C:[-1,3,2,0,1,0],D:[-1,-1,0,2,3,2],E:[0,2,2,1,0,0],G:[3,2,0,0,0,3],A:[-1,0,2,2,2,0],Am:[-1,0,2,2,1,0],Dm:[-1,-1,0,2,3,1],Em:[0,2,2,0,0,0],E7:[0,2,0,1,0,0],A7:[-1,0,2,0,2,0],D7:[-1,-1,0,2,1,2],G7:[3,2,0,0,0,1],C7:[-1,3,2,3,1,0],B7:[-1,2,1,2,0,2],Am7:[-1,0,2,0,1,0],Em7:[0,2,0,0,0,0],Dm7:[-1,-1,0,2,1,1],Asus4:[-1,0,2,2,3,0],Dsus4:[-1,-1,0,2,3,3],Esus4:[0,2,2,2,0,0]};
const EB={'':[0,2,2,1,0,0],m:[0,2,2,0,0,0],7:[0,2,0,1,0,0],m7:[0,2,0,0,0,0],sus4:[0,2,2,2,0,0],5:[0,2,2,-1,-1,-1]},AB={'':[-1,0,2,2,2,0],m:[-1,0,2,2,1,0],7:[-1,0,2,0,2,0],m7:[-1,0,2,0,1,0],sus4:[-1,0,2,2,3,0],5:[-1,0,2,2,-1,-1]};
export function shape(root,kind,hand=-1){const k=NN[root]+kind;if(hand<4&&SH[k])return SH[k];const e=(root-4+12)%12,a=(root-9+12)%12,pick=hand<0?e<=a:Math.abs(e-hand)<=Math.abs(a-hand);return(pick?EB:AB)[kind].map(f=>f<0?-1:f+(pick?e:a))}
/* the same note lives in several places: take the one nearest to the hand */
export function place(m,hand,fixed=-1,last=-1){let best=null;for(let s=0;s<6;s++){const f=m-OPEN[s];if(f<0||f>22)continue;const h=fixed>=0?fixed:hand;let c=f===0?(h<4?0:2.4+h*.12):Math.abs(f-(h+1.5))+(f<h?1.2:0)+(f>h+4?1.8:0);if(fixed<0)c+=f*.10;if(last>=0)c+=Math.abs(s-last)*.12;if(!best||c<best.c)best={s,f,c}}return best}
/* the answer: your rhythm, turned around, on the scale your notes suggest */
const SC=[['minor',[0,3,5,7,10]],['major',[0,2,4,7,9]]];
export function reply(ph,rand=Math.random){const w=new Float32Array(12);ph.forEach((n,i)=>w[n.m%12]+=.4+Math.min(n.d,1)+(i===ph.length-1?1.2:0)+(i?0:.5));let b=null;for(let r=0;r<12;r++)for(const[n,t]of SC){let s=0;for(let i=0;i<12;i++)s+=w[(r+i)%12]*(t.includes(i)?1:-1.1);s+=w[r]*.9;if(!b||s>b.s)b={s,r,t,n}}
  const mid=ph.reduce((a,n)=>a+n.m,0)/ph.length,L=[];for(let m=43;m<=81;m++)if(b.t.includes((m-b.r+120)%12))L.push(m);const at=m=>L.reduce((k,v,i)=>Math.abs(v-m)<Math.abs(L[k]-m)?i:k,0),src=ph.slice(-10),o=[];let t=0,k=at(src[src.length-1].m);const up=mid<62?1:-1;
  src.forEach((n,i)=>{const gap=i<src.length-1?Math.max(.12,Math.min(.9,src[i+1].t-n.t)):.7,step=i?Math.max(-3,Math.min(3,at(src[i-1].m)-at(n.m))):up;k=Math.max(at(mid-9),Math.min(at(mid+11),k+(step||(rand()<.5?1:-1))));let m=L[k];if(i===src.length-1){const c=L.filter(v=>v%12===b.r);m=c.reduce((p,v)=>Math.abs(v-L[k])<Math.abs(p-L[k])?v:p,c[0])}
    if(gap>.42&&i<src.length-1&&rand()<.45){const g2=gap/2;o.push({m,t,d:g2*.95});k=Math.max(0,Math.min(L.length-1,k+(rand()<.5?1:-1)));o.push({m:L[k],t:t+g2,d:g2*.95})}else o.push({m,t,d:i===src.length-1?1.5:gap*.95});t+=gap});return{notes:o,key:NN[b.r]+(b.n==='minor'?' minor':' major'),len:t+.8}}
/* a plucked string, computed sample by sample */
export function pluck(sr,f,len,bright=.5,rand=Math.random){const n=Math.floor(sr*len),y=new Float32Array(n),P=sr/f-.5,N=Math.floor(P),fr=P-N,z=new Float32Array(N+2);for(let i=0;i<z.length;i++)z[i]=rand()*2-1;for(let k=0;k<(1-bright)*6;k++)for(let i=1;i<z.length;i++)z[i]=z[i]*.55+z[i-1]*.45;const pk=Math.max(2,Math.round(N*.13));for(let i=z.length-1;i>=pk;i--)z[i]-=z[i-pk]*.8;
  const M=z.length;let p=0,l=0;const loss=Math.pow(.001,1/(f*(len*.95)));for(let i=0;i<n;i++){const a=z[(p-N+M*2)%M],b=z[(p-N-1+M*2)%M],x=a*(1-fr)+b*fr;const v=(x*.5+l*.5)*loss;l=x;y[i]=i<M?z[i%M]*.0+x:x;z[p]=v;p=(p+1)%M}let mx=1e-6;for(const v of y)mx=Math.max(mx,Math.abs(v));const rel=Math.floor(sr*.03);for(let i=0;i<n;i++)y[i]=y[i]/mx*Math.min(1,(n-i)/rel);return y}
