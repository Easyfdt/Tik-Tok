#!/usr/bin/env python3
"""Mystery Hour doc video builder: images + voice + clean Apple-style motion graphics.
usage: build.py <workdir>
workdir: voice.mp3, words.json, img/NN.png, project.json
All times in project.json are in ORIGINAL voice timing (before speed-up).
"""
import json, subprocess, sys, os
from PIL import ImageFont

W, H, FPS, T = 1080, 1920, 30, 0.4   # T = crossfade length
FONTDIR = "/usr/share/fonts/opentype/inter/"
SUB_Y = int(H * 0.53)     # subtitle centre
GFX_Y = int(H * 0.36)     # graphics zone centre (above subtitles, below TikTok top bar)

wd = sys.argv[1]
os.chdir(wd)
P = json.load(open("project.json"))
speed = P.get("speed", 1.0)
sp = lambda t: t / speed

def tw(text, font, size, spacing=0):
    f = ImageFont.truetype(FONTDIR + font, size)
    return f.getlength(text) + spacing * max(len(text) - 1, 0)

def ts(t):
    t = max(t, 0)
    return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"

def rrect(w, h, r):
    return (f"m {r} 0 l {w-r} 0 b {w} 0 {w} 0 {w} {r} l {w} {h-r} b {w} {h} {w} {h} {w-r} {h} "
            f"l {r} {h} b 0 {h} 0 {h} 0 {h-r} l 0 {r} b 0 0 0 0 {r} 0")

ev = []
def D(st, en, style, text, layer=1):
    ev.append(f"Dialogue: {layer},{ts(st)},{ts(en)},{style},,0,0,0,,{text}")

# ---------- audio (main narration sped up, sweet CTA spliced in at normal speed) ----------
def isword(w):
    t = w["text"].strip()
    return w.get("type") == "word" and t not in ("–", "-") and not (t.startswith("[") or t.endswith("]"))
words = [w for w in json.load(open("words.json"))["words"] if isword(w)]
CTA = P.get("cta_file", os.path.join(os.path.dirname(os.path.abspath(__file__)), "cta", "cta.mp3"))
use_cta = P.get("cta", True) and os.path.exists(CTA)
if use_cta:
    if P.get("cta_mode") == "append":
        cut = words[-1]["end"] + 0.35
    else:
        ci = max(i for i, w in enumerate(words) if w["text"].strip(",.").lower() == "wenn")
        cut = words[ci]["start"] - 0.05
        words = words[:ci]
    cta_words = [w for w in json.load(open(os.path.splitext(CTA)[0] + "_words.json"))["words"] if isword(w)]
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "voice.mp3", "-i", CTA, "-filter_complex",
                    f"[0:a]atrim=0:{cut},asetpts=N/SR/TB,atempo={speed},aresample=48000[m];"
                    f"[1:a]aresample=48000,adelay=150|150[c];[m][c]concat=n=2:v=0:a=1,"
                    f"loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "voice_fast.wav"], check=True)
else:
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "voice.mp3", "-af",
                    f"atempo={speed},loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "voice_fast.wav"], check=True)
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                     "-of", "csv=p=0", "voice_fast.wav"]).decode())
total = dur + 0.8

# ---------- subtitles (soft blur/scale-in, Apple style) ----------
for w in words:
    w["start"], w["end"] = sp(w["start"]), sp(w["end"])
if use_cta:
    off = cut / speed + 0.15
    for w in cta_words:
        w["start"] += off; w["end"] += off
        w["text"] = w["text"].replace("…", ",")
    words += cta_words
chunks, cur = [], []
MAXC = 17   # max characters per subtitle line (fits 1080px at this font size)
for w in words:
    if cur and len(" ".join(x["text"] for x in cur + [w])) > MAXC:
        chunks.append(cur); cur = []
    cur.append(w)
    if len(cur) >= 3 or w["text"][-1] in ".,:?!":
        chunks.append(cur); cur = []
