# PS2-Figurensatz: python3 -I backen2.py  -> hd/ps2/{frau,mann,altfrau,altmann,kind}.bin/json/jpg, haar_*.png, hand
import json,sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, map_coordinates, distance_transform_edt
from scipy.spatial import cKDTree
B='/tmp/claude-0/-home-user/03537cf4-5fb6-5db4-a733-a503eb869c18/scratchpad/mh/x/package/public/data/'; OUT='/home/user/Tik-Tok/kurzfilm/hd/ps2/'
TZP='/tmp/claude-0/-home-user/03537cf4-5fb6-5db4-a733-a503eb869c18/scratchpad/mh/pypi/x/makehuman/data/targets.npz'
TZ=np.load(TZP,allow_pickle=False)
def tg(n): d=np.zeros((19158,3)); d[TZ['targets/'+n+'.index']]=TZ['targets/'+n+'.vector']*1e-3; return d
m=json.load(open(B+'models/human_full_size.json')); V0=np.array(m['vertices'],float).reshape(-1,3); UV=np.array(m['uvs'][0]).reshape(-1,2); F=np.array(m['faces']).reshape(-1,10)
lr=lambda n,w:{n.replace('*','left'):w,n.replace('*','right'):w}
MIM={"angst":{**lr("eyebrows-*-inner-up",.9),**lr("eyebrows-*-up",.35),**lr("eye-*-opened-up",.7),"mouth-open":.16,"mouth-retraction":.18,"neck-platysma":.2},"mund":{"mouth-open":.75},"laecheln":{"mouth-corner-puller":.9,**lr("eye-*-slit",.15)},"grinsen":{"mouth-corner-puller":1.35,"mouth-retraction":.35,"mouth-open":.16,"mouth-upward-retraction":.35,**lr("eye-*-opened-up",.7),**lr("eyebrows-*-down",.35)},"zu":lr("eye-*-closure",1)}
X='expression/units/caucasian/'; EX={k:sum(w*tg(X+n) for n,w in d.items()) for k,d in MIM.items()}
mac=lambda g,a,w='averageweight':{f"macrodetails/caucasian-{g}-{a}":1,f"macrodetails/universal-{g}-{a}-averagemuscle-{w}":1}
WHO={'frau':({**mac('female','young'),"head/head-oval":.3,"cheek/l-cheek-bones-incr":.2,"cheek/r-cheek-bones-incr":.2,"asym/asym-cheek-1-l":.2},'young_caucasian_female/textures/young_lightskinned_female_diffuse.png'),
'mann':({**mac('male','young'),"head/head-rectangular":.25,"chin/chin-width-incr":.2,"asym/asym-cheek-1-l":.25},'young_caucasian_male/textures/young_lightskinned_male_diffuse2.png'),
'altfrau':({**mac('female','old'),"head/head-age-incr":.5},'old_caucasian_female/textures/old_lightskinned_female_diffuse.png'),
'altmann':({**mac('male','old'),"head/head-age-incr":.5,"nose/nose-hump-incr":.3},'old_caucasian_male/textures/old_lightskinned_male_diffuse.png'),
'kind':({**mac('female','child')},'young_caucasian_female/textures/young_lightskinned_female_diffuse2.png')}
HAIR={'lang':'long01','bob':'bob02','zopf':'ponytail01','flecht':'Braid01','kurz':'short02','seite':'short03','glatt':'short04'}
u0,u1,v0,v1=.63,1.,.155,.865; TW,TH=512,1024; SS=2; TW*=SS; TH*=SS
def tris(P,Q):
    n=np.zeros_like(P)
    for c in([0,1,2],[0,2,3]):
        a=P[Q[:,c]]; k=np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]); [np.add.at(n,Q[:,j],k) for j in c]
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
class Pack:
    def __init__(s,keys): s.buf=[]; s.off=0; s.meta={'keys':keys,'parts':{}}; s.keys=keys
    def put(s,n,a,t='<f4'): b=a.astype(t).tobytes(); b+=b'\0'*(-len(b)%4); s.meta['parts'][n]=[s.off,int(a.size),t]; s.buf.append(b); s.off+=len(b)
    def mesh(s,name,A,Q,U,Qt,morph=True,N0=None):
        pr=np.stack([Q.ravel(),Qt.ravel()],1); u,inv=np.unique(pr,axis=0,return_inverse=True); inv=inv.reshape(-1,4); P=A[:,:3]; N=tris(P,Q) if N0 is None else N0; vi=u[:,0]
        s.put(name+'_p',P[vi]); s.put(name+'_n',N[vi]); s.put(name+'_u',U[u[:,1]]); T=np.vstack([inv[:,[0,1,2]],inv[:,[0,2,3]]]); T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]; s.put(name+'_i',T,'<u4')
        if morph:
            for k in range(len(s.keys)): D=A[:,3+3*k:6+3*k]; s.put(f'{name}_m{k}',D[vi]); s.put(f'{name}_q{k}',(tris(P+D,Q)-N)[vi])
    def save(s,n): open(OUT+n+'.bin','wb').write(b''.join(s.buf)); json.dump(s.meta,open(OUT+n+'.json','w'))
