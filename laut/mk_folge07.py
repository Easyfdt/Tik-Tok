"""KEIN EINZIGER LAUT – Folge 7 „Der Bahnhof“. POV-Stil (du bist Jonas, nie sichtbar, sprichst nie).
Anschluss Folge 6 (durch die Luke springen oder flach aufs Dach?): Du springst durch die Luke, ihr schleicht durch die
leeren Straßen zum Bahnhof. Dort steht der Zug. Mira kann ihn starten – aber der Motor würde die ganze Stadt wecken.
An beiden Enden der Halle tauchen die Schattenläufer auf. Cliffhanger: Zug starten oder leise über die Gleise schleichen?"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kl_common import *
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEAD_Y["mira"] = 0.97
def mira(p, **o): d = {"who": "mira", "pos": list(p), "face": 0, "pose": "stand", "scared": True, "noBlink": True}; d.update(o); return d

# Kirchendach / Luke (aus Folge 6)
CX, SZ, FY = 80.0, 30.0, -3.95
LUKE = (95.5, 31.8)
KIR = dict(licht="dunkel", fogCol=0x10141c, fogD=0.018, hemi=0.3, env=0.08)
DACH2 = Ort({"jonas4": (94.6, 31.4), "talia": (96.5, 32.8), "lena4": (94.6, 32.9), "elias": (93.3, 31.6)}, eye_y=FY + 1.62, target=LUKE, drop=-FY)
# Bahnhof (Welt-x 160): Bahnsteig z +1.5 … -2.0, Gleis z -3.45, Lok-Führerstand x 164 … 166
BX = 160.0
def bx(x, z): return (BX + x, z)
BH = dict(licht="dunkel", fogCol=0x10141c, fogD=0.02, hemi=0.3, env=0.1)
def BF(**o): d = dict(mond=1.0, lampen=1.0); d.update(o); return d
EINGANG = Ort({"jonas4": bx(-8.0, 0.2), "talia": bx(-7.0, -0.4), "lena4": bx(-8.6, -0.6), "elias": bx(-7.4, 0.8)}, target=bx(4.0, -1.0))
TUER = bx(4.8, -2.0)
AMZUG = Ort({"jonas4": bx(3.6, -0.9), "talia": bx(5.6, -1.1), "lena4": bx(4.0, -0.1), "elias": bx(5.0, 0.2)}, target=TUER)
MIRA_Z = bx(4.6, -1.5)
# im Führerstand (Boden y 0.2)
CAB = Ort({"jonas4": bx(4.5, -3.0), "talia": bx(4.3, -4.2), "lena4": bx(4.6, -1.3), "elias": bx(5.4, -1.2)}, eye_y=1.82, target=bx(5.65, -3.6), drop=-0.2)
MIRA_C = bx(5.25, -3.95)
def incab(c): return [dict(x, y=0.2) if x["who"] in ("talia",) else x for x in c]
STR = dict(licht="dunkel", fill=0.25, key=2.0)

shots = [
 # --- HOOK: der Sprung
 S(**KIR, kirche=dict(stube=True, lampe=1.0, dach=1.0, luke=1.6), pre=0.05, min=3.8, **eye_cam(DACH2, [LUKE[0], FY - 1.2, LUKE[1]], dz=0.05, dy=-0.4, fov=58), povHands="reach", focus="nachbar", namesAll=False,
   chars=[dict(c, y=FY) for c in DACH2.grp(base={"pose": "fear"})], ton=[[0.0, "heart", 3.8, 0.7], [3.3, "hit", 0.6, 0.8]], duck=True,
   lines=[L("erz", "Du springst. Ins Schwarze. Unten: ein leeres Treppenhaus.")]),
 S(**STR, pre=0.05, min=4.4, camPos=[2.2, 1.4, 11.5], camTo=[2.0, 1.38, 11.1], look=[-0.4, 0.9, 6.0], lookTo=[-1.0, 0.9, 4.0], fov=50, focus="strasse", namesAll=True,
   chars=[{"who": n, "pos": [x, z], "move": [-1.4, -3.0], "speed": 0.4, "face": 205, "pose": "sneak", "scared": True, "noBlink": True} for n, x, z in (("talia", -0.2, 6.6), ("mira", 0.4, 7.2), ("lena4", -0.8, 7.6), ("elias", 0.2, 8.2))],
   lines=[L("erz", "Durch leere Straßen. Mira kennt jeden Schatten.")]),
 S(licht="daemmer", fill=0.25, key=2.5, pre=0.05, min=4.2, backOpen=1.75, camPos=[4.6, 0.7, -9.0], camTo=[4.5, 0.72, -9.2], look=[1.6, 1.5, -12.0], lookTo=[0.4, 1.5, -10.0], fov=46, focus="hof", namesAll=False,
   mon={"p": [2.9, -12.8, 0.2, -10.2], "t": [0.2, 4.2], "speed": 0.5, "search": 1}, chars=[], ton=[[0.4, "click", 0, 0.8], [2.0, "click", 0, 0.9], [0.0, "nah", 4.2, 0.6, 1.0]], duck=True,
   lines=[L("erz", "Hinter euch ein Klicken. Er folgt euch. Immer noch.")]),
 # --- DER BAHNHOF
 S(**BH, bahnhof=BF(), pre=0.05, min=4.8, camPos=[BX - 10.5, 3.4, 1.2], camTo=[BX - 10.0, 3.2, 1.0], look=[BX - 3.0, 0.8, -1.0], lookTo=[BX + 4.0, 1.4, -3.0], fov=54, focus="zug", namesAll=True,
   chars=EINGANG.grp(base={"pose": "stand"}) + [mira(bx(-6.6, 0.2), face=face_to(bx(-6.6, 0.2), bx(4, -1)))], ton=[[0.0, "nah", 4.8, 0.2, 0.5]],
   lines=[L("erz", "Dann: der Bahnhof. Und da steht er. Der Zug.")]),
 S(**BH, bahnhof=BF(), **EINGANG.pov("elias", fov=46), chars=EINGANG.me(elias={"pose": "fear"}) + [mira(bx(-6.6, 0.2), face=face_to(bx(-6.6, 0.2), bx(4, -1)))], fill=0.1, key=1.4,
   lines=[L("elias", "Der ist doch total verrostet.", Q("hushed, doubtful"), V4)]),
 S(**BH, bahnhof=BF(), camPos=[BX - 5.7, 0.9, 1.0], camTo=[BX - 5.8, 0.88, 0.95], look=[BX - 6.6, 0.82, 0.2], fov=36, focus="mira", key=1, fill=0.1, namesAll=False,
   chars=EINGANG.grp() + [mira(bx(-6.6, 0.2), face=face_to(bx(-6.6, 0.2), bx(-5.7, 1.0)), scared=False)],
   lines=[L("mira", "Mein Papa war Lokführer. Ich weiß, wie man ihn startet.", Q("quietly, proud"), V4)]),
 S(**BH, bahnhof=BF(), pre=0.05, min=5.0, camPos=[BX + 7.5, 1.0, 0.9], camTo=[BX + 7.2, 1.0, 0.85], look=[BX + 1.0, 0.9, -0.5], lookTo=[BX + 3.4, 0.9, -0.7], fov=48, focus="bahnhof", namesAll=True,
   chars=[{"who": n, "pos": list(bx(x, z)), "move": [3.0, -0.2], "speed": 0.45, "face": 95, "pose": "sneak", "scared": True, "noBlink": True} for n, x, z in (("mira", 0.4, -0.9), ("talia", -0.4, -0.5), ("lena4", -1.2, -0.2), ("elias", -2.0, 0.2))],
   ton=[[0.5, "creak", 0, 0.3], [2.6, "creak", 0, 0.25]], lines=[L("erz", "Ihr schleicht den Bahnsteig entlang. Jeder Schritt hallt.")]),
 S(**BH, bahnhof=BF(tuer=[0, 1, 0.8, 3.0]), pre=0.05, min=4.4, camPos=[BX + 1.6, 1.7, 1.2], camTo=[BX + 1.75, 1.68, 1.05], look=[BX + 4.8, 1.3, -2.1], fov=50, focus="lok", key=1.4, namesAll=False,
   chars=AMZUG.grp() + [mira(MIRA_Z, face=180)], ton=[[0.9, "creak", 0, 0.9], [1.6, "creak", 0, 0.7]],
   lines=[L("erz", "Mira öffnet die Tür zum Führerstand. Sie quietscht.")]),
 # --- IM FÜHRERSTAND
 S(**BH, bahnhof=BF(tuer=1, zug=[0, 1, 1.4, 2.4]), pre=0.05, min=4.4, **eye_cam(CAB, [BX + 5.45, 1.1, -3.7], dz=-0.05, dy=-0.1, fov=54), povHands="low", focus="pult", key=1.2, fill=0.3, namesAll=False,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, bx(5.65, -3.6)), y=0.2)], ton=[[1.4, "click", 0, 0.8]],
   lines=[L("erz", "Ein Schalter. Die Anzeigen leuchten auf. Grün.")]),
 S(**BH, bahnhof=BF(tuer=1, zug=1), camPos=[BX + 4.7, 1.75, -2.7], camTo=[BX + 4.75, 1.7, -2.55], look=[BX + 4.6, 0.95, -1.3], fov=46, focus="lena4", fill=0.1, key=1.0, namesAll=False,
   chars=[{"who": "lena4", "pos": list(bx(4.6, -1.3)), "face": face_to(bx(4.6, -1.3), bx(4.7, -2.7)), "pose": "fear", "scared": True, "noBlink": True}],
   lines=[L("lena4", "Wenn der Motor anspringt, hört ihn die ganze Stadt.", Q("very quietly, scared"), V4)]),
 S(**BH, bahnhof=BF(tuer=1, zug=1), pre=0.05, min=4.6, camPos=[BX - 2.0, 1.2, 0.6], camTo=[BX - 2.3, 1.2, 0.6], look=[BX - 17.0, 1.6, -0.4], fov=40, focus="bahnhof", key=0.8, namesAll=False,
   mon={"p": [BX - 21.0, -0.5, BX - 17.0, -0.4], "t": [0.0, 4.6], "speed": 0.55, "search": 1}, chars=[], ton=[[0.0, "nah", 4.6, 0.9, 2.0], [1.2, "knack", 1.2, 1.0, 0.5], [3.0, "click", 0, 0.9]], duck=True,
   lines=[L("erz", "Am anderen Ende der Halle: er. Er ist euch gefolgt.")]),
 S(**BH, bahnhof=BF(tuer=1, zug=1), pre=0.05, min=4.0, camPos=[BX + 6.6, 1.0, -0.4], camTo=[BX + 6.9, 1.0, -0.45], look=[BX + 18.0, 1.4, -6.5], fov=40, focus="bahnhof", key=0.8, namesAll=False,
   mon={"p": [BX + 22.0, -6.6, BX + 18.0, -6.5], "t": [0.0, 4.0], "speed": 0.5, "search": 1}, chars=[], ton=[[0.0, "nah", 4.0, 0.8, 4.0], [1.6, "click", 0, 0.9]], duck=True,
   lines=[L("erz", "Und vorne, auf dem anderen Bahnsteig: der zweite.")]),
 S(**BH, bahnhof=BF(tuer=1, zug=1), camPos=[BX + 5.2, 1.7, -2.5], camTo=[BX + 5.15, 1.7, -2.6], look=[BX + 4.3, 1.4, -4.2], fov=50, focus="talia", fill=0.1, key=1.0, namesAll=False,
   chars=[{"who": "talia", "pos": list(bx(4.3, -4.2)), "y": 0.2, "face": face_to(bx(4.3, -4.2), bx(4.75, -3.1)), "pose": "fear", "scared": True, "noBlink": True}],
   lines=[L("talia", "Von beiden Seiten. Wir sitzen in der Falle.", Q("hushed, panicked"), V4)]),
 S(**BH, bahnhof=BF(tuer=1, zug=1), camPos=[BX + 4.6, 1.05, -3.2], camTo=[BX + 4.68, 1.04, -3.28], look=[MIRA_C[0], 1.1, MIRA_C[1]], fov=38, focus="mira", fill=0.1, key=0.9, namesAll=False,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, bx(4.6, -3.2)), y=0.2, scared=False)],
   lines=[L("mira", "Ein Hebel, und wir fahren. Aber dann wissen sie genau, wo wir sind.", Q("quietly, tense"), V4)]),
 S(**BH, bahnhof=BF(tuer=1, zug=1), camPos=[BX + 4.8, 1.75, -2.6], camTo=[BX + 4.85, 1.7, -2.45], look=[BX + 5.4, 1.05, -1.2], fov=46, focus="elias", fill=0.1, key=1.0, namesAll=False,
   chars=[{"who": "elias", "pos": list(bx(5.4, -1.2)), "face": face_to(bx(5.4, -1.2), bx(4.8, -2.6)), "pose": "fear", "scared": True, "noBlink": True}],
   lines=[L("elias", "Oder wir schleichen über die Gleise. Im Dunkeln. Ganz leise.", Q("very quietly, urgent"), V4)]),
 # --- CLIFFHANGER + A/B
 S(**BH, bahnhof=BF(tuer=1, zug=1, hebel=[0, 0.15, 2.0, 4.0]), pre=0.1, post=0.4, min=6.0, camPos=[BX + 4.5, 1.65, -2.7], camTo=[BX + 4.6, 1.6, -2.8], look=[BX + 5.45, 1.25, -3.2], lookTo=[BX + 8.5, 1.4, -3.5], fov=56, povHands="reach", focus="pult", fill=0.1, key=0.8, namesAll=False,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, bx(4.5, -3.0)), y=0.2, pose="fear")], ton=[[0.0, "heart", 7.0, 0.7], [3.0, "click", 0, 0.8]],
   subs=False, lines=[L("erz", "Was tust du? Startest du den Zug – oder schleichst du über die Gleise ins Dunkle? Folge acht zeigt, wie es weitergeht.")]),
]
ep = {"nr": 107, "titel": "Der Bahnhof", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "7", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '107.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
