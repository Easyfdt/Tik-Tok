"""KEIN EINZIGER LAUT – Folge 9 „Die Brücke“. POV-Stil (du bist Jonas, nie sichtbar, sprichst nie).
Anschluss Folge 8 (nach hinten kriechen und abkoppeln oder Vollgas?): Du kriechst mit Talia übers Wagendach nach hinten,
lässt dich zwischen die Wagen hinab. Der Bolzen klemmt. Auf der alten Eisenbrücke reißt ihr ihn gemeinsam heraus –
der letzte Wagen bleibt zurück. Doch der Schattenläufer springt. Cliffhanger: in den Wagen springen oder übers Dach zur Lok?"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kl_common import *
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEAD_Y["mira"] = 0.97
def mira(p, **o): d = {"who": "mira", "pos": list(p), "face": 0, "pose": "stand", "scared": True, "noBlink": True, "y": 0.2, "ride": True}; d.update(o); return d
def who(n, p, look, **o): d = {"who": n, "pos": list(p), "face": face_to(p, look), "pose": "fear", "scared": True, "noBlink": True, "y": 0.2, "ride": True}; d.update(o); return d
BX = 160.0
def bx(x, z): return (BX + x, z)
def OUT(**o): d = dict(mond=1.0, lampen=0.0, zug=1.0, tuer=0.0, hebel=1.0, draussen=1); d.update(o); return d
DR = dict(licht="daemmer", fogCol=0x1a2232, fogD=0.008, hemi=0.6, env=0.2)
RY = 2.92  # Wagendach
J = bx(4.5, -2.9); MIRA_C = bx(5.15, -3.9); PULT = bx(5.6, -3.7); ELIAS_I = bx(4.85, -2.5); LENA_C = bx(4.15, -3.7)
CPL = [BX - 10.75, -0.1, -3.45]  # Kupplung zwischen den Wagen
def lin(a, b, d): return [a, b, 0, d, "lin"]
def MON2(p, t, **o):  # Schattenläufer auf Wagen 2 (fährt mit, auch nach dem Abkoppeln)
    d = {"p": p, "t": t, "y": 2.9, "speed": 0.3, "search": 1, "jaw": 0.5, "ride": True, "ab": True, "ry": 1.57}; d.update(o); return d

shots = [
 # --- HOOK: übers Dach nach hinten
 S(**DR, bahnhof=OUT(fahrt=lin(400, 440, 5.2)), pre=0.05, min=5.2, camPos=[BX - 1.2, 3.5, -3.45], camTo=[BX - 4.6, 3.42, -3.45], look=[BX - 17.0, 3.4, -3.45], fov=50, povHands="low", focus="zug", key=0, rim=4, namesAll=False, ride=True,
   mon=MON2([BX - 18.0, -3.45, BX - 17.2, -3.45], [0.4, 5.2]), chars=[], ton=[[0.0, "rattern", 5.2, 0.8, 3.2], [0.0, "hiss", 5.0, 0.25], [2.6, "click", 0, 0.9]],
   lines=[L("erz", "Du kriechst übers Wagendach nach hinten. Der Wind reißt an dir. Und ganz hinten wartet er.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(440, 470, 4.0)), camPos=[BX - 5.8, RY + 1.55, -3.6], camTo=[BX - 5.85, RY + 1.54, -3.6], look=[BX - 2.2, RY + 1.4, -3.4], fov=48, focus="talia", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   chars=[who("talia", bx(-2.2, -3.4), bx(-5.0, -3.6), y=RY)], ton=[[0.0, "rattern", 4.0, 0.6, 3.2], [0.0, "hiss", 4.0, 0.25]],
   lines=[L("talia", "Ich bleib direkt hinter dir. Versprochen.", Q("tense, quietly"), V4)]),
 S(**DR, bahnhof=OUT(fahrt=lin(470, 500, 4.6)), pre=0.05, min=4.6, camPos=[BX - 7.5, 4.6, 3.6], camTo=[BX - 8.5, 4.4, 3.4], look=[BX - 14.0, 3.3, -3.45], lookTo=[BX - 15.0, 3.4, -3.45], fov=44, focus="zug", key=0, rim=4, namesAll=False, ride=True,
   mon=MON2([BX - 17.0, -3.45, BX - 15.8, -3.45], [0.3, 4.6], search=1, jaw=0.6), chars=[], ton=[[0.0, "rattern", 4.6, 0.6, 3.2], [1.2, "click", 0, 1.0], [2.4, "click", 0, 0.8], [3.0, "breath", 1.2, 0.5]], duck=True,
   lines=[L("erz", "Er schnuppert in den Wind. Er weiß, dass jemand kommt.")]),
 # --- ZWISCHEN DEN WAGEN
 S(**DR, bahnhof=OUT(fahrt=lin(500, 530, 4.6)), pre=0.05, min=4.6, camPos=[BX - 10.0, 2.6, -2.0], camTo=[BX - 10.35, 1.15, -2.05], look=[BX - 10.6, 1.4, -3.45], lookTo=CPL, fov=54, povHands="reach", focus="zug", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   chars=[], ton=[[0.0, "rattern", 4.6, 1.0, 3.2], [1.0, "scrape", 0, 0.6]],
   lines=[L("erz", "Du lässt dich zwischen die Wagen hinab. Unter dir rast der Schotter vorbei.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(530, 550, 4.4)), pre=0.05, min=4.4, camPos=[BX - 10.45, 0.85, -2.25], camTo=[BX - 10.5, 0.8, -2.35], look=CPL, fov=42, povHands="reach", focus="zug", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   chars=[], ton=[[0.0, "rattern", 4.4, 1.0, 3.2], [1.8, "clank", 0, 0.8], [2.7, "clank", 0, 0.9], [3.5, "clank", 0, 0.7]],
   lines=[L("erz", "Ein einziger Bolzen hält alles zusammen. Du ziehst. Er klemmt.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(550, 565, 3.8)), camPos=[BX - 10.45, 0.95, -2.25], camTo=[BX - 10.4, 1.0, -2.3], look=[BX - 9.4, 3.5, -3.0], fov=52, focus="talia", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   chars=[who("talia", bx(-9.4, -3.0), bx(-10.45, -2.25), y=RY)], ton=[[0.0, "rattern", 3.8, 0.8, 3.2]],
   lines=[L("talia", "Warte! Ich helf dir. Zusammen!", Q("urgent, quietly"), V4)]),
 S(**DR, bahnhof=OUT(fahrt=lin(520, 540, 3.6)), camPos=[BX + 4.2, 1.45, -2.6], camTo=[BX + 4.25, 1.44, -2.68], look=[MIRA_C[0], 1.15, MIRA_C[1]], fov=46, focus="mira", fill=0.25, key=0.9, namesAll=False, ride=True,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, PULT))], ton=[[0.0, "motor", 3.6, 0.5], [0.0, "rattern", 3.6, 0.6, 3.2]],
   lines=[L("mira", "Die Brücke! Wir sind gleich drauf!", Q("urgent, strained"), V4)]),
 # --- DIE BRÜCKE
 S(**DR, bahnhof=OUT(fahrt=lin(530, 572, 5.2), mond=2.5), pre=0.05, min=5.2, camPos=[BX + 592.0, 7.0, 24.0], camTo=[BX + 589.0, 6.0, 21.0], look=[BX + 548.0, 0.5, -3.45], lookTo=[BX + 568.0, 0.8, -3.45], fov=50, focus="bruecke", key=6, namesAll=False,
   chars=[], ton=[[0.0, "motor", 5.2, 0.5], [0.0, "rattern", 5.2, 0.8, 3.2], [2.4, "creak", 2.0, 0.7]],
   lines=[L("erz", "Vor euch die alte Eisenbrücke. Tief unten rauscht der Fluss.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(570, 585, 4.4)), pre=0.05, min=4.4, camPos=[BX - 10.5, 0.8, -2.25], camTo=[BX - 10.55, 0.75, -2.3], look=[BX - 11.4, 2.6, -3.2], lookTo=[BX - 12.2, 3.3, -3.3], fov=50, focus="zug", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   mon=MON2([BX - 13.6, -3.45, BX - 12.6, -3.45], [0.0, 4.4], search=0, jaw=0.85), chars=[], ton=[[0.0, "rattern", 4.4, 0.8, 3.2], [0.6, "heart", 3.8, 0.8], [1.8, "hiss", 1.4, 0.9]], duck=True,
   lines=[L("erz", "Ein Schatten über dir. Er hat dich gehört.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(585, 600, 4.6), ab=[0, 5, 2.0, 4.6, "an"]), pre=0.05, min=4.6, camPos=[BX - 10.3, 0.9, -2.25], camTo=[BX - 10.2, 1.0, -2.25], look=CPL, lookTo=[BX - 12.5, 0.2, -3.45], fov=44, povHands="reach", focus="zug", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   chars=[], ton=[[0.0, "rattern", 4.6, 0.9, 3.2], [1.0, "clank", 0, 0.7], [1.9, "hit", 0.6, 1.0], [2.0, "clank", 0, 1.0]],
   lines=[L("erz", "Auf drei. Ihr reißt gemeinsam. Der Bolzen springt heraus!")]),
 S(**DR, bahnhof=OUT(fahrt=lin(600, 625, 5.0), ab=lin(5, 16, 5.0), mond=2.5), pre=0.05, min=5.0, camPos=[BX + 612.0, 2.0, 15.0], camTo=[BX + 613.0, 2.2, 14.0], look=[BX + 588.0, 1.5, -3.45], lookTo=[BX + 600.0, 1.6, -3.45], fov=48, focus="bruecke", key=6, namesAll=False,
   mon=MON2([BX - 15.8, -3.45, BX - 15.2, -3.45], [0.0, 5.0], search=1, jaw=0.7), chars=[], ton=[[0.0, "rattern", 5.0, 0.8, 3.2], [0.0, "creak", 3.0, 0.6]],
   lines=[L("erz", "Der letzte Wagen fällt zurück. Und mit ihm der Schattenläufer.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(625, 640, 3.8), ab=lin(16, 24, 3.8)), camPos=[BX - 7.6, RY + 1.5, -2.8], camTo=[BX - 7.62, RY + 1.49, -2.82], look=[BX - 4.8, RY + 1.4, -3.7], fov=48, focus="talia", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   chars=[who("talia", bx(-4.8, -3.7), bx(-6.6, -3.0), y=RY)], ton=[[0.0, "rattern", 3.8, 0.6, 3.2]],
   lines=[L("talia", "Wir haben's geschafft …", Q("relieved, breathless, quietly"), V4)]),
 # --- ER SPRINGT
 S(**DR, bahnhof=OUT(fahrt=lin(640, 655, 4.6), ab=lin(24, 30, 4.6)), pre=0.05, min=4.6, camPos=[BX - 5.0, 3.5, -3.45], camTo=[BX - 5.2, 3.45, -3.45], look=[BX - 10.0, 3.0, -3.45], fov=50, focus="zug", key=0, rim=4, namesAll=False, ride=True,
   mon={"p": [BX - 10.6, -3.45, BX - 9.6, -3.45], "t": [0.8, 4.6], "y": 0.6, "y2": 2.9, "speed": 0.4, "search": 0, "jaw": 0.9, "ride": True, "ry": 1.57},
   chars=[], ton=[[0.0, "rattern", 4.6, 0.6, 3.2], [0.9, "hit", 0.5, 0.9], [1.0, "scrape", 0, 1.0], [1.6, "sting", 2.0, 0.9]], duck=True,
   lines=[L("erz", "Dann krallt sich etwas an die Kante. Er ist gesprungen.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(655, 665, 3.4)), camPos=[BX - 7.4, RY + 1.5, -2.8], camTo=[BX - 7.45, RY + 1.48, -2.85], look=[BX - 4.6, RY + 1.4, -3.7], fov=48, focus="talia", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   chars=[who("talia", bx(-4.6, -3.7), bx(-6.4, -3.0), y=RY)], ton=[[0.0, "rattern", 3.4, 0.6, 3.2], [0.0, "heart", 3.4, 0.7]],
   lines=[L("talia", "Er ist auf unserem Wagen! Weg hier!", Q("panicked, quietly"), V4)]),
 S(**DR, bahnhof=OUT(fahrt=lin(660, 670, 3.8)), camPos=[BX + 4.2, 1.45, -2.6], camTo=[BX + 4.25, 1.44, -2.68], look=[MIRA_C[0], 1.15, MIRA_C[1]], fov=46, focus="mira", fill=0.25, key=0.9, namesAll=False, ride=True,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, bx(4.2, -2.6)))], ton=[[0.0, "motor", 3.8, 0.5], [0.0, "rattern", 3.8, 0.6, 3.2]],
   lines=[L("mira", "Haltet durch! Die Sonne geht bald auf!", Q("urgent, hopeful"), V4)]),
 # --- CLIFFHANGER + A/B
 S(**DR, bahnhof=OUT(fahrt=lin(665, 690, 7.0)), pre=0.1, post=0.4, min=6.0, camPos=[BX - 3.4, 3.5, -3.45], camTo=[BX - 2.8, 3.5, -3.45], look=[BX - 9.0, 3.2, -3.45], lookTo=[BX - 7.5, 3.3, -3.45], fov=46, povHands="low", focus="zug", key=0, rim=4, namesAll=False, ride=True,
   mon={"p": [BX - 9.6, -3.45, BX - 8.0, -3.45], "t": [0.5, 7.0], "y": 2.9, "speed": 0.3, "search": 0, "jaw": 0.7, "ride": True, "ry": 1.57},
   chars=[], ton=[[0.0, "heart", 7.0, 0.8], [0.0, "rattern", 7.0, 0.6, 3.2], [3.0, "click", 0, 0.8]],
   subs=False, lines=[L("erz", "Er kriecht auf dich zu. Was tust du? Springst du in den Wagen – oder rennst du übers Dach zur Lok? Folge zehn zeigt, wie es weitergeht.")]),
]
ep = {"nr": 109, "titel": "Die Brücke", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "9", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '109.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