def prox(f): return json.load(open(B+'proxies/'+f))
def packi(i): u,j=np.unique(i,return_inverse=True); return u,j.reshape(i.shape)
def mach(who):
    global TZ; TZ=np.load(TZP,allow_pickle=False)  # eigene Datei je Prozess
    shape,skn=WHO[who]; W=who in('frau','altfrau','kind'); alt=who.startswith('alt'); V=V0.copy()
    for n,w in shape.items(): V=V+w*tg(n)
    mid=lambda i:V[np.unique(F[F[:,5]==i,1:5])].mean(0); C=(mid(6)+mid(7))/2; sc=.1*(1.28 if who=='kind' else 1)
    if who=='kind': sc=.1*(.232/((V[np.unique(F[F[:,5]==0,1:5])][:,1].max()-V[5273,1] if 0 else 2.0)*.1)) if 0 else .1*1.12
    to=lambda P:(P-C)*sc+np.array([0,.012,.0685]); Pm=to(V); body=F[F[:,5]==0]; q=Pm[body[:,1:5]]
    ok=(q[:,:,1]>-.215).all(1)&(np.hypot(q[:,:,0],q[:,:,2]+.01)<.14).all(1)&((q[:,:,1]>-.13)|(np.hypot(q[:,:,0],q[:,:,2]+.02)<.088)).all(1); Qh=body[ok][:,1:5]; Qt=body[ok][:,6:10]
    vi,Q=packi(Qh); ti,Qt=packi(Qt); keys=list(EX); P=Pm[vi]; U=UV[ti]
    r=np.hypot(P[:,0],P[:,2]+.018); t=np.clip((-.105-P[:,1])/.05,0,1); mx=(.075 if W else .08)-.022*t; k=np.where((P[:,1]<-.105)&(r>mx),mx/r,1); k=1-(1-k)*np.clip((-.105-P[:,1])/.012,0,1); P=P.copy(); P[:,0]*=k; P[:,2]=(P[:,2]+.018)*k-.018
    D={k:EX[k][vi]*sc for k in keys}
    # Gesicht ohne Gesicht: stark geglättet
    nb=[set() for _ in P]; [ (nb[a].add(b),nb[b].add(a)) for f in Q for a,b in zip(f,np.roll(f,-1))]; ey=.012; mou=to(V[np.unique(F[F[:,5]==11,1:5])]).mean(0)[1]+.004; exx=abs(to(mid(7))[0])
    G=P+D['zu']; w=np.clip((P[:,2]-.035)/.02,0,1)*np.clip((P[:,1]+.105)/.02,0,1)*np.clip((.07-P[:,1])/.02,0,1); idx=[np.array(list(x)) for x in nb]
    for _ in range(160): G=G*(1-w[:,None])+w[:,None]*np.array([G[i].mean(0) for i in idx])
    D['glatt']=G-P; keys=keys+['glatt']; pk=Pack(keys); A=np.hstack([P]+[D[k] for k in keys]); tf=lambda u:np.stack([(u[:,0]-u0)/(u1-u0),(u[:,1]-v0)/(v1-v0)],1); pk.mesh('haut',A,Q,tf(U),Qt)
    # Kopfhaut-Kappe
    N=tris(P,Q); cap=lambda p:(p[:,1]>.055)|((p[:,2]<.03)&(p[:,1]>-.01))|((p[:,2]<-.02)&(p[:,1]>-.075)); kq=cap(P)[Q].any(1); tree=None; Ac=A.copy(); Ac[:,:3]=P+N*.0022; Ac[:,3:]=0; 
    ear=(np.abs(P[:,0])>.066)&(np.abs(P[:,2])<.03)&(P[:,1]<.035); kq&=~ear[Q].any(1); pk.mesh('kappe',Ac,Q[kq],tf(U),Qt[kq],False)
    def proxy(name,f,morph,d=0):
        p=prox(f); r=np.array(p['ref_vIdxs']); w=np.array(p['weights']); o=np.array(p['offsets']); fit=lambda Z:(Z[r]*w[...,None]).sum(1); Z=to(fit(V)+o); f=np.array(p['faces']).reshape(-1,10)
        A=np.hstack([Z]+[fit(EX[k])*sc if k in EX else fit(EX['zu'])*sc for k in keys]) if morph else Z
        N=None
        if not morph and d==0:  # Haar: weiche Normalen vom Kopf weg
            N=tris(Z,f[:,1:5]); o2=Z-np.array([0,.02,-.02]); o2/=np.linalg.norm(o2,axis=1,keepdims=True); s=np.sign((N*o2).sum(1,keepdims=True)); N=N*np.where(s==0,1,s)*.5+o2*.8; N/=np.linalg.norm(N,axis=1,keepdims=True)
        pk.mesh(name,A,f[:,1:5],np.array(p['uvs'][0]).reshape(-1,2),f[:,6:10],morph,N)
    proxy('wimpern','eyelashes/Eyelashes01/Eyelashes01.json',True); proxy('zaehne','teeth/Teeth_Base/Teeth_Base.json',True)
    for h,f in HAIR.items():
        if (h in('lang','bob','zopf','flecht')) and not W and h!='lang': continue
        proxy('h_'+h,f'hair/{f}/{f}.json',False)
    e=Pm[np.unique(F[F[:,5]==7,1:5])]; pk.meta['auge']=[float(x) for x in (e.min(0)+e.max(0))/2]+[float((e[:,1].max()-e[:,1].min())/2)]; pk.meta['mund']=float(mou); pk.save(who); print(who,'Mund',round(mou,4),'Kopf',P.min(0).round(3),P.max(0).round(3),pk.off)
    # Haut
    pos=np.full((TH//2,TW//2,3),np.nan,np.float32); tri=np.vstack([Q[:,[0,1,2]],Q[:,[0,2,3]]]); tt=np.vstack([Qt[:,[0,1,2]],Qt[:,[0,2,3]]]); tq=np.stack([(U[:,0]-u0)/(u1-u0)*TW/2,(1-(U[:,1]-v0)/(v1-v0))*TH/2],1)
    for a,b in zip(tri,tt):
        p=tq[b]; x0,y0=np.maximum(np.floor(p.min(0)).astype(int),0); x1,y1=np.ceil(p.max(0)).astype(int)+1; x1=min(x1,TW//2);y1=min(y1,TH//2)
        if x1<=x0 or y1<=y0: continue
        d=(p[1,0]-p[0,0])*(p[2,1]-p[0,1])-(p[2,0]-p[0,0])*(p[1,1]-p[0,1])
        if abs(d)<1e-9: continue
        X_,Y_=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5); w1=((X_-p[0,0])*(p[2,1]-p[0,1])-(p[2,0]-p[0,0])*(Y_-p[0,1]))/d; w2=((p[1,0]-p[0,0])*(Y_-p[0,1])-(X_-p[0,0])*(p[1,1]-p[0,1]))/d; kk=(w1>=-.05)&(w2>=-.05)&(w1+w2<=1.05); pos[y0:y1,x0:x1][kk]=(P[a[0]]*(1-w1-w2)[...,None]+P[a[1]]*w1[...,None]+P[a[2]]*w2[...,None])[kk]
    ix=distance_transform_edt(np.isnan(pos[...,0]),return_distances=False,return_indices=True); pos=pos[tuple(ix)]; up=lambda a:np.asarray(Image.fromarray(a.astype(np.float32)).resize((TW,TH),Image.BICUBIC)); px,py,pz=[up(pos[...,k]) for k in range(3)]; AX=np.abs(px)
    sk=np.asarray(Image.open(B+'skins/'+skn).convert('RGB')).astype(np.float32); yy,xx=np.mgrid[0:TH,0:TW]; sy=(1-(v1-(yy+.5)/TH*(v1-v0)))*512-.5; sx=(u0+(xx+.5)/TW*(u1-u0))*512-.5; C3=np.stack([map_coordinates(sk[...,k],[sy,sx],order=3,mode='nearest') for k in range(3)],-1); C3=np.stack([gf(C3[...,k],1.2) for k in range(3)],-1)
    g=lambda x,y,sx,sy:np.exp(-((px-x)/sx)**2-((py-y)/sy)**2)*(pz>0); g2=lambda x,y,sx,sy:np.exp(-((AX-x)/sx)**2-((py-y)/sy)**2)*(pz>0); rs=np.random.RandomState(3)
    def nz(s,seed): a=gf(np.random.RandomState(seed).randn(TH,TW).astype(np.float32),s); return a/a.std()
    face=(pz>.03)&(py>-.09)&(py<.05); 
    # Kopfhaut-Ton durch Hautton ersetzen (Haar kommt als Kappe)
    skc=C3[(g2(.04,ey-.04,.02,.02)>.5)].mean(0); lum=C3.mean(-1); sc_=np.clip((py-.045)/.02,0,1)*(pz>-.2)+np.clip((.012-pz)/.02,0,1)*np.clip((py+.09)/.02,0,1); earm=np.exp(-((py-.0)/.032)**4)*(AX>.066)*(np.abs(pz)<.035); sc_=np.clip(sc_,0,1)*(1-earm); C3=C3*(1-sc_[...,None])+skc*sc_[...,None]
    lipR=gf(C3[...,0]-C3[...,1],2); lipm=np.clip((lipR-np.percentile(lipR[face],80))/18,0,1)*g(0,mou,.034,.017)**.6
    C3=C3/skc*205.  # neutraler Grundton, Hautfarbe kommt aus dem Film
    lm=lipm[...,None]; C3=C3*(1-lm*np.array([.12,.34,.3] if W else [.12,.26,.24]))
    C3*=1+(nz(9,1)*.35+nz(3,2)*.4+nz(1,4)*.35)[...,None]*np.array([.012,.02,.022])
    red=g2(.043,ey-.036,.02,.02)*.45+g(0,ey-.034,.012,.011)*.4+g2(.078,ey-.02,.012,.04)*.3; C3*=1-(red*(1 if W else .7))[...,None]*np.array([.02,.16,.15])
    C3*=1-(g2(exx,ey-.013,.018,.008)*(.45 if alt else .16)+g2(exx,ey+.006,.021,.011)*.22)[...,None]*np.array([.7,1,.95])
    for s in(1,): C3*=1-(g2(.0125,ey-.03,.006,.007)*.12+g2(.021,ey-.045,.004,.013)*(.25 if alt else .08))[...,None]
    if alt:
        ln=0
        for k in range(4): ln=ln+np.exp(-((py-(ey+.042+k*.0085+.002*np.sin(px*70+k*2)))/.0009)**2)*np.exp(-(px/.045)**2)*(pz>0)*.3
        cr=np.clip(1-np.abs(nz(4,41))*3,0,1)*g2(.05,ey-.004,.015,.014)*.35; C3*=1-(ln+cr)[...,None]
    kk=np.clip((AX-.0105)/.0395,0,1); yb=ey+(.0195 if W else .0165)+.0062*np.sin(kk*2.35)-.0022*kk; hw=(.0027 if W else .0036)*(1-kk*.65); bw=np.exp(-((py-yb)/hw)**2)*(AX>.0095)*(AX<.05)*(pz>.03); st=.62+.38*np.clip(nz(1.1,9),-1,1); bcol=np.array([150,148,146.]) if alt else np.array([62,46,38.]); a=np.clip(bw*st*1.15,0,.9)[...,None]*(.75 if W else .9); C3=C3*(1-a)+bcol*a
    if not W:
        be=np.clip((np.clip((AX-.03)/.02,0,1)*np.clip((-.005-py)/.03,0,1)+np.clip((mou-.012-py)/.01,0,1)*(AX<.045)+g(0,mou+.013,.024,.006))*(pz>-.01)*np.clip((py+.12)/.02,0,1),0,1)*(1-g(0,mou,.024,.007)); C3*=1-(be*(.13+.05*np.clip(nz(.8,12),-1.5,1.5)))[...,None]*np.array([1,.96,.9])
        bart=np.clip(be*(.8+.35*nz(1.2,13)),0,1); Image.fromarray((bart*255).astype(np.uint8)).resize((TW//SS,TH//SS),Image.LANCZOS).save(OUT+who+'_bart.png')
    Image.fromarray(np.clip(C3,0,255).astype(np.uint8)).resize((TW//SS,TH//SS),Image.LANCZOS).save(OUT+who+'.jpg',quality=93)
    # Haaransatz der Kappe
    fr=.0715-.012*(AX/.05)**2*0+.0022*nz(2.5,21); hl=np.where(AX<.05,fr,fr-(AX-.05)*2.3); front=np.clip((py-hl)/.004,0,1); side=np.clip((.006-pz+.0025*nz(2.5,22))/.004,0,1)*np.clip((py+.062+.003*nz(2.5,23))/.004,0,1); al=np.clip(np.maximum(front,side),0,1)*(1-earm); st=150+nz(1.0,24)*26; Image.fromarray(np.stack([st,st,st,al*255],-1).clip(0,255).astype(np.uint8)).resize((TW//SS,TH//SS),Image.LANCZOS).save(OUT+who+'_kappe.png')
from concurrent.futures import ProcessPoolExecutor
def hand():
    V=V0+tg('macrodetails/caucasian-male-young')+tg('macrodetails/universal-male-young-averagemuscle-averageweight'); mi=lambda n:V[np.unique(F[F[:,5]==[i for i,x in enumerate(m['materials']) if x.get('DbgName')==n][0],1:5])].mean(0)
    w=mi('joint-l-hand'); mf=mi('joint-l-finger-3-1'); i1=mi('joint-l-finger-2-1'); k5=mi('joint-l-finger-5-1'); y=mf-w; y/=np.linalg.norm(y); x=i1-k5; x-=y*(x@y); x/=np.linalg.norm(x); z=np.cross(x,y); R=np.stack([x,-y,-z]) ; P=(V-w)@R.T*.1; b=F[F[:,5]==0]; q=P[b[:,1:5]]; ok=(q[:,:,1]<.035).all(1)&(np.linalg.norm(q,axis=2)<.27).all(1); vi,Q=packi(b[ok][:,1:5]); ti,Qt=packi(b[ok][:,6:10]); P=P[vi]
    # Finger leicht krümmen
    d=np.maximum(-P[:,1]-.075,0); P[:,2]+=0; pk=Pack([]); pk.mesh('hand',P,Q,UV[ti],Qt,False); pk.save('hand'); print('Hand',P.min(0).round(3),P.max(0).round(3),len(Q),'det',np.linalg.det(R))
if __name__=='__main__':
    for h,f in HAIR.items():
        import glob; im=Image.open(glob.glob(B+f'proxies/hair/{f}/textures/*.png')[0]).convert('RGBA'); a=np.asarray(im).astype(np.float32); L=a[...,:3].max(-1); M=np.percentile(L[a[...,3]>128],70); L=np.clip((L/M)**.75*165,0,255); al=a[...,3]
        # Farbe unter durchsichtigen Rändern auffüllen, Wasserzeichen in Ecken stört nicht
        ix=distance_transform_edt(al<60,return_distances=False,return_indices=True); L=L[tuple(ix)]; Image.fromarray(np.stack([L,L,L,al],-1).astype(np.uint8)).save(OUT+'haar_'+h+'.png')
    Image.open(B+'proxies/eyelashes/Eyelashes01/textures/eyelashes01.png').save(OUT+'wimpern.png'); hand()
    with ProcessPoolExecutor(4) as ex: list(ex.map(mach,WHO))
