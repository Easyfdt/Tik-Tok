#!/usr/bin/env python3
"""Gruselige Hintergrundmusik (synthetisch, lizenzfrei) für YouTube-Fassungen.
Aufruf: python3 grusel_musik.py LAENGE_SEK SEED OUT.wav
Drone + dissonante Fläche + Spieluhr + leiser Herzschlag, mit Hall."""
import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
dur, seed, out = float(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
rng = np.random.default_rng(seed)
n = int(dur * SR); t = np.arange(n) / SR

def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def saw(f, ph=0): return 2 * ((t * f + ph) % 1) - 1

# 1) tiefer Drone (A1 + leicht verstimmte Kopie), langsam atmend
root = 33 + int(rng.integers(0, 4))
drone = sum(saw(hz(root) * d, rng.random()) for d in (1, 1.003, 0.997, 2.001))
drone = lp(drone, 220) * (0.55 + 0.25 * np.sin(2 * np.pi * t / 11.0))

# 2) dissonante Fläche (verminderter Akkord + kleine Sekunde), schwellend
pad = np.zeros(n)
for m in (root + 24, root + 27, root + 30, root + 25):
    f = hz(m)
    pad += np.sin(2 * np.pi * f * t + 0.4 * np.sin(2 * np.pi * 0.13 * t)) \
         + 0.3 * np.sin(2 * np.pi * 2 * f * t)
pad = lp(pad, 900) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 17.0 - 1.5)) ** 2

# 3) Spieluhr: vereinzelte hohe Töne in Moll, mit Ausklang
box = np.zeros(n)
scale = [0, 3, 5, 6, 7, 10, 12, 13, 15]
pos = 2.0
while pos < dur - 3:
    m = root + 48 + scale[int(rng.integers(0, len(scale)))]
    L = int(2.5 * SR); i = int(pos * SR); tt = np.arange(L) / SR
    note = (np.sin(2 * np.pi * hz(m) * tt) + 0.25 * np.sin(2 * np.pi * hz(m) * 3.01 * tt)) * np.exp(-tt * 2.2)
    e = min(n, i + L); box[i:e] += note[:e - i]
    pos += float(rng.choice([1.2, 1.6, 2.4, 3.2, 4.8]))

# 4) leiser Herzschlag
hb = np.zeros(n); L = int(0.25 * SR); tt = np.arange(L) / SR
thump = np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 22)
pos = 1.0
while pos < dur - 1:
    for off, g in ((0, 1.0), (0.28, 0.7)):
        i = int((pos + off) * SR); e = min(n, i + L); hb[i:e] += g * thump[:e - i]
    pos += 1.15

# Hall (Rausch-Impulsantwort)
ir_t = np.arange(int(2.8 * SR)) / SR
ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 2.4); ir /= np.abs(ir).sum() ** 0.5 * 40
def verb(x, wet): return x + wet * fftconvolve(x, ir)[:n]

mix = 0.55 * drone + 0.35 * pad + verb(0.30 * box, 1.2) + 0.45 * hb
mix = verb(mix, 0.35)
fade = np.minimum(1, np.minimum(t / 2.5, (dur - t) / 2.5))
mix *= fade
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.8
st = np.stack([mix, np.roll(mix, int(0.012 * SR))], 1)
wavfile.write(out, SR, (st * 32767).astype(np.int16))
