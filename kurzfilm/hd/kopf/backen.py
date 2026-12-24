# Kopf-Bäcker (PS5-Look): MakeHuman-Grundnetz + Formen -> kopf_*.bin/json + Haut 4K. python3 -I backen.py katrin|moench
import json,sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, map_coordinates, distance_transform_edt
B='/tmp/claude-0/-home-user/03537cf4-5fb6-5db4-a733-a503eb869c18/scratchpad/mh/x/package/'; OUT='/home/user/Tik-Tok/kurzfilm/hd/kopf/'
who=sys.argv[1]; W=who=='katrin'
TZ=np.load(B.replace('x/package/','')+'pypi/x/makehuman/data/targets.npz',allow_pickle=False); names=[k[8:-6] for k in TZ.files if k.endswith('.index')]
MIR=None
def tg(n):
    global MIR
    if 'targets/'+n+'.vector' not in TZ.files:
        o=n.replace('/l-','/r-') if '/l-' in n else n.replace('/r-','/l-') if '/r-' in n else n.replace('-left-','-right-') if '-left-' in n else n.replace('-right-','-left-')
        if 'targets/'+o+'.vector' not in TZ.files: raise SystemExit('fehlt '+n)
        if MIR is None:
            from scipy.spatial import cKDTree
            dd,MIR=cKDTree(V0).query(V0*[-1,1,1]); print('Spiegelfehler',dd.max())
        return tg(o)[MIR]*[-1,1,1]
    d=np.zeros((19158,3)); d[TZ['targets/'+n+'.index']]=TZ['targets/'+n+'.vector']*1e-3; return d
m=json.load(open(B+'public/data/models/human_full_size.json')); V0=np.array(m['vertices'],float).reshape(-1,3); UV=np.array(m['uvs'][0]).reshape(-1,2); F=np.array(m['faces']).reshape(-1,10)
if len(sys.argv)>2:
    print([n for n in names if n.split('/')[0] in('head','eyes','nose','mouth','chin','cheek','forehead','eyebrows','neck')]); print([n for n in names if 'universal' in n and 'averagemuscle' in n and ('female-young' in n or '-male-old' in n)]); d=tg('expression/units/caucasian/mouth-open'); q=np.abs(d).max(1)>.01; print(q.sum(),V0[q].min(0),V0[q].max(0)); raise SystemExit
SHAPE=json.load(open('form.json'))[who]; V=V0.copy()
for n,w in SHAPE.items(): V=V+w*tg(n)
X='expression/units/caucasian/'; EX={k:sum(w*tg(X+n) for n,w in d.items()) for k,d in json.load(open('mimik.json')).items()}
mid=lambda i:V[np.unique(F[F[:,5]==i,1:5])].mean(0)
eyeR,eyeL=mid(6),mid(7); C=(eyeR+eyeL)/2; print('Augen',eyeR,eyeL)
# Rahmen: Augen bei y=.012 z=.0685 (m); Massstab dm->m
to=lambda P:(P-C)*0.1+np.array([0,.012,.0685])
Pm=to(V); body=F[F[:,5]==0]; q=Pm[body[:,1:5]]; ok=(q[:,:,1]>-.215).all(1)&(np.hypot(q[:,:,0],q[:,:,2]+.01)<.135).all(1)&((q[:,:,1]>-.13)|(np.hypot(q[:,:,0],q[:,:,2]+.02)<.085)).all(1); Q=body[ok][:,1:5]; Qt=body[ok][:,6:10]
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
def sub(P,Q,U,Qt):
    def cc(P,Q,smooth=True):
        n=len(P); f=P[Q].mean(1); e=np.stack([Q,np.roll(Q,-1,1)],2).reshape(-1,2); es=np.sort(e,1); u,inv,cnt=np.unique(es,axis=0,return_inverse=True,return_counts=True); inv=inv.ravel(); ep=P[u].mean(1); em=ep.copy()
        fi=np.repeat(np.arange(len(Q)),4)
        if smooth:
            s=np.zeros((len(u),P.shape[1])); np.add.at(s,inv,f[fi]); b=cnt==2; ep[b]=(P[u[b,0]]+P[u[b,1]]+s[b])/4
            nf=np.zeros(n); np.add.at(nf,Q.ravel(),1); Fm=np.zeros_like(P); np.add.at(Fm,Q.ravel(),np.repeat(f,4,0)); ne=np.zeros(n); Rm=np.zeros_like(P)
            for k in(0,1): np.add.at(ne,u[:,k],1); np.add.at(Rm,u[:,k],em)
            bv=np.zeros(n,bool); bv[u[cnt==1].ravel()]=1; bb=np.zeros_like(P); bn=np.zeros(n)
            for k in(0,1): np.add.at(bb,u[cnt==1][:,k],em[cnt==1]); np.add.at(bn,u[cnt==1][:,k],1)
            N=np.maximum(nf,1)[:,None]; NP=np.where(bv[:,None],P*.5+bb/np.maximum(bn,1)[:,None]*.5,(Fm/N+2*Rm/np.maximum(ne,1)[:,None]+(N-3)*P)/N)
        else: NP=P
        ei=inv.reshape(-1,4)+n; ff=np.arange(len(Q))+n+len(u); nq=np.stack([np.stack([Q[:,k],ei[:,k],ff,ei[:,(k-1)%4]],1) for k in range(4)],1).reshape(-1,4)
        return np.vstack([NP,ep,f]),nq
    a,b=cc(P,Q); c,d=cc(U,Qt,False); return a,b,c,d
