#!/usr/bin/env python3
"""Ton für KEIN EINZIGER LAUT: durchgehender Sub-Bass-Drone + Gruselflächen, Stille-Kontrast,
extrem fokussierte Einzelgeräusche. Aufruf: ton.py CUES.json OUT.wav
CUES.json: {"dur": 15, "events": [{"t": 0.2, "type": "roll", "len": 2.9}, {"t": 7.85, "type": "click"}, ...],
            "duck": [[12.6, 13.9]]  # Drone kurz fast weg (Stille-Kontrast)
           }
Typen: roll (Metallbecher rollt), clank (Becher fällt/schlägt auf), click (Fühler-Klicken), hiss (Fauchen),
       creak (Holzbrett knarrt), breath (Atem), heart (Herzschlag-Datei), riser (Anschwellen-Datei),
       sting (tiefer Schlag), scrape (Kratz-Klick)."""
import json, sys, subprocess, numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
rng = np.random.default_rng(7)
ASSETS = __file__.rsplit('/laut/', 1)[0] + '/echo/assets/sfx/'

def bp(x, lo, hi, order=4):
    return sosfilt(butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)
def lp(x, f, order=4):
    return sosfilt(butter(order, f, btype='low', fs=SR, output='sos'), x)
def hp(x, f, order=4):
    return sosfilt(butter(order, f, btype='high', fs=SR, output='sos'), x)
def env(n, a, r):
    e = np.ones(n); ai = int(a * SR); ri = int(r * SR)
    if ai: e[:ai] = np.linspace(0, 1, ai)
    if ri: e[-ri:] *= np.linspace(1, 0, ri)
    return e
def load(name):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', ASSETS + name, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)

SFX2 = __file__.rsplit('/tools/', 1)[0] + '/assets/sfx/'
def clip(name, off=0.0, L=None, peak=0.8):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', SFX2 + name, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    x = x[int(off * SR):] if L is None else x[int(off * SR): int((off + L) * SR)]
    if len(x) == 0: return np.zeros(1)
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    return x * env(len(x), 0.03, min(0.4, len(x) / SR * 0.3))

def drone(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    lfo = 0.5 + 0.5 * np.sin(2 * np.pi * 0.07 * t)
    sub = 0.55 * np.sin(2 * np.pi * 36 * t + 0.3 * np.sin(2 * np.pi * 0.11 * t)) + 0.35 * np.sin(2 * np.pi * 54.3 * t) * lfo
    brown = np.cumsum(rng.standard_normal(n)); brown -= lp(brown, 0.5, 2); brown /= np.max(np.abs(brown)) + 1e-9
    rumble = lp(brown, 160) * 0.9
    # dissonante Gruselfläche (leise, langsam schwebend)
    pad = sum(np.sin(2 * np.pi * f * t + 2 * np.sin(2 * np.pi * 0.05 * t + i)) for i, f in enumerate([110, 116.5, 164.8, 233.1])) * 0.05
    pad = lp(pad, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.09 * t))
    air = hp(rng.standard_normal(n), 3000) * 0.006  # Raumrauschen
    return sub * 0.5 + rumble * 0.35 + pad + air

def ev_roll(L):
    n = int(L * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    # Metall-Rollen: Resonanzen + Holperer im Rhythmus der Umdrehung
    rot = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 3.3 * t)) * 0.3
    x = sum(bp(noise, f * 0.97, f * 1.03, 2) for f in [1850, 2900, 4100]) * 0.9 + bp(noise, 300, 900) * 0.25
    return x * rot * env(n, 0.15, 0.25) * 0.35
def ev_clank():
    n = int(1.6 * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in [(1320, 3.2), (2210, 4.5), (3560, 6), (5100, 9), (720, 2.5)])
    x += rng.standard_normal(n) * np.exp(-t * 40) * 0.6
    return x * 0.3
def ev_click():
    n = int(0.12 * SR); t = np.arange(n) / SR
    x = hp(rng.standard_normal(n), 2500) * np.exp(-t * 90) + np.sin(2 * np.pi * 900 * t) * np.exp(-t * 60) * 0.5
    y = np.zeros(int(0.25 * SR)); y[:n] += x; y[int(0.07 * SR):int(0.07 * SR) + n] += x * 0.6  # Doppel-Klick
    return y * 0.45
def ev_hiss(L=1.4):
    n = int(L * SR); t = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 1200, 7000) * (1 + 0.5 * np.sin(2 * np.pi * 9 * t)) + lp(rng.standard_normal(n), 300) * 0.8
    gr = np.sin(2 * np.pi * 70 * t + 3 * np.sin(2 * np.pi * 13 * t)) * 0.3  # Grollen
    return (x * 0.25 + gr) * env(n, 0.25, 0.5) * 0.6
def ev_creak():
    n = int(0.7 * SR); t = np.arange(n) / SR
    f = 380 + 120 * np.sin(2 * np.pi * 1.3 * t)
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (rng.random(n) < 0.35)
    return bp(x.astype(float), 300, 2400) * env(n, 0.05, 0.2) * 0.35
def ev_scrape():
    x = ev_creak()[: int(0.35 * SR)] * 1.4; c = ev_click()[: int(0.1 * SR)] * 1.6
    y = np.zeros(int(0.6 * SR)); y[: len(x)] += x; y[int(0.33 * SR): int(0.33 * SR) + len(c)] += c
    return y
