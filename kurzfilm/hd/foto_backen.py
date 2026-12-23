# Baut aus CC0-Fototexturen (OpenGameArt, "50 free textures" 3, 4 und 5) die Material-Streifen foto_c.jpg / foto_n.jpg.
# Aufruf: python3 -I foto_backen.py <Ordner mit t3/ t4/ t5/> <Zielordner>
import sys, os, numpy as np
from PIL import Image
src, out = sys.argv[1:3]; S = 512
# Reihenfolge = Ebenennummer - 1: Name, Datei, Ausschnitt (Anteil), Kontrast
L = [('beton', 't4/186.JPG', 1, 1.5), ('putz', 't5/224.jpg', 1, .55), ('ziegel', 't4/182.JPG', 1, .8), ('stein', 't5/217.jpg', 1, 1.2), ('fels', 't4/165.JPG', 1, 1), ('holz', 't3/128.jpg', 1, 1.15),
     ('wiese', 't5/233.jpg', 1, .9), ('erde', 't5/232.jpg', 1, 1.1), ('kies', 't4/188.JPG', 1, .9), ('schnee', 't3/112.jpg', 1, .8), ('rost', 't4/155.JPG', 1, 1.2), ('rinde', 't3/142.jpg', 1, 1), ('stoff', 't5/216.jpg', 1, 1.2),
     ('asphalt', 't5/246.jpg', 1, 1), ('fliese', 't3/108.jpg', 1, 1.5), ('sand', 't3/144.jpg', 1, 1.2), ('laub', 't3/134.jpg', 1, .9), ('schiefer', 't3/146.jpg', 1, 1.1), ('metall', 't4/166.JPG', 1, 1), ('decke', 't5/218.jpg', 1, .9), ('stroh', 't5/210.jpg', 1, .9)]
def lin(a): return np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
def blur(a, r):  # periodischer Weichzeichner im Frequenzraum
    f = np.fft.fft2(a, axes=(0, 1)); k = np.fft.fftfreq(S); g = np.exp(-2 * (np.pi * r) ** 2 * (k[:, None] ** 2 + k[None] ** 2)); return np.real(np.fft.ifft2(f * (g[..., None] if a.ndim == 3 else g), axes=(0, 1)))
C, N = [], []
for n, f, c, k in L:
    im = Image.open(os.path.join(src, f)).convert('RGB'); w = int(im.width * c); im = im.crop((0, 0, w, w)).resize((S, S), Image.LANCZOS); a = lin(np.asarray(im, float) / 255)
    big = blur(a, 90); r = a / np.maximum(big, .004) * (big / a.mean((0, 1))) ** .5
    l = r.mean(2, keepdims=True); r = l + (r - l) * .8; r = np.clip(r, .02, None) ** k; r /= r.mean((0, 1)); C.append(np.sqrt(np.clip(r / 4, 0, 1)))
    b, e = os.path.splitext(os.path.join(src, f)); nf = b + '_norm' + e
    if os.path.exists(nf): m = Image.open(nf).convert('RGB').crop((0, 0, w, w)).resize((S, S), Image.LANCZOS); q = np.asarray(m, float) / 255
    else:
        h = blur(l[..., 0], .8); s = 1.6; dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * s; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * s; z = 1 / np.sqrt(1 + dx * dx + dy * dy); q = np.stack([-dx * z, dy * z, z], 2) * .5 + .5
    q = q.copy(); q[..., 2] = np.clip(l[..., 0] / 2, 0, 1); N.append(q)  # Blau = Höhe/Helligkeit
for x, n, q in ((C, 'foto_c.jpg', 91), (N, 'foto_n.jpg', 90)): Image.fromarray((np.concatenate(x) * 255 + .5).astype('uint8')).save(os.path.join(out, n), quality=q, subsampling=0)
print(len(L), [os.path.getsize(os.path.join(out, n)) // 1024 for n in ('foto_c.jpg', 'foto_n.jpg')])
