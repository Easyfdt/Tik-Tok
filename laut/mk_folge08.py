"""KEIN EINZIGER LAUT – Folge 8 „Der Zug“. POV-Stil (du bist Jonas, nie sichtbar, sprichst nie).
Anschluss Folge 7 (Zug starten oder über die Gleise schleichen?): Du nickst, Mira zieht den Hebel. Der Motor brüllt,
beide Schattenläufer rennen los. Der Zug rollt viel zu langsam an. Elias hängt noch an der Tür – du ziehst ihn rein.
Draußen in der Nacht: Auf dem letzten Wagen bewegt sich etwas. Cliffhanger: nach hinten kriechen und abkoppeln – oder Vollgas?"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kl_common import *
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEAD_Y["mira"] = 0.97
def mira(p, **o): d = {"who": "mira", "pos": list(p), "face": 0, "pose": "stand", "scared": True, "noBlink": True, "y": 0.2, "ride": True}; d.update(o); return d
def who(n, p, look, **o): d = {"who": n, "pos": list(p), "face": face_to(p, look), "pose": "fear", "scared": True, "noBlink": True, "y": 0.2, "ride": True}; d.update(o); return d
BX = 160.0
def bx(x, z): return (BX + x, z)
BH = dict(licht="dunkel", fogCol=0x10141c, fogD=0.02, hemi=0.3, env=0.1)
def BF(**o): d = dict(mond=1.0, lampen=1.0, zug=1.0, tuer=1.0, hebel=1.0); d.update(o); return d
def OUT(**o): d = dict(mond=1.0, lampen=0.0, zug=1.0, tuer=1.0, hebel=1.0, draussen=1); d.update(o); return d
DR = dict(licht="dunkel", fogCol=0x0c1220, fogD=0.012, hemi=0.3, env=0.1)
# Führerstand (Boden y 0.2)
J = bx(4.5, -2.9); EYE = [J[0], 1.82, J[1]]
MIRA_C = bx(5.15, -3.9); TALIA_C = bx(4.3, -4.3); LENA_C = bx(4.15, -3.7); ELIAS_T = bx(4.8, -1.85); ELIAS_I = bx(4.85, -2.5)
PULT = bx(5.6, -3.7)
def lin(a, b, d): return [a, b, 0, d, "lin"]

shots = [
 # --- HOOK: der Hebel
 S(**BH, bahnhof=BF(hebel=[0, 1, 0.6, 1.6]), pre=0.05, min=4.4, camPos=[J[0], 1.6, J[1]], camTo=[J[0] + 0.1, 1.58, J[1] - 0.08], look=[BX + 5.45, 1.25, -3.25], lookTo=[BX + 5.4, 1.35, -3.6], fov=52, povHands="low", focus="pult", fill=0.3, key=1.0, namesAll=False, ride=True,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, PULT), pose="stand")], ton=[[1.4, "motor", 3.0, 1.0], [0.6, "clank", 0, 0.5]],
   lines=[L("erz", "Du nickst. Mira zieht den Hebel. Der Motor brüllt auf.")]),
 S(**BH, bahnhof=BF(), pre=0.05, min=4.2, camPos=[BX - 4.0, 1.3, 0.6], camTo=[BX - 4.3, 1.3, 0.6], look=[BX - 16.0, 1.6, -0.4], fov=42, focus="bahnhof", key=0.8, namesAll=False,
   mon={"p": [BX - 18.0, -0.4, BX - 13.0, -0.6], "t": [0.8, 4.2], "speed": 2.0, "search": 0, "jaw": 0.6}, chars=[], ton=[[0.0, "motor", 4.2, 0.6], [0.5, "click", 0, 1.0], [1.0, "hiss", 1.2, 0.8]],
   lines=[L("erz", "Am Ende der Halle dreht er den Kopf. Und rennt los.")]),
 S(**BH, bahnhof=BF(fahrt=[0, 5, 0.6, 4.6, "an"]), pre=0.05, min=4.6, camPos=[BX + 12.0, 0.9, 0.9], camTo=[BX + 11.8, 0.9, 0.85], look=[BX + 5.0, 1.4, -3.3], lookTo=[BX + 8.0, 1.4, -3.3], fov=48, focus="lok", key=1.2, namesAll=False,
   chars=[], ton=[[0.0, "motor", 4.6, 0.9], [1.6, "rattern", 3.0, 0.6, 0.6]],
   lines=[L("erz", "Langsam. Viel zu langsam. Der Zug rollt an.")]),
 S(**BH, bahnhof=BF(fahrt=lin(5, 11, 4)), camPos=[BX + 4.2, 1.75, -2.35], camTo=[BX + 4.22, 1.74, -2.45], look=[TALIA_C[0], 1.55, TALIA_C[1]], fov=58, focus="talia", fill=0.2, key=1.0, namesAll=False, ride=True,
   chars=[who("talia", TALIA_C, J), mira(MIRA_C, face=face_to(MIRA_C, PULT))], ton=[[0.0, "motor", 4.0, 0.7], [0.0, "rattern", 4.0, 0.5, 1.0]],
   lines=[L("talia", "Schneller! Mach schneller!", Q("panicked, urgent, quietly"), V4)]),
 S(**BH, bahnhof=BF(fahrt=lin(11, 17, 4)), camPos=[BX + 4.2, 1.45, -2.6], camTo=[BX + 4.25, 1.44, -2.68], look=[MIRA_C[0], 1.15, MIRA_C[1]], fov=46, focus="mira", fill=0.2, key=0.9, namesAll=False, ride=True,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, bx(4.2, -2.6)), scared=False)], ton=[[0.0, "motor", 4.0, 0.7], [0.0, "rattern", 4.0, 0.5, 1.3]],
   lines=[L("mira", "Er ist alt! Er braucht Zeit!", Q("urgent, strained"), V4)]),
 # --- ER IST NEBEN EUCH
 S(**BH, bahnhof=BF(fahrt=lin(14, 24, 4.6)), pre=0.05, min=4.6, camPos=[BX + 18.5, 1.2, 1.0], camTo=[BX + 18.2, 1.2, 1.0], look=[BX + 11.0, 1.6, -1.4], lookTo=[BX + 15.0, 1.8, -1.2], fov=48, focus="lok", key=1.6, namesAll=False,
   mon={"p": [BX + 8.0, -0.9, BX + 15.5, -1.0], "t": [0.0, 4.6], "speed": 2.2, "search": 0, "jaw": 0.7}, chars=[], ton=[[0.0, "motor", 4.6, 0.7], [0.0, "rattern", 4.6, 0.6, 1.6], [2.2, "scrape", 0, 1.0], [3.0, "scrape", 0, 0.9]], duck=True,
   lines=[L("erz", "Er ist direkt neben euch. Seine Fühler kratzen am Blech.")]),
 S(**BH, bahnhof=BF(fahrt=lin(24, 32, 3.6)), camPos=[BX + 5.25, 1.6, -2.45], camTo=[BX + 5.2, 1.6, -2.5], look=[LENA_C[0], 1.05, LENA_C[1]], fov=56, focus="lena4", fill=0.2, key=0.9, namesAll=False, ride=True,
   chars=[who("lena4", LENA_C, J), who("talia", TALIA_C, bx(4.8, -2.15))], ton=[[0.0, "motor", 3.6, 0.6], [0.0, "rattern", 3.6, 0.5, 1.8]],
   lines=[L("lena4", "Wo ist Elias?!", Q("panicked, quietly"), V4)]),
 S(**BH, bahnhof=BF(fahrt=lin(32, 42, 4.4)), pre=0.05, min=4.4, camPos=[BX + 4.6, 1.5, -3.6], camTo=[BX + 4.65, 1.45, -3.4], look=[ELIAS_T[0], 1.2, ELIAS_T[1]], fov=50, focus="elias", fill=0.2, key=1.2, namesAll=False, ride=True,
   chars=[who("elias", ELIAS_T, bx(4.6, -3.6), y=0.0, pose="fear")], ton=[[0.0, "motor", 4.4, 0.6], [0.0, "rattern", 4.4, 0.6, 2.0], [1.0, "heart", 3.0, 0.6]],
   lines=[L("erz", "Elias hängt noch draußen an der Tür. Seine Finger rutschen.")]),
 S(**BH, bahnhof=BF(fahrt=lin(42, 52, 4.0)), pre=0, min=4.0, camPos=[BX + 4.7, 1.7, -3.4], camTo=[BX + 4.72, 1.6, -3.2], look=[ELIAS_T[0], 1.1, ELIAS_T[1]], fov=52, povHands="reach", focus="elias", fill=0.2, key=1.2, namesAll=False, ride=True,
   chars=[who("elias", ELIAS_T, J, y=0.0)], ton=[[0.0, "motor", 4.0, 0.6], [0.0, "rattern", 4.0, 0.6, 2.2], [2.6, "hit", 0.5, 0.6]],
   lines=[L("erz", "Du packst seine Hand. Und ziehst. Mit aller Kraft.")]),
 S(**BH, bahnhof=BF(fahrt=lin(52, 62, 3.6), tuer=0.2), camPos=[BX + 4.3, 1.65, -4.3], camTo=[BX + 4.32, 1.64, -4.2], look=[ELIAS_I[0], 1.45, ELIAS_I[1]], fov=52, focus="elias", fill=0.2, key=0.9, namesAll=False, ride=True,
   chars=[who("elias", ELIAS_I, J, pose="stand")], ton=[[0.0, "motor", 3.6, 0.5], [0.0, "rattern", 3.6, 0.5, 2.4]],
   lines=[L("elias", "Danke. Du hast mich gerettet.", Q("breathless, quietly"), V4)]),
 # --- DRAUSSEN
 S(**DR, bahnhof=OUT(fahrt=lin(20, 75, 5.0), tuer=0), pre=0.05, min=5.0, camPos=[BX + 42.0, 1.6, 4.0], camTo=[BX + 43.5, 1.5, 3.9], look=[BX + 30.0, 1.6, -3.4], lookTo=[BX + 64.0, 1.4, -3.4], fov=52, focus="gleis", key=3, namesAll=False,
   chars=[], ton=[[0.0, "motor", 5.0, 0.7], [0.0, "rattern", 5.0, 0.7, 3.0]],
   lines=[L("erz", "Ihr seid draußen. Der Bahnhof bleibt hinter euch zurück.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(200, 260, 5.0), tuer=0), pre=0.05, min=5.0, camPos=[BX + 5.0, 3.75, -2.7], camTo=[BX + 4.8, 3.75, -2.7], look=[BX - 16.0, 3.4, -3.45], fov=42, focus="zug", key=0, rim=4, namesAll=False, ride=True,
   mon={"p": [BX - 18.5, -3.45, BX - 17.0, -3.45], "t": [0.5, 5.0], "y": 2.9, "walk": 0.4, "speed": 0.3, "search": 1, "jaw": 0.5, "ride": True, "ry": 1.57},
   chars=[], ton=[[0.0, "motor", 5.0, 0.5], [0.0, "rattern", 5.0, 0.8, 3.2], [2.0, "click", 0, 1.0], [3.4, "click", 0, 0.9]], duck=True,
   lines=[L("erz", "Doch auf dem letzten Wagen bewegt sich etwas.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(260, 300, 3.4), tuer=0), camPos=[BX + 4.2, 1.75, -2.35], camTo=[BX + 4.22, 1.74, -2.45], look=[TALIA_C[0], 1.55, TALIA_C[1]], fov=58, focus="talia", fill=0.25, key=1.0, namesAll=False, ride=True,
   chars=[who("talia", TALIA_C, J), mira(MIRA_C, face=face_to(MIRA_C, PULT))], ton=[[0.0, "rattern", 3.4, 0.6, 3.2]],
   lines=[L("talia", "Er ist auf dem Zug.", Q("terrified, very quietly"), V4)]),
 S(**DR, bahnhof=OUT(fahrt=lin(300, 360, 4.6), tuer=0), camPos=[BX + 4.2, 1.45, -2.6], camTo=[BX + 4.25, 1.44, -2.68], look=[MIRA_C[0], 1.15, MIRA_C[1]], fov=46, focus="mira", fill=0.25, key=0.9, namesAll=False, ride=True,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, bx(4.2, -2.6)), scared=False)], ton=[[0.0, "rattern", 4.6, 0.6, 3.2]],
   lines=[L("mira", "Vorne kommt die alte Brücke. Wenn wir die Wagen abkoppeln …", Q("quietly, thinking fast"), V4)]),
 S(**DR, bahnhof=OUT(fahrt=lin(360, 420, 4.8), tuer=0), camPos=[BX + 4.3, 1.65, -4.3], camTo=[BX + 4.32, 1.64, -4.2], look=[ELIAS_I[0], 1.45, ELIAS_I[1]], fov=52, focus="elias", fill=0.25, key=0.9, namesAll=False, ride=True,
   chars=[who("elias", ELIAS_I, J)], ton=[[0.0, "rattern", 4.8, 0.6, 3.2]],
   lines=[L("elias", "Dann stürzt er mit ihnen ab. Aber die Kupplung ist hinten. Direkt bei ihm.", Q("hushed, scared"), V4)]),
 # --- CLIFFHANGER + A/B
 S(**DR, bahnhof=OUT(fahrt=lin(420, 500, 6.5), tuer=0), pre=0.1, post=0.4, min=6.0, camPos=[BX + 5.0, 3.75, -2.5], camTo=[BX + 4.6, 3.75, -2.5], look=[BX - 6.0, 2.4, -3.45], lookTo=[BX - 15.0, 3.4, -3.45], fov=44, focus="zug", key=0, rim=4, namesAll=False, ride=True,
   mon={"p": [BX - 17.0, -3.45, BX - 15.0, -3.45], "t": [1.0, 6.5], "y": 2.9, "speed": 0.3, "search": 1, "jaw": 0.6, "ride": True, "ry": 1.57},
   chars=[], ton=[[0.0, "heart", 7.0, 0.7], [0.0, "rattern", 7.0, 0.6, 3.2], [3.0, "click", 0, 0.8]],
   subs=False, lines=[L("erz", "Was tust du? Kriechst du nach hinten und koppelst die Wagen ab – oder gibst du Vollgas und hoffst, dass er runterfällt? Folge neun zeigt, wie es weitergeht.")]),
]
ep = {"nr": 108, "titel": "Der Zug", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "8", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '108.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
