# Balance moon against candlelight and store the light atlas: lm.jpg (light) + ld.jpg (main direction of the light)
import numpy as np, sys
from PIL import Image
S=2048;KM=float(sys.argv[1]) if len(sys.argv)>1 else 7.2;KF=float(sys.argv[2]) if len(sys.argv)>2 else .68;M=12.
q=np.fromfile('/tmp/wr/bake.out',np.float32).reshape(S,S,12)*np.array([KM]*6+[KF,KF*1.08,KF*1.3,KF,KF,KF],np.float32);E=q[...,:3]+q[...,6:9];D=q[...,3:6]+q[...,9:12]
l=E@np.array([.3,.59,.11],np.float32);d=D/np.maximum(l,1e-7)[...,None];n=np.linalg.norm(d,axis=-1,keepdims=True);d=d/np.maximum(n,1)
r=np.random.default_rng(1);E=E/np.maximum(E.max(-1,keepdims=True)/M,1);e=np.clip(E/M,0,1)**(1/3)*255+r.random((S,S,1))
Image.fromarray(np.clip(e,0,255).astype(np.uint8)).save('../washroom/lm.jpg',quality=93,subsampling=0);Image.fromarray(np.clip(d*127.5+128,0,255).astype(np.uint8)).save('../washroom/ld.jpg',quality=88,subsampling=0)
u=l[l>0];print('median light %.4f  p90 %.3f  p99 %.2f'%(np.median(u),*np.percentile(u,[90,99])))
