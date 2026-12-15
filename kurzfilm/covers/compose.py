from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
import numpy as np
F = '/home/user/Tik-Tok/laut/assets/fonts/CormorantGaramond-SemiBold.ttf'; B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def cover(src, out, nr, title, hook, accent):
    im = Image.open(src).convert('RGB').resize((1080, 1920))
    im = ImageEnhance.Contrast(im).enhance(1.12)
    a = np.asarray(im).astype(float); y = np.linspace(0, 1, 1920)[:, None, None]
    shade = np.clip(1 - 0.75 * np.clip((0.36 - y) / 0.36, 0, 1) - 0.8 * np.clip((y - 0.68) / 0.32, 0, 1), 0, 1)
    im = Image.fromarray((a * shade).clip(0, 255).astype('uint8'))
    d = ImageDraw.Draw(im)
    def text(s, yc, font, fill, stroke=8, spacing=0):
        w = d.textlength(s, font=font)
        if spacing: 
            total = sum(d.textlength(c, font=font) for c in s) + spacing * (len(s) - 1); x = (1080 - total) / 2
            for c in s: d.text((x, yc), c, font=font, fill=fill, anchor='lm', stroke_width=stroke, stroke_fill=(0, 0, 0)); x += d.textlength(c, font=font) + spacing
        else: d.text((540, yc), s, font=font, fill=fill, anchor='mm', stroke_width=stroke, stroke_fill=(0, 0, 0))
    text(f'KURZFILM {nr}', 300, ImageFont.truetype(B, 38), accent, 6, spacing=8)
    size = 150
    while d.textlength(title, font=ImageFont.truetype(F, size)) > 960: size -= 6
    text(title, 420, ImageFont.truetype(F, size), (242, 237, 224), 10)
    d.line([(440, 515), (640, 515)], fill=accent, width=4)
    text(hook, 1460, ImageFont.truetype(B, 64), (255, 255, 255), 10)
    text('MYSTERY LOST', 1560, ImageFont.truetype(B, 34), accent, 5, spacing=10)
    im.save(out, quality=94)
cover('f1/c_130.jpg', 'cover-01-die-regel.jpg', 1, 'DIE REGEL', 'BLEIB NICHT STEHEN.', (200, 220, 160))
cover('f2/c_116.jpg', 'cover-02-das-laecheln.jpg', 2, 'DAS LÄCHELN', 'LÄCHLE NICHT ZURÜCK.', (240, 200, 120))
cover('f3/c_77.jpg', 'cover-03-etage-13.jpg', 3, 'ETAGE −13', 'DREH DICH NICHT UM.', (255, 216, 74))
im = Image.new('RGB', (1080 * 3 // 3 * 3 // 3 * 1, 1))
row = Image.new('RGB', (360 * 3, 640))
for i, f in enumerate(['cover-01-die-regel.jpg', 'cover-02-das-laecheln.jpg', 'cover-03-etage-13.jpg']): row.paste(Image.open(f).resize((360, 640)), (i * 360, 0))
row.save('covers_row.jpg')
