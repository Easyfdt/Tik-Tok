#!/usr/bin/env python3
"""Nachbearbeitung KEIN EINZIGER LAUT (Staffel 4):
  Render (nur Stimmen) -> Endkarte max. 2 s -> A/B-Felder + Kommentarfrage + Folge-Hinweis -> Drone + fokussierte Einzelgeräusche
  (aus den 'ton'-Einträgen der Shots, Stille-Kontrast über 'duck') -> Flacker-Check.
Nutzung: post_laut.py <render.mp4> <timeline.json> <final.mp4> <folge-nr> "<Titel>" "<A-Text>" "<B-Text>" [<nächste-folge-nr>]"""
import json, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont, ImageFilter
IN, TLJ, OUT, NR, TITEL, A, B = sys.argv[1:8]; NEXT = sys.argv[8] if len(sys.argv) > 8 else str(int(NR) + 1)
HERE = os.path.dirname(os.path.abspath(__file__)); FD = os.path.join(HERE, '..', 'assets', 'fonts'); T = tempfile.mkdtemp()
run = lambda *a: subprocess.run(a, check=True)
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
tl = json.load(open(TLJ)); shots = tl['shots']; CL = min(dur(IN), tl['duration'])
ECD = float(os.environ.get('ENDCARD_DUR', '1.9'))
# 1) Endkarte (stumm, 2 s)
run('ffmpeg', '-v', 'error', '-y', '-ss', str(max(0, CL - 0.12)), '-i', IN, '-frames:v', '1', f'{T}/last.png')
env = dict(os.environ, ENDCARD_SPEED='2', ENDCARD_ACC='225,80,70')
subprocess.run(['python3', f'{HERE}/endcard.py', f'{T}/last.png', f'{T}/f', str(ECD), 'KEIN EINZIGER|LAUT', f'FOLGE {NR} · {TITEL.upper()}', f'Folge Mystery Lost für Folge {NEXT}', '30'], check=True, env=env)
run('ffmpeg', '-v', 'error', '-y', '-i', IN, '-t', str(CL), '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'pcm_s16le', '-ar', '48000', '-ac', '2', f'{T}/a.mov')
run('ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{T}/f/%04d.jpg', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', str(ECD), '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'pcm_s16le', f'{T}/b.mov')
open(f'{T}/l.txt', 'w').write(f"file '{T}/a.mov'\nfile '{T}/b.mov'\n")
run('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{T}/l.txt', '-c', 'copy', f'{T}/e.mov')
TOT = dur(f'{T}/e.mov')
# 2) A/B-Overlay (lesbar, ruhig): Frage, zwei Felder, Kommentarfrage, Serien-Hinweis
W, H = 1080, 1920
cg = lambda s: ImageFont.truetype(os.path.join(FD, 'CormorantGaramond-SemiBold.ttf'), s)
def inter(s, w='Medium'):
    for p in (f'/usr/share/fonts/opentype/inter/Inter-{w}.otf', f'/usr/share/fonts/truetype/inter/Inter-{w}.ttf'):
        if os.path.exists(p): return ImageFont.truetype(p, s)
    return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', s)
sh = Image.new('L', (W, H), 0); ImageDraw.Draw(sh).rectangle([0, 230, W, 1080], fill=165); sh = sh.filter(ImageFilter.GaussianBlur(110))
im = Image.composite(Image.new('RGBA', (W, H), (4, 6, 10, 255)), Image.new('RGBA', (W, H), (0, 0, 0, 0)), sh); d = ImageDraw.Draw(im)
def centered(y, txt, f, fill, sp=0):
    ws = [f.getlength(c) for c in txt]; x = (W - sum(ws) - sp * (len(txt) - 1)) / 2
    for c, w in zip(txt, ws): d.text((x, y), c, font=f, fill=fill); x += w + sp
f = cg(84); centered(330, 'WAS TUST DU?', f, (255, 255, 255, 245), 84 * 0.06)
d.line([(W / 2 - 90, 450), (W / 2 + 90, 450)], fill=(255, 255, 255, 90), width=2)
ACC = (235, 92, 80)
for i, (k, t) in enumerate([('A', A), ('B', B)]):
    y = 500 + i * 170; ft = inter(38, 'SemiBold')
    while ft.getlength(t) > 800: ft = inter(ft.size - 1, 'SemiBold')
    bw = 120 + ft.getlength(t) + 50; x0 = (W - bw) / 2
    d.rounded_rectangle([x0, y, x0 + bw, y + 120], 26, fill=(10, 12, 16, 200), outline=ACC + (230,), width=3)
    fk = cg(76); d.text((x0 + 34, y + 12), k, font=fk, fill=ACC + (255,)); d.text((x0 + 120, y + 60 - ft.size * 0.62), t, font=ft, fill=(255, 255, 255, 240))
centered(880, 'SCHREIB A ODER B IN DIE KOMMENTARE', inter(30), (255, 255, 255, 210), 30 * 0.18)
h1 = inter(28, 'Light'); centered(940, 'Jede Folge ein neues Überlebens-Dilemma –', h1, (255, 255, 255, 190))
centered(980, f'folge Mystery Lost für Folge {NEXT}', inter(30, 'SemiBold'), ACC + (235,))
im.save(f'{T}/ab.png')
ABT = shots[-1]['t0'] + float(os.environ.get('AB_DELAY', '0.4'))
run('ffmpeg', '-v', 'error', '-y', '-i', f'{T}/e.mov', '-framerate', '30', '-loop', '1', '-i', f'{T}/ab.png', '-filter_complex',
    f"[1:v]format=rgba,fade=t=in:st={ABT}:d=0.7:alpha=1,fade=t=out:st={CL - 0.35}:d=0.35:alpha=1[o];[0:v][o]overlay=0:0:enable='between(t,{ABT},{CL})':shortest=1[v]",
    '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'copy', f'{T}/ab.mov')
# 3) Ton: Drone + Einzelgeräusche aus den Shots, Stille-Kontrast
ev, duck = [], []
for s in shots:
    for x in s.get('ton') or []:
        e = {'t': round(s['t0'] + x[0], 3), 'type': x[1], 'gain': x[3] if len(x) > 3 else 1.0}
        if len(x) > 2 and x[2]: e['len'] = x[2]
        if len(x) > 4: e['off'] = x[4]
        ev.append(e)
    if s.get('duck'): duck.append([s['t0'], s['t1']])
cues = {'dur': round(TOT, 3), 'events': ev, 'duck': duck + [[CL, TOT + 1]]}
json.dump(cues, open(f'{T}/cues.json', 'w'))
run('python3', os.path.join(HERE, 'ton.py'), f'{T}/cues.json', f'{T}/ton.wav')
# Stimmen bleiben vorn; Drone duckt unter Stimme (Sidechain), Gesamtpegel TikTok-tauglich
run('ffmpeg', '-v', 'error', '-y', '-i', f'{T}/ab.mov', '-i', f'{T}/ton.wav', '-filter_complex',
    "[0:a]aresample=48000,volume=1.15,asplit=2[vo][sc];[1:a]volume=0.55[m];[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=40:release=500[md];"
    "[vo][md]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]",
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT)
print(OUT, round(dur(OUT), 2), 's | A/B ab', round(ABT, 2), '| Endkarte', ECD, 's')
