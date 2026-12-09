#!/usr/bin/env python3
"""KEIN EINZIGER LAUT – Folge 1 „Das erste Knacken“ (Roblox-Engine, Set 'bruchgrund').
Monster in dieser Folge NIE direkt sichtbar: nur Schatten (shot.schatten), Fühler-Klicken, Kratzen.
Licht wechselt hell/daemmer/dunkel (shot.licht). 'ton' = fokussierte Einzelgeräusche relativ zum Shot-Start
[dt, typ, len, gain] – werden von laut/tools/post_laut.py auf die Timeline gelegt."""
import json, math, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = lambda w, t, tone="": {"who": w, "text": t, "tone": tone}
B = dict(set="bruchgrund", cut="hard", pre=0.15, post=0.25, min=2.6, dof=True)
def S(**k): d = dict(B); d.update(k); return d
def face_to(p, q): return round(math.degrees(math.atan2(q[0] - p[0], q[1] - p[1])))

P = {"jonas4": (0.25, -1.9), "talia": (-0.75, -1.55), "lena4": (-0.15, -2.45), "elias": (1.75, -2.95)}
CUP = (-3.0, -3.2)
def C(n, **k):
    c = {"who": n, "pos": list(P[n]), "face": face_to(P[n], CUP), "pose": "stand", "scared": True}; c.update(k); return c
def grp(**ov): return [C(n, **(ov.get(n) or {})) for n in ("jonas4", "talia", "lena4", "elias")]
WIN = (-2.0, 0.6)   # Blick nach draußen durchs zerbrochene Schaufenster

