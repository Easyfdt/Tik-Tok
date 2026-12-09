#!/usr/bin/env python3
import os
"""Ruhige, hochwertige Endkarte (Standard für WENN DAS LICHT STIRBT).
Letztes Szenenbild bleibt stehen -> langsam unscharf (12 px) + 40 % dunkler, leichter Nebel, feines Korn.
Titel in Cormorant Garamond, Sperrung läuft von 0,25 em auf 0,15 em zusammen, nur weiche Fades.
Keine Emojis, kein Pop-in, kein Glow. Akzent sparsam (Laternen-Orange).
Nutzung: endcard.py <letztes_bild.png> <ausgabe_ordner> <dauer_s> "<TITEL|ZEILE2>" "<UNTERZEILE>" "<CTA-Zeile>" [fps]"""
import sys, os, math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
bg_p, out, D, title, sub, cta = sys.argv[1:7]; D = float(D); FPS = int(sys.argv[7]) if len(sys.argv) > 7 else 30
HERE = os.path.dirname(os.path.abspath(__file__)); FD = os.path.join(HERE, '..', 'assets', 'fonts')
SERIF = os.path.join(FD, 'CormorantGaramond-SemiBold.ttf'); SANS = '/usr/share/fonts/truetype/inter/Inter-Medium.ttf'; SANS_L = '/usr/share/fonts/truetype/inter/Inter-Light.ttf'
for p in ('/usr/share/fonts/opentype/inter/Inter-Medium.otf',):
    if not os.path.exists(SANS) and os.path.exists(p): SANS = p
import glob
def find(name):
    for f in glob.glob('/usr/share/fonts/**/' + name, recursive=True): return f