if cur: chunks.append(cur)
HL = P.get("highlight", "&HB469FF&")   # active word colour (BGR) – pink #FF69B4
for i, c in enumerate(chunks):
    st = c[0]["start"]
    en = chunks[i+1][0]["start"] if i+1 < len(chunks) else total
    en = min(en, c[-1]["end"] + 0.6)
    toks = [x["text"] for x in c]
    toks[-1] = toks[-1].rstrip(",:")
    for j, w in enumerate(c):
        a = st if j == 0 else w["start"]
        b = c[j+1]["start"] if j+1 < len(c) else en
        txt = " ".join(f"{{\\1c{HL}}}{t}{{\\1c&HFFFFFF&}}" if k == j else t for k, t in enumerate(toks))
        anim = ("\\blur3\\fscx72\\fscy72\\t(0,120,\\blur0.6\\fscx108\\fscy108)\\t(120,230,\\fscx100\\fscy100)" if j == 0 else "\\blur0.6")
        fade = "\\fad(80,0)" if j == 0 else ""
        if j == len(c) - 1: fade = "\\fad(80,60)" if j == 0 else "\\fad(0,60)"
        L = len(" ".join(toks))
        fs = f"\\fs{int(90*MAXC/L)}" if L > MAXC else ""   # shrink single very long words
        D(a, b, "Sub", f"{{\\an5\\pos({W//2},{SUB_Y}){fs}{fade}{anim}}}{txt}", 5)

# ---------- motion graphics ----------
def ass_width(text, font_family, size, spacing=0):
    """Measure the real rendered width with libass (same renderer as the final video)."""
    import tempfile
    from PIL import Image
    d = tempfile.mkdtemp()
    a = os.path.join(d, "m.ass"); png = os.path.join(d, "m.png")
    open(a, "w").write("\n".join([
        "[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "",
        "[V4+ Styles]", "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
        f"Style: M,{font_family},{size},&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,{spacing},0,1,0,0,5,0,0,0,1",
        "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
        f"Dialogue: 0,0:00:00.00,0:00:01.00,M,,0,0,0,,{{\\an5\\pos({W//2},{H//2})}}{text}", ""]))
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", f"color=black:s={W}x{H}:d=1",
                    "-vf", f"ass={a}", "-frames:v", "1", png], check=True)
    bbox = Image.open(png).convert("L").point(lambda v: 255 if v > 40 else 0).getbbox()
    return (bbox[2] - bbox[0]) if bbox else 0

def glass_pill(st, en, text, y=GFX_Y, dot=True, size=46):
    padx, h = 40, size + 44
    dotw = 34 if dot else 0
    w_txt = ass_width(text, "Inter Display SemiBold", size, 1)
    w = int(w_txt + 2*padx + dotw)
    x0, y0 = W//2 - w//2, y - h//2
    a_in, a_out = 350, 300
    # glass body
    D(st, en, "Shape", f"{{\\an7\\pos({x0},{y0+12})\\p1\\1c&H101010&\\1a&H60&\\3c&HFFFFFF&\\3a&HB0&\\bord1.6\\blur0.6"
                       f"\\fad({a_in},{a_out})\\move({x0},{y0+12},{x0},{y0},0,{a_in})}}{rrect(w, h, h//2)}", 2)
    # text centred in the space right of the dot
    tx = x0 + padx + dotw + int(w_txt) // 2
    D(st, en, "Pill", f"{{\\an5\\fsp1\\fad({a_in},{a_out})\\move({tx},{y+12},{tx},{y},0,{a_in})}}{text}", 3)
    if dot:
        dx = x0 + padx + 6; dy = y + 7
        D(st, en, "Shape", f"{{\\an5\\pos({dx},{dy})\\p1\\1c&HFFFFFF&\\bord0\\fad({a_in},{a_out})}}m -6 0 b -6 -8 6 -8 6 0 b 6 8 -6 8 -6 0", 4)
        D(st, en, "Shape", f"{{\\an5\\pos({dx},{dy})\\p1\\1c&HFFFFFF&\\1a&H80&\\bord0\\fad({a_in},{a_out})"
                           f"\\t(0,1200,\\fscx260\\fscy260\\1a&HFF&)}}m -6 0 b -6 -8 6 -8 6 0 b 6 8 -6 8 -6 0", 3)