shots = [
 # 0 HOOK (Du-Form): Becher rollt über die Werkbank – tiefe Kamera auf Plattenhöhe, langsamer Push
 S(licht="hell", pre=0.1, min=4.2, cup=[-3.34, -3.04, 0.0, 4.4],
   camPos=[-2.55, 1.0, -2.35], camTo=[-2.75, 0.99, -2.6], look=[-3.25, 0.96, -3.2], lookTo=[-3.08, 0.96, -3.2], fov=40, focus="werkbank",
   chars=grp(), ton=[[0.0, "roll", 4.4, 1.1], [1.2, "breath", 1.0, 0.7]],
   lines=[L("erz", "Du versteckst dich in einer zerstörten Stadt – und direkt vor dir rollt ein Metallbecher über die Kante …")]),
 # 1 Lena presst die Hände vor den Mund – Froschperspektive, dunkel
 S(licht="dunkel", pre=0, post=0, min=2.2, cup=[-3.04, -3.0, 0, 2.2], cam="tief", focus="lena4", angle=-90, dist=1.7, push=0.35, h=-0.35,
   chars=grp(lena4={"pose": "mund", "noBlink": True}), ton=[[0.1, "breath", 1.4, 1.0], [0.0, "heart", 2.2, 0.6]], lines=[]),
 # 2 ERZÄHLER-EINSTIEG: Kran über der Hauptstraße, hell, Schild lesbar
 S(licht="hell", pre=0.2, min=4.0, camPos=[-4.5, 6.5, 13.0], camTo=[-2.5, 3.2, 8.5], look=[0, 2.4, 0], lookTo=[-0.6, 2.1, -0.5], fov=46, focus="strasse",
   chars=grp(), lines=[L("erz", "In Bruchgrund bedeutet ein einziger Laut den Tod.")]),
 # 3 Aufsicht durch das Deckenloch auf die vier – dunkel
 S(licht="dunkel", pre=0.1, min=3.6, camPos=[-3.3, 3.05, -0.5], camTo=[-3.0, 2.9, -0.8], look=[0.3, 0.3, -2.3], fov=50, focus="laden",
   chars=grp(talia={"pose": "look"}, elias={"pose": "look"}), lines=[L("erz", "Vier Überlebende. Und draußen … patrouilliert der Tod.")]),
 # 4 Schleichen auf Zehenspitzen – Verfolgerkamera auf Kniehöhe, Dämmerlicht
 S(licht="daemmer", pre=0, post=0, min=3.3, camPos=[-2.6, 0.6, -3.7], camTo=[-2.4, 0.55, -3.35], look=[-0.4, 0.8, -2.0], lookTo=[-1.0, 0.75, -2.2], fov=46,
   chars=grp(jonas4={"pose": "sneak", "move": [-0.9, -0.5], "face": face_to(P["jonas4"], CUP)},
             talia={"pose": "sneak", "move": [-0.7, -0.6], "face": face_to(P["talia"], CUP)},
             lena4={"pose": "sneak", "move": [-0.6, -0.3], "face": face_to(P["lena4"], CUP), "speed": 0.3}),
   ton=[[0.4, "breath", 1.3, 0.8], [2.2, "breath", 1.2, 0.7]], lines=[]),
 # 5 Talia zeigt Handzeichen: stehen bleiben – Low-Angle-Close
 S(licht="dunkel", cam="tief", focus="talia", angle=-110, dist=2.0, push=0.4, h=-0.55, min=2.4,
   chars=grp(talia={"pose": "finger"}), lines=[L("talia", "Psst …", "whispering")]),
 # 6 Becher erreicht die Kante und fällt – Kamera am Boden, hell (Lichtschacht)
 S(licht="hell", pre=0, post=0.2, min=3.4, cup=[-3.04, -2.97, 0, 0.9], cupFall=0.9,
   camPos=[-2.75, 1.08, -1.7], camTo=[-2.8, 1.05, -1.95], look=[-3.05, 0.96, -3.2], lookTo=[-2.8, 0.25, -3.1], fov=50, focus="werkbank",
   chars=grp(), ton=[[0.0, "roll", 0.9, 0.9], [1.25, "clank", 0, 1.4], [1.3, "sting", 0, 0.5]], lines=[]),
 # 7 Talia: „Nicht bewegen …“ – Froschperspektive, dunkel
 S(licht="dunkel", cupFloor=True, cam="frosch", focus="talia", angle=-125, dist=1.6,
   chars=grp(talia={"pose": "fear"}), lines=[L("talia", "Nicht bewegen …", "terrified whisper")]),
 # 8 Jonas: „Kein Ton.“ – harter Close, leicht gekippt
 S(licht="dunkel", cupFloor=True, cam="dutch", focus="jonas4", angle=-100, roll=-10,
   chars=grp(), lines=[L("jonas4", "Kein Ton.", "calm, urgent whisper")]),
 # 9 STILLE: Blick durchs Schaufenster – ein riesiger Schatten gleitet über den Gehweg (Monster selbst unsichtbar)
 S(licht="hell", cupFloor=True, pre=0, post=0, min=4.4, camPos=[-1.5, 1.6, -2.8], camTo=[-1.7, 1.55, -2.2], look=[-2.0, 0.2, 3.0], lookTo=[-2.2, 0.15, 3.2], fov=46, focus="fenster",
   schatten=[-11.0, 7.0, 0.4, 4.4, 3.6], chars=grp(lena4={"pose": "mund"}),
   ton=[[0.2, "heart", 4.0, 0.8], [1.6, "click", 0, 1.0], [2.5, "click", 0, 0.8], [3.3, "click", 0, 1.0]], lines=[], duck=True),
 # 10 Lena flüstert – Close, dunkel
 S(licht="dunkel", cupFloor=True, cam="close", focus="lena4", angle=-80,
   chars=grp(lena4={"pose": "mund"}), lines=[L("lena4", "Ist er weg …?", "tiny frightened whisper")]),
 # 11 Jonas schüttelt den Kopf – OTS über Lena
 S(licht="dunkel", cupFloor=True, cam="ots", over="lena4", focus="jonas4", side=-1,
   chars=grp(jonas4={"face": face_to(P["jonas4"], P["lena4"])}, lena4={"face": face_to(P["lena4"], P["jonas4"])}),
   lines=[L("jonas4", "Nein. Er hört zu.", "barely audible whisper")]),
 # 12 Elias will helfen – Track auf Kniehöhe, hell
 S(licht="hell", cupFloor=True, cam="tief", focus="elias", angle=-55, dist=2.4, push=0.5, h=-0.6,
   chars=grp(elias={"face": face_to(P["elias"], P["lena4"])}), lines=[L("elias", "Ich komm zu euch rüber …", "nervous whisper")]),
 # 13 Talia: Nein! (Handzeichen) – Close
 S(licht="dunkel", cupFloor=True, cam="close", focus="talia", angle=150, min=1.8,
   chars=grp(talia={"pose": "finger", "face": face_to(P["talia"], P["elias"])}), lines=[L("talia", "Elias, nicht!", "sharp whisper")]),
 # 14 Elias' Schuh auf dem losen Brett – Kamera auf dem Boden, Kratz-Klick
 S(licht="dunkel", cupFloor=True, pre=0, post=0, min=3.0, plank=1.3,
   camPos=[2.3, 0.35, -1.3], camTo=[2.15, 0.3, -1.5], look=[1.15, 0.15, -2.4], fov=38, focus="tuer",
   chars=grp(elias={"pose": "sneak", "pos": [1.55, -2.85], "move": [-0.4, 0.55], "speed": 0.22, "face": -35}),
   ton=[[1.3, "scrape", 0, 1.6]], lines=[], duck=True),
 # 15 Alle erstarren – Aufsicht, Kamera senkt sich (Kran), hell
 S(licht="hell", cupFloor=True, pre=0, post=0, min=2.6, camPos=[3.3, 3.1, -0.6], camTo=[3.0, 2.6, -0.9], look=[0.4, 0.4, -2.4], fov=48, focus="laden",
   chars=grp(elias={"pos": [1.17, -2.3], "pose": "fear", "face": -35}, talia={"pose": "fear"}, lena4={"pose": "mund"}),
   ton=[[0.4, "click", 0, 1.2], [0.9, "click", 0, 1.3], [1.4, "hiss", 1.4, 1.0]], lines=[]),
 # 16 Draußen: der Schatten rast aufs Fenster zu – dunkel, schneller Schattenstrich
 S(licht="hell", cupFloor=True, pre=0, post=0, min=1.8, camPos=[-1.3, 1.5, -2.2], camTo=[-1.45, 1.5, -1.8], look=[-2.0, 0.2, 3.0], fov=48, focus="fenster",
   schatten=[8.0, -3.0, 0.1, 1.2, 3.2], chars=grp(elias={"pos": [1.17, -2.3], "pose": "fear", "face": -35}),
   ton=[[0.1, "scrape", 0, 1.2], [0.3, "hiss", 1.2, 1.3], [0.7, "sting", 0, 0.9]], lines=[]),
 # 17 CLIFFHANGER + A/B: langsamer Push auf die Gruppe, dunkel
 S(licht="dunkel", cupFloor=True, pre=0.2, post=0.6, min=7.5, cam="tief", focus="gruppe", angle=200, dist=4.2, push=1.0, h=-0.9, arc=0.3,
   chars=grp(elias={"pos": [1.17, -2.3], "pose": "fear", "face": -35}, talia={"pose": "fear"}, lena4={"pose": "mund"}),
   ton=[[0.0, "heart", 7.0, 0.7]],
   lines=[L("erz", "Es hat euch gehört. Was tust du? Versteckst du dich im Dunkeln – oder rennst du sofort durch die Hintertür? Jede Folge ein neues Überlebens-Dilemma. Folge Mystery Lost für Folge zwei.")]),
]
ep = {"nr": 101, "titel": "Das erste Knacken", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "1", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '101.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
