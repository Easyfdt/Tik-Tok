#!/usr/bin/env python3
"""Build a 9:16 story short from images, voiceover and word timings.
Usage: build.py <workdir> <scenes.json>
scenes.json: {"speed":1.08, "scenes":[{"img":"01.png","t":0.0,"zoom":"in|out","pan":"c|l|r|u|d","crop":1.0,"fx":"shake|flash"}], "end": 77.4}
workdir must contain vo.mp3 and words.json; output: workdir/final.mp4
"""
import json, os, subprocess, sys, math, re

wd, cfgp = sys.argv[1], sys.argv[2]
cfg = json.load(open(cfgp))
SP = cfg.get("speed", 1.0)
W, H, FPS = 1080, 1920, 30
scenes = cfg["scenes"]
end_orig = cfg["end"]
os.makedirs(f"{wd}/seg", exist_ok=True)

def run(cmd):
    r = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if r.returncode:
        print(r.stderr[-3000:]); sys.exit(1)

# ---- video segments
seg_files = []
for i, s in enumerate(scenes):
    t0 = s["t"] / SP
    t1 = (scenes[i + 1]["t"] if i + 1 < len(scenes) else end_orig) / SP
    dur = max(0.4, t1 - t0)
    n = int(round(dur * FPS))
    z0, z1 = (1.0, 1.18) if s.get("zoom", "in") == "in" else (1.18, 1.0)
    base = s.get("crop", 1.0)  # extra fixed zoom (tighter crop on same image)
    z0 *= base; z1 *= base
    pan = s.get("pan", "c")
    zexpr = f"{z0}+({z1}-{z0})*on/{max(n-1,1)}"
    cx = {"c": "0.5", "l": "0.5-0.08*on/%d" % max(n-1,1), "r": "0.5+0.08*on/%d" % max(n-1,1)}.get(pan, "0.5")
    cy = {"u": "0.5-0.06*on/%d" % max(n-1,1), "d": "0.5+0.06*on/%d" % max(n-1,1)}.get(pan, "0.5")
    xexpr = f"max(0,min(iw-iw/zoom,iw*({cx})-iw/zoom/2))"
    yexpr = f"max(0,min(ih-ih/zoom,ih*({cy})-ih/zoom/2))"
    vf = (f"scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},"
          f"zoompan=z='{zexpr}':x='{xexpr}':y='{yexpr}':d={n}:s={W}x{H}:fps={FPS}")
    fx = s.get("fx", "")
    if "shake" in fx:
        vf += f",crop={W-40}:{H-40}:20+16*sin(n*1.9):20+16*cos(n*2.3),scale={W}:{H}"
    if "flash" in fx:
        vf += ",fade=t=in:st=0:d=0.35:color=white"
    if "dark" in fx:
        vf += ",eq=brightness=-0.12:contrast=1.1"
    vf += ",format=yuv420p"
    out = f"{wd}/seg/{i:02d}.mp4"
    run(f'ffmpeg -v error -y -loop 1 -i "{wd}/{s["img"]}" -vf "{vf}" -frames:v {n} -r {FPS} -c:v libx264 -preset veryfast -crf 18 "{out}"')
    seg_files.append(out)

with open(f"{wd}/seg/list.txt", "w") as f:
    for p in seg_files:
        f.write(f"file '{p}'\n")
run(f'ffmpeg -v error -y -f concat -safe 0 -i "{wd}/seg/list.txt" -c copy "{wd}/video_raw.mp4"')

# ---- captions (ASS, 1-3 word chunks, active word highlighted)
words = [w for w in json.load(open(f"{wd}/words.json"))["words"]
         if w["type"] == "word" and not re.match(r"^\[|.*\]$", w["text"])]
def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"
chunks, cur = [], []
for w in words:
    cur.append(w)
    txt = w["text"]
    if len(cur) >= 3 or re.search(r"[.!?,:…“]$", txt):
        chunks.append(cur); cur = []
if cur: chunks.append(cur)
ass = ["[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "",
       "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       "Style: Cap,Inter ExtraBold,86,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,7,3,2,60,60,620,1",
       "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
for ci, ch in enumerate(chunks):
    nxt = chunks[ci + 1][0]["start"] if ci + 1 < len(chunks) else ch[-1]["end"] + 0.6
    for wi, w in enumerate(ch):
        st = w["start"] / SP
        en = (ch[wi + 1]["start"] if wi + 1 < len(ch) else min(nxt, ch[-1]["end"] + 0.5)) / SP
        parts = []
        for k, x in enumerate(ch):
            t = x["text"].replace("„", "").replace("“", "")
            parts.append("{\\c&H00D7FF&}" + t + "{\\c&HFFFFFF&}" if k == wi else t)
        pop = "{\\fscx112\\fscy112\\t(0,90,\\fscx100\\fscy100)}" if wi == 0 else ""
        ass.append(f"Dialogue: 0,{ts(st)},{ts(en)},Cap,,0,0,0,,{pop}{' '.join(parts).upper()}")
open(f"{wd}/caps.ass", "w").write("\n".join(ass))

# ---- audio: sped-up VO + dark drone bed + hits
total = end_orig / SP
hits = cfg.get("hits", [])
hit_inputs = "".join(f' -f lavfi -t 1.6 -i "sine=f=48:d=1.6"' for _ in hits)
filt = [f"[0:a]atempo={SP},volume=1.0[vo]",
        f"[1:a]lowpass=f=420,volume=0.10[nz]",
        f"[2:a]volume=0.10[dr]",
        f"[nz][dr]amix=inputs=2:normalize=0,afade=t=in:d=1.5,afade=t=out:st={total-1.5}:d=1.5[bed]"]
mix = ["[vo]", "[bed]"]
for k, ht in enumerate(hits):
    filt.append(f"[{3+k}:a]afade=t=out:st=0.05:d=1.5,volume=1.6,adelay={int(ht/SP*1000)}|{int(ht/SP*1000)}[h{k}]")
    mix.append(f"[h{k}]")
filt.append(f"{''.join(mix)}amix=inputs={len(mix)}:normalize=0,alimiter=limit=0.95[a]")
run(f'ffmpeg -v error -y -i "{wd}/vo.mp3" -f lavfi -t {total} -i "anoisesrc=c=brown:a=0.5" '
    f'-f lavfi -t {total} -i "sine=f=55" {hit_inputs} -filter_complex "{";".join(filt)}" -map "[a]" -c:a aac -b:a 192k "{wd}/audio.m4a"')

# ---- final
run(f'ffmpeg -v error -y -i "{wd}/video_raw.mp4" -i "{wd}/audio.m4a" -vf "ass={wd}/caps.ass" '
    f'-c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart "{wd}/final.mp4"')
print("done", total)
