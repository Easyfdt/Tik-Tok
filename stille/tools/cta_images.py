#!/usr/bin/env python3
# Erzeugt CTA-Grafiken: card.png (Endkarte) + cta.png (Liken/Kommentieren/Folgen, transparent) + mid.png (Overlay oben)
# Nutzung: cta_images.py <outdir> "<Zeile unter Titel>" "<Mid-Overlay-Text>"
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
out, line, mid = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
W, H = 1080, 1920
SERIF = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
SANS = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
EMO = '/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf'
def emoji(ch, size):
    f = ImageFont.truetype(EMO, 109); im = Image.new('RGBA', (140, 140), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((0, 0), ch, font=f, embedded_color=True); im = im.crop(im.getbbox())
    return im.resize((size, int(im.height * size / im.width)), Image.LANCZOS)
# Endkarte
card = Image.new('RGB', (W, H), (0, 0, 0)); d = ImageDraw.Draw(card)
glow = Image.new('RGBA', (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(glow)
ft = ImageFont.truetype(SERIF, 140)
for i, t in enumerate(['WEISSE', 'STILLE']):
    w = d.textlength(t, font=ft); y = 470 + i * 160
    g.text(((W - w) / 2, y), t, font=ft, fill=(150, 190, 255, 160))
glow = glow.filter(ImageFilter.GaussianBlur(18)); card.paste(glow, (0, 0), glow); d = ImageDraw.Draw(card)
for i, t in enumerate(['WEISSE', 'STILLE']):
    w = d.textlength(t, font=ft); d.text(((W - w) / 2, 470 + i * 160), t, font=ft, fill=(235, 242, 255))
fl = ImageFont.truetype(SANS, 54); w = d.textlength(line, font=fl)
d.text(((W - w) / 2, 830), line, font=fl, fill=(255, 196, 0))
card.save(f'{out}/card.png')
# CTA-Block (transparent), drei große Zeilen
cta = Image.new('RGBA', (W, 560), (0, 0, 0, 0)); c = ImageDraw.Draw(cta); fc = ImageFont.truetype(SANS, 84)
for i, (e, t) in enumerate([('❤️', 'Liken'), ('💬', 'Kommentieren'), ('➕', 'Folgen')]):
    em = emoji(e, 92); tw = c.textlength(t, font=fc); total = em.width + 30 + tw; x = (W - total) / 2; y = 40 + i * 170
    cta.paste(em, (int(x), y), em); c.text((x + em.width + 30, y - 2), t, font=fc, fill=(255, 255, 255), stroke_width=6, stroke_fill=(0, 0, 0))
cta.save(f'{out}/cta.png')
# Mid-Overlay oben
m = Image.new('RGBA', (W, 140), (0, 0, 0, 0)); md = ImageDraw.Draw(m); fm = ImageFont.truetype(SANS, 46)
em = emoji('➕', 52); tw = md.textlength(mid, font=fm); total = tw + 16 + em.width; x = (W - total) / 2
md.rounded_rectangle((x - 30, 30, x + total + 30, 115), 40, fill=(0, 0, 0, 150))
md.text((x, 45), mid, font=fm, fill=(255, 255, 255)); m.paste(em, (int(x + tw + 16), 47), em)
m.save(f'{out}/mid.png')