def title(st, en, kicker, big, y=GFX_Y, size=150):
    # small tracked kicker + big title, tracking tightens while fading up; thin line grows
    D(st, en, "Kicker", f"{{\\an5\\fad(500,400)\\move({W//2},{y-95},{W//2},{y-110},0,700)\\fsp14\\t(0,900,\\fsp10)}}{kicker}", 3)
    D(st, en, "Title", f"{{\\an5\\fad(500,400)\\blur6\\move({W//2},{y+20},{W//2},{y},0,700)\\fsp18"
                       f"\\t(0,900,0.5,\\fsp2\\blur0.5)\\fs{size}}}{big}", 3)

def stat(st, en, label, value, unit, y=GFX_Y, steps=24, year=False):
    count_dur = 1.1
    D(st, en, "Kicker", f"{{\\an5\\pos({W//2},{y-105})\\fad(300,300)\\fsp10}}{label}", 3)
    for k in range(steps + 1):
        a = st + count_dur * k / steps
        b = st + count_dur * (k + 1) / steps if k < steps else en
        e = 1 - (1 - k/steps) ** 3                     # ease-out
        v = str(round(value*e)) if year else f"{round(value*e):,}".replace(",", ".")
        fade = "\\fad(250,0)" if k == 0 else ("\\fad(0,300)" if k == steps else "")
        D(a, b, "Stat", f"{{\\an5\\pos({W//2},{y})}}{{{fade}}}{v}{{\\fs80\\fsp2}} {unit}", 3)

def quote(st, en, text, source, y=GFX_Y):
    font = "InterDisplay-Medium.otf"
    w = int(max(ass_width(text, "Inter Display Medium", 52), ass_width(source, "Inter Display SemiBold", 30, 10)) + 120); h = 190
    x0, y0 = W//2 - w//2, y - h//2
    D(st, en, "Shape", f"{{\\an7\\p1\\1c&H101010&\\1a&H60&\\3c&HFFFFFF&\\3a&HB0&\\bord1.6\\fad(400,300)"
                       f"\\move({x0},{y0+14},{x0},{y0},0,400)}}{rrect(w, h, 36)}", 2)
    D(st, en, "Quote", f"{{\\an5\\fad(400,300)\\move({W//2},{y-12},{W//2},{y-26},0,400)}}{text}", 3)
    D(st+0.25, en, "Kicker", f"{{\\an5\\fad(400,300)\\fs30\\move({W//2},{y+56},{W//2},{y+44},0,400)}}{source}", 3)

def hook_text(st, en, kicker, text, y=int(H*0.20), size=98):
    if kicker:
        D(st, en, "Kicker", f"{{\\an5\\pos({W//2},{y-(140 if chr(92)+'N' in text else 80)})\\fad(150,250)\\1c&HB469FF&\\fsp8\\fs42\\bord3\\3c&HFFFFFF&\\shad0}}{kicker}", 6)
    D(st, en, "Title", f"{{\\an5\\pos({W//2},{y})\\fs{size}\\bord5\\3c&H000000&\\fad(100,250)\\fscx75\\fscy75"
                       f"\\t(0,140,\\fscx106\\fscy106)\\t(140,260,\\fscx100\\fscy100)}}{text}", 6)

def pills2(st, en, a, b, y=GFX_Y):
    size = 60; padx = 50; h = size + 52; gap = 44
    wa = int(ass_width(a, "Inter Display SemiBold", size) + 2*padx); wb = int(ass_width(b, "Inter Display SemiBold", size) + 2*padx)
    x0 = W//2 - (wa + gap + wb)//2
    for k2, (t, w, x) in enumerate([(a, wa, x0), (b, wb, x0 + wa + gap)]):
        s0 = st + 0.15*k2
        D(s0, en, "Shape", f"{{\\an7\\pos({x},{y-h//2})\\p1\\1c&HB469FF&\\1a&H30&\\3c&HFFFFFF&\\3a&H40&\\bord3\\fad(200,250)"
                           f"\\fscx70\\fscy70\\t(0,160,\\fscx104\\fscy104)\\t(160,260,\\fscx100\\fscy100)}}{rrect(w, h, h//2)}", 2)
        D(s0, en, "Pill", f"{{\\an5\\pos({x + w//2},{y})\\fs{size}\\fad(200,250)}}{t}", 3)


