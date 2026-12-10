#!/usr/bin/env python3
"""KEIN EINZIGER LAUT – Folge 1 „Das erste Knacken“ (Roblox-Engine, Set 'bruchgrund').
v2: Ich-Erzählung (Jonas, 'jonasvo'), Ich-Perspektive (POV = Jonas' Augen), schnelle Schnitte, Namen über den Köpfen.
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

shots = [
 # --- HOOK (Du-Form), Ich-Perspektive: Jonas sieht den Becher rollen
 S(licht="hell", pre=0.05, cup=[-3.34, -3.2, 0.0, 3.2], camPos=[EYE[0], EYE[1], EYE[2]], camTo=[EYE[0] - 0.5, EYE[1] - 0.08, EYE[2] - 0.25],
   look=[-3.1, 0.95, -3.2], lookTo=[-3.15, 0.95, -3.2], fov=44, focus="werkbank", chars=grp(skip=("jonas4",)),
   ton=[[0.0, "roll", 3.3, 1.0]], lines=[L("erz", "Du versteckst dich in einer zerstörten Stadt –")]),
 S(licht="hell", pre=0, cup=[-3.2, -3.02, 0.0, 5.0], camPos=[-2.55, 1.0, -2.35], camTo=[-2.72, 0.99, -2.62], look=[-3.2, 0.96, -3.2], lookTo=[-3.05, 0.96, -3.2], fov=40, focus="werkbank",
   chars=grp(), ton=[[0.0, "roll", 5.0, 1.1], [1.6, "breath", 1.0, 0.7]], lines=[L("erz", "und direkt vor dir rollt ein Metallbecher über die Kante …")]),
 S(licht="dunkel", pre=0, post=0, min=1.5, cup=[-3.02, -3.0, 0, 1.5], cam="tief", focus="lena4", angle=-90, dist=1.7, push=0.35, h=-0.35,
   chars=grp(lena4={"pose": "mund", "noBlink": True}), ton=[[0.0, "breath", 1.3, 1.0]], lines=[]),
 # --- ICH-ERZÄHLUNG: Stadt, Ruine, die Gruppe (jeder mit Namen)
 S(licht="hell", camPos=[2.2, 6.2, 13.0], camTo=[0.8, 3.4, 8.8], look=[-0.6, 2.4, 0], lookTo=[-0.8, 2.1, -0.5], fov=46, focus="strasse", namesAll=False,
   chars=grp(), lines=[VO("Ich bin Jonas. In Bruchgrund bedeutet ein einziger Laut den Tod.")]),
 S(licht="daemmer", dof=False, namesAll=False, camPos=[-0.6, 1.2, -4.3], camTo=[-1.2, 1.0, -4.6], look=[-2.9, 0.6, -6.3], lookTo=[-3.2, 0.4, -5.6], fov=48, focus="laden",
   chars=grp(), lines=[VO("Wir sind nur noch zu viert.")]),
 S(licht="dunkel", cam="close", focus="talia", angle=F["talia"] + 20, chars=grp(), lines=[VO("Talia.")]),
 S(licht="hell", cam="close", focus="elias", angle=-95, key=3.5, exp=0.88, chars=grp(), lines=[VO("Elias.")]),
 S(licht="dunkel", cam="close", focus="lena4", angle=F["lena4"] + 10, chars=grp(lena4={"pose": "mund"}), lines=[VO("Und die kleine Lena.")]),
 S(licht="hell", camPos=[3.3, 3.05, -0.6], camTo=[3.0, 2.7, -0.9], look=[-0.5, 0.3, -3.6], lookTo=[-1.0, 0.3, -4.2], fov=50, focus="laden",
   chars=grp(), lines=[VO("Und draußen jagt etwas, das jedes Geräusch hört.")]),
 # --- DILEMMA: Schleichen, Becher fällt
 S(licht="daemmer", pre=0, post=0, min=2.2, camPos=[-2.6, 0.6, -3.7], camTo=[-2.45, 0.55, -3.45], look=[-0.4, 0.8, -2.0], lookTo=[-0.9, 0.75, -2.2], fov=46,
   chars=grp(jonas4={"pose": "sneak", "move": [-0.9, -0.5]}, talia={"pose": "sneak", "move": [-0.7, -0.6]}, lena4={"pose": "sneak", "move": [-0.6, -0.3], "speed": 0.3}),
   ton=[[0.3, "breath", 1.3, 0.8]], lines=[]),
 S(licht="dunkel", cam="tief", focus="talia", angle=-110, dist=2.0, push=0.4, h=-0.55, chars=grp(talia={"pose": "finger"}), lines=[L("talia", "Psst …", "whispering")]),
 S(licht="hell", pre=0, post=0, min=1.3, cup=[-3.02, -2.985, 0, 1.3], camPos=[EYE[0] - 0.9, EYE[1] - 0.05, EYE[2] - 0.6], camTo=[EYE[0] - 1.1, EYE[1] - 0.1, EYE[2] - 0.7], look=[-3.0, 0.97, -3.2], fov=34, focus="werkbank",
   chars=grp(skip=("jonas4",)), ton=[[0.0, "roll", 1.3, 0.9]], lines=[]),
 S(licht="hell", pre=0, post=0, min=2.3, cup=[-2.985, -2.97, 0, 0.3], cupFall=0.3, camPos=[-2.75, 1.08, -1.7], camTo=[-2.8, 1.05, -1.95], look=[-3.05, 0.96, -3.2], lookTo=[-2.8, 0.25, -3.1], fov=50, focus="werkbank",
   chars=grp(), ton=[[0.62, "clank", 0, 1.5], [0.66, "sting", 0, 0.55]], lines=[]),
 S(licht="dunkel", cupFloor=True, cam="frosch", focus="talia", angle=-125, dist=1.6, chars=grp(talia={"pose": "fear"}), lines=[L("talia", "Nicht bewegen …", "[quietly, terrified, close to the microphone]", "eleven_v4")]),
 S(licht="dunkel", cupFloor=True, cam="dutch", focus="jonas4", angle=-100, roll=-10, chars=grp(), lines=[L("jonas4", "Kein Ton.", "[quietly, calm but urgent, close to the microphone]", "eleven_v4")]),
 # --- STILLE: der Schatten (Monster selbst unsichtbar)
 S(licht="dunkel", cupFloor=True, cam="close", focus="jonas4", angle=-60, chars=grp(), lines=[VO("Ich hielt den Atem an. Und dann sah ich seinen Schatten.")]),
 S(licht="hell", cupFloor=True, pre=0, post=0, min=4.2, camPos=[EYE[0] - 1.6, 1.6, EYE[2] - 0.7], camTo=[EYE[0] - 1.85, 1.55, EYE[2] - 0.2], look=[-2.0, 0.2, 3.0], lookTo=[-2.2, 0.15, 3.2], fov=46, focus="fenster",
   schatten=[-11.0, 7.0, 0.3, 4.2, 3.6], chars=grp(skip=("jonas4",), lena4={"pose": "mund"}),
   ton=[[0.2, "heart", 3.9, 0.7], [0.3, "nah", 3.9, 0.9, 0.0], [1.3, "knack", 1.4, 1.1, 0.4], [2.9, "knack", 1.2, 1.0, 2.0]], lines=[], duck=True),
 S(licht="dunkel", cupFloor=True, cam="close", focus="lena4", angle=-80, chars=grp(lena4={"pose": "mund"}), ton=[[0.1, "knack", 1.3, 0.8, 3.0]], lines=[L("lena4", "Ist er weg …?", "[very quietly, frightened, close to the microphone]", "eleven_v4")]),
 S(licht="dunkel", cupFloor=True, cam="ots", over="lena4", focus="jonas4", side=-1,
   chars=grp(jonas4={"face": face_to(P["jonas4"], P["lena4"])}, lena4={"face": face_to(P["lena4"], P["jonas4"])}), ton=[[0.6, "knack", 1.4, 0.9, 1.8]], lines=[L("jonas4", "Nein. Er hört zu.", "[quietly, tense, close to the microphone]", "eleven_v4")]),
 # --- CLIFFHANGER-AUFBAU: Elias, das lose Brett
 S(licht="hell", cupFloor=True, camPos=[0.5, 0.4, -2.95], camTo=[0.7, 0.45, -2.95], look=[1.75, 1.35, -2.95], fov=50, key=4, focus="elias",
   chars=grp(elias={"face": face_to(P["elias"], P["lena4"])}), lines=[L("elias", "Ich komm zu euch rüber …", "[quietly, nervous, close to the microphone]", "eleven_v4")]),
 S(licht="dunkel", cupFloor=True, cam="close", focus="talia", angle=150, namesAll=False, chars=grp(talia={"pose": "finger", "face": face_to(P["talia"], P["elias"])}), lines=[L("talia", "Elias, nicht!", "[sharp, hushed, urgent]", "eleven_v4")]),
 S(licht="dunkel", cupFloor=True, pre=0, post=0, min=2.6, plank=1.2, camPos=[2.75, 0.3, -0.85], camTo=[2.6, 0.28, -1.05], look=[1.15, 0.15, -2.4], fov=32, focus="tuer",
   chars=grp(elias={"pose": "sneak", "pos": [1.55, -2.85], "move": [-0.4, 0.55], "speed": 0.22, "face": -35}), ton=[[1.2, "diele", 1.4, 1.4]], lines=[], duck=True, namesAll=False),
 S(licht="hell", cupFloor=True, pre=0, post=0, min=1.6, camPos=[3.3, 3.1, -0.6], camTo=[3.05, 2.75, -0.85], look=[0.4, 0.4, -2.4], fov=48, focus="laden",
   chars=grp(elias=ELP, talia={"pose": "fear"}, lena4={"pose": "mund"}), ton=[[0.2, "knack", 1.3, 1.2, 4.0], [0.9, "nah", 1.5, 0.6, 6.0]], lines=[]),
 S(licht="hell", cupFloor=True, pre=0, post=0, min=1.5, camPos=[EYE[0] - 1.5, 1.5, EYE[2] - 0.3], camTo=[EYE[0] - 1.65, 1.5, EYE[2] + 0.1], look=[-2.0, 0.2, 3.0], fov=48, focus="fenster",
   schatten=[8.0, -3.0, 0.05, 1.1, 3.2], chars=grp(skip=("jonas4",), elias=ELP), ton=[[0.0, "nah", 1.6, 1.1, 7.0], [0.15, "knack", 0.9, 1.2, 3.3], [0.55, "hit", 2.5, 1.0]], lines=[]),
 S(licht="dunkel", cupFloor=True, cam="extreme", focus="jonas4", angle=-80, chars=grp(elias=ELP), ton=[[0.0, "knack", 1.0, 1.0, 2.6]], lines=[VO("Er hat uns gehört.")]),
 # --- HARTER CLIFFHANGER + A/B (Felder kommen in der Nachbearbeitung)
 S(licht="dunkel", cupFloor=True, pre=0.1, post=0.4, min=6.0, camPos=[-2.7, 0.45, -0.55], camTo=[-2.25, 0.5, -0.85], look=[0.2, 1.0, -2.3], lookTo=[0.3, 0.95, -2.4], fov=50, focus="laden", namesAll=False,
   chars=grp(elias=ELP, talia={"pose": "fear"}, lena4={"pose": "mund"}), ton=[[0.0, "heart", 7.0, 0.7], [1.0, "knack", 1.2, 0.8, 1.0], [3.5, "knack", 1.0, 0.7, 1.5]],
   subs=False, lines=[L("erz", "Was tust du? Jede Folge ein neues Überlebens-Dilemma – folge Mystery Lost für Folge zwei.")]),
]
ep = {"nr": 101, "titel": "Das erste Knacken", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "1", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '101.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
