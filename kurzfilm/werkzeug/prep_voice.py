# python3 prep_voice.py <persisted.json|...> --map sess=id,... --out dir --sfx sess=name,... --sfxdir dir
import json, sys, ast, subprocess, re, urllib.request, os
args = sys.argv[1:]; files = []; mp = {}; sfx = {}; out = sfxdir = None
i = 0
while i < len(args):
    a = args[i]
    if a == '--map': mp = dict(x.split('=') for x in args[i+1].split(',')); i += 2
    elif a == '--sfx': sfx = dict(x.split('=') for x in args[i+1].split(',')); i += 2
    elif a == '--out': out = args[i+1]; i += 2
    elif a == '--sfxdir': sfxdir = args[i+1]; i += 2
    else: files.append(a); i += 1
media = []
for f in files:
    d = json.load(open(f)); media += d['media']
words = json.load(open(os.path.join(out, 'words.json'))) if os.path.exists(os.path.join(out, 'words.json')) else {}
def sess(u): return re.search(r'content_generation/([^/]+)/', u).group(1)
for m in media:
    s = sess(m['url'])
    if s in sfx:
        urllib.request.urlretrieve(m['url'], os.path.join(sfxdir, sfx[s] + '.mp3')); print('sfx', sfx[s]); continue
    if s not in mp: continue
    cid = mp[s]; raw = os.path.join(out, 'raw', cid + '.mp3'); urllib.request.urlretrieve(m['url'], raw)
    w = m['words']; w = ast.literal_eval(w) if isinstance(w, str) else w
    ws = []; inTag = False
    for x in w:
        if x.get('type') != 'word': continue
        t = x['text']
        if t.startswith('['): inTag = True
        if inTag:
            if t.endswith(']'): inTag = False
            continue
        t = t.replace('…', '').strip()
        if not t or re.fullmatch(r'[.…?!,]+', t): continue
        ws.append([t, x['start'], x['end']])
    # Pausen kürzen
    r = subprocess.run(['ffmpeg', '-i', raw, '-af', 'silencedetect=n=-40dB:d=0.45', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(v) for v in re.findall(r'silence_start: ([\d.]+)', r)]; en = [float(v) for v in re.findall(r'silence_end: ([\d.]+)', r)]
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', raw], capture_output=True, text=True).stdout)
    cuts = []
    for a, b in zip(st, en):
        if a < 0.05: cuts.append((0, max(0, b - 0.05))); continue
        if b >= dur - 0.01: cuts.append((a + 0.25, dur)); continue
        cuts.append((a + 0.2, b - 0.15))
    cuts = [c for c in cuts if c[1] - c[0] > 0.02]
    keep = []; p = 0
    for a, b in cuts: keep.append((p, a)); p = b
    keep.append((p, dur)); keep = [k for k in keep if k[1] - k[0] > 0.01]
    sel = '+'.join(f'between(t,{a:.3f},{b:.3f})' for a, b in keep)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', raw, '-af', f"aselect='{sel}',asetpts=N/SR/TB", os.path.join(out, cid + '.mp3')], check=True)
    def remap(t):
        acc = 0
        for a, b in keep:
            if t < a: return acc
            if t <= b: return acc + t - a
            acc += b - a
        return acc
    words[cid] = [[x[0], round(remap(x[1]), 3), round(remap(x[2]), 3)] for x in ws]
    print(cid, round(dur, 2), '->', round(sum(b - a for a, b in keep), 2), ' '.join(x[0] for x in ws))
json.dump(words, open(os.path.join(out, 'words.json'), 'w'), ensure_ascii=False)
