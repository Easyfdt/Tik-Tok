# namen.py : ersetzt einzelne Sätze in raw.mp3 durch neu gesprochene (mit Namen und Orten)
import json,subprocess,shutil,os,re,sys
S='/tmp/claude-0/-home-user/03537cf4-5fb6-5db4-a733-a503eb869c18/scratchpad/'
ED={'04':[('Eine junge Polizistin','a','Auf der Theresienwiese'),('Die DNA gehörte','b','Die DNA gehörte'),('Die echten','a','Erst 2011')],
'05':[('Sie ist Kriegerwitwe','a','Sie heißt'),('Bis ein','a','Bis Professor'),('Jetzt fällt','a','Jetzt fällt')],
'06':[('Ein Erpresser','a','Arno Funke'),('Das Geld soll','a','Das Geld'),('Gefasst','a','Gefasst')],
'01':[('Die Polizei umstellt','c','Die Polizei'),('Und am Ende','c','Und am Ende')],
'02':[('Eine Studentin','c','Die Studentin')],
'03':[('Ein Student wird','c','Der Student'),('Übergabe in','c','Übergabe in'),('Seine Nachbarn','c','Seine Nachbarn')],
'07':[('Berlin 2017','c','Berlin Bode-Museum'),('Einer von ihnen','c','Einer von ihnen'),('Drei Männer','c','Verurteilt',9)],
'08':[('Celle 1978','c','Celle'),('Hinter der Mauer','c','Hinter der Mauer'),('Drei Jahre später','c','Drei Jahre später')],
'09':[('Und eigentlich','d','Und eigentlich'),('Sachsen 1995','d','Zschadraß'),('In Flensburg','d','In Flensburg')],
'10':[('Ihre Tochter war','d','Ihre Tochter'),('Der Angeklagte','d','Der Angeklagte'),('Die Mutter hört','d','Die Mutter'),('Heute liegt','d','Heute liegt')],
'11':[('Ein Schuster','d','Der Schuster'),('Stunden später','d','Stunden später'),('Auf der Straße hält','d','In Berlin-Plötzensee')]}
cl=lambda s:''.join(c for c in s.lower() if c.isalnum())
def run(a): return subprocess.run(a,capture_output=True,text=True,stdin=subprocess.DEVNULL)
def dur(f): return float(run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).stdout)
def still(f):
    r=run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=n=-38dB:d=0.1','-f','null','-']).stderr; D=dur(f)
    a=[float(x) for x in re.findall(r'silence_start: ([-\d.]+)',r)]; b=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]+[D]
    return list(zip(a,b))
def lufs(f,a,b): return float(run(['ffmpeg','-hide_banner','-ss',str(a),'-to',str(b),'-i',f,'-af','ebur128','-f','null','-']).stderr.split('Integrated loudness:')[1].split('I:')[1].split('LUFS')[0])
def woerter(f):
    j=json.load(open(f)); j=j['words'] if isinstance(j,dict) else j
    return [w for w in j if w.get('type','word')=='word']
def satz(W,p):
    q=[cl(x) for x in p.split()]; i=next(i for i in range(len(W)) if [cl(w['text']) for w in W[i:i+len(q)]]==q); k=i
    while W[k]['text'][-1] not in '.!?' : k+=1
    return i,k
def grenze(L,W,i,D):   # Pause zwischen Wort i-1 und Wort i: (Anfang, Ende)
    if i<=0: return (0,next((y for x,y in L if x<0.05),0.0))
    if i>=len(W): return (min((x for x,y in L if y>D-0.05),default=D),D)
    a=W[i-1]['end']-0.7; b=W[i]['start']+0.9; c=[(min(y,b)-max(x,a),x,y) for x,y in L if y>a and x<b]
    if not c: print('ACHTUNG keine Pause vor',W[i]['text'],W[i-1]['end'],W[i]['start']); return W[i-1]['end'],W[i]['start']
    _,x,y=max(c); assert y-x>0.1; return x,y
for nr in sys.argv[1:]:
    d=S+f'f{nr}/'
    for f in ('raw.mp3','words_dl.json'):
        if not os.path.exists(d+'ohne_'+f): shutil.copy(d+f,d+'ohne_'+f)
    R=d+'ohne_raw.mp3'; W=woerter(d+'ohne_words_dl.json'); L=still(R); D=dur(R); base=lufs(R,0,D)
    fc=[];inp=['-i',R];lab='';neu=[];t=0;pos=0.0;wi=0;n=0
    def seg(src,a,b,g=0):
        global n,t,lab
        fc.append(f'[{src}:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,volume={g:.2f}dB,afade=in:d=0.02,afade=out:st={max(0,b-a-0.03):.3f}:d=0.03,aformat=sample_rates=44100:channel_layouts=mono[s{n}]'); lab+=f'[s{n}]'; n+=1; o=t-a; t+=b-a; return o
    for alt,q,p,*anz in ED[nr]:
        i,k=satz(W,alt); x,y=grenze(L,W,i,D); x2,y2=grenze(L,W,k+1,D); cut=min(x+0.25,(x+y)/2)
        if any(not w['text'].startswith('[') for w in W[wi:i]): o=seg(0,pos,cut); neu+=[dict(w,start=w['start']+o,end=w['end']+o) for w in W[wi:i]]
        N=S+f'namen/{q}.mp3'; V=woerter(S+f'namen/{q}.json'); LN=still(N); DN=dur(N); a,b=satz(V,p); b=a+anz[0]-1 if anz else b; _,s0=grenze(LN,V,a,DN); s1,_y=grenze(LN,V,b+1,DN)
        g=base-lufs(N,s0,s1); inp+=['-i',N]; o=seg(len(inp)//2-1,max(0,s0-0.12),min(s1+0.2,_y),g)
        neu+=[dict(w,start=max(w['start'],s0)+o,end=w['end']+o) for w in V[a:b+1]]
        print(nr,'|',' '.join(w['text'] for w in W[i:k+1]),'->',' '.join(w['text'] for w in V[a:b+1]),f'| alt {x:.2f}-{y2:.2f} neu {s0:.2f}-{s1:.2f} {g:+.1f} dB')
        pos=max(x2,y2-0.2); wi=k+1
    o=seg(0,pos,D); neu+=[dict(w,start=w['start']+o,end=w['end']+o) for w in W[wi:]]
    r=run(['ffmpeg','-y','-v','error',*inp,'-filter_complex',';'.join(fc)+f';{lab}concat=n={n}:v=0:a=1','-b:a','192k',d+'raw.mp3']); print(r.stderr[-300:],round(dur(d+'raw.mp3'),1))
    json.dump({'words':neu},open(d+'words_dl.json','w'),ensure_ascii=False)
