#!/usr/bin/env python3
"""KEIN EINZIGER LAUT – Folge 1 „Das erste Knacken“ (Roblox-Engine, Set 'bruchgrund').
v3: DU bist Jonas (POV, nie sichtbar, spricht nie). Erzähler in Du-Form, Talia/Elias/Lena sprechen dich direkt an.
Durchgehende Serie (kein 'neues Dilemma'), eigene Hände im Bild (shot.povHands), Blick auf die eigenen Füße (noHead).
Monster in dieser Folge NIE direkt sichtbar: nur Schatten (shot.schatten), Fühler-Klicken, Kratzen.
Licht wechselt hell/daemmer/dunkel (shot.licht). 'ton' = fokussierte Einzelgeräusche relativ zum Shot-Start
[dt, typ, len, gain] – werden von laut/tools/post_laut.py auf die Timeline gelegt."""
import json, math, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = lambda w, t, tone="", model=None: {"who": w, "text": t, "tone": tone, **({"model": model} if model else {})}
VO = lambda t: L("jonasvo", t, "quiet tense first-person narration")
B = dict(set="bruchgrund", cut="hard", pre=0.08, post=0.14, min=1.4, dof=True, namesAll=True)
def S(**k): d = dict(B); d.update(k); return d
def face_to(p, q): return round(math.degrees(math.atan2(q[0] - p[0], q[1] - p[1])))

P = {"jonas4": (0.25, -1.9), "talia": (-0.75, -1.55), "lena4": (-0.15, -2.45), "elias": (1.75, -2.95)}
CUP = (-3.0, -3.2)
F = {n: face_to(P[n], CUP) for n in P}
def C(n, **k):
    c = {"who": n, "pos": list(P[n]), "face": F[n], "pose": "stand", "scared": True}; c.update(k); return c
def grp(skip=(), **ov): return [C(n, **(ov.get(n) or {})) for n in ("jonas4", "talia", "lena4", "elias") if n not in skip]
ELP = {"pos": [1.17, -2.3], "pose": "fear", "face": -35}
EYE = (P["jonas4"][0], 1.62, P["jonas4"][1])   # Jonas' Augen (Ich-Perspektive)

V4 = "eleven_v4"
def Q(mood): return f"[{mood}, close to the microphone]"
def ME_FACE(n): return face_to(P[n], P["jonas4"])
HEAD_Y = {"talia": 1.5, "elias": 1.38, "lena4": 1.0}
def POV(n, push=0.12, fov=48, **k):  # Ich-Perspektive auf einen Freund, der dich ansieht
    dx, dz = P[n][0] - EYE[0], P[n][1] - EYE[2]; d = math.hypot(dx, dz); ux, uz = dx / d, dz / d
    b = 0.55 if n != "elias" else 0.1  # etwas hinter deinen Augen (du bist unsichtbar), damit Gesicht + Oberkörper ins Bild passen
    cp = [EYE[0] - ux * b, EYE[1] - 0.06, EYE[2] - uz * b]; ct = [cp[0] + ux * push, cp[1] - 0.02, cp[2] + uz * push]
    return dict(camPos=cp, camTo=ct, look=[P[n][0], HEAD_Y[n] - 0.22, P[n][1]], fov=fov, focus=n, **k)
def me(skip=(), **ov):  # Gruppe ohne dich; Freunde schauen dich an
    d = {n: {"face": ME_FACE(n), "noBlink": True} for n in ("talia", "lena4", "elias")}
    for n, o in ov.items(): d.setdefault(n, {}).update(o)
    return grp(skip=("jonas4",) + tuple(skip), **d)
DIR = ((CUP[0] - P["jonas4"][0]), (CUP[1] - P["jonas4"][1])); _dl = math.hypot(*DIR); DIR = (DIR[0] / _dl, DIR[1] / _dl)

