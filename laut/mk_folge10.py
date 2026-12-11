"""KEIN EINZIGER LAUT – Folge 10 „Der Morgen“ (Finale). POV-Stil (du bist Jonas, nie sichtbar, sprichst nie).
Anschluss Folge 9 (in den Wagen springen oder übers Dach zur Lok?): Du springst, ihr rettet euch in den Führerstand.
Der Schattenläufer folgt übers Dach, hämmert gegen die Tür. Dann bricht die Sonne über die Hügel – das Licht trifft ihn,
er stürzt vom Zug und bleibt zurück. Ihr habt überlebt. Neue Entscheidung: in die fremde Stadt oder zurück nach Bruchgrund?"""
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
SUN = dict(licht="hell", fogCol=0xc89878, fogD=0.006, hemi=0.9, env=0.4)
RY = 2.92
J = bx(4.5, -2.9); MIRA_C = bx(5.15, -3.9); TALIA_C = bx(4.3, -4.3); LENA_C = bx(4.15, -3.7); ELIAS_C = bx(4.85, -2.6)
PULT = bx(5.6, -3.7); DOOR = [BX + 4.8, 1.3, -2.15]
def lin(a, b, d): return [a, b, 0, d, "lin"]
ROOFM = {"y": 3.05, "speed": 0.3, "search": 0, "jaw": 0.7, "ride": True, "ry": 1.57}
def MON(p, t, **o): d = dict(ROOFM); d.update({"p": p, "t": t}); d.update(o); return d

