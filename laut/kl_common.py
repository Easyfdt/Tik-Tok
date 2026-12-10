"""Gemeinsame Bausteine für KEIN EINZIGER LAUT (POV-Stil: du bist Jonas)."""
import math
L = lambda w, t, tone="", model=None: {"who": w, "text": t, "tone": tone, **({"model": model} if model else {})}
B = dict(set="bruchgrund", cut="hard", pre=0.08, post=0.14, min=1.4, dof=True, namesAll=True)
def S(**k): d = dict(B); d.update(k); return d
def face_to(p, q): return round(math.degrees(math.atan2(q[0] - p[0], q[1] - p[1])))
V4 = "eleven_v4"
def Q(mood): return f"[{mood}, close to the microphone]"
HEAD_Y = {"talia": 1.5, "elias": 1.38, "lena4": 1.0}
NAMES = ("talia", "lena4", "elias")

class Ort:
    """Ein Standort der Gruppe: Positionen, Augenhöhe von dir (Jonas), Blickziel."""
    def __init__(s, P, eye_y=1.62, target=None, drop=0.0):
        s.P = P; s.drop = drop; s.EYE = (P["jonas4"][0], eye_y, P["jonas4"][1]); s.T = target
    def me_face(s, n): return face_to(s.P[n], s.P["jonas4"])
    def grp(s, base=None, **ov):
        out = []
        for n in NAMES:
            c = {"who": n, "pos": list(s.P[n]), "face": face_to(s.P[n], s.T) if s.T else s.me_face(n), "pose": "stand", "scared": True, "noBlink": True}
            c.update(base or {}); c.update(ov.get(n) or {}); out.append(c)
        return out
    def me(s, **ov):  # Freunde schauen dich an
        return s.grp(**{n: {"face": s.me_face(n), **(ov.get(n) or {})} for n in NAMES})
    def pov(s, n, push=0.12, fov=48, b=0.55, dy=0.22, **k):
        P, E = s.P, s.EYE; dx, dz = P[n][0] - E[0], P[n][1] - E[2]; d = math.hypot(dx, dz); ux, uz = dx / d, dz / d
        cp = [E[0] - ux * b, E[1] - 0.06, E[2] - uz * b]; ct = [cp[0] + ux * push, cp[1] - 0.02, cp[2] + uz * push]
        return dict(camPos=cp, camTo=ct, look=[P[n][0], HEAD_Y[n] - dy - s.drop, P[n][1]], fov=fov, focus=n, **k)

HOCK = {"pose": "fear", "sit": True}
def toward(p, q, **k): d = (q[0] - p[0], q[1] - p[1]); return {"pose": "sneak", "move": [d[0], d[1]], "face": face_to(p, q), **k}
def eye_cam(O, look, lookTo=None, dx=0.0, dz=0.0, dy=0.0, **k):
    """Ich-Perspektive aus deinen Augen auf einen Punkt."""
    E = O.EYE; c = [E[0], E[1] + dy, E[2]]; d = dict(camPos=c, camTo=[c[0] + dx, c[1] - 0.02, c[2] + dz], look=look, **k)
    if lookTo: d["lookTo"] = lookTo
    return d