def tipcard(st, en, num, text, kicker="SPEICHER DIR DAS", y=GFX_Y):
    w, h = 940, 250; x0, y0 = W//2 - w//2, y - h//2
    pop = "\\fscx86\\fscy86\\t(0,180,\\fscx103\\fscy103)\\t(180,300,\\fscx100\\fscy100)"
    D(st, en, "Shape", f"{{\\an7\\pos({x0+6},{y0+16})\\p1\\1c&H000000&\\1a&HB0&\\bord0\\blur18\\fad(250,250)}}{rrect(w, h, 46)}", 2)
    D(st, en, "Shape", f"{{\\an7\\p1\\1c&HFFFFFF&\\1a&H08&\\bord0\\fad(250,250)\\move({x0},{y0+40},{x0},{y0},0,300)}}{rrect(w, h, 46)}", 3)
    bx, by = x0 + 95, y0 + h//2
    D(st+0.12, en, "Shape", f"{{\\an5\\pos({bx},{by})\\p1\\1c&HA34FFF&\\bord0\\fad(150,250){pop}}}m -62 0 b -62 -83 62 -83 62 0 b 62 83 -62 83 -62 0", 4)
    D(st+0.12, en, "Title", f"{{\\an5\\pos({bx},{by+4})\\fs76\\shad0\\bord0\\fad(150,250){pop}}}{num}", 5)
    tx = x0 + 190
    D(st+0.1, en, "Kicker", f"{{\\an4\\pos({tx},{y0+62})\\1c&HA34FFF&\\fs34\\fsp6\\shad0\\bord0\\fad(200,250)}}{kicker}", 5)
    D(st+0.18, en, "Pill", f"{{\\an7\\pos({tx},{y0+92})\\1c&H331F14&\\fs52\\shad0\\bord0\\q0\\fad(200,250)}}{text}", 5)

for g in P.get("graphics", []):
    st, en = sp(g["start"]), sp(g["end"]) if g.get("end") != "end" else total
    kind = g["type"]
    if kind == "title": title(st, en, g["kicker"], g["text"], size=g.get("size", 150))
    elif kind == "pill": glass_pill(st, en, g["text"], dot=g.get("dot", True))
    elif kind == "stat": stat(st, en, g["label"], g["value"], g["unit"], year=g.get("year", False))
    elif kind == "quote": quote(st, en, g["text"], g["source"])
    elif kind == "hook": hook_text(st, en, g.get("kicker", ""), g["text"], size=g.get("size", 98))
    elif kind == "pills2": pills2(st, en, g["a"], g["b"])
    elif kind == "tip": tipcard(st, en, g["num"], g["text"], g.get("kicker", "SPEICHER DIR DAS"), y=g.get("y", GFX_Y))

# ---------- write ASS ----------
SH = "&H00000000&"
styles = [
    # name, font, size, primary, outline, back, bold, spacing, border, outline, shadow
    ("Sub",    "Inter Display SemiBold", 90, "&H00FFFFFF", "&H00000000", "&H78000000", 0, 0, 1, 5.5, 2.5),
    ("Title",  "Inter Display SemiBold", 150, "&H00FFFFFF", "&H00000000", "&HA0000000", 0, 2, 1, 0, 3),
    ("Kicker", "Inter Display SemiBold", 36, "&H00FFFFFF", "&H00000000", "&H80000000", 0, 10, 1, 0, 2.5),
    ("Stat",   "Inter Display Light", 170, "&H00FFFFFF", "&H00000000", "&HA0000000", 0, 0, 1, 0, 3),
    ("Pill",   "Inter Display SemiBold", 46, "&H00FFFFFF", "&H00000000", "&HB4000000", 0, 1, 1, 0, 1.5),
    ("Quote",  "Inter Display Medium", 52, "&H00FFFFFF", "&H00000000", "&HB4000000", 0, 0, 1, 0, 1.5),
    ("Shape",  "Inter Display", 20, "&H00FFFFFF", "&H00FFFFFF", "&HFF000000", 0, 0, 1, 0, 0),
]
ass = ["[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "WrapStyle: 2",
       "ScaledBorderAndShadow: yes", "", "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, "
       "Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, "
       "MarginR, MarginV, Encoding"]
