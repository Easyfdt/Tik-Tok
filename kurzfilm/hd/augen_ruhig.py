# augen_ruhig.py : nimmt den Hauttexturen aelterer Gesichter (altmann, altfrau) die roten, dunklen Augenraender. Falten und Lidlinien bleiben.
import sys, numpy as np
from PIL import Image, ImageFilter
for q, z in zip(sys.argv[1::2], sys.argv[2::2]):
    im = Image.open(q).convert('RGB'); W, H = im.size; a = np.asarray(im).astype(float); b = np.asarray(im.filter(ImageFilter.GaussianBlur(9))).astype(float)
    y, x = np.mgrid[0:H, 0:W]; m = np.zeros((H, W))
    for cy in (.483, .588): m = np.maximum(m, np.exp(-(((x / W - .565) / .085) ** 2 + ((y / H - cy) / .072) ** 2) ** 2))
    ziel = np.array([206., 196., 190.]); neu = np.clip(ziel * np.clip(a / b, .55, 1.15), 0, 255); k = (m * .82)[..., None]
    Image.fromarray((a * (1 - k) + neu * k).astype('uint8')).save(z, quality=95)
