# needs: opencv-python, numpy, and a clone of historical-basemaps next to this file
import json,re,cv2,numpy as np,os,sys
S='historical-basemaps/geojson/';O='borders/';os.makedirs(O,exist_ok=True)
Y=[-3000,-2000,-1500,-1000,-700,-500,-400,-323,-300,-200,-100,-1,100,200,300,400,500,600,700,800,900,1000,1100,1200,1279,1300,1400,1492,1530,1600,1650,1700,1715,1783,1800,1815,1880,1900,1914,1920,1930,1938,1945,1960,1994,2012]
FIX={'Burgandy':'Burgundy','Britany':'Brittany','Cimerians':'Cimmerians','Zhoa':'Zhou','Mascat':'Muscat','Mamluke Sultanate':'Mamluk Sultanate','Manchu Empire':'Qing Empire','Boethuk':'Beothuk','Peshemegs':'Pechenegs','Samis':'Sámi','Saami':'Sámi','Ainus':'Ainu','Dumonii':'Dumnonii','Bosporian Kingdom':'Bosporan Kingdom','Boihaenum':'Boiohaemum','Kingdom of David and Solomon':'Israel and Judah','Great Khanate':'Yuan / Great Khanate','Austria Hungary':'Austria-Hungary','Koguryo':'Goguryeo','Paekche':'Baekje','Plateau fichers and hunter gatherers':'Plateau fishers and hunter-gatherers','Hunters-gatherers':'Hunter-gatherers','Ur':'Sumer','Satavahanihara':'Satavahana'}
SOFT=re.compile(r'hunt|gather|farmer|nomad|pastoral|cultur|tribe|peoples|fishing|complex|focus|aborig|foragi|bantu|khoisan|austronesian|inuit|papuan|semites|dravidian|sámi|ainu|berber|finno|paleo|polynes|siberian|athabas|taino|innu|algonq|slavs|balts|copena|porter|miller|thule|dorset|māori|maori|tibetans|guanch|kurs|celt',re.I)
YF={-1000:{'Hittites':'Neo-Hittite states','state societies and Aramaean kingdoms':'Aramaean kingdoms'},-700:{'Hittites':'Neo-Hittite states','state societies and Aramaean kingdoms':'Aramaean kingdoms'},-1500:{'state societies and Aramaean kingdoms':'Canaanite city-states','Arameans':'Mitanni'},
-100:{'Mauryan Empire':'Shunga Empire and Indian kingdoms','Kushan Empire':'Yuezhi','Seleucid Kingdom':'Parthian Empire'},300:{'Parthian Empire':'Sasanian Empire'},500:{'Jin Empire':'Southern Qi','Toba Wei':'Northern Wei'},700:{'Sui Empire':'Tang Empire'},
1200:{'Mongol Empire':'Mongol tribes','Fatimid Caliphate':'Ayyubid Sultanate','Buwayhid Emirates':'Khwarazmian Empire'},1400:{'Yuan / Great Khanate':'Ming China and Northern Yuan'},1530:{'Tsardom of Muscovy':'Grand Duchy of Moscow'},1880:{'Kingdom of Brazil':'Empire of Brazil'},1914:{'Qing Empire':'Republic of China','Manchu Empire':'Republic of China'},1930:{'White Russia':'USSR'}}
W,H=4096,2048;SS=2
out={};al=set()
for y in Y:
    f=S+('world_bc%d'%-y if y<0 else 'world_%d'%y)+'.geojson'
    d=json.load(open(f));G={}
    for q in d['features']:
        p=q['properties'];n=(p.get('NAME') or '').strip()
        if not n or not q['geometry'] or n.lower()=='antarctica':continue
        n=FIX.get(n,n);s=(p.get('SUBJECTO') or n).strip();s=FIX.get(s,s)
        m0=YF.get(y,{});n=m0.get(n,n);s=m0.get(s,s)
        g=q['geometry'];ps=[g['coordinates']] if g['type']=='Polygon' else g['coordinates'] if g['type']=='MultiPolygon' else []
        G.setdefault(n,[s,[]])[1].extend(ps)
    A=np.zeros((H,W),np.uint8);items=[]
    masks=[]
    for n,(s,ps) in G.items():
        m=np.zeros((H*SS,W*SS),np.uint8)
        for poly in ps:
            t=np.zeros_like(m) if len(poly)>1 else None
            c=[np.round((np.array([[a[0],a[1]] for a in r],float)*[1,-1]+[180,90])*(W*SS/360)*16).astype(np.int32) for r in poly if len(r)>2]
            if not c:continue
            if t is None:cv2.fillPoly(m,c,255,shift=4)
            else:cv2.fillPoly(t,c,255,shift=4);m|=t
        m=cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA);a=int((m>127).sum())
        lat=np.cos(np.linspace(np.pi/2,-np.pi/2,H));km=float(((m>127).sum(1)*lat).sum())
        if km<12:continue
        masks.append((km,n,s,m))
    masks.sort(key=lambda t:-t[0]);masks=masks[:254]
    best=np.full((H,W),100,np.uint8)
    for i,(km,n,s,m) in enumerate(masks):
        w=(m>best) | ((m>127));A[w]=i+1;best=np.maximum(best,m)
        dt=cv2.distanceTransform(np.pad((m>127).astype(np.uint8),1),cv2.DIST_L2,3)[1:-1,1:-1]
        yy,xx=np.unravel_index(dt.argmax(),dt.shape)
        items.append([n,s if s!=n else 0,0 if SOFT.search(n) else 1,round((yy+.5)*-180/H+90,1),round((xx+.5)*360/W-180,1),round(km/4)])
    cv2.imwrite(O+f'{y}.png',A,[cv2.IMWRITE_PNG_COMPRESSION,9]);out[y]=items
json.dump({'years':Y,'p':out},open('borders.json','w'),ensure_ascii=False,separators=(',',':'))
for y in Y:print(y,len(out[y]),os.path.getsize(O+f'{y}.png')//1024,'k',[i[0] for i in out[y] if i[2]][:9])