shots = [
 # --- HOOK: Überblick – der Zug in der Nacht
 S(**DR, bahnhof=OUT(fahrt=lin(166, 202, 7.8)), pre=0.05, min=7.6, camPos=[BX + 214.0, 10.0, 5.0], camTo=[BX + 216.0, 10.5, 5.5], look=[BX + 183.0, 1.6, -3.45], lookTo=[BX + 194.0, 1.6, -3.45], fov=46, focus="zug", fill=1.2, key=0, rim=4, namesAll=True,
   mon=MON([BX - 17.0, -3.45, BX - 14.5, -3.45], [0.0, 7.8], y=2.9, speed=0.5, jaw=0.6), chars=[who("talia", bx(-3.0, -3.45), bx(6.0, -3.45), y=RY, ride=True, pose="stand")], ton=[[0.0, "rattern", 7.8, 0.8, 3.2], [0.0, "motor", 7.8, 0.4], [6.2, "click", 0, 0.9]], duck=True,
   lines=[L("erz", "Der Zug rast durch die Nacht. Vorne die Lok. Hinten auf dem Dach: er.")]),
 # --- der Sprung zur Lok
 S(**DR, bahnhof=OUT(fahrt=lin(202, 228, 6.0), tuer=1.0, cab=1.5), pre=0.05, min=5.9, camPos=[BX - 3.5, 3.8, -3.45], camTo=[BX + 1.4, 2.7, -2.9], look=[BX + 5.0, 2.4, -3.45], lookTo=[BX + 5.2, 1.5, -3.3], fov=58, focus="lok", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   chars=[], ton=[[0.0, "rattern", 4.6, 0.8, 3.2], [1.4, "hit", 0.6, 1.0], [2.0, "breath", 1.6, 0.6], [3.4, "clank", 0, 0.7]],
   lines=[L("erz", "Du springst. Talia direkt hinter dir. Ihr hechtet nach vorne, in den Führerstand.")]),
 # --- im Führerstand
 S(**DR, bahnhof=OUT(fahrt=lin(228, 248, 5.2), cab=1.2), pre=0.05, min=5.0, camPos=[BX + 4.0, 1.85, -2.5], camTo=[BX + 4.05, 1.8, -2.55], look=[BX + 5.3, 1.2, -3.6], lookTo=[BX + 5.0, 1.6, -3.7], fov=68, focus="lok", fill=0.7, key=0.9, namesAll=False, ride=True,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, PULT)), who("lena4", LENA_C, bx(4.6, -3.2)), who("elias", ELIAS_C, bx(4.4, -3.4))], ton=[[0.0, "rattern", 4.4, 0.6, 3.2], [1.0, "scrape", 0, 1.0], [2.0, "scrape", 0, 1.0], [3.0, "scrape", 0, 0.9]],
   lines=[L("erz", "Über euch kratzen Krallen übers Blech. Er folgt euch.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(248, 260, 5.6)), pre=0.05, min=5.4, camPos=[BX + 1.5, 4.6, -7.2], camTo=[BX + 1.8, 4.5, -7.0], look=[BX - 4.0, 3.3, -3.45], lookTo=[BX + 0.5, 3.4, -3.45], fov=50, focus="zug", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   mon=MON([BX - 7.0, -3.45, BX - 3.0, -3.45], [0.0, 5.6], y=2.9, speed=0.5, jaw=0.8), chars=[], ton=[[0.0, "rattern", 4.4, 0.7, 3.2], [1.2, "scrape", 0, 1.0], [2.6, "scrape", 0, 1.0], [3.2, "hiss", 1.0, 0.8]], duck=True,
   lines=[L("erz", "Er kriecht übers Wagendach. Direkt auf die Lok zu.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(245, 260, 3.4), cab=1.5), camPos=[BX + 5.25, 1.6, -2.45], camTo=[BX + 5.2, 1.6, -2.5], look=[LENA_C[0], 1.05, LENA_C[1]], fov=56, focus="lena4", fill=0.5, key=0.9, namesAll=False, ride=True,
   chars=[who("lena4", LENA_C, J)], ton=[[0.0, "rattern", 3.4, 0.5, 3.2], [1.2, "scrape", 0, 0.8]],
   lines=[L("lena4", "Er ist direkt über uns!", Q("terrified, quietly"), V4)]),
 S(**DR, bahnhof=OUT(fahrt=lin(260, 275, 3.6), cab=1.5), camPos=[BX + 4.3, 1.65, -4.3], camTo=[BX + 4.32, 1.64, -4.2], look=[ELIAS_C[0], 1.45, ELIAS_C[1]], fov=52, focus="elias", fill=0.5, key=0.9, namesAll=False, ride=True,
   chars=[who("elias", ELIAS_C, J)], ton=[[0.0, "rattern", 3.6, 0.5, 3.2]],
   lines=[L("elias", "Wie lange noch, bis die Sonne aufgeht?", Q("scared, quietly"), V4)]),
 S(**DR, bahnhof=OUT(fahrt=lin(275, 290, 3.4), cab=1.5), camPos=[BX + 4.2, 1.45, -2.6], camTo=[BX + 4.25, 1.44, -2.68], look=[MIRA_C[0], 1.15, MIRA_C[1]], fov=46, focus="mira", fill=0.5, key=0.9, namesAll=False, ride=True,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, bx(4.2, -2.6)))], ton=[[0.0, "motor", 3.4, 0.5], [0.0, "rattern", 3.4, 0.5, 3.2]],
   lines=[L("mira", "Minuten. Vielleicht weniger.", Q("tense, quietly"), V4)]),
 # --- ER KOMMT NÄHER
 S(**DR, bahnhof=OUT(fahrt=lin(290, 320, 5.0), sonne=[0.05, 0.18, 0, 5.0, "lin"]), pre=0.05, min=5.0, camPos=[BX + 314.0, 5.5, 6.5], camTo=[BX + 317.0, 5.5, 6.2], look=[BX + 287.0, 3.0, -3.45], lookTo=[BX + 318.0, 3.1, -3.45], fov=44, focus="zug", fill=1.2, key=0, rim=4, namesAll=False,
   mon=MON([BX - 6.0, -3.45, BX - 1.5, -3.45], [0.3, 5.0], y=2.9, speed=0.6), chars=[], ton=[[0.0, "rattern", 5.0, 0.7, 3.2], [1.5, "click", 0, 0.9], [3.0, "click", 0, 0.9]], duck=True,
   lines=[L("erz", "Am Horizont wird der Himmel heller. Aber er ist schneller.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(320, 340, 4.4), sonne=0.2, cab=1.5), pre=0.05, min=4.4, camPos=[BX + 8.2, 3.6, -0.9], camTo=[BX + 8.0, 3.5, -1.0], look=[BX + 4.6, 3.3, -3.45], fov=58, focus="lok", fill=1.2, key=0, rim=4, namesAll=False, ride=True,
   mon=MON([BX + 2.8, -3.45, BX + 4.6, -3.2], [0.3, 4.4], y=3.05, jaw=0.9), chars=[], ton=[[0.0, "rattern", 4.4, 0.6, 3.2], [2.0, "scrape", 0, 1.0], [2.4, "hiss", 1.4, 0.9]], duck=True,
   lines=[L("erz", "Jetzt ist er auf dem Führerstand. Direkt über der Tür.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(340, 352, 3.2), sonne=0.22, cab=1.5), camPos=[BX + 4.2, 1.75, -2.35], camTo=[BX + 4.22, 1.74, -2.45], look=[TALIA_C[0], 1.55, TALIA_C[1]], fov=58, focus="talia", fill=0.5, key=1.0, namesAll=False, ride=True,
   chars=[who("talia", TALIA_C, J)], ton=[[0.0, "rattern", 3.2, 0.5, 3.2], [1.6, "hit", 0.5, 0.8]],
   lines=[L("talia", "Die Tür! Halt sie zu!", Q("panicked, urgent, quietly"), V4)]),
 S(**DR, bahnhof=OUT(fahrt=lin(352, 368, 4.6), sonne=0.25, cab=1.5), pre=0.05, min=4.6, camPos=[BX + 4.7, 1.6, -3.7], camTo=[BX + 4.72, 1.58, -3.55], look=DOOR, fov=54, povHands="stop", focus="lok", fill=0.6, key=0.9, namesAll=False, ride=True,
   chars=[], ton=[[0.0, "rattern", 4.6, 0.5, 3.2], [0.8, "hit", 0.5, 1.0], [1.9, "hit", 0.5, 1.0], [3.0, "hit", 0.5, 1.0], [0.0, "heart", 4.6, 0.7]],
   lines=[L("erz", "Du stemmst dich gegen die Tür. Sie bebt unter seinen Schlägen.")]),
 S(**DR, bahnhof=OUT(fahrt=lin(368, 380, 3.2), sonne=0.3, cab=1.5), camPos=[BX + 4.2, 1.45, -2.6], camTo=[BX + 4.25, 1.44, -2.68], look=[MIRA_C[0], 1.15, MIRA_C[1]], fov=46, focus="mira", fill=0.6, key=0.9, namesAll=False, ride=True,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, bx(4.2, -2.6)), scared=False)], ton=[[0.0, "rattern", 3.2, 0.5, 3.2], [1.0, "hit", 0.5, 0.8]],
   lines=[L("mira", "Gleich! Haltet durch! Seht doch!", Q("urgent, hopeful"), V4)]),
 # --- SONNENAUFGANG
 S(**SUN, bahnhof=OUT(fahrt=lin(380, 420, 5.6), sonne=[0.3, 1.0, 0.4, 4.6, "lin"]), pre=0.05, min=5.6, camPos=[BX + 382.0, 4.0, 9.0], camTo=[BX + 386.0, 4.2, 8.6], look=[BX + 392.0, 2.4, -3.45], lookTo=[BX + 450.0, 6.0, -12.0], fov=50, focus="gleis", key=2, namesAll=False,
   mon=MON([BX + 4.6, -3.2, BX + 4.6, -3.2], [0.0, 5.6], y=3.05, jaw=0.6), chars=[], ton=[[0.0, "rattern", 5.6, 0.6, 3.2], [1.0, "riser", 4.0, 0.7]],
   lines=[L("erz", "Dann bricht die Sonne über die Hügel.")]),
 S(**SUN, bahnhof=OUT(fahrt=lin(420, 440, 4.8), sonne=1.0), pre=0.05, min=4.8, camPos=[BX + 7.5, 3.6, 1.6], camTo=[BX + 7.6, 3.5, 1.8], look=[BX + 4.6, 3.3, -3.2], lookTo=[BX + 4.4, 1.0, 0.0], fov=48, focus="lok", key=2, namesAll=False, ride=True,
   mon=MON([BX + 4.6, -3.2, BX + 4.2, 1.2], [1.2, 3.4], y=3.05, y2=-1.4, jaw=1.0), chars=[], ton=[[0.0, "rattern", 4.8, 0.6, 3.2], [0.8, "sting", 2.0, 1.0], [1.0, "hiss", 2.0, 1.0], [3.3, "hit", 0.8, 0.9]],
   lines=[L("erz", "Das Licht trifft ihn. Er kreischt. Und stürzt vom Zug.")]),
 S(**SUN, bahnhof=OUT(fahrt=lin(440, 480, 5.0), sonne=1.0), pre=0.05, min=5.0, camPos=[BX + 3.0, 4.4, -3.45], camTo=[BX + 2.6, 4.5, -3.45], look=[BX - 20.0, 1.0, -1.0], lookTo=[BX - 30.0, 0.5, 0.0], fov=46, focus="zug", key=2, namesAll=False, ride=True,
   mon={"p": [BX + 425.0, 1.4, BX + 425.0, 1.4], "t": [0.0, 5.0], "y": -1.3, "speed": 0, "walk": 0, "search": 0, "jaw": 0.2, "ry": 0.0}, chars=[], ton=[[0.0, "rattern", 5.0, 0.6, 3.2]],
   lines=[L("erz", "Er bleibt zurück, im Licht. Und rührt sich nicht mehr.")]),
 S(**SUN, bahnhof=OUT(fahrt=lin(480, 490, 3.6), sonne=1.0, cab=0), camPos=[BX + 4.2, 1.75, -2.35], camTo=[BX + 4.22, 1.74, -2.45], look=[TALIA_C[0], 1.55, TALIA_C[1]], fov=58, focus="talia", fill=0.8, key=1.4, namesAll=False, ride=True,
   chars=[who("talia", TALIA_C, J, pose="stand", scared=False)], ton=[[0.0, "rattern", 3.6, 0.4, 2.8]],
   lines=[L("talia", "Es ist vorbei. Wirklich vorbei.", Q("relieved, emotional, quietly"), V4)]),
 S(**SUN, bahnhof=OUT(fahrt=lin(490, 500, 3.8), sonne=1.0, cab=0), camPos=[BX + 4.2, 1.45, -2.6], camTo=[BX + 4.25, 1.44, -2.68], look=[MIRA_C[0], 1.15, MIRA_C[1]], fov=46, focus="mira", fill=0.8, key=1.4, namesAll=False, ride=True,
   chars=[mira(MIRA_C, face=face_to(MIRA_C, bx(4.2, -2.6)), scared=False)], ton=[[0.0, "rattern", 3.8, 0.4, 2.8]],
   lines=[L("mira", "Papa wäre stolz auf uns.", Q("soft, emotional"), V4)]),
 S(**SUN, bahnhof=OUT(fahrt=lin(300, 310, 3.6), sonne=1.0, cab=0), camPos=[BX + 4.3, 1.65, -4.3], camTo=[BX + 4.32, 1.64, -4.2], look=[ELIAS_C[0], 1.45, ELIAS_C[1]], fov=52, focus="elias", fill=0.8, key=1.4, namesAll=False, ride=True,
   chars=[who("elias", ELIAS_C, J, pose="stand", scared=False)], ton=[[0.0, "rattern", 3.6, 0.4, 2.8]],
   lines=[L("elias", "Und jetzt? Wohin fahren wir?", Q("tired, curious, quietly"), V4)]),
 # --- FINALE + A/B
 S(**SUN, bahnhof=OUT(fahrt=lin(310, 360, 7.5), sonne=1.0), pre=0.1, post=0.4, min=6.0, camPos=[BX + 322.0, 14.0, 20.0], camTo=[BX + 326.0, 15.0, 19.0], look=[BX + 318.0, 1.6, -3.45], lookTo=[BX + 372.0, 3.0, -8.0], fov=50, focus="gleis", key=2, namesAll=False,
   chars=[], ton=[[0.0, "rattern", 7.5, 0.5, 2.8], [0.0, "motor", 7.5, 0.3]],
   subs=False, lines=[L("erz", "Ihr habt überlebt. Aber wohin jetzt? Fahrt ihr weiter in die fremde Stadt – oder zurück nach Bruchgrund, um die anderen zu holen? Folge elf zeigt, wie es weitergeht.")]),
]
ep = {"nr": 110, "titel": "Der Morgen", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "10", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '110.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
