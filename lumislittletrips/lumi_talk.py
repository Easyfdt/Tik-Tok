"""Render a talking-Lumi overlay layer (RGBA .mov) synced to voice loudness.
usage: lumi_talk.py <voice.wav> <poses.json> <out.mov> <total_sec>
poses.json: [[start_sec, "pose"], ...]  pose "" = hidden
"""
import sys, json, wave, math, os, subprocess, struct
from PIL import Image
wav, posef, out, total = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
FPS, CW, CH = 30, 520, 700
SDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "stickers")
poses = json.load(open(posef))
w = wave.open(wav); sr = w.getframerate(); ch = w.getnchannels(); sw = w.getsampwidth()
raw = w.readframes(w.getnframes()); n = len(raw) // (sw * ch)
fmt = {2: "h", 4: "i"}[sw]; data = struct.unpack("<" + fmt * (n * ch), raw[: n * ch * sw])
mono = data[::ch]; peak = float(2 ** (8 * sw - 1))
nf = int(total * FPS); hop = sr // FPS
env = []
for i in range(nf):
    seg = mono[i * hop:(i + 1) * hop]
    env.append(math.sqrt(sum(x * x for x in seg) / len(seg)) / peak if seg else 0.0)
m = max(env) or 1; env = [min(1.0, e / (m * 0.6)) for e in env]
sm = []; v = 0
for e in env: v = v + (e - v) * (0.6 if e > v else 0.25); sm.append(v)
cache = {}
def pose_img(p):
    if p not in cache:
        im = Image.open(os.path.join(SDIR, p + ".png")).convert("RGBA")
        tw = 420; cache[p] = im.resize((tw, int(im.height * tw / im.width)), Image.LANCZOS)
    return cache[p]
tmp = out + "_frames"; os.makedirs(tmp, exist_ok=True)
def pose_at(t):
    cur = ""; since = 0
    for s, p in poses:
        if t >= s: cur, since = p, s
    return cur, t - since
blank = Image.new("RGBA", (CW, CH), (0, 0, 0, 0))
for i in range(nf):
    t = i / FPS; p, age = pose_at(t)
    if not p:
        blank.save(f"{tmp}/{i:05d}.png"); continue
    e = sm[i]; im = pose_img(p)
    pop = min(1.0, age / 0.25); popscale = 0.6 + 0.4 * (1 - (1 - pop) ** 3) + 0.08 * math.sin(min(age, 0.4) / 0.4 * math.pi) * (age < 0.4)
    sy = popscale * (1 + 0.07 * e); sx = popscale * (1 - 0.035 * e)
    ang = 4 * e * math.sin(t * 9) + 1.5 * math.sin(t * 2.2)
    iw, ih = max(1, int(im.width * sx)), max(1, int(im.height * sy))
    fr = im.resize((iw, ih), Image.BILINEAR).rotate(ang, resample=Image.BICUBIC, expand=True)
    bob = int(10 * e * abs(math.sin(t * 11)) + 4 * math.sin(t * 2.2))
    c = blank.copy(); x = (CW - fr.width) // 2; y = CH - fr.height - 20 - bob
    c.alpha_composite(fr, (x, max(0, y))); c.save(f"{tmp}/{i:05d}.png")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-framerate", str(FPS), "-i", f"{tmp}/%05d.png",
                "-c:v", "qtrle", "-pix_fmt", "argb", out], check=True)
subprocess.run(["rm", "-rf", tmp])
print("lumi layer", nf, "frames")