def ev_breath(L=1.2):
    n = int(L * SR); t = np.arange(n) / SR
    return bp(rng.standard_normal(n), 400, 2600) * np.sin(np.pi * t / L) ** 2 * 0.12
def ev_sting():
    n = int(3.0 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 42 * t) * np.exp(-t * 1.2) + lp(rng.standard_normal(n), 120) * np.exp(-t * 3) * 1.5
    return x * 0.8

def ev_glocke(L=6.0):
    # Kirchenglocke: inharmonische Teiltöne (Hum, Prime, Terz, Quinte, Oktave), langer Ausklang
    n = int(L * SR); t = np.arange(n) / SR; f0 = 196.0
    parts = [(0.5, 1.0, 0.35), (1.0, 0.9, 0.6), (1.19, 0.55, 0.9), (1.5, 0.4, 1.1), (2.0, 0.5, 1.4), (2.51, 0.25, 2.0), (3.0, 0.18, 2.6)]
    x = sum(a * np.sin(2 * np.pi * f0 * r * t + 0.4 * np.sin(2 * np.pi * 1.7 * t)) * np.exp(-t * d) for r, a, d in parts)
    x += hp(rng.standard_normal(n), 1500) * np.exp(-t * 30) * 0.3  # Klöppelschlag
    return x * env(n, 0.003, 0.5) * 0.45

def ev_motor(L=6.0):
    # Dieselmotor: Anlasser-Stottern, dann tiefes pulsierendes Brummen (Zündtakt), langsam hochdrehend
    n = int(L * SR); t = np.arange(n) / SR
    f = 9 + 7 * np.clip(t / 3.0, 0, 1)  # Zündfrequenz
    ph = 2 * np.pi * np.cumsum(f) / SR
    puls = (0.5 + 0.5 * np.sin(ph)) ** 3
    body = sum(a * np.sin(ph * h) for h, a in [(4, 0.6), (6, 0.35), (8, 0.25), (11, 0.12)])
    x = body * (0.4 + 0.6 * puls) + lp(rng.standard_normal(n), 400) * puls * 0.8
    start = np.clip(t / 0.9, 0, 1)
    crank = np.where(t < 0.9, np.sin(2 * np.pi * 5 * t) ** 8, 1.0)
    return x * start * crank * env(n, 0.05, 0.6) * 0.5
def ev_rattern(L=6.0, rate=1.6):
    # Räder über Schienenstöße: klack-klack, im Takt
    n = int(L * SR); y = np.zeros(n); c = ev_click()[: int(0.1 * SR)] * 0.9
    tt = 0.0
    while tt < L - 0.3:
        for off in (0.0, 0.12):
            i = int((tt + off) * SR); j = min(n, i + len(c)); y[i:j] += c[: j - i] * (1.0 if off == 0 else 0.8)
        tt += 1.0 / rate
    return lp(y, 2500) * 1.6 + lp(rng.standard_normal(n), 200) * 0.08

def main():
    cues = json.load(open(sys.argv[1])); dur = cues['dur']; n = int(dur * SR)
    t = np.arange(n) / SR
    d = drone(dur)
    g = np.ones(n)
    for a, b in cues.get('duck', []):  # Stille-Kontrast: Drone fast weg, weich
        k = np.clip(np.minimum((t - a) / 0.25, (b - t) / 0.4), 0, 1)
        g *= 1 - 0.85 * k
    g *= np.clip(t / 0.4, 0, 1)  # weicher Start
    mix = d * g * cues.get('droneGain', 1.0)
    for e in cues['events']:
        ty = e['type']
        x = {'roll': lambda: ev_roll(e.get('len', 2)), 'clank': ev_clank, 'click': ev_click, 'hiss': lambda: ev_hiss(e.get('len', 1.4)),
             'creak': ev_creak, 'scrape': ev_scrape, 'breath': lambda: ev_breath(e.get('len', 1.2)), 'sting': ev_sting, 'glocke': lambda: ev_glocke(e.get('len', 6.0)), 'motor': lambda: ev_motor(e.get('len', 6.0)), 'rattern': lambda: ev_rattern(e.get('len', 6.0), e.get('off', 1.6) or 1.6),
             'knack': lambda: clip('knacken.mp3', e.get('off', 0.5), e.get('len', 2.0), 0.85), 'nah': lambda: clip('monster_nah.mp3', e.get('off', 0.0), e.get('len', 4.0), 0.8), 'diele': lambda: clip('diele.mp3', e.get('off', 0.0), e.get('len', 2.0), 0.8), 'hit': lambda: clip('hit.mp3', e.get('off', 0.0), e.get('len', 3.0), 0.95),
             'heart': lambda: load('heartbeat.mp3')[: int(e.get('len', 3) * SR)] * env(int(e.get('len', 3) * SR), 0.1, 0.4) * 0.9,
             'riser': lambda: load('riser.mp3')[: int(e.get('len', 5) * SR)] * 0.5}[ty]()
        x = x * e.get('gain', 1.0)
        i = int(e['t'] * SR); j = min(n, i + len(x)); mix[i:j] += x[: j - i]
    mix = mix / max(1e-9, np.max(np.abs(mix))) * 0.89
    mix = np.clip(mix, -1, 1)
    st = np.stack([mix, mix], 1)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', sys.argv[2]], input=st.astype(np.float32).tobytes(), check=True)

if __name__ == '__main__':
    main()