def pack(ids):
    u,i=np.unique(ids,return_inverse=True); return u,i.reshape(ids.shape)
vi,Q=pack(Q); ti,Qt=pack(Qt); keys=list(EX); A=np.hstack([Pm[vi]]+[EX[k][vi]*0.1 for k in keys]); U=UV[ti]
for _ in range(2): A,Q,U,Qt=sub(A,Q,U,Qt)
P=A[:,:3]
if W:   # Hals schlank in den Kragen führen
    r=np.hypot(P[:,0],P[:,2]+.018); t=np.clip((-.105-P[:,1])/.05,0,1); mx=.075-.023*t; k=np.where((P[:,1]<-.105)&(r>mx),mx/r,1); k=1-(1-k)*np.clip((-.105-P[:,1])/.012,0,1); A[:,0]*=k; A[:,2]=(P[:,2]+.018)*k-.018
print('Flächen',len(Q))
# Hautkarte: Ausschnitt u .63-1, v .16-.86
u0,u1,v0,v1=.63,1.,.155,.865; TW,TH=2048,4096
P=A[:,:3]; tri=np.vstack([Q[:,[0,1,2]],Q[:,[0,2,3]]]); tt=np.vstack([Qt[:,[0,1,2]],Qt[:,[0,2,3]]]); tx=np.stack([(U[:,0]-u0)/(u1-u0)*TW,(1-(U[:,1]-v0)/(v1-v0))*TH],1)
h=2; pos=np.full((TH//h,TW//h,3),np.nan,np.float32); tq=tx/h
for a,b in zip(tri,tt):
    p=tq[b]; x0,y0=np.floor(p.min(0)).astype(int); x1,y1=np.ceil(p.max(0)).astype(int)+1; x0=max(x0,0);y0=max(y0,0);x1=min(x1,TW//h);y1=min(y1,TH//h)
    if x1<=x0 or y1<=y0: continue
    d=(p[1,0]-p[0,0])*(p[2,1]-p[0,1])-(p[2,0]-p[0,0])*(p[1,1]-p[0,1])
    if abs(d)<1e-9: continue
    X_,Y_=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5); w1=((X_-p[0,0])*(p[2,1]-p[0,1])-(p[2,0]-p[0,0])*(Y_-p[0,1]))/d; w2=((p[1,0]-p[0,0])*(Y_-p[0,1])-(X_-p[0,0])*(p[1,1]-p[0,1]))/d; k=(w1>=-.02)&(w2>=-.02)&(w1+w2<=1.02)
    pos[y0:y1,x0:x1][k]=(P[a[0]]*(1-w1-w2)[...,None]+P[a[1]]*w1[...,None]+P[a[2]]*w2[...,None])[k]
ix=distance_transform_edt(np.isnan(pos[...,0]),return_distances=False,return_indices=True); pos=pos[tuple(ix)]
rs=np.random.RandomState(7); sk=np.asarray(Image.open(B+'public/data/skins/'+('young_caucasian_female/textures/young_lightskinned_female_diffuse.png' if W else 'old_caucasian_male/textures/old_lightskinned_male_diffuse.png')).convert('RGB')).astype(np.float32)
yy,xx=np.mgrid[0:TH,0:TW].astype(np.float32); sy=(1-(v1-(yy+.5)/TH*(v1-v0)))*512-.5; sx=(u0+(xx+.5)/TW*(u1-u0))*512-.5
C3=np.stack([gf(map_coordinates(sk[...,k],[sy,sx],order=3,mode='nearest'),3) for k in range(3)],-1); del yy,xx,sy,sx
up=lambda a:np.asarray(Image.fromarray(a.astype(np.float32)).resize((TW,TH),Image.BICUBIC))
px_,py_,pz_=[up(pos[...,k]) for k in range(3)]; AX=np.abs(px_); g=lambda x,y,sx,sy:np.exp(-((px_-x)/sx)**2-((py_-y)/sy)**2)*(pz_>0); g2=lambda x,y,sx,sy:np.exp(-((AX-x)/sx)**2-((py_-y)/sy)**2)*(pz_>0)
def nz(s,seed):
    r=np.random.RandomState(seed); k=max(1,int(s/2)); a=gf(r.randn(TH//k+2,TW//k+2).astype(np.float32),s/k); a=np.asarray(Image.fromarray(a).resize((TW,TH),Image.BICUBIC)); return a/a.std()
gap=py_[...]*0; info=json.load(open('gesicht.json')) if 0 else None
lipR=(C3[...,0]-C3[...,1]); 
ey=.012; exx=abs(to(eyeL)[0]); mou=to(V[np.unique(F[F[:,5]==11,1:5])]).mean(0)[1]+.004; print('Mund y',mou,'Auge x',exx)
lipm=np.clip((gf(lipR,4)-(62 if W else 58))/22,0,1)*g(0,mou,.04,.022)**.5
# Brauen/Wimpernfarbe aus der Vorlage entfernen (werden als Haare gesetzt)
lum=C3.mean(-1); bm=g2(.03,ey+.0215,.026,.0085)**.6; low=np.stack([gf(C3[...,k],70) for k in range(3)],-1); C3=C3*(1-bm[...,None]*.75)+low*1.03*bm[...,None]*.75; del low
gray=C3.mean(-1,keepdims=True); C3=gray+(C3-gray)*(.92 if W else .5)
mot=nz(26,1)*.5+nz(9,2)*.35+nz(90,3)*.6; C3*=1+mot[...,None]*np.array([.012,.026,.028],np.float32); C3*=1+(nz(1.6,4)*.022)[...,None]
red=(g2(.043,ey-.036,.02,.02)*.5+g(0,ey-.034,.013,.012)*.55+g(0,mou-.03,.018,.012)*.25+g2(.078,ey-.02,.012,.04)*.4)*(1 if W else .5)*(1+.25*nz(14,5)); C3*=1-np.clip(red,0,1)[...,None]*np.array([.02,.2,.19],np.float32)
eyr=g2(exx,ey-.012,.019,.009)*.5+g2(exx,ey,.02,.011)*.3; C3*=1-eyr[...,None]*np.array([.16,.27,.2],np.float32)*(.25 if W else 2.1)
if W:
    kk=np.clip((AX-.0105)/.0395,0,1); bw=np.exp(-((py_-(ey+.0195+.0062*np.sin(kk*2.35)-.0022*kk))/(.0034*(1-kk*.7)))**2)*(AX>.009)*(AX<.049)*(pz_>.03); C3*=1-gf(bw,5)[...,None]*np.array([.42,.52,.58],np.float32)
    lm2=np.clip(lipm*1.3,0,1)[...,None]; C3*=1-lm2*np.array([.16,.42,.36],np.float32)
if W:   # Sommersprossen
    fm=np.clip(g2(.035,ey-.03,.03,.02)+g(0,ey-.02,.02,.02),0,1); fr=np.zeros((TH,TW),np.float32); n=5200; fr[rs.randint(0,TH,n),rs.randint(0,TW,n)]=rs.rand(n)**2; fr=gf(fr,3.4)*75; C3*=1-np.clip(fr*fm*.55,0,.4)[...,None]*np.array([.3,.55,.7],np.float32)
else: # Leichenblass, staubig
    C3=C3*np.array([.62,.63,.62],np.float32); C3*=1-np.clip(nz(40,8)*.5+.2,0,1)[...,None]*.35
dirt=np.clip(nz(60,11)*.55+nz(17,12)*.35-.75,0,1.4)*(.3 if W else .7)*(1-lipm)*(1-g2(exx,ey,.02,.012)); C3=C3*(1-dirt[...,None]*np.array([.5,.55,.58],np.float32))
# Relief
por=np.zeros((TH,TW),np.float32); n=330000; por[rs.randint(0,TH,n),rs.randint(0,TW,n)]=.5+.5*rs.rand(n); por=gf(por,1.7); por/=por.max()
cheek=np.clip(g2(.03,ey-.03,.028,.03)+g(0,ey-.03,.02,.03)+.45,0,1); fine=np.abs(nz(3.2,21))*-.5+nz(7,22)*.3; H=-por*1.35*cheek+fine*.11+nz(2,23)*.05
fold=0
for k in range(5 if not W else 3): fold=fold-np.exp(-((py_-(ey+.044+k*.0085+.0022*np.sin(px_*70+k*2)+.0009*nz(50,30+k)))/.0009)**2)*np.exp(-(px_/.045)**2)*(pz_>0)*(1.4 if not W else .3)
H=H+fold+(-np.abs(nz(5,41))*.9 if not W else 0)*g2(.05,ey-.003,.018,.016)
fur=np.abs(np.sin(px_*2600+nz(22,43)*1.5)); H=H*(1-lipm)+lipm*(-(1-fur)**2*.55+nz(4,44)*.12); H=np.clip((H-H.mean())*62+140,0,255)
ro=.56-.13*(g(0,ey+.04,.035,.02)+g(0,ey-.02,.012,.022)+.5*g2(.04,ey-.018,.02,.012))-.2*lipm-.12*g2(exx,ey-.006,.014,.006)+.05*nz(12,51)+por*.18+dirt*.3; ro=np.clip(ro,.2,.95)
Image.fromarray(np.clip(C3,0,255).astype(np.uint8)).save(OUT+who+'_c.jpg',quality=93)
Image.fromarray(np.stack([H,ro*255,lipm*255],-1).astype(np.uint8)).save(OUT+who+'_h.jpg',quality=94,subsampling=0)
Image.fromarray(np.clip(C3,0,255).astype(np.uint8)).resize((512,1024)).save(who+'.jpg')
# Netz ausgeben: Ecken pro (Punkt,uv), Normalen aus dem glatten Netz im Browser
def tris(P,Q):  # Normalen
    n=np.zeros_like(P); 
    for c in([0,1,2],[0,2,3]):
        a=P[Q[:,c]]; k=np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]); [np.add.at(n,Q[:,j],k) for j in c]
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
buf=[]; meta={'keys':keys,'parts':{}}; off=0
def put(name,arr,ty):
    global off; b=arr.astype(ty).tobytes(); b+=b'\0'*(-len(b)%4); buf.append(b); meta['parts'][name]=[off,int(arr.size),ty]; off+=len(b)
def mesh(name,A,Q,U,Qt,tf):
    pr=np.stack([Q.ravel(),Qt.ravel()],1); u,inv=np.unique(pr,axis=0,return_inverse=True); inv=inv.reshape(-1,4); P=A[:,:3]; N=tris(P,Q); vi=u[:,0]; put(name+'_p',P[vi],'<f4'); put(name+'_n',N[vi],'<f4'); put(name+'_u',tf(U[u[:,1]]),'<f4'); put(name+'_i',np.vstack([inv[:,[0,1,2]],inv[:,[0,2,3]]]),'<u4')
    for k,key in enumerate(keys): D=A[:,3+3*k:6+3*k]; put(f'{name}_m{k}',D[vi],'<f4'); put(f'{name}_q{k}',(tris(P+D,Q)-N)[vi],'<f4')
mesh('haut',A,Q,U,Qt,lambda u:np.stack([(u[:,0]-u0)/(u1-u0),(u[:,1]-v0)/(v1-v0)],1))
def proxy(name,f):
    p=json.load(open(B+'public/data/proxies/'+f)); r=np.array(p['ref_vIdxs']); w=np.array(p['weights']); o=np.array(p['offsets']); fit=lambda Z:(Z[r]*w[...,None]).sum(1)
    A=np.hstack([to(fit(V)+o)]+[fit(EX[k])*.1 for k in keys]); f=np.array(p['faces']).reshape(-1,10); mesh(name,A,f[:,1:5],np.array(p['uvs'][0]).reshape(-1,2),f[:,6:10],lambda u:u)
if W: proxy('wimpern','eyelashes/Eyelashes01/Eyelashes01.json')
proxy('zaehne','teeth/Teeth_Base/Teeth_Base.json')
e=Pm[np.unique(F[F[:,5]==7,1:5])]; meta['auge']=[float(x) for x in (e.min(0)+e.max(0))/2]+[float((e[:,1].max()-e[:,1].min())/2)]; meta['mund']=float(mou); print(meta['auge'])
# Kugelkarte des Kopfes (Radius je Richtung) für Haare
P=A[:,:3]; c=np.array([0,.03,-.012]); d=P-c; r=np.linalg.norm(d,axis=1); az=np.arctan2(d[:,0],d[:,2]); po=np.arccos(np.clip(d[:,1]/r,-1,1)); from scipy.interpolate import griddata
gx,gy=np.meshgrid(np.linspace(-np.pi,np.pi,129),np.linspace(0,np.pi,65)); az3=np.concatenate([az-2*np.pi,az,az+2*np.pi]); G=griddata((az3,np.tile(po,3)),np.tile(r,3),(gx,gy),method='linear'); Gn=griddata((az3,np.tile(po,3)),np.tile(r,3),(gx,gy),method='nearest'); G=np.where(np.isnan(G),Gn,G); G=gf(G,.8); put('radius',G,'<f4'); meta['mitte']=c.tolist()
print('Kopf',P.min(0),P.max(0))
open(OUT+who+'.bin','wb').write(b''.join(buf)); json.dump(meta,open(OUT+who+'.json','w')); print(off)
