#!/usr/bin/env python3
"""KEIN EINZIGER LAUT – Folge 2 „Die Luke“ (Roblox-Engine, Set 'bruchgrund' + neuer Hinterhof).
Gleicher Stil wie Folge 1: DU bist Jonas (POV, nie sichtbar, spricht nie), Du-Erzähler, Freunde sprechen dich an.
Anschluss an Folge 1 (verstecken oder rennen?): Die Gruppe schleicht – weder rennen noch bleiben – zur Hintertür.
Zum ersten Mal sieht man den Schattenläufer selbst (shot.mon). Cliffhanger: unter der Kellerluke klopft jemand."""
import json, math, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = lambda w, t, tone="", model=None: {"who": w, "text": t, "tone": tone, **({"model": model} if model else {})}
B = dict(set="bruchgrund", cut="hard", pre=0.08, post=0.14, min=1.4, dof=True, namesAll=True)
def S(**k): d = dict(B); d.update(k); return d
def face_to(p, q): return round(math.degrees(math.atan2(q[0] - p[0], q[1] - p[1])))
V4 = "eleven_v4"
def Q(mood): return f"[{mood}, close to the microphone]"
HEAD_Y = {"talia": 1.5, "elias": 1.38, "lena4": 1.0}
NAMES = ("talia", "lena4", "elias")

class Ort:
    """Ein Standort der Gruppe: Positionen, Augenhöhe von dir (Jonas), Blickziel."""
    def __init__(s, P, eye_y=1.62, target=None, drop=0.0):
        s.P = P; s.drop = drop; s.EYE = (P["jonas4"][0], eye_y, P["jonas4"][1]); s.T = target
    def me_face(s, n): return face_to(s.P[n], s.P["jonas4"])
    def grp(s, base=None, **ov):
        out = []
        for n in NAMES:
            c = {"who": n, "pos": list(s.P[n]), "face": face_to(s.P[n], s.T) if s.T else s.me_face(n), "pose": "stand", "scared": True, "noBlink": True}
            c.update(base or {}); c.update(ov.get(n) or {}); out.append(c)
        return out
    def me(s, **ov):  # Freunde schauen dich an
        return s.grp(**{n: {"face": s.me_face(n), **(ov.get(n) or {})} for n in NAMES})
    def pov(s, n, push=0.12, fov=48, b=0.55, dy=0.22, **k):
        P, E = s.P, s.EYE; dx, dz = P[n][0] - E[0], P[n][1] - E[2]; d = math.hypot(dx, dz); ux, uz = dx / d, dz / d
        cp = [E[0] - ux * b, E[1] - 0.06, E[2] - uz * b]; ct = [cp[0] + ux * push, cp[1] - 0.02, cp[2] + uz * push]
        return dict(camPos=cp, camTo=ct, look=[P[n][0], HEAD_Y[n] - dy - s.drop, P[n][1]], fov=fov, focus=n, **k)

# Laden (wie Ende Folge 1, Elias liegt nicht mehr – er ist wieder bei den anderen)
LADEN = Ort({"jonas4": (0.25, -1.9), "talia": (-0.75, -1.55), "lena4": (-0.15, -2.45), "elias": (0.9, -2.6)}, target=(-2.0, -0.6))
# an der Hintertür
TUER = Ort({"jonas4": (2.3, -6.15), "talia": (3.25, -5.55), "lena4": (1.65, -5.65), "elias": (2.85, -4.95)}, target=(2.6, -7.0))
# hinter dem Container (geduckt), Blick Richtung Hof/Hintertür
VERSTECK = Ort({"jonas4": (-4.05, -10.2), "talia": (-3.75, -11.25), "lena4": (-4.55, -10.85), "elias": (-4.7, -9.8)}, eye_y=1.35, target=(1.0, -10.5), drop=0.2)
LUKE = (-5.4, -9.0)
SNEAK = {"pose": "sneak"}
HOCK = {"pose": "fear", "sit": True}  # geduckt hinter dem Container
def toward(p, q, **k): d = (q[0] - p[0], q[1] - p[1]); return {"pose": "sneak", "move": [d[0], d[1]], "face": face_to(p, q), **k}

