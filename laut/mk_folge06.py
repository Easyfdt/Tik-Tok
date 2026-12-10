"""KEIN EINZIGER LAUT – Folge 6 „Die Glocke“. POV-Stil (du bist Jonas, nie sichtbar, sprichst nie).
Anschluss Folge 5 (Glocke läuten oder still verstecken?): Du läutest die Glocke. Der Schattenläufer bleibt stehen,
irgendwo antwortet der zweite. Ihr flieht übers Kirchendach aufs Nachbarhaus. Ein Ziegel bricht.
Er klettert aus der Glockenstube aufs Dach. Cliffhanger: durch die dunkle Luke springen oder flach aufs Dach legen?"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kl_common import *
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEAD_Y["mira"] = 0.97

CX = 80.0
def kc(x, z): return (CX + x, z)
SZ = 30.0
KARTE = kc(1.2, SZ - 0.6)
STUBE = Ort({"jonas4": kc(-0.8, SZ + 0.9), "talia": kc(0.6, SZ + 1.0), "lena4": kc(-1.1, SZ - 0.1), "elias": kc(-1.3, SZ - 1.2)}, target=KARTE)
MIRA_S = kc(1.0, SZ - 1.3)
SEIL = (CX + 0.55, SZ + 0.2)
TURM = kc(-4.3, -0.5)
def mira(p, **o): d = {"who": "mira", "pos": list(p), "face": 0, "pose": "stand", "scared": True, "noBlink": True}; d.update(o); return d
KIR = dict(licht="dunkel", fogCol=0x10141c, fogD=0.018, hemi=0.3, env=0.08)
def KC(**o): d = dict(mond=1.0, kerzen=1.0); d.update(o); return d
def ST(**o): d = dict(stube=True, lampe=1.0, dach=1.0); d.update(o); return d
# Kirchendach: Oberkante über lokal x (2.3 … 10.9), Welt-x = 80 + x
def ry(wx): return round(-0.29 - 0.372 * (wx - CX - 2.3), 2)
# Flachdach des Nachbarhauses (Oberkante y -3.95), Luke bei Welt (95.5, 31.8)
FY = -3.95
LUKE = (95.5, 31.8)
DACH2 = Ort({"jonas4": (93.9, 30.2), "talia": (96.5, 32.8), "lena4": (94.6, 32.9), "elias": (93.3, 31.6)}, eye_y=FY + 1.62, target=LUKE, drop=-FY)
MIRA_D = (96.4, 30.9)
def onroof(c): return [dict(x, y=FY) for x in c]

shots = [
 # --- HOOK: die Glocke
 S(**KIR, kirche=ST(glocke=[0, 1, 0.3, 1.2]), pre=0.05, post=0.1, min=4.2, camPos=[CX - 0.6, 1.5, SZ + 1.3], camTo=[CX - 0.5, 1.45, SZ + 1.2], look=[CX + 0.1, 2.2, SZ], lookTo=[CX, 2.4, SZ], fov=56, povHands="reach", focus="glocke", key=1.8, namesAll=False,
   chars=STUBE.grp(base={"pose": "fear"}) + [mira(MIRA_S, face=face_to(MIRA_S, STUBE.P["jonas4"]))], ton=[[1.0, "glocke", 6.0, 1.0], [0.0, "heart", 1.0, 0.5]], duck=True,
   lines=[L("erz", "Du ziehst am Seil. Einmal. Der Ton rollt über ganz Bruchgrund.")]),
 S(**KIR, kirche=ST(glocke=1), pre=0.05, min=3.6, camPos=[CX + 1.9, 1.5, SZ + 0.3], camTo=[CX + 1.8, 1.55, SZ + 0.2], look=[CX, 2.0, SZ], fov=56, focus="glocke", namesAll=False,
   chars=STUBE.grp(base={"pose": "fear", "face": 0}) + [mira(MIRA_S, face=-40, pose="fear")], ton=[[0.1, "glocke", 5.0, 0.7]],
   lines=[L("elias", "Bist du verrückt?!", Q("hushed, shocked"), V4)]),
 S(**KIR, kirche=KC(tor=1.3), pre=0.05, min=4.2, camPos=[CX + 0.2, 1.2, -6.0], camTo=[CX + 0.15, 1.18, -5.7], look=[CX - 1.2, 1.5, -1.2], lookTo=[CX - 1.2, 2.2, -1.2], fov=46, focus="tor", key=1.5, namesAll=False,
   mon={"p": [CX - 1.2, -1.2, CX - 1.2, -1.3], "t": [0, 4.2], "walk": 0, "search": 1, "jaw": 0.4}, chars=[], ton=[[0.0, "nah", 4.2, 0.6, 2.0], [0.3, "glocke", 4.0, 0.35]],
   lines=[L("erz", "Unten bleibt er stehen. Er hebt den Kopf. Nach oben.")]),
 S(licht="dunkel", backOpen=1.75, pre=0.05, min=4.4, camPos=[-1.3, 0.6, -11.0], camTo=[-1.25, 0.62, -11.15], look=[2.4, 1.5, -12.0], lookTo=[0.6, 1.4, -9.6], fov=46, focus="hof", namesAll=False, fill=0.2, key=2.0,
   mon={"p": [2.9, -12.6, 0.4, -9.4], "t": [0.4, 4.4], "speed": 1.1, "search": 0.5}, chars=[], ton=[[0.0, "glocke", 4.4, 0.2], [0.5, "click", 0, 0.9], [1.4, "knack", 1.2, 1.0, 0.5]], duck=True,
   lines=[L("erz", "Und irgendwo in der Stadt rennt ein zweiter los.")]),
 S(**KIR, kirche=ST(glocke=0.4), camPos=[MIRA_S[0] - 0.8, 1.0, MIRA_S[1] + 1.2], camTo=[MIRA_S[0] - 0.7, 0.98, MIRA_S[1] + 1.05], look=[MIRA_S[0], 0.8, MIRA_S[1]], fov=36, focus="mira", key=1, fill=0.08, namesAll=False,
   chars=STUBE.grp() + [mira(MIRA_S, face=face_to(MIRA_S, STUBE.P["jonas4"]), pose="fear")],
   lines=[L("mira", "Jetzt! Übers Dach! Los!", Q("urgent, quietly"), V4)]),
 # --- DAS DACH
 S(**KIR, kirche=ST(glocke=0.2), pre=0.05, min=4.4, camPos=[CX + 1.4, 1.7, SZ + 0.4], camTo=[CX + 1.6, 1.68, SZ + 0.35], look=[CX + 7.0, -2.0, SZ], lookTo=[CX + 12.0, -3.6, SZ + 0.5], fov=58, focus="dach", povHands="low", namesAll=False,
   chars=[], ton=[[0.0, "heart", 4.4, 0.5]],
   lines=[L("erz", "Hinter dem Bogen: das steile Kirchendach. Tief unten die Straße.")]),
 S(**KIR, kirche=ST(), camPos=[CX + 2.6, 0.9, SZ - 1.2], camTo=[CX + 2.7, 0.85, SZ - 1.2], look=[CX + 3.6, ry(CX + 3.6) + 1.2, SZ + 0.4], fov=44, focus="talia", key=1.4, fill=0.1, namesAll=False,
   chars=[{"who": "talia", "pos": [CX + 3.6, SZ + 0.4], "y": ry(CX + 3.6), "face": face_to((CX + 3.6, SZ + 0.4), (CX + 2.6, SZ - 1.2)), "pose": "finger", "scared": True, "noBlink": True}],
   lines=[L("talia", "Ich geh zuerst. Tritt nur da, wo ich trete.", Q("hushed, focused"), V4)]),
 S(**KIR, kirche=ST(), pre=0.05, min=5.0, camPos=[CX + 5.0, 0.6, SZ + 4.6], camTo=[CX + 5.6, 0.4, SZ + 4.5], look=[CX + 5.2, -1.2, SZ], lookTo=[CX + 6.6, -1.8, SZ], fov=50, focus="dach", key=1.6, namesAll=True,
   chars=[{"who": n, "pos": [CX + x0, SZ + dz], "y": ry(CX + x0), "y2": ry(CX + x0 + 1.6), "move": [1.6, 0], "speed": 0.35, "face": 90, "pose": "sneak", "scared": True, "noBlink": True} for n, x0, dz in (("talia", 5.6, 0.4), ("mira", 4.6, -0.5), ("lena4", 3.8, 0.6), ("elias", 3.0, -0.3))],
   ton=[[0.6, "creak", 0, 0.4], [2.4, "creak", 0, 0.35]], lines=[L("erz", "Ziegel für Ziegel rutscht ihr nach unten. Niemand atmet.")]),
 S(**KIR, kirche=ST(), pre=0.05, post=0.1, min=3.6, camPos=[CX + 5.4, ry(CX + 5.4) + 1.6, SZ - 0.6], camTo=[CX + 5.5, ry(CX + 5.5) + 1.58, SZ - 0.6], look=[CX + 7.4, ry(CX + 7.4) + 0.6, SZ], lookTo=[CX + 10.6, -5.0, SZ - 0.4], fov=52, focus="dach", key=1.4, namesAll=True,
   chars=[{"who": n, "pos": [CX + x, SZ + dz], "y": ry(CX + x), "face": 90, "pose": "fear", "scared": True, "noBlink": True} for n, x, dz in (("talia", 8.6, 0.5), ("mira", 8.0, -0.6))], ton=[[0.1, "knack", 0.8, 1.0, 0.3], [0.6, "roll", 1.4, 0.6], [2.4, "clank", 0, 1.0]], duck=True,
   lines=[L("erz", "Dann bricht ein Ziegel. Er rutscht. Und schlägt unten auf.")]),
 S(**KIR, kirche=ST(), camPos=[CX + 7.0, ry(CX + 7.0) + 1.55, SZ - 1.6], camTo=[CX + 6.9, ry(CX + 6.9) + 1.55, SZ - 1.5], look=[CX + 5.6, ry(CX + 5.6) + 1.15, SZ - 0.3], fov=40, focus="elias", key=1.4, fill=0.1, namesAll=False,
   chars=[{"who": "elias", "pos": [CX + 5.6, SZ - 0.3], "y": ry(CX + 5.6), "face": face_to((CX + 5.6, SZ - 0.3), (CX + 6.2, SZ - 1.4)), "pose": "fear", "scared": True, "noBlink": True}],
   ton=[[0.0, "heart", 2.6, 0.7]], lines=[L("elias", "Hat er das gehört?", Q("very quietly, terrified"), V4)]),
 S(**KIR, kirche=ST(), pre=0.05, min=4.6, camPos=[CX + 7.6, -1.6, SZ - 2.2], camTo=[CX + 7.4, -1.5, SZ - 2.1], look=[CX + 2.4, 1.2, SZ], lookTo=[CX + 2.9, 0.5, SZ], fov=44, focus="stube", key=1.2, namesAll=False,
   mon={"p": [CX + 1.4, SZ, CX + 3.0, SZ], "t": [0.6, 4.6], "y": 0, "y2": -0.55, "speed": 0.35, "search": 1, "jaw": 0.5}, chars=[],
   ton=[[0.0, "nah", 4.6, 0.9, 1.0], [1.2, "knack", 1.2, 1.1, 0.4], [3.0, "click", 0, 0.9]], duck=True,
   lines=[L("erz", "Oben im Bogen der Glockenstube erscheint ein Kopf.")]),
 S(**KIR, kirche=ST(), camPos=[CX + 7.9, -1.6, SZ - 0.8], camTo=[CX + 7.95, -1.65, SZ - 0.7], look=[CX + 8.6, ry(CX + 8.6) + 0.75, SZ + 0.6], fov=42, focus="lena4", key=0.9, fill=0.1, namesAll=False,
   chars=[{"who": "lena4", "pos": [CX + 8.6, SZ + 0.6], "y": ry(CX + 8.6), "face": face_to((CX + 8.6, SZ + 0.6), (CX + 7.9, SZ - 0.8)), "pose": "fear", "scared": True, "noBlink": True}],
   lines=[L("lena4", "Nicht rennen. Nur gehen. Ganz leise.", Q("very quietly, shaking"), V4)]),
 # --- DAS NACHBARDACH
 S(**KIR, kirche=ST(luke=[0, 1.6, 1.0, 3.6]), pre=0.05, min=4.6, camPos=[92.2, FY + 2.6, 27.4], camTo=[92.4, FY + 2.55, 27.6], look=[LUKE[0], FY + 0.4, LUKE[1]], fov=50, focus="nachbar", key=1.4, namesAll=True,
   chars=onroof(DACH2.grp(base={"pose": "fear"})) + [mira(MIRA_D, face=face_to(MIRA_D, LUKE), y=FY, pose="stand")], ton=[[1.0, "creak", 0, 0.6], [2.2, "creak", 0, 0.5]],
   lines=[L("erz", "Das Nachbardach. Eine alte Luke. Mira zieht sie auf.")]),
 S(**KIR, kirche=ST(luke=1.6), camPos=[MIRA_D[0] - 1.0, FY + 1.0, MIRA_D[1] - 1.0], camTo=[MIRA_D[0] - 0.9, FY + 0.98, MIRA_D[1] - 0.88], look=[MIRA_D[0], FY + 0.8, MIRA_D[1]], fov=36, focus="mira", key=1, fill=0.1, namesAll=False,
   chars=onroof(DACH2.grp()) + [mira(MIRA_D, face=face_to(MIRA_D, DACH2.P["jonas4"]), y=FY)],
   lines=[L("mira", "Da runter. Und dann zum Bahnhof. Schnell.", Q("quietly, urgent"), V4)]),
 S(**KIR, kirche=ST(luke=1.6), pre=0.05, min=4.6, camPos=[94.4, FY + 1.2, 29.2], camTo=[94.3, FY + 1.22, 29.3], look=[CX + 5.0, -0.6, SZ], lookTo=[CX + 6.4, -1.2, SZ], fov=40, focus="dach", key=1.0, namesAll=False,
   mon={"p": [CX + 3.0, SZ, CX + 5.6, SZ + 0.3], "t": [0, 4.6], "y": -0.55, "y2": -1.5, "speed": 0.45, "search": 1, "jaw": 0.4}, chars=[],
   ton=[[0.0, "nah", 4.6, 1.0, 3.0], [0.8, "click", 0, 1.0], [2.6, "knack", 1.2, 1.0, 1.0]], duck=True,
   lines=[L("erz", "Der Schattenläufer kommt das Dach herunter. Langsam. Lauschend.")]),
 S(**KIR, kirche=ST(luke=1.6), **DACH2.pov("talia", fov=46), chars=onroof(DACH2.me(talia={"pose": "fear"})) + [mira(MIRA_D, face=face_to(MIRA_D, LUKE), y=FY)], fill=0.1, key=1.4,
   lines=[L("talia", "Da unten ist keine Leiter. Wir müssen springen.", Q("hushed, scared"), V4)]),
 # --- CLIFFHANGER + A/B
 S(**KIR, kirche=ST(luke=1.6), pre=0.1, post=0.4, min=6.0, camPos=[98.0, FY + 1.9, 31.8], camTo=[97.7, FY + 1.85, 31.7], look=[LUKE[0] - 1.5, FY + 0.3, LUKE[1] - 0.3], lookTo=[CX + 7.0, -1.2, SZ + 0.3], fov=52, focus="nachbar", key=1.2, namesAll=True,
   mon={"p": [CX + 5.6, SZ + 0.3, CX + 6.6, SZ + 0.3], "t": [2.0, 6.0], "y": -1.5, "y2": -1.9, "speed": 0.3, "search": 1, "jaw": 0.5},
   chars=onroof(DACH2.grp(base={"pose": "fear"})) + [mira(MIRA_D, face=face_to(MIRA_D, LUKE), y=FY, pose="fear")], ton=[[0.0, "heart", 7.0, 0.7], [3.0, "click", 0, 0.8]],
   subs=False, lines=[L("erz", "Was tust du? Springst du durch die Luke ins Dunkle – oder legst du dich flach aufs Dach, bis er vorbei ist? Folge sieben zeigt, wie es weitergeht.")]),
]
ep = {"nr": 106, "titel": "Die Glocke", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "6", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '106.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
