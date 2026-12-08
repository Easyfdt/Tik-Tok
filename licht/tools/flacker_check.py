#!/usr/bin/env python3
"""Flacker-Prüfung für jede Folge von WENN DAS LICHT STIRBT (Pflicht vor dem Posten).
Misst Bild-zu-Bild-Sprünge innerhalb jeder Einstellung (Schnitte aus timeline.json ausgenommen):
  - Gesamthelligkeit (Licht, Nebel, Effekte)
  - 3x3-Raster: lokale Sprünge (Gesichter, Augen, Laternen, Scheinwerfer)
Ein Sprung zählt nur, wenn er sofort wieder zurückgeht ODER größer als das Limit ist.
Nutzung: flacker_check.py <render.mp4> <timeline.json> [--limit 6]
Exit-Code 1 = Flackern gefunden (Folge NICHT posten, Ursache beheben, neu rendern)."""
import sys, json, subprocess, numpy as np
vid, tlp = sys.argv[1], sys.argv[2]
LIM = float(sys.argv[sys.argv.index('--limit') + 1]) if '--limit' in sys.argv else 6.0
tl = json.load(open(tlp)); fps = tl['fps']; cuts = [s['t0'] for s in tl['shots']] + [tl['duration']]
W, H = 108, 192
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vid, '-t', str(tl['duration']), '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
d = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(float)
# Untertitel-/HUD-Zonen ausblenden (Text darf erscheinen)
mask = np.ones((H, W), bool); mask[:38, :] = False  # Titelzeile + Folgen-Overlay; mask[95:140, :] = False
def cell(img, r, c): return img[r * 64:(r + 1) * 64, c * 36:(c + 1) * 36][mask[r * 64:(r + 1) * 64, c * 36:(c + 1) * 36]].mean()
g = np.array([f[mask].mean() for f in d])
cells = np.array([[cell(f, r, c) for r in range(3) for c in range(3)] for f in d])
near_cut = lambda i: any(abs(i / fps - c) < 4.5 / fps for c in cuts)  # Encoder-Versatz von 1–3 Bildern
bad = []
for i in range(1, len(d) - 1):
    if near_cut(i) or near_cut(i + 1): continue
    for name, a, b, c in [('gesamt', g[i - 1], g[i], g[i + 1])] + [(f'zone{k}', cells[i - 1, k], cells[i, k], cells[i + 1, k]) for k in range(9)]:
        j1, j2 = b - a, c - b
        lim = LIM * (0.6 if name == 'gesamt' else 1)
        if abs(j1) > lim * 1.8 or (abs(j1) > lim and abs(j2) > lim and np.sign(j1) != np.sign(j2)):
            bad.append((round(i / fps, 2), name, round(j1, 1), round(j2, 1)))
if bad:
    print(f'FLACKERN: {len(bad)} Stellen'); [print('  t=%.2fs %s Sprung %+.1f / %+.1f' % x) for x in bad[:25]]; sys.exit(1)
print(f'OK – kein Flackern ({len(d)} Bilder, max. Gesamtsprung {np.abs(np.diff(g)).max():.1f} inkl. Schnitte)')