for n, f, s, pc, oc, bc, b, spc, bs, o, shd in styles:
    ass.append(f"Style: {n},{f},{s},{pc},{pc},{oc},{bc},{b},0,0,0,100,100,{spc},0,{bs},{o},{shd},5,60,60,0,1")
ass += ["", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"] + ev
open("subs.ass", "w").write("\n".join(ass) + "\n")

# ---------- video: Ken Burns + soft crossfades ----------
scenes = P["scenes"]
starts = [0.0] + [sp(s[1]) for s in scenes[1:]]
ends = starts[1:] + [total]
MAXSHOT = P.get("max_shot", 3.6)      # retention rule: visual change every 2–4 s
S2, ST2, EN2 = [], [], []
for k0, (sc, a, b) in enumerate(zip(scenes, starts, ends)):
    pieces = max(1, int((b - a) // MAXSHOT) + (1 if (b - a) % MAXSHOT > 0.5 and (b - a) > MAXSHOT else 0))
    for q in range(pieces):
        S2.append([sc[0], 0, {"detail": q % 2 == 1, "first": k0 == 0 and q == 0, "q": q}])
        ST2.append(a + (b - a) * q / pieces); EN2.append(a + (b - a) * (q + 1) / pieces)
scenes, starts, ends = S2, ST2, EN2
n = len(scenes)
inputs, filters = [], []
moves = ["in", "out", "panr", "in", "panl", "out", "up"]
for k, ((img, _, meta), st, en) in enumerate(zip(scenes, starts, ends)):
    L = (en - st) + (T/2 if k in (0, n-1) else T)
    if n == 1: L = en - st
    nf = max(1, round(L * FPS))
    inputs += ["-loop", "1", "-framerate", str(FPS), "-t", f"{L:.3f}", "-i", f"img/{img:02d}.png"]
    mv = moves[k % len(moves)]
    ease = f"(0.5-0.5*cos(PI*on/{nf}))"   # smooth in/out motion
    z = {"in": f"1.0+0.16*{ease}", "out": f"1.16-0.16*{ease}"}.get(mv, "1.14")
    x = {"panr": f"(iw-iw/zoom)*{ease}", "panl": f"(iw-iw/zoom)*(1-{ease})"}.get(mv, "(iw-iw/zoom)/2")
    y = {"up": f"(ih-ih/zoom)*(1-{ease})"}.get(mv, "(ih-ih/zoom)/2")
    if meta.get("first"):                     # fast punch-in at frame 1, then slow
        z = f"1.0+0.22*(1-pow(1-on/{nf},3))"; x = "(iw-iw/zoom)/2"; y = "(ih-ih/zoom)/2"
    elif meta.get("detail"):                  # detail shot: tighter crop on a different area
        fx_, fy_ = [(0.25, 0.55), (0.75, 0.6), (0.5, 0.35), (0.3, 0.7)][(k + meta.get("q", 0)) % 4]
        z = f"1.45+0.12*{ease}"; x = f"(iw-iw/zoom)*{fx_}"; y = f"(ih-ih/zoom)*{fy_}"
    filters.append(
        f"[{k}:v]scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},"
        f"zoompan=z='{z}':x='{x}':y='{y}':d=1:s={W}x{H}:fps={FPS},"
        f"trim=end_frame={nf},setpts=PTS-STARTPTS,format=yuv420p,settb=1/{FPS}[v{k}]")
prev, length = "v0", (ends[0] - starts[0]) + T/2
for k in range(1, n):
    off = length - T
    out = f"x{k}"
    filters.append(f"[{prev}][v{k}]xfade=transition=fade:duration={T}:offset={off:.3f}[{out}]")
    L = (ends[k] - starts[k]) + (T/2 if k == n-1 else T)
    length = length + L - T
    prev = out
filters.append(f"[{prev}]eq=contrast=1.04:saturation=1.05,vignette=PI/6,"
               f"null[base]")
# ---------- cute character stickers (slide/pop in, gentle bob, fade out) ----------
SDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "stickers")
cur, idx = "base", n
# ---------- Lumi intro clip (full-frame, after the hook) ----------
IN = P.get("intro")
if IN:
    i0 = sp(IN["start"]); idur = IN.get("dur", 2.4); src0 = IN.get("src_start", 2.7)
    clip = os.path.join(os.path.dirname(os.path.abspath(__file__)), "lumi_asset", "intro.mp4")
    inputs += ["-ss", f"{src0}", "-t", f"{idur}", "-i", clip]
    filters.append(f"[{idx}:v]scale={W}:{H},fps={FPS},format=yuva420p," + ("fade=t=in:st=0:d=0.2:alpha=1," if i0 > 0.05 else "") +
                   f"fade=t=out:st={idur-0.25:.3f}:d=0.25:alpha=1,setpts=PTS-STARTPTS+{i0:.3f}/TB[intro]")
    filters.append(f"[{cur}][intro]overlay=0:0:eof_action=pass:enable='between(t,{i0:.3f},{i0+idur:.3f})'[ivid]")
    cur, idx = "ivid", idx + 1
    if IN.get("label"):
        ev.clear(); D(i0 + max(0.9, idur - 2.0), i0 + idur, "Title", f"{{\\an5\\pos({W//2},{int(H*0.30)})\\fs96\\fad(250,150)\\blur6\\t(0,400,\\blur0.5)}}{IN['label']}", 6)
        open("subs.ass", "a").write(ev[0] + "\n")

for ci, CL in enumerate(P.get("clips", [])):
    c0 = sp(CL["start"]); cdur = CL["dur"]
    inputs += ["-i", CL["file"]]
    sf = (cdur / CL["src"]) if CL.get("src") else 1.0
    filters.append(f"[{idx}:v]setpts=PTS*{sf:.4f},scale={W}:{H},fps={FPS},format=yuva420p,trim=duration={cdur},"
                   f"fade=t=in:st=0:d=0.3:alpha=1,fade=t=out:st={cdur-0.35:.3f}:d=0.35:alpha=1,setpts=PTS-STARTPTS+{c0:.3f}/TB[cl{ci}]")
    filters.append(f"[{cur}][cl{ci}]overlay=0:0:eof_action=pass:enable='between(t,{c0:.3f},{c0+cdur:.3f})'[clv{ci}]")
    cur, idx = f"clv{ci}", idx + 1
for k, st in enumerate(P.get("stickers", [])):
    s0 = sp(st["start"]); s1 = total if st.get("end") == "end" else sp(st["end"])
    if IN and s0 < i0 + idur and s1 > i0:      # no stickers on top of the Lumi intro
        if s0 < i0 and i0 - s0 > 0.8: s1 = i0
        else: s0 = i0 + idur
    if s1 - s0 < 0.6: continue
    d = s1 - s0
    w = int(st.get("w", 400)); side = st.get("side", "left")
    X = 30 if side == "left" else (W - w - 30 if side == "right" else (W - int(w*1.25))//2)
    Y = int(st.get("y", 1080))
    inputs += ["-loop", "1", "-framerate", str(FPS), "-t", f"{d:.3f}", "-i", os.path.join(SDIR, st["file"] + ".png")]
    fx = "hflip," if st.get("flip") else ""
    # wiggle: playful side-to-side rocking (like waving), pivot ~ centre
    wig = st.get("wiggle", 0.07)
    filters.append(f"[{idx}:v]{fx}scale={w}:-1,format=rgba,pad=iw*1.25:ih*1.12:(ow-iw)/2:(oh-ih)/2:color=0x00000000,"
                   f"rotate=a='{wig}*sin(2*PI*t/0.9)':c=0x00000000,fade=t=in:st=0:d=0.25:alpha=1,"
                   f"fade=t=out:st={max(d-0.3,0):.3f}:d=0.3:alpha=1,setpts=PTS+{s0:.3f}/TB[st{k}]")
    tt = f"(t-{s0:.3f})"
    if side == "center":
        xe = f"{X}"
    elif side == "left":
        xe = f"if(lt({tt},0.45),-w+(w+{X})*(1-pow(1-{tt}/0.45,3)),{X})"
    else:
        xe = f"if(lt({tt},0.45),{W}-({W}-{X})*(1-pow(1-{tt}/0.45,3)),{X})"
    ye = f"{Y}+12*abs(sin(2*PI*{tt}/0.9))*-1+12"
    filters.append(f"[{cur}][st{k}]overlay=x='{xe}':y='{ye}':eval=frame:enable='between(t,{s0:.3f},{s1:.3f})'[ov{k}]")
    cur, idx = f"ov{k}", idx + 1

for ki, CD in enumerate(P.get("cards", [])):
    k0 = sp(CD["start"]); k1 = sp(CD["end"]); kd = k1 - k0
    inputs += ["-loop", "1", "-framerate", str(FPS), "-t", f"{kd:.3f}", "-i", CD["file"]]
    filters.append(f"[{idx}:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st={max(kd-0.3,0):.3f}:d=0.3:alpha=1,setpts=PTS+{k0:.3f}/TB[cd{ki}]")
    tt = f"(t-{k0:.3f})"; Y = int(CD.get("y", 600))
    ye = f"if(lt({tt},0.35),{Y}+90*pow(1-{tt}/0.35,3),{Y})"
    filters.append(f"[{cur}][cd{ki}]overlay=x=(W-w)/2:y='{ye}':eval=frame:enable='between(t,{k0:.3f},{k1:.3f})'[cdv{ki}]")
    cur, idx = f"cdv{ki}", idx + 1
LT = P.get("lumi_talk")
if LT:
    poses = [[sp(a), b] for a, b in LT]
    json.dump(poses, open("lumi_poses.json", "w"))
    subprocess.run(["python3", os.path.join(os.path.dirname(os.path.abspath(__file__)), "lumi_talk.py"),
                    "voice_fast.wav", "lumi_poses.json", "lumi_layer.mov", f"{total:.3f}"], check=True)
    inputs += ["-i", "lumi_layer.mov"]
    filters.append(f"[{idx}:v]format=rgba[lumi]")
    filters.append(f"[{cur}][lumi]overlay=10:{H-700-150}:eof_action=pass[lt]")
    cur, idx = "lt", idx + 1
filters.append(f"[{cur}]ass=subs.ass[vout]")
inputs += ["-i", "voice_fast.wav"]
aidx = idx; idx += 1
SFX = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sfx")
sfx_ev = [(0.05, "pling", 0.55)] if P.get("sfx", True) else []
if P.get("sfx", True):
    for st in P.get("stickers", []):
        sfx_ev.append((sp(st["start"]), "plop", 0.45))
    for g in P.get("graphics", []):
        if g["type"] in ("pills2",): sfx_ev.append((sp(g["start"]), "plop", 0.4))
alabels = [f"[{aidx}:a]"]
for e, (t0, name, vol) in enumerate(sfx_ev):
    inputs += ["-i", os.path.join(SFX, name + ".wav")]
    ms = int(t0 * 1000)
    filters.append(f"[{idx}:a]volume={vol},adelay={ms}|{ms}[sx{e}]")
    alabels.append(f"[sx{e}]"); idx += 1
filters.append(f"{''.join(alabels)}amix=inputs={len(alabels)}:normalize=0:duration=first,apad[aout]")
cmd = ["ffmpeg", "-y", "-v", "error", *inputs, "-filter_complex", ";".join(filters),
       "-map", "[vout]", "-map", "[aout]", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
       "-profile:v", "high", "-pix_fmt", "yuv420p", "-r", str(FPS), "-c:a", "aac", "-b:a", "192k",
       "-t", f"{total:.3f}", "-movflags", "+faststart", "final.mp4"]
subprocess.run(cmd, check=True)
print("done", round(total, 2))
