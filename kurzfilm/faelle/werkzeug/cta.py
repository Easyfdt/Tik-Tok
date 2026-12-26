import sys,json,subprocess,re
S=sys.argv[1]+'/'; sys.argv=['x']
src=open('/home/user/Tik-Tok/kurzfilm/faelle/namen.py').read().split('for nr in sys.argv')[0]; exec(src.replace(re.search(r"^S='.*'$",src,re.M).group(0),f"S={S!r}"))
C=S+'roh/cta.mp3'; CW=woerter(S+'roh/cta.json'); CL=still(C); CD=dur(C)
for nr,anf,end in (('07','Hundert Kilo Gold.','Münze.'),('08','Jahrelang hat','ist.'),('09','Folg Mystery Lost. Und beim','an.')):
    d=S+f'f{nr}/'; R=d+'ganz.mp3'; W=woerter(d+'ganz.json'); L=still(R); D=dur(R)
    i=max(k for k in range(len(W)) if W[k]['text']=='Folg'); x,y=grenze(L,W,i,D); cut=min(x+0.25,(x+y)/2)
    q=[cl(z) for z in anf.split()]; a=next(k for k in range(len(CW)) if [cl(w['text']) for w in CW[k:k+len(q)]]==q); b=next(k for k in range(a+8,len(CW)) if CW[k]['text']==end)
    _,s0=grenze(CL,CW,a,CD); s1,_e=grenze(CL,CW,b+1,CD); g=lufs(R,0,cut)-lufs(C,s0,s1); s=max(0,s0-0.4); e=s1+0.25; o=cut-s
    r=run(['ffmpeg','-y','-v','error','-i',R,'-i',C,'-filter_complex',f'[0:a]atrim=0:{cut},afade=out:st={cut-.03}:d=0.03,aformat=sample_rates=44100:channel_layouts=mono[a];[1:a]atrim={s}:{e},asetpts=PTS-STARTPTS,volume={g}dB,afade=in:d=0.02,aformat=sample_rates=44100:channel_layouts=mono[b];[a][b]concat=n=2:v=0:a=1','-b:a','192k',d+'raw.mp3'])
    print(r.stderr[:600]) if r.returncode else 0; print(cut,s,e,g) if r.returncode else 0
    neu=W[:i]+[dict(w,start=max(w['start'],s0)+o,end=w['end']+o) for w in CW[a:b+1]]; json.dump({'words':neu},open(d+'words_dl.json','w'),ensure_ascii=False)
    print(nr,r.stderr,round(cut,2),f'{g:+.1f} dB',round(dur(d+'raw.mp3'),2),' '.join(w['text'] for w in CW[a:b+1]))
