#!/usr/bin/env python3
"""A/B-Frage als ruhiges Overlay (gleiche Typo wie die Endkarte, kein Glow, keine Emojis).
Nutzung: ab_frage.py <out.png> "<Frage>" "<A-Text>" "<B-Text>" "<Hinweis>"
Danach per ffmpeg-Overlay mit langsamer Einblendung über die letzte Einstellung legen."""
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
out, frage, a, b, hint = sys.argv[1:6]
HERE = os.path.dirname(os.path.abspath(__file__)); FD = os.path.join(HERE, '..', 'assets', 'fonts')
W, H = 1080, 1920
cg = lambda s: ImageFont.truetype(os.path.join(FD, 'CormorantGaramond-SemiBold.ttf'), s)
inter = lambda s, w='Medium': ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{w}.otf', s)
im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
# weicher, dunkler Verlauf hinter dem Text (oberes Drittel), damit es auf jedem Bild lesbar ist
sh = Image.new('L', (W, H), 0); d = ImageDraw.Draw(sh); d.rectangle([0, 250, W, 1010], fill=150); sh = sh.filter(ImageFilter.GaussianBlur(120))
im.putalpha(sh); im = Image.composite(Image.new('RGBA', (W, H), (4, 6, 10, 255)), Image.new('RGBA', (W, H), (0, 0, 0, 0)), sh)
d = ImageDraw.Draw(im)
def spaced(y, txt, font, fill, sp):
    ws = [font.getlength(c) for c in txt]; tw = sum(ws) + sp * (len(txt) - 1); x = (W - tw) / 2
    for c, w in zip(txt, ws): d.text((x, y), c, font=font, fill=fill); x += w + sp
f = cg(78)
while f.getlength(frage) > 940: f = cg(f.size - 2)
spaced(360, frage, f, (255, 255, 255, 240), f.size * 0.04)
d.line([(W / 2 - 90, 482), (W / 2 + 90, 482)], fill=(255, 255, 255, 80), width=1)
for i, (k, t) in enumerate([('A', a), ('B', b)]):
    y = 545 + i * 150; fk, ft = cg(64), inter(40, 'Light')
    tw = fk.getlength(k) + 34 + ft.getlength(t); x = (W - tw) / 2
    d.ellipse([x - 18, y - 8, x + fk.getlength(k) + 18, y + 74], outline=(255, 176, 96, 210), width=2)
    d.text((x, y - 6), k, font=fk, fill=(255, 176, 96, 235)); d.text((x + fk.getlength(k) + 44, y + 12), t, font=ft, fill=(255, 255, 255, 225))
spaced(890, hint.upper(), inter(26), (255, 255, 255, 150), 26 * 0.3)
im.save(out); print(out)