shots = [
 # --- HOOK (Du-Form, Ich-Perspektive mit eigenen Händen)
 S(licht="hell", pre=0.05, cup=[-3.34, -3.2, 0.0, 3.6], camPos=[EYE[0], EYE[1], EYE[2]], camTo=[EYE[0] - 0.5, EYE[1] - 0.08, EYE[2] - 0.25],
   look=[-3.1, 0.95, -3.2], lookTo=[-3.15, 0.95, -3.2], fov=44, focus="werkbank", povHands="low", chars=grp(skip=("jonas4",)),
   ton=[[0.0, "roll", 3.6, 1.0]], lines=[L("erz", "Stell dir vor, du bist in einer zerstörten Stadt. Jeder Laut kann dein letzter sein.")]),
 S(licht="hell", pre=0, cup=[-3.2, -3.02, 0.0, 5.0], camPos=[-2.55, 1.0, -2.35], camTo=[-2.72, 0.99, -2.62], look=[-3.2, 0.96, -3.2], lookTo=[-3.05, 0.96, -3.2], fov=40, focus="werkbank",
   chars=me(), ton=[[0.0, "roll", 5.0, 1.1], [1.6, "breath", 1.0, 0.7]], lines=[L("erz", "Und direkt vor dir rollt ein Metallbecher auf die Kante zu …")]),
 S(licht="dunkel", pre=0, post=0, min=1.5, cup=[-3.02, -3.0, 0, 1.5], **POV("lena4", fov=52), chars=me(lena4={"pose": "mund", "noBlink": True}), ton=[[0.0, "breath", 1.3, 1.0]], lines=[]),
 # --- WO DU BIST, WER BEI DIR IST
 S(licht="hell", camPos=[2.2, 6.2, 13.0], camTo=[0.8, 3.4, 8.8], look=[-0.6, 2.4, 0], lookTo=[-0.8, 2.1, -0.5], fov=46, focus="strasse", namesAll=False,
   chars=me(), lines=[L("erz", "Bruchgrund. Seit es hier ist, spricht niemand mehr laut.")]),
 S(licht="daemmer", dof=False, namesAll=False, camPos=[-0.6, 1.2, -4.3], camTo=[-1.2, 1.0, -4.6], look=[-2.9, 0.6, -6.3], lookTo=[-3.2, 0.4, -5.6], fov=48, focus="laden",
   chars=me(), lines=[L("erz", "Ihr seid nur noch zu viert. Du – und deine Freunde.")]),
 S(licht="dunkel", **POV("talia"), chars=me(), lines=[L("talia", "Hey … bleib hinter mir.", Q("quietly, protective"), V4)]),
 S(licht="hell", key=3.5, exp=0.9, **POV("elias", fov=36), chars=me(), lines=[L("elias", "Hast du das gehört?", Q("quietly, nervous"), V4)]),
 S(licht="dunkel", pre=0.1, camPos=[EYE[0] + 0.05, EYE[1] - 0.05, EYE[2] + 0.05], camTo=[EYE[0] + 0.02, EYE[1] - 0.07, EYE[2] + 0.02], look=[-0.15, 0.75, -2.45], fov=54, focus="lena4",
   chars=me(lena4={"face": ME_FACE("lena4")}), lines=[L("lena4", "Lass meine Hand nicht los …", Q("very quietly, scared"), V4)]),
 S(licht="hell", camPos=[3.3, 3.05, -0.6], camTo=[3.0, 2.7, -0.9], look=[-0.5, 0.3, -3.6], lookTo=[-1.0, 0.3, -4.2], fov=50, focus="laden",
   chars=me(), lines=[L("erz", "Draußen jagt etwas, das jedes Geräusch hört.")]),
 # --- DAS ERSTE KNACKEN
 S(licht="daemmer", pre=0, post=0, min=2.2, camPos=[-2.6, 0.6, -3.7], camTo=[-2.45, 0.55, -3.45], look=[-0.4, 0.8, -2.0], lookTo=[-0.9, 0.75, -2.2], fov=46,
   chars=grp(skip=("jonas4",), talia={"pose": "sneak", "move": [-0.7, -0.6]}, lena4={"pose": "sneak", "move": [-0.6, -0.3], "speed": 0.3}),
   ton=[[0.3, "breath", 1.3, 0.8]], lines=[]),
 S(licht="dunkel", **POV("talia", fov=46), chars=me(talia={"pose": "finger"}), lines=[L("talia", "Psst …", "whispering")]),
 S(licht="hell", pre=0, post=0, min=1.5, cup=[-3.02, -2.985, 0, 1.5], camPos=[EYE[0] - 0.9, EYE[1] - 0.05, EYE[2] - 0.6], camTo=[EYE[0] - 1.1, EYE[1] - 0.1, EYE[2] - 0.7], look=[-3.0, 0.97, -3.2], fov=36, focus="werkbank",
   povHands="reach", chars=grp(skip=("jonas4",)), ton=[[0.0, "roll", 1.5, 0.9]], lines=[L("erz", "Du streckst die Hand aus …")]),
 S(licht="hell", pre=0, post=0, min=2.3, cup=[-2.985, -2.97, 0, 0.3], cupFall=0.3, camPos=[-2.75, 1.08, -1.7], camTo=[-2.8, 1.05, -1.95], look=[-3.05, 0.96, -3.2], lookTo=[-2.8, 0.25, -3.1], fov=50, focus="werkbank",
   chars=me(), ton=[[0.62, "clank", 0, 1.5], [0.66, "sting", 0, 0.55]], lines=[]),
 S(licht="dunkel", cupFloor=True, **POV("talia", fov=42), chars=me(talia={"pose": "fear"}), lines=[L("talia", "Nicht bewegen …", "[quietly, terrified, close to the microphone]", V4)]),
 # --- STILLE: Blick nach unten, dann der Schatten (Monster selbst unsichtbar)
 S(licht="dunkel", cupFloor=True, camPos=[EYE[0], EYE[1] - 0.05, EYE[2]], camTo=[EYE[0] + DIR[0] * 0.05, EYE[1] - 0.12, EYE[2] + DIR[1] * 0.05],
   look=[EYE[0] + DIR[0] * 1.3, 0.1, EYE[2] + DIR[1] * 1.3], fov=52, focus="laden", namesAll=False, povHands="low", chars=me(),
   ton=[[0.2, "breath", 1.5, 0.9]], lines=[L("erz", "Du hältst den Atem an. Und dann siehst du seinen Schatten.")]),
 S(licht="hell", cupFloor=True, pre=0, post=0, min=4.2, camPos=[EYE[0] - 1.6, 1.6, EYE[2] - 0.7], camTo=[EYE[0] - 1.85, 1.55, EYE[2] - 0.2], look=[-2.0, 0.2, 3.0], lookTo=[-2.2, 0.15, 3.2], fov=46, focus="fenster",
   schatten=[-11.0, 7.0, 0.3, 4.2, 3.6], chars=grp(skip=("jonas4",), lena4={"pose": "mund"}),
   ton=[[0.2, "heart", 3.9, 0.7], [0.3, "nah", 3.9, 0.9, 0.0], [1.3, "knack", 1.4, 1.1, 0.4], [2.9, "knack", 1.2, 1.0, 2.0]], lines=[], duck=True),
 S(licht="dunkel", cupFloor=True, **POV("lena4", fov=50), chars=me(lena4={"pose": "mund"}), ton=[[0.1, "knack", 1.3, 0.8, 3.0]], lines=[L("lena4", "Ist er weg …?", "[very quietly, frightened, close to the microphone]", V4)]),
 S(licht="dunkel", cupFloor=True, **POV("talia", fov=44), chars=me(), ton=[[0.6, "knack", 1.4, 0.9, 1.8]], lines=[L("talia", "Nein. Er hört zu.", Q("quietly, tense"), V4)]),
 # --- CLIFFHANGER-AUFBAU: Elias, das lose Brett
 S(licht="hell", cupFloor=True, camPos=[0.5, 0.4, -2.95], camTo=[0.7, 0.45, -2.95], look=[1.75, 1.35, -2.95], fov=50, key=4, focus="elias",
   chars=me(elias={"face": face_to(P["elias"], P["lena4"])}), lines=[L("elias", "Ich komm zu euch rüber …", "[quietly, nervous, close to the microphone]", V4)]),
 S(licht="dunkel", cupFloor=True, cam="close", focus="talia", angle=150, namesAll=False, chars=me(talia={"pose": "finger", "face": face_to(P["talia"], P["elias"])}), lines=[L("talia", "Elias, nicht!", "[sharp, hushed, urgent]", V4)]),
 S(licht="dunkel", cupFloor=True, pre=0, post=0, min=2.6, plank=1.2, camPos=[2.75, 0.3, -0.85], camTo=[2.6, 0.28, -1.05], look=[1.15, 0.15, -2.4], fov=32, focus="tuer",
   chars=me(elias={"pose": "sneak", "pos": [1.55, -2.85], "move": [-0.4, 0.55], "speed": 0.22, "face": -35}), ton=[[1.2, "diele", 1.4, 1.4]], lines=[], duck=True, namesAll=False),
 S(licht="hell", cupFloor=True, pre=0, post=0, min=1.6, camPos=[3.3, 3.1, -0.6], camTo=[3.05, 2.75, -0.85], look=[0.4, 0.4, -2.4], fov=48, focus="laden",
   chars=me(elias=ELP, talia={"pose": "fear"}, lena4={"pose": "mund"}), ton=[[0.2, "knack", 1.3, 1.2, 4.0], [0.9, "nah", 1.5, 0.6, 6.0]], lines=[]),
 S(licht="hell", cupFloor=True, pre=0, post=0, min=1.5, camPos=[EYE[0] - 1.5, 1.5, EYE[2] - 0.3], camTo=[EYE[0] - 1.65, 1.5, EYE[2] + 0.1], look=[-2.0, 0.2, 3.0], fov=48, focus="fenster",
   schatten=[8.0, -3.0, 0.05, 1.1, 3.2], chars=grp(skip=("jonas4",), elias=ELP), ton=[[0.0, "nah", 1.6, 1.1, 7.0], [0.15, "knack", 0.9, 1.2, 3.3], [0.55, "hit", 2.5, 1.0]], lines=[]),
 S(cupFloor=True, camPos=[EYE[0], EYE[1] - 0.02, EYE[2]], camTo=[EYE[0] - 0.08, EYE[1] - 0.04, EYE[2] - 0.05], look=[-2.0, 1.0, 3.0], fov=46, roll=-6, focus="fenster", povHands="low", licht="daemmer",
   chars=me(elias=ELP, talia={"pose": "fear"}), ton=[[0.0, "knack", 1.0, 1.0, 2.6]], lines=[L("erz", "Er hat euch gehört.")]),
 # --- HARTER CLIFFHANGER + A/B (Felder kommen in der Nachbearbeitung)
 S(licht="dunkel", cupFloor=True, pre=0.1, post=0.4, min=6.0, camPos=[-2.7, 0.45, -0.55], camTo=[-2.25, 0.5, -0.85], look=[0.2, 1.0, -2.3], lookTo=[0.3, 0.95, -2.4], fov=50, focus="laden", namesAll=False,
   chars=me(elias=ELP, talia={"pose": "fear"}, lena4={"pose": "mund"}), ton=[[0.0, "heart", 7.0, 0.7], [1.0, "knack", 1.2, 0.8, 1.0], [3.5, "knack", 1.0, 0.7, 1.5]],
   subs=False, lines=[L("erz", "Was tust du? Versteckst du dich – oder rennst du? Folge zwei zeigt, wie es weitergeht.")]),
]
ep = {"nr": 101, "titel": "Das erste Knacken", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "1", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '101.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
