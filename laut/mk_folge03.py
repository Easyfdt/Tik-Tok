#!/usr/bin/env python3
"""KEIN EINZIGER LAUT – Folge 3 „Der Keller“. Gleicher POV-Stil (du bist Jonas, nie sichtbar, sprichst nie).
Anschluss Folge 2 (Luke öffnen oder zum Tor?): Der Schattenläufer kommt auf euch zu – Talia entscheidet: rein in die Luke.
Im Keller (Set bei x = 40): Kerzen brennen noch, Zeichnung „IHR SEID ZU VIERT“, Tunnel mit Laterne, Stimme ruft.
Cliffhanger: der Stimme in den Tunnel folgen – oder im Keller bleiben?"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kl_common import *
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

LUKE = (-5.4, -9.0)
# an der Luke im Hof
AN = Ort({"jonas4": (-5.4, -7.75), "talia": (-4.45, -8.3), "lena4": (-6.35, -8.25), "elias": (-4.35, -9.75)}, eye_y=1.35, target=LUKE, drop=0.2)
# unten im Keller, am Fuß der Treppe (Keller-Ursprung x = 40)
KX = 40.0
UNTEN = Ort({"jonas4": (KX - 1.4, 0.7), "talia": (KX - 0.55, 0.15), "lena4": (KX - 1.95, -0.05), "elias": (KX - 0.45, 1.15)}, target=(KX, -2.0))
KL = dict(luke=0.45, kerzen=1.0, laterne=0.0)   # Grundlicht im Keller: Kerzen an, Luke fast zu
def K(**o): d = dict(KL); d.update(o); return d
WAND = (KX + 2.98, 1.35, -0.6)

shots = [
 # --- HOOK: Klopfen unter der Luke, die Stimme
 S(licht="daemmer", pre=0.05, knock=[0.25, 0.7, 1.15], **eye_cam(AN, [-5.4, 0.1, -9.0], dz=-0.06, fov=50), povHands="low", focus="luke", namesAll=False,
   chars=AN.grp(base=HOCK), ton=[[0.25, "clank", 0, 1.1], [0.7, "clank", 0, 1.15], [1.15, "clank", 0, 1.2], [0.0, "heart", 4.0, 0.6]],
   lines=[L("unten", "Bitte … macht auf. Er kommt.", Q("quietly, desperate"), V4)]),
 S(licht="hell", pre=0, post=0, min=4.6, camPos=[-1.3, 0.45, -11.9], camTo=[-1.25, 0.45, -11.75], look=[1.2, 1.6, -12.2], lookTo=[-0.4, 1.5, -11.2], fov=44, focus="hof", namesAll=False,
   mon={"p": [2.9, -12.6, 0.6, -11.3], "t": [0.0, 4.6], "speed": 0.55, "search": 1}, chars=AN.grp(base=HOCK),
   ton=[[0.0, "nah", 4.6, 0.9, 2.0], [1.2, "knack", 1.4, 1.1, 0.4], [3.0, "knack", 1.2, 1.2, 1.6]], duck=True,
   lines=[L("erz", "Unter der Luke flüstert jemand. Und hinter euch kommt er näher.")]),
 S(licht="daemmer", **AN.pov("talia", fov=46), chars=AN.me(talia=HOCK, lena4=HOCK, elias=HOCK), fill=0.3, key=3,
   lines=[L("talia", "Wir haben keine Wahl. Rein da!", Q("hushed, urgent"), V4)]),
 S(licht="daemmer", pre=0, post=0, min=2.4, lukeAuf=[0, 1.95, 0.3, 1.6], **eye_cam(AN, [-5.4, 0.0, -9.0], dy=-0.3, dz=-0.15, fov=54), povHands="reach", focus="luke", namesAll=False,
   chars=AN.grp(base=HOCK), ton=[[0.3, "diele", 1.4, 0.9]], lines=[L("erz", "Du ziehst die Klappe auf …")]),
 S(licht="hell", lukeAuf=1.95, camPos=[-2.6, 3.6, -12.6], camTo=[-2.8, 3.5, -12.3], look=[-5.2, 0.3, -8.9], fov=48, focus="luke", namesAll=False,
   mon={"p": [0.6, -11.3, -0.6, -10.8], "t": [0, 3.0], "speed": 0.5, "search": 1}, chars=AN.grp(base=HOCK, talia={"pose": "fear"}),
   ton=[[0.4, "knack", 1.2, 1.0, 2.5]], lines=[L("erz", "… und ihr lasst euch in die Dunkelheit fallen.")]),
 # --- IM KELLER: Luke schließt, er steht darüber
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(luke=[1.0, 0.45, 0.2, 1.4], offen=[1.6, 0, 0.2, 1.4]), pre=0, post=0, min=2.2,
   camPos=[KX + 1.6, 1.1, -1.4], camTo=[KX + 1.5, 1.08, -1.2], look=[KX - 2.0, 1.6, 2.9], fov=50, focus="ktreppe", namesAll=False,
   chars=UNTEN.grp(base=HOCK), ton=[[0.0, "hit", 1.5, 0.7], [1.2, "clank", 0, 1.0]], lines=[], duck=True),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(), **UNTEN.pov("lena4", fov=52), chars=UNTEN.me(lena4={"pose": "mund"}), fill=0.3, key=3,
   ton=[[0.3, "knack", 1.2, 0.7, 2.0]], lines=[L("lena4", "Er ist direkt über uns …", Q("very quietly, terrified"), V4)]),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(schatten=[0.6, 3.0]), pre=0.1, post=0.1, min=3.6, camPos=[KX + 1.0, 0.55, -1.3], camTo=[KX + 0.85, 0.57, -1.1], look=[KX - 1.4, 1.3, 1.6], fov=44, focus="ktreppe", namesAll=False,
   chars=UNTEN.grp(base=HOCK, talia={"pose": "fear", "sit": True, "face": -150}, lena4={"pose": "mund", "sit": True, "face": -160}), ton=[[0.4, "nah", 3.0, 0.8, 5.0], [0.9, "knack", 1.4, 1.1, 0.4], [2.2, "knack", 1.0, 1.0, 2.2]], duck=True,
   lines=[L("erz", "Ihr haltet den Atem an. Er steht genau über der Luke.")]),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(), **UNTEN.pov("talia", fov=46), chars=UNTEN.me(talia={"pose": "finger"}), fill=0.3, key=3,
   ton=[[0.0, "heart", 2.4, 0.7], [0.8, "knack", 1.2, 0.8, 3.0]], lines=[], min=2.2),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(), camPos=[KX + 2.0, 1.6, -2.4], camTo=[KX + 1.9, 1.55, -2.2], look=[KX - 1.8, 1.8, 3.0], lookTo=[KX - 1.4, 1.0, 0.4], fov=54, focus="ktreppe", namesAll=False,
   chars=UNTEN.grp(), lines=[L("erz", "Dann – Stille. Er geht weiter.")]),
 # --- WER HAT GEKLOPFT?
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(), **UNTEN.pov("elias", fov=48), chars=UNTEN.me(), fill=0.3, key=3,
   lines=[L("elias", "Wer … wer hat geklopft?", Q("quietly, nervous"), V4)]),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(), camPos=[KX + 1.4, 1.2, -0.6], camTo=[KX + 1.3, 1.15, -0.3], look=[KX + 0.75, 0.4, 2.1], lookTo=[KX + 0.55, 0.5, 2.3], fov=50, focus="kkerzen", namesAll=False,
   chars=UNTEN.grp(talia={"face": 60}, elias={"face": 70}), lines=[L("erz", "Hier unten ist niemand. Aber die Kerzen brennen noch.")]),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(), **UNTEN.pov("lena4", fov=52), chars=UNTEN.me(), fill=0.3, key=3,
   lines=[L("lena4", "Hier hat jemand gewohnt …", Q("very quietly, uneasy"), V4)]),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(), pre=0.1, min=4.4, camPos=[KX - 0.4, 1.45, -0.5], camTo=[KX + 0.3, 1.42, -0.55], look=list(WAND), fov=56, focus="kwand", namesAll=False,
   chars=UNTEN.grp(base={"face": 90}), ton=[[0.2, "sting", 0, 0.45]], lines=[L("erz", "An der Wand: vier Figuren. Und darüber steht: Ihr seid zu viert.")]),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(), **UNTEN.pov("talia", fov=46), chars=UNTEN.me(talia={"pose": "fear"}), fill=0.3, key=3,
   lines=[L("talia", "Das … das sind wir.", Q("quietly, shaken"), V4)]),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(), **UNTEN.pov("elias", fov=48), chars=UNTEN.me(elias={"pose": "fear"}), fill=0.3, key=3,
   lines=[L("elias", "Woher weiß jemand, dass wir kommen?", Q("quietly, scared"), V4)]),
 # --- DER TUNNEL
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(laterne=[0, 1, 0.4, 1.6]), pre=0.1, min=3.4, **eye_cam(UNTEN, [KX, 0.75, -6.0], dz=-0.12, fov=44), povHands="low", focus="ktunnel", namesAll=False,
   chars=UNTEN.grp(base={"face": 180}), lines=[L("unten", "Hier hinten … kommt zu mir.", Q("quietly, calling from far away"), V4)]),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(laterne=1), camPos=[KX - 0.2, 0.7, -1.4], camTo=[KX - 0.15, 0.75, -1.8], look=[KX + 0.6, 1.6, -3.9], lookTo=[KX + 0.2, 1.0, -5.0], fov=48, focus="ktunnel", namesAll=False,
   chars=UNTEN.grp(base={"face": 180}), lines=[L("erz", "Und über dem Tunnel, in roter Farbe: Er ist nicht allein.")]),
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(laterne=1), **UNTEN.pov("lena4", fov=52), chars=UNTEN.me(lena4={"pose": "mund"}), fill=0.3, key=3,
   lines=[L("lena4", "Ich will hier raus …", Q("very quietly, crying"), V4)]),
 # --- CLIFFHANGER + A/B
 S(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3, keller=K(laterne=1), pre=0.1, post=0.4, min=6.0, camPos=[KX + 0.3, 0.45, -3.3], camTo=[KX + 0.25, 0.48, -3.0], look=[KX - 1.0, 1.0, 0.4], lookTo=[KX - 1.1, 1.0, 0.6], fov=52, focus="keller", namesAll=False,
   chars=UNTEN.grp(base={"face": 180}, lena4={"pose": "mund", "face": 180}), ton=[[0.0, "heart", 7.0, 0.7], [2.0, "knack", 1.2, 0.6, 1.0]],
   subs=False, lines=[L("erz", "Was tust du? Folgst du der Stimme in den Tunnel – oder bleibst du im Keller? Folge vier zeigt, wie es weitergeht.")]),
]
ep = {"nr": 103, "titel": "Der Keller", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "3", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '103.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
