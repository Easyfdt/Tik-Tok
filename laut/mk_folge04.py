"""KEIN EINZIGER LAUT – Folge 4 „Der Tunnel“. POV-Stil (du bist Jonas, nie sichtbar, sprichst nie).
Anschluss Folge 3 (der Stimme folgen oder im Keller bleiben?): Er kratzt an der Luke – ihr müsst in den Tunnel.
Der Tunnel führt in einen alten Kanal. Dort wartet Mira, die Stimme von unten. Sie hat euch gemalt.
Dann taucht der zweite Schattenläufer aus dem Wasser auf.
Cliffhanger: mit Mira die Leiter hoch – oder zurück durch den Tunnel?"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kl_common import *
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEAD_Y["mira"] = 0.97

KX = 40.0
KZ = -11.0  # Kanal-Ursprung (Tunnelmündung) in Weltkoordinaten: (KX, 0, KZ)
def kw(x, z): return (KX + x, KZ + z)   # Kanal-lokal -> Welt

# Keller (wie Folge 3), am Fuß der Treppe
UNTEN = Ort({"jonas4": (KX - 1.4, 0.7), "talia": (KX - 0.55, 0.15), "lena4": (KX - 1.95, -0.05), "elias": (KX - 0.45, 1.15)}, target=(KX, -4.0))
KL = dict(luke=0.45, kerzen=1.0, laterne=1.0)
def K(**o): d = dict(KL); d.update(o); return d
KEL = dict(licht="dunkel", fogCol=0x0c0a08, fogD=0.035, hemi=0.3)
# Tunnel: geduckt hintereinander
TUN = Ort({"jonas4": (KX, -5.6), "talia": (KX + 0.2, -8.5), "lena4": (KX - 0.3, -7.5), "elias": (KX + 0.1, -9.3)}, eye_y=1.05, target=(KX, -11.0), drop=0.2)
# Kanal, vorderer Steg direkt nach der Mündung
KAN = Ort({"jonas4": kw(0.0, -0.9), "talia": kw(0.85, -1.5), "lena4": kw(-0.9, -1.4), "elias": kw(1.7, -0.8)}, target=kw(2.4, -5.4))
KN = dict(schacht=1.0, nest=1.0)
def KK(**o): d = dict(KN); d.update(o); return d
KAL = dict(licht="dunkel", fogCol=0x0a0c0e, fogD=0.03, hemi=0.3)
MIRA_P = kw(2.3, -5.3)            # am Rand des hinteren Stegs, gegenüber
MIRA = {"who": "mira", "pos": list(MIRA_P), "face": face_to(MIRA_P, KAN.P["jonas4"]), "pose": "stand", "scared": True, "noBlink": True}
def mira(**o): d = dict(MIRA); d.update(o); return d
LEITER = kw(-3.6, -8.6)
MON_W = kw(-1.5, -3.4)             # zweiter Schattenläufer im Kanal

shots = [
 # --- HOOK: Er kratzt an der Luke
 S(**KEL, keller=K(knock=[0.3, 0.75, 1.2, 1.9, 2.3]), pre=0.05, min=3.6, camPos=[KX - 1.2, 0.5, 0.2], camTo=[KX - 1.25, 0.52, 0.35], look=[KX - 2.2, 2.4, 3.35], fov=50, focus="ktreppe", namesAll=False,
   chars=UNTEN.grp(base=HOCK), ton=[[0.3, "clank", 0, 1.1], [0.75, "clank", 0, 1.0], [1.2, "clank", 0, 1.2], [1.9, "clank", 0, 1.0], [2.3, "clank", 0, 1.15], [0.0, "heart", 4.0, 0.6]],
   lines=[L("erz", "Über euch kratzt etwas an der Luke. Er weiß, dass ihr hier unten seid.")]),
 S(**KEL, keller=K(), **UNTEN.pov("talia", fov=46), chars=UNTEN.me(talia={"pose": "finger"}), fill=0.3, key=3,
   ton=[[0.4, "clank", 0, 0.8]], lines=[L("talia", "In den Tunnel. Sofort. Und keinen Laut.", Q("hushed, urgent"), V4)]),
 # --- DER TUNNEL
 S(**KEL, keller=K(), pre=0.05, min=4.4, **eye_cam(TUN, [KX + 0.25, 0.3, -9.6], dz=-0.25, fov=56), povHands="low", focus="ktunnel", namesAll=False,
   chars=TUN.grp(base={"pose": "sneak", "sit": True}, talia=toward(TUN.P["talia"], (KX, -11.0), sit=True, speed=0.25), lena4=toward(TUN.P["lena4"], (KX, -11.0), sit=True, speed=0.25)),
   ton=[[0.2, "diele", 1.0, 0.6], [1.6, "knack", 1.0, 0.5, 1.0]],
   lines=[L("erz", "Der Tunnel ist eng und nass. Vorne brennt die Laterne. Als hätte jemand auf euch gewartet.")]),
 S(**KEL, keller=K(), **TUN.pov("elias", fov=50), chars=TUN.me(talia=HOCK, lena4=HOCK, elias={"pose": "fear", "sit": True}), fill=0.35, key=2.5,
   lines=[L("elias", "Die … die Laterne ist noch warm.", Q("quietly, nervous"), V4)]),
 # --- DER KANAL
 S(**KAL, kanal=KK(), pre=0.05, min=4.6, camPos=[KX - 2.4, 2.6, KZ - 6.4], camTo=[KX - 2.2, 2.5, KZ - 6.1], look=[KX + 0.3, 0.9, KZ - 0.6], lookTo=[KX + 0.6, 0.6, KZ - 1.6], fov=52, focus="kanal", key=2.2, namesAll=True,
   chars=KAN.grp(talia=toward(KAN.P["talia"], kw(1.0, -2.0), speed=0.25), lena4={"face": 180}, elias={"face": 150}),
   ton=[[0.0, "nah", 4.6, 0.35, 1.0]], lines=[L("erz", "Dann wird es weit. Ein alter Kanal. Unter euch rauscht schwarzes Wasser.")]),
 S(**KAL, kanal=KK(), **KAN.pov("lena4", fov=50), chars=KAN.me(lena4={"pose": "mund"}), fill=0.3, key=3,
   lines=[L("lena4", "Wer hat uns hierher gerufen …?", Q("very quietly, scared"), V4)]),
 S(**KAL, kanal=KK(nest=[0.3, 1, 0.2, 1.4]), pre=0.05, min=3.2, **eye_cam(KAN, [MIRA_P[0] + 1.2, 0.6, MIRA_P[1] - 1.6], lookTo=[MIRA_P[0], 0.8, MIRA_P[1]], fov=44), povHands="low", focus="nest", namesAll=False,
   chars=KAN.grp(base={"face": face_to(KAN.P["talia"], MIRA_P)}) + [mira()], lines=[L("mira", "Hier drüben. Ganz leise.", Q("quietly, calling across the water"), V4)]),
 S(**KAL, kanal=KK(), camPos=[MIRA_P[0] - 1.9, 1.1, MIRA_P[1] + 2.2], camTo=[MIRA_P[0] - 1.7, 1.08, MIRA_P[1] + 1.95], look=[MIRA_P[0], 0.85, MIRA_P[1]], fov=38, focus="mira", namesAll=True,
   chars=KAN.grp(base={"face": face_to(KAN.P["talia"], MIRA_P)}) + [mira()], lines=[L("erz", "Ein Mädchen. Ganz allein hier unten.")]),
 S(**KAL, kanal=KK(), camPos=[MIRA_P[0] - 1.2, 1.0, MIRA_P[1] + 1.6], camTo=[MIRA_P[0] - 1.05, 0.98, MIRA_P[1] + 1.4], look=[MIRA_P[0], 0.8, MIRA_P[1]], fov=34, focus="mira", namesAll=False,
   chars=KAN.grp(base={"face": face_to(KAN.P["talia"], MIRA_P)}) + [mira(pose="stand", scared=False)],
   lines=[L("mira", "Ich bin Mira. Ich hab euch gemalt. Weil ich wusste, dass ihr kommt.", Q("quietly, shy"), V4)]),
 S(**KAL, kanal=KK(), **KAN.pov("talia", fov=46), chars=KAN.me() + [mira()], fill=0.3, key=3,
   lines=[L("talia", "Woher? Woher wusstest du das?", Q("quietly, suspicious"), V4)]),
 S(**KAL, kanal=KK(), camPos=[MIRA_P[0] - 0.9, 0.95, MIRA_P[1] + 1.2], camTo=[MIRA_P[0] - 0.8, 0.94, MIRA_P[1] + 1.05], look=[MIRA_P[0], 0.8, MIRA_P[1]], fov=34, focus="mira", namesAll=False,
   chars=KAN.grp() + [mira()], lines=[L("mira", "Vom Kirchturm aus seh ich alles. Ihr vier lauft jeden Tag durch die Stadt.", Q("quietly"), V4)]),
 # --- DER ZWEITE
 S(**KAL, kanal=KK(), pre=0.05, min=3.6, camPos=[MIRA_P[0] - 1.0, 1.0, MIRA_P[1] + 1.4], camTo=[MIRA_P[0] - 0.9, 0.98, MIRA_P[1] + 1.25], look=[MIRA_P[0], 0.8, MIRA_P[1]], fov=36, focus="mira", namesAll=False,
   chars=KAN.grp() + [mira(pose="fear", face=face_to(MIRA_P, MON_W))], ton=[[0.4, "nah", 3.2, 0.7, 3.0], [1.4, "knack", 1.2, 0.6, 1.5]], duck=True,
   lines=[L("erz", "Dann hörst du es. Ein Blubbern. Direkt neben der Brücke.")]),
 S(**KAL, kanal=KK(), camPos=[MIRA_P[0] - 1.2, 1.0, MIRA_P[1] + 1.6], camTo=[MIRA_P[0] - 1.1, 0.98, MIRA_P[1] + 1.45], look=[MIRA_P[0], 0.8, MIRA_P[1]], fov=36, focus="mira", namesAll=False,
   chars=KAN.grp() + [mira(pose="fear")], lines=[L("mira", "Er ist nicht allein. Der zweite wohnt im Wasser.", Q("quietly, terrified"), V4)]),
 S(**KAL, pre=0.05, post=0.1, min=4.6, camPos=[KX + 3.0, 1.9, KZ - 7.0], camTo=[KX + 2.8, 1.85, KZ - 6.75], look=[KX - 0.6, 0.4, KZ - 2.4], lookTo=[KX - 1.0, 0.8, KZ - 2.8], fov=50, focus="wasser", key=2.2, namesAll=False,
   kanal=KK(rim=[0, 9, 0.2, 1.6]), mon={"p": [MON_W[0], MON_W[1], MON_W[0], MON_W[1] + 0.3], "t": [0.0, 3.4], "y": -2.6, "y2": -0.85, "walk": 0.3, "jaw": 0.6, "search": 1, "ry": 0.1},
   chars=KAN.grp(base={"pose": "fear"}), ton=[[0.0, "nah", 4.6, 1.0, 5.0], [0.5, "sting", 0, 0.7], [2.2, "hit", 1.6, 0.7]], duck=True,
   lines=[L("erz", "Lange Finger greifen nach dem Rand. Und er taucht auf.")]),
 S(**KAL, **KAN.pov("elias", fov=48), chars=KAN.me(elias={"pose": "fear"}), fill=0.3, key=3,
   kanal=KK(rim=9), mon={"p": [MON_W[0], MON_W[1] + 0.3, MON_W[0], MON_W[1] + 0.3], "t": [0, 1], "y": -0.85, "walk": 0.2, "jaw": 0.5, "search": 1, "ry": 0.1},
   lines=[L("elias", "Mira! Wohin?!", Q("panicked, hushed"), V4)]),
 S(**KAL, kanal=KK(), camPos=[LEITER[0] + 1.9, 0.9, LEITER[1] + 2.3], camTo=[LEITER[0] + 1.75, 0.92, LEITER[1] + 2.1], look=[LEITER[0] + 0.4, 0.9, LEITER[1] + 0.4], lookTo=[LEITER[0] + 0.2, 1.35, LEITER[1] + 0.2], fov=46, focus="leiter", namesAll=False,
   chars=KAN.grp() + [mira(pos=[LEITER[0] + 0.5, LEITER[1] + 0.4], pose="stand", face=face_to((LEITER[0] + 0.5, LEITER[1] + 0.4), KAN.P["jonas4"]))],
   lines=[L("mira", "Die Leiter! Hoch zur Kirche!", Q("urgent, hushed"), V4)]),
 # --- CLIFFHANGER + A/B
 S(**KAL, pre=0.1, post=0.4, min=6.0, camPos=[KX + 3.6, 2.2, KZ - 7.6], camTo=[KX + 3.4, 2.15, KZ - 7.3], look=[KX + 0.2, 0.6, KZ - 2.0], lookTo=[KX - 0.6, 0.8, KZ - 2.6], fov=54, focus="kanal", key=2.2, namesAll=False,
   kanal=KK(rim=9), mon={"p": [MON_W[0], MON_W[1] + 0.3, MON_W[0] - 0.4, MON_W[1] + 0.4], "t": [0, 6], "y": -0.85, "walk": 0.2, "jaw": 0.4, "search": 1, "ry": 0.1, "ry2": 0.7},
   chars=KAN.grp(base={"pose": "fear"}) + [mira(pos=[LEITER[0] + 0.5, LEITER[1] + 0.4], face=60)], ton=[[0.0, "heart", 7.0, 0.7], [2.0, "knack", 1.2, 0.6, 1.0]],
   subs=False, lines=[L("erz", "Was tust du? Kletterst du mit Mira die Leiter hoch – oder rennst du zurück durch den Tunnel? Folge fünf zeigt, wie es weitergeht.")]),
]
ep = {"nr": 104, "titel": "Der Tunnel", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "4", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '104.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