shots = [
 # --- HOOK: Anschluss Folge 1 – etwas kratzt an der Vordertür
 S(licht="daemmer", pre=0.05, cupFloor=True, camPos=[LADEN.EYE[0], LADEN.EYE[1], LADEN.EYE[2]], camTo=[LADEN.EYE[0] + 0.05, LADEN.EYE[1] - 0.02, LADEN.EYE[2] + 0.12],
   look=[1.15, 1.3, 0.2], lookTo=[1.1, 1.25, 0.25], fov=46, focus="tuer", povHands="low", namesAll=False, chars=LADEN.grp(talia={"pose": "fear"}, lena4={"pose": "mund"}),
   ton=[[0.0, "heart", 4.5, 0.6], [0.4, "knack", 1.4, 1.1, 0.5], [1.9, "nah", 2.6, 0.7, 2.0]], lines=[L("erz", "Er hat euch gehört. Und jetzt kratzt etwas an der Vordertür.")]),
 S(licht="dunkel", cupFloor=True, **LADEN.pov("talia", fov=46), chars=LADEN.me(talia={"pose": "finger"}), ton=[[0.5, "knack", 1.0, 0.7, 3.0]],
   lines=[L("talia", "Hintertür. Jetzt. Keinen Laut.", Q("hushed, urgent"), V4)]),
 S(licht="daemmer", cupFloor=True, camPos=[-2.6, 2.8, -1.0], camTo=[-2.3, 2.7, -1.4], look=[1.6, 0.6, -4.6], lookTo=[2.2, 0.6, -5.4], fov=50, focus="hinten",
   chars=LADEN.grp(talia=toward(LADEN.P["talia"], (2.6, -5.8), speed=0.4), lena4=toward(LADEN.P["lena4"], (2.2, -5.8), speed=0.35), elias=toward(LADEN.P["elias"], (3.0, -5.6), speed=0.35)),
   lines=[L("erz", "Ihr rennt nicht. Und ihr bleibt nicht. Ihr schleicht.")]),
 # --- DIE HINTERTÜR
 S(licht="hell", key=3, exp=1.35, camPos=[TUER.EYE[0], TUER.EYE[1] - 0.05, TUER.EYE[2]], camTo=[TUER.EYE[0] + 0.03, TUER.EYE[1] - 0.08, TUER.EYE[2] - 0.12],
   look=[2.3, 1.0, -6.9], fov=50, focus="hinten", povHands="reach", namesAll=False, chars=TUER.grp(), ton=[[0.3, "breath", 1.4, 0.8]],
   lines=[L("erz", "Du legst die Hand auf die Klinke …")]),
 S(licht="hell", pre=0, post=0, min=2.6, backOpen=[0, 1.75, 0.2, 2.4], camPos=[1.6, 0.35, -6.2], camTo=[1.7, 0.4, -6.35], look=[2.6, 1.1, -7.0], fov=40, focus="hinten", namesAll=False,
   chars=TUER.grp(), ton=[[0.3, "diele", 1.6, 1.0]], lines=[], duck=True),
 S(licht="dunkel", backOpen=1.75, **TUER.pov("elias", fov=44), chars=TUER.me(elias={"pose": "fear"}), lines=[L("elias", "Langsam … die quietscht.", Q("quietly, tense"), V4)]),
 # --- DER HINTERHOF
 S(licht="hell", backOpen=1.75, camPos=[-5.5, 5.2, -16.0], camTo=[-4.6, 4.6, -15.2], look=[1.5, 0.8, -8.5], lookTo=[1.8, 0.8, -9.0], fov=48, focus="hof", namesAll=False,
   chars=TUER.grp(), lines=[L("erz", "Der Hinterhof. Nebel. Stille. Und irgendwo da draußen: er.")]),
 S(licht="daemmer", backOpen=1.75, camPos=[TUER.EYE[0] + 0.05, TUER.EYE[1] - 0.05, TUER.EYE[2] + 0.05], camTo=[TUER.EYE[0] + 0.02, TUER.EYE[1] - 0.07, TUER.EYE[2] + 0.02],
   look=[TUER.P["lena4"][0], 0.75, TUER.P["lena4"][1]], fov=54, focus="lena4", chars=TUER.me(), lines=[L("lena4", "Wo sollen wir hin …?", Q("very quietly, scared"), V4)]),
 S(licht="daemmer", backOpen=1.75, **TUER.pov("talia", fov=46), chars=TUER.me(),
   lines=[L("talia", "Hinter den Container. Schnell.", Q("hushed, determined"), V4)]),
 S(licht="hell", backOpen=1.75, pre=0, post=0, min=2.6, camPos=[0.3, 0.25, -12.4], camTo=[0.1, 0.27, -12.6], look=[1.4, 0.7, -7.8], lookTo=[-1.6, 0.7, -9.8], fov=48, focus="hof", namesAll=False,
   chars=TUER.grp(talia={"pos": [1.6, -7.6], **toward((1.6, -7.6), (-3.75, -11.25), speed=0.6)}, lena4={"pos": [1.1, -7.4], **toward((1.1, -7.4), (-4.55, -10.85), speed=0.55)}, elias={"pos": [2.0, -7.3], **toward((2.0, -7.3), (-4.7, -9.8), speed=0.6)}),
   ton=[[0.2, "breath", 2.0, 0.7]], lines=[]),
 # --- HINTER DEM CONTAINER
 S(licht="hell", backOpen=1.75, camPos=[VERSTECK.EYE[0], VERSTECK.EYE[1], VERSTECK.EYE[2]], camTo=[VERSTECK.EYE[0] + 0.06, VERSTECK.EYE[1] - 0.02, VERSTECK.EYE[2] - 0.05],
   look=[0.5, 1.3, -8.2], lookTo=[1.2, 1.3, -8.0], fov=50, focus="container", povHands="low", namesAll=False, chars=VERSTECK.grp(base=HOCK),
   ton=[[0.2, "heart", 4.0, 0.6]], lines=[L("erz", "Hinter dem Container machst du dich ganz klein.")]),
 # Monster kommt durch die Hintertür (zum ersten Mal sichtbar – halb im Nebel)
 S(licht="hell", backOpen=1.75, pre=0, post=0, min=4.0, camPos=[5.2, 0.7, -11.4], camTo=[5.1, 0.7, -11.3], look=[2.5, 1.5, -7.4], lookTo=[2.3, 1.4, -8.6], fov=42, focus="hinten", namesAll=False,
   mon={"p": [2.6, -6.4, 2.3, -8.6], "t": [0.3, 3.8], "speed": 0.55, "search": 1}, chars=VERSTECK.grp(base=HOCK),
   ton=[[0.0, "nah", 4.0, 0.9, 0.0], [0.8, "knack", 1.4, 1.1, 0.4], [2.6, "knack", 1.2, 1.0, 2.0]], lines=[], duck=True),
 S(licht="dunkel", backOpen=1.75, fill=0.25, key=2.5, **VERSTECK.pov("lena4", fov=52), chars=VERSTECK.me(lena4={"pose": "mund", "sit": True}, talia=HOCK, elias=HOCK), ton=[[0.2, "knack", 1.2, 0.8, 3.0]], lines=[]),
 S(licht="daemmer", backOpen=1.75, pre=0, post=0, min=5.2, camPos=[-1.35, 0.55, -11.3], camTo=[-1.3, 0.6, -11.15], look=[2.0, 1.6, -9.4], lookTo=[2.6, 1.5, -12.0], fov=44, focus="hof", namesAll=False,
   mon={"p": [2.3, -8.6, 2.9, -12.6], "t": [0.0, 5.2], "speed": 0.5, "search": 1}, chars=VERSTECK.grp(base=HOCK),
   ton=[[0.0, "nah", 5.2, 0.8, 4.0], [1.5, "knack", 1.4, 1.0, 1.0]], lines=[L("erz", "Zum ersten Mal siehst du ihn. Den Schattenläufer.")], duck=True),
 S(licht="dunkel", backOpen=1.75, fill=0.25, key=2.5, **VERSTECK.pov("elias", fov=54), chars=VERSTECK.me(elias={"pose": "fear", "sit": True}, talia=HOCK, lena4=HOCK),
   lines=[L("elias", "Er … er hat ja gar keine Augen.", Q("quietly, trembling"), V4)]),
 S(licht="dunkel", backOpen=1.75, fill=0.25, key=2.5, **VERSTECK.pov("talia", fov=46), chars=VERSTECK.me(talia=HOCK, elias=HOCK, lena4=HOCK), ton=[[0.4, "knack", 1.2, 0.7, 1.5]],
   lines=[L("talia", "Er braucht keine. Er hört dich atmen.", Q("very quietly, tense"), V4)]),
 # Monster bleibt beim Lieferwagen stehen und lauscht
 S(licht="hell", backOpen=1.75, camPos=[-0.9, 0.6, -9.6], camTo=[-0.8, 0.6, -9.7], look=[2.9, 1.6, -12.6], fov=40, focus="wagen", namesAll=False,
   mon={"p": [2.9, -12.6, 2.9, -12.6], "t": [0, 1], "walk": 0, "search": 1, "jaw": 0.35, "ry": -2.2}, chars=VERSTECK.grp(base=HOCK),
   ton=[[0.1, "knack", 1.5, 1.2, 4.0], [1.6, "nah", 2.0, 0.6, 6.0]], lines=[L("erz", "Er bleibt stehen. Er lauscht.")]),
 # --- CLIFFHANGER: von unten klopft es an der Kellerluke
 S(licht="daemmer", backOpen=1.75, pre=0, post=0, min=2.8, camPos=[-4.6, 1.25, -7.95], camTo=[-4.7, 1.2, -8.05], look=[-5.4, 0.15, -9.0], fov=50, knock=[0.4, 0.95, 1.5], focus="luke", namesAll=False,
   chars=VERSTECK.grp(base=HOCK), ton=[[0.4, "clank", 0, 1.2], [0.95, "clank", 0, 1.25], [1.5, "clank", 0, 1.35]], lines=[], duck=True),
 S(licht="dunkel", backOpen=1.75, fill=0.25, key=2.5, **VERSTECK.pov("lena4", fov=50), chars=VERSTECK.me(lena4={"pose": "mund", "sit": True, "face": face_to(VERSTECK.P["lena4"], LUKE)}, talia=HOCK, elias=HOCK),
   lines=[L("erz", "Unter der Kellerluke klopft jemand.")]),
 S(licht="hell", backOpen=1.75, pre=0, post=0, min=2.4, camPos=[-0.5, 0.9, -9.6], camTo=[-0.4, 0.9, -9.7], look=[2.9, 1.7, -12.6], fov=40, focus="wagen", namesAll=False,
   mon={"p": [2.9, -12.6, 2.9, -12.6], "walk": 0, "search": 1, "jaw": 0.5, "ry": -2.2, "ry2": -1.0, "t": [0.2, 1.6]}, chars=VERSTECK.grp(base=HOCK),
   ton=[[0.0, "knack", 1.3, 1.3, 3.3], [0.6, "hit", 1.8, 0.8]], lines=[L("erz", "Und der Schattenläufer dreht sich um.")]),
 S(licht="dunkel", backOpen=1.75, fill=0.25, key=2.5, **VERSTECK.pov("talia", fov=44), chars=VERSTECK.me(talia=HOCK, elias=HOCK, lena4={"pose": "mund", "sit": True}), ton=[[0.3, "knack", 1.0, 0.9, 2.6]],
   lines=[L("talia", "Wenn wir die Luke aufmachen, hört er uns.", Q("quietly, scared"), V4)]),
 S(licht="dunkel", backOpen=1.75, fill=0.25, key=2.5, **VERSTECK.pov("elias", fov=54), chars=VERSTECK.me(elias={"pose": "fear", "sit": True}, talia=HOCK, lena4=HOCK),
   lines=[L("elias", "Und wenn wir's nicht tun …?", Q("quietly, desperate"), V4)]),
 # --- HARTER CLIFFHANGER + A/B
 S(licht="daemmer", backOpen=1.75, pre=0.1, post=0.4, min=6.0, camPos=[-6.9, 0.45, -12.0], camTo=[-6.7, 0.5, -11.7], look=[-4.9, 0.6, -9.4], lookTo=[-5.1, 0.6, -9.2], fov=50, knock=[0.8, 4.0], focus="luke", namesAll=False,
   chars=VERSTECK.grp(base=HOCK, lena4={"pose": "mund", "sit": True}), ton=[[0.0, "heart", 7.0, 0.7], [0.8, "clank", 0, 0.9], [2.6, "knack", 1.2, 0.8, 1.0], [4.0, "clank", 0, 0.8]],
   subs=False, lines=[L("erz", "Was tust du? Öffnest du die Luke – oder schleichst du weiter zum Tor? Folge drei zeigt, wie es weitergeht.")]),
]
ep = {"nr": 102, "titel": "Die Luke", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "2", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '102.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