SANS = SANS if os.path.exists(SANS) else find('Inter-Medium.*') or find('Inter*.ttf'); SANS_L = SANS_L if os.path.exists(SANS_L) else find('Inter-Light.*') or SANS
ACC = tuple(int(x) for x in os.environ.get('ENDCARD_ACC', '255,176,96').split(','))  # Akzent (Standard Laternen-Orange)
os.makedirs(out, exist_ok=True)
W, H = 1080, 1920
base = Image.open(bg_p).convert('RGB').resize((W, H))
BL = [ImageEnhance.Brightness(base.filter(ImageFilter.GaussianBlur(r)) if r else base).enhance(1.0) for r in range(13)]
ease = lambda x: 0 if x <= 0 else 1 if x >= 1 else x * x * (3 - 2 * x)
eout = lambda x: 0 if x <= 0 else 1 if x >= 1 else 1 - (1 - x) ** 3
fade = lambda t, a, d: ease((t - a) / d)
# Nebel: zwei große weiche Rauschflächen, die langsam treiben
rnd = random.Random(7)
def fogtex(seed):
    r = random.Random(seed); im = Image.new('L', (W // 8 + 40, H // 8 + 40))
    im.putdata([int(r.random() * 255) for _ in range(im.width * im.height)])
    return im.filter(ImageFilter.GaussianBlur(9)).resize((im.width * 8, im.height * 8), Image.BICUBIC)
FOG = [fogtex(1), fogtex(2)]
GR = []
for k in range(6):
    g = Image.new('L', (W // 2, H // 2)); g.putdata([128 + int(rnd.gauss(0, 22)) for _ in range(g.width * g.height)]); GR.append(g.resize((W, H), Image.NEAREST))
ft_title = ImageFont.truetype(SERIF, 10); lines = title.split('|')
# Titelgröße: breiteste Zeile bei 0,25 em Sperrung passt in 900 px
def spaced_w(f, s, tr): return sum(f.getlength(c) for c in s) + tr * f.size * (len(s) - 1)
size = 150
while max(spaced_w(ImageFont.truetype(SERIF, size), l, 0.25) for l in lines) > 980: size -= 2
ft_title = ImageFont.truetype(SERIF, size); ft_sub = ImageFont.truetype(SANS, 30); ft_cta = ImageFont.truetype(SANS_L, 38)
def draw_spaced(d, s, f, cx, y, tr, fill):
    x = cx - spaced_w(f, s, tr) / 2
    for c in s: d.text((x, y), c, font=f, fill=fill); x += f.getlength(c) + tr * f.size
def icon_layer(a):
    L = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(L); col = (255, 255, 255, int(255 * 0.7 * a)); s = 22; y = 1395; w = 3
    cx = W / 2 - 90  # Herz (Linie)
    pts = [(cx + s * 0.95 * (16 * math.sin(t) ** 3) / 16, y - s * 0.95 * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 16) for t in [i / 60 * 2 * math.pi for i in range(61)]]
    d.line(pts, fill=col, width=w, joint='curve')
    cx = W / 2  # Sprechblase
    d.rounded_rectangle((cx - s, y - s * 0.8, cx + s, y + s * 0.6), radius=9, outline=col, width=w); d.line([(cx - s * 0.45, y + s * 0.6), (cx - s * 0.6, y + s * 1.05), (cx - s * 0.05, y + s * 0.6)], fill=col, width=w, joint='curve')
    cx = W / 2 + 90  # Plus
    d.line([(cx - s * 0.8, y), (cx + s * 0.8, y)], fill=col, width=w); d.line([(cx, y - s * 0.8), (cx, y + s * 0.8)], fill=col, width=w)
    return L
# Vignette: oben/unten deutlich dunkler (verdeckt Reste von Einblendungen im Standbild), Mitte frei
VIG = Image.new('L', (1, H)); VIG.putdata([int(255 * max(0, min(1, max((380 - y) / 380, (y - 1500) / 420, 0)) ** 1.2 * 0.85)) for y in range(H)]); VIG = VIG.resize((W, H))
N = int(round(D * FPS)); ty = 700
for i in range(N):
    t = i / FPS * float(os.environ.get('ENDCARD_SPEED', '1')); k = eout(t / 1.0)
    r = 12 * k; lo = int(r); fr = r - lo
    img = Image.blend(BL[lo], BL[min(12, lo + 1)], fr) if fr > 0.01 and lo < 12 else BL[lo].copy()
    img = ImageEnhance.Brightness(img).enhance(1 - 0.4 * k)
    img = Image.composite(Image.new('RGB', (W, H), (4, 6, 10)), img, VIG.point(lambda v: int(v * k)))
    # Nebel
    fogA = 0.16 * k
    for j, F in enumerate(FOG):
        ox = int((t * (14 + 9 * j)) % 300); fl = F.crop((ox, 0, ox + W, H)) if F.width >= ox + W else F.resize((W, H))
        img = Image.composite(Image.new('RGB', (W, H), (150, 160, 178)), img, fl.point(lambda v: int(v * fogA * 1.4)))
    L = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(L)
    a = fade(t, 0.35, 0.9); tr = 0.25 - 0.10 * eout((t - 0.35) / 2.8)
    for k2, ln in enumerate(lines): draw_spaced(d, ln, ft_title, W / 2, ty + k2 * size * 1.08, tr, (255, 255, 255, int(255 * 0.9 * a)))
    yb = ty + len(lines) * size * 1.08 + 34
    a = fade(t, 1.0, 0.7); d.line([(W / 2 - 60, yb), (W / 2 + 60, yb)], fill=(255, 255, 255, int(255 * 0.3 * a)), width=1)
    a = fade(t, 1.2, 0.8)
    if '·' in sub:
        p1, p2 = sub.split('·', 1); s1 = p1.strip(); s2 = '· ' + p2.strip(); tw = spaced_w(ft_sub, s1 + ' ' + s2, 0.32); x0 = W / 2 - tw / 2
        w1 = spaced_w(ft_sub, s1 + ' ', 0.32)
        draw_spaced(d, s1, ft_sub, x0 + spaced_w(ft_sub, s1, 0.32) / 2, yb + 28, 0.32, ACC + (int(255 * 0.85 * a),))
        draw_spaced(d, s2, ft_sub, x0 + w1 + 0.32 * 30 + spaced_w(ft_sub, s2, 0.32) / 2, yb + 28, 0.32, (255, 255, 255, int(255 * 0.6 * a)))
    else: draw_spaced(d, sub, ft_sub, W / 2, yb + 28, 0.32, (255, 255, 255, int(255 * 0.6 * a)))
    a = fade(t, 1.9, 0.9)
    L.alpha_composite(icon_layer(a)); d = ImageDraw.Draw(L)
    cw = ft_cta.getlength(cta); d.text((W / 2 - cw / 2, 1450), cta, font=ft_cta, fill=(255, 255, 255, int(255 * 0.8 * a)))
    img = img.convert('RGBA'); img.alpha_composite(L); img = img.convert('RGB')
    # feines Filmkorn
    img = Image.blend(img, Image.merge('RGB', [GR[i % 6]] * 3), 0.035)
    img.save(f'{out}/{i:04d}.jpg', quality=92)
print(N, 'Bilder,', 'Titelgröße', size)
