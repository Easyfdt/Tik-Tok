"""KEIN EINZIGER LAUT – Folge 5 „Der Kirchturm“. POV-Stil (du bist Jonas, nie sichtbar, sprichst nie).
Anschluss Folge 4 (Leiter hoch oder zurück in den Tunnel?): Ihr klettert mit Mira die Leiter hoch – in die alte Kirche.
Oben in der Glockenstube zeigt Mira ihren Plan: Am Bahnhof steht ein Zug, der noch fährt.
Dann geht unten das Kirchentor auf. Der Schattenläufer ist in der Kirche.
Cliffhanger: Glocke läuten (alle Monster herlocken, übers Dach fliehen) – oder ganz still im Turm verstecken?"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kl_common import *
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEAD_Y["mira"] = 0.97

CX = 80.0  # Kirche-Ursprung (Eingang Mitte) in Welt-x; z wie lokal
def kc(x, z): return (CX + x, z)
GITTER = kc(-2.0, -1.6)
TURM = kc(-4.3, -0.5)
# im Kirchenschiff, gerade aus dem Gitter gestiegen, Blick zur Turmtür
NAVE = Ort({"jonas4": kc(-1.3, -2.5), "talia": kc(-2.7, -1.1), "lena4": kc(-3.1, -2.2), "elias": kc(-0.5, -1.3)}, target=TURM)
MIRA_N = kc(-3.9, -0.9)
# Glockenstube (lokal 0, 0, 30)
SZ = 30.0
KARTE = kc(1.2, SZ - 0.6)
STUBE = Ort({"jonas4": kc(-0.8, SZ + 0.9), "talia": kc(0.6, SZ + 1.0), "lena4": kc(-1.1, SZ - 0.1), "elias": kc(-1.3, SZ - 1.2)}, target=KARTE)
MIRA_S = kc(1.0, SZ - 1.3)
def mira(p, **o): d = {"who": "mira", "pos": list(p), "face": 0, "pose": "stand", "scared": True, "noBlink": True}; d.update(o); return d
KIR = dict(licht="dunkel", fogCol=0x10141c, fogD=0.018, hemi=0.3, env=0.08)
def KC(**o): d = dict(mond=1.0, kerzen=1.0); d.update(o); return d
def ST(**o): d = dict(stube=True, lampe=1.0); d.update(o); return d
KAL = dict(licht="dunkel", fogCol=0x0a0c0e, fogD=0.03, hemi=0.3)
LEITER = (36.4, -19.85)
MIRA_FACE_N = face_to(MIRA_N, NAVE.P["jonas4"])

shots = [
 # --- HOOK: die Leiter hoch
 S(**KAL, kanal=dict(schacht=1.0, nest=0.6, rim=4), pre=0.05, min=3.8, camPos=[LEITER[0] + 2.6, 1.2, LEITER[1] + 3.6], camTo=[LEITER[0] + 2.45, 1.2, LEITER[1] + 3.4], look=[LEITER[0] + 0.3, 1.0, LEITER[1] + 0.4], lookTo=[LEITER[0], 2.8, LEITER[1]], fov=46, focus="leiter", key=1.5, namesAll=False,
   chars=[{"who": n, "pos": [LEITER[0] + dx, LEITER[1] + dz], "face": 180, "pose": "fear", "scared": True, "noBlink": True} for n, dx, dz in (("talia", 0.1, 0.55), ("lena4", 0.8, 0.9), ("elias", -0.6, 1.0))], ton=[[0.2, "clank", 0, 0.8], [1.1, "clank", 0, 0.9], [2.0, "clank", 0, 0.85], [0.6, "nah", 3.0, 0.7, 5.0]], duck=True,
   lines=[L("erz", "Ihr klettert. Sprosse für Sprosse. Unter euch schnappt etwas nach dem Wasser.")]),
 S(**KIR, kirche=KC(gitter=[0, 1.7, 0.1, 1.3]), pre=0.05, min=4.2, camPos=[CX + 0.7, 2.5, -3.0], camTo=[CX + 0.6, 2.45, -2.85], look=[GITTER[0], 0.3, GITTER[1]], lookTo=[GITTER[0] - 0.6, 1.4, GITTER[1] + 0.4], fov=52, focus="gitter", namesAll=False,
   chars=NAVE.grp(talia={"pose": "fear"}) + [mira(MIRA_N, face=MIRA_FACE_N)], ton=[[0.1, "clank", 0, 1.0], [0.6, "diele", 1.2, 0.6]],
   lines=[L("erz", "Oben: die alte Kirche. Mondlicht fällt durch zerbrochenes Glas.")]),
 S(**KIR, kirche=KC(gitter=1.7), **NAVE.pov("talia", fov=46), chars=NAVE.me(talia={"pose": "finger"}) + [mira(MIRA_N, face=MIRA_FACE_N)], fill=0.08, key=1.4,
   lines=[L("talia", "Mach das Gitter zu. Leise!", Q("hushed, urgent"), V4)]),
 S(**KIR, kirche=KC(gitter=[1.7, 0, 0.2, 2.4]), pre=0, post=0.1, min=3.4, **eye_cam(NAVE, [GITTER[0], 0.0, GITTER[1]], dz=0.05, dy=-0.25, fov=54), povHands="reach", focus="gitter", namesAll=False,
   chars=NAVE.grp(), ton=[[2.3, "clank", 0, 0.5], [0.0, "heart", 3.2, 0.6]], lines=[L("erz", "Du lässt das Gitter sinken. Ganz langsam. Kein Laut.")]),
 # --- DURCH DIE KIRCHE
 S(**KIR, kirche=KC(), pre=0.05, min=4.4, camPos=[CX + 2.4, 3.2, -10.5], camTo=[CX + 2.2, 3.1, -10.2], look=[CX - 2.2, 0.9, -2.0], lookTo=[CX - 3.2, 1.1, -1.2], fov=50, focus="kirche", namesAll=True,
   chars=NAVE.grp(talia=toward(NAVE.P["talia"], TURM, speed=0.35), elias=toward(NAVE.P["elias"], TURM, speed=0.35)) + [mira(MIRA_N, face=face_to(MIRA_N, TURM))],
   lines=[L("mira", "Hier lang. Zum Turm. Da oben findet er uns nicht.", Q("quietly, urgent"), V4)]),
 S(**KIR, kirche=KC(), **NAVE.pov("lena4", fov=50), chars=NAVE.me(lena4={"pose": "mund"}) + [mira(MIRA_N, face=MIRA_FACE_N)], fill=0.08, key=1.4,
   lines=[L("lena4", "Warum hilfst du uns?", Q("very quietly, unsure"), V4)]),
 S(**KIR, kirche=KC(), camPos=[MIRA_N[0] + 0.9, 0.95, MIRA_N[1] - 1.3], camTo=[MIRA_N[0] + 0.8, 0.94, MIRA_N[1] - 1.15], look=[MIRA_N[0], 0.82, MIRA_N[1]], fov=36, focus="mira", key=1, fill=0.08, namesAll=False,
   chars=NAVE.grp() + [mira(MIRA_N, face=face_to(MIRA_N, (MIRA_N[0] + 0.9, MIRA_N[1] - 1.3)), scared=False)],
   lines=[L("mira", "Weil ich nicht mehr allein sein will.", Q("quietly, sad"), V4)]),
 # --- DIE GLOCKENSTUBE
 S(**KIR, kirche=ST(), pre=0.05, min=4.4, camPos=[CX - 0.2, 1.45, SZ + 1.7], camTo=[CX - 0.15, 1.42, SZ + 1.4], look=[CX + 0.1, 1.15, SZ - 6.0], lookTo=[CX + 0.4, 1.05, SZ - 6.0], fov=56, focus="stube", namesAll=True,
   chars=STUBE.grp(base={"pose": "stand"}) + [mira(MIRA_S, face=face_to(MIRA_S, KARTE))], ton=[[0.0, "nah", 4.4, 0.25, 0.5]],
   lines=[L("erz", "Ganz oben. Die Glockenstube. Unter dir liegt ganz Bruchgrund.")]),
 S(**KIR, kirche=ST(), pre=0.05, min=4.0, camPos=[KARTE[0] - 0.5, 1.35, KARTE[1] + 0.7], camTo=[KARTE[0] - 0.45, 1.3, KARTE[1] + 0.6], look=[KARTE[0], 0.0, KARTE[1]], lookTo=[MIRA_S[0], 0.7, MIRA_S[1]], fov=48, focus="karte", namesAll=False,
   chars=STUBE.grp() + [mira(MIRA_S, face=face_to(MIRA_S, STUBE.P["jonas4"]), sit=True, pose="stand")],
   lines=[L("mira", "Das ist mein Plan. Am Bahnhof steht ein Zug. Der fährt noch.", Q("quietly, hopeful"), V4)]),
 S(**KIR, kirche=ST(), **STUBE.pov("elias", fov=48), chars=STUBE.me(elias={"pose": "fear"}) + [mira(MIRA_S, face=face_to(MIRA_S, STUBE.P["jonas4"]), sit=True)], fill=0.08, key=1.4,
   lines=[L("elias", "Ein Zug? Der macht doch Krach!", Q("hushed, doubtful"), V4)]),
 S(**KIR, kirche=ST(), camPos=[MIRA_S[0] - 0.7, 0.85, MIRA_S[1] + 1.1], camTo=[MIRA_S[0] - 0.62, 0.84, MIRA_S[1] + 0.95], look=[MIRA_S[0], 0.62, MIRA_S[1]], fov=36, focus="mira", key=1, fill=0.08, namesAll=False,
   chars=STUBE.grp() + [mira(MIRA_S, face=face_to(MIRA_S, STUBE.P["jonas4"]), sit=True, scared=False)],
   lines=[L("mira", "Genau. Und deshalb brauchen wir die Glocke.", Q("quietly, determined"), V4)]),
 # --- ER IST IN DER KIRCHE
 S(**KIR, kirche=KC(tor=[0, 1.3, 0.4, 2.6]), pre=0.05, post=0.1, min=4.0, camPos=[CX + 1.6, 2.4, -9.0], camTo=[CX + 1.5, 2.35, -8.7], look=[CX, 1.4, 0.3], fov=48, focus="tor", key=1.2, namesAll=False,
   chars=[], ton=[[0.4, "diele", 2.4, 1.1], [0.0, "nah", 4.0, 0.6, 2.0]], duck=True,
   lines=[L("erz", "Dann – ein Knarren. Unten. Das Kirchentor geht auf.")]),
 S(**KIR, kirche=KC(tor=1.3), pre=0.05, post=0.1, min=4.6, camPos=[CX + 0.2, 1.2, -6.0], camTo=[CX + 0.15, 1.18, -5.7], look=[CX, 1.3, 0.2], lookTo=[CX - 2.0, 1.2, -1.2], fov=46, focus="tor", key=1.5, namesAll=False,
   mon={"p": [CX, 1.0, CX - 2.6, -1.8], "t": [0.0, 4.6], "speed": 0.55, "search": 1}, chars=[], ton=[[0.0, "nah", 4.6, 0.9, 3.0], [1.0, "knack", 1.2, 1.0, 0.5], [2.8, "knack", 1.2, 1.1, 1.8]], duck=True,
   lines=[L("erz", "Er ist hier. Und er geht direkt auf die Turmtreppe zu.")]),
 S(**KIR, kirche=ST(), **STUBE.pov("lena4", fov=50), chars=STUBE.me(lena4={"pose": "mund"}) + [mira(MIRA_S, face=0)], fill=0.08, key=1.4,
   ton=[[0.5, "knack", 1.2, 0.6, 2.0], [1.6, "knack", 1.0, 0.7, 0.4]], lines=[L("lena4", "Er kommt die Treppe hoch …", Q("very quietly, terrified"), V4)]),
 S(**KIR, kirche=ST(), camPos=[MIRA_S[0] - 0.8, 1.0, MIRA_S[1] + 1.2], camTo=[MIRA_S[0] - 0.7, 0.98, MIRA_S[1] + 1.05], look=[MIRA_S[0], 0.8, MIRA_S[1]], fov=36, focus="mira", key=1, fill=0.08, namesAll=False,
   chars=STUBE.grp() + [mira(MIRA_S, face=face_to(MIRA_S, STUBE.P["jonas4"]), pose="fear")],
   lines=[L("mira", "Wenn die Glocke läutet, rennen beide hierher. Und wir sind weg. Übers Dach.", Q("quietly, urgent"), V4)]),
 S(**KIR, kirche=ST(), **STUBE.pov("talia", fov=46), chars=STUBE.me(talia={"pose": "fear"}) + [mira(MIRA_S, face=0)], fill=0.08, key=1.4,
   lines=[L("talia", "Und wenn wir es nicht schaffen …?", Q("quietly, scared"), V4)]),
 # --- CLIFFHANGER + A/B
 S(**KIR, kirche=ST(glocke=0.12), pre=0.1, post=0.4, min=6.0, camPos=[CX + 1.9, 1.6, SZ + 0.2], camTo=[CX + 1.75, 1.6, SZ + 0.15], look=[CX, 2.1, SZ], lookTo=[CX - 0.8, 1.3, SZ + 0.4], fov=58, focus="glocke", namesAll=False,
   chars=STUBE.grp(base={"pose": "fear", "face": 0}) + [mira(MIRA_S, face=-40)], ton=[[0.0, "heart", 7.0, 0.7], [2.4, "knack", 1.2, 0.8, 1.0]],
   subs=False, lines=[L("erz", "Was tust du? Läutest du die Glocke – oder versteckst du dich ganz still im Turm? Folge sechs zeigt, wie es weitergeht.")]),
]
ep = {"nr": 105, "titel": "Der Kirchturm", "look2": True, "hud": {}, "serieName": "KEIN EINZIGER LAUT", "anzeige": "5", "shots": shots}
json.dump(ep, open(os.path.join(ROOT, 'stille', 'folgen', '105.json'), 'w'), ensure_ascii=False, indent=1)
print(len(shots), 'Shots', sum(len(s['lines']) for s in shots), 'Zeilen')
