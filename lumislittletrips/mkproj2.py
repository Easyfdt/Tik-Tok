"""Generic project maker. spec json: scenes [[img, word]], graphics [{..., "from": word, "to": word}], stickers [{file, from, to}]
Words are found sequentially (each search starts after the previous hit of that list)."""
import json, sys
d, specf = sys.argv[1], sys.argv[2]
spec = json.load(open(specf))
W = [w for w in json.load(open(d + "/words.json"))["words"] if not w["text"].startswith("[") and not w["text"].endswith("]") and w["text"] not in ("–", "-")]
norm = lambda t: t.strip(",.?…:!'\"").lower()
def finder():
    pos = [0]
    def f(word, key="start"):
        for i in range(pos[0], len(W)):
            if norm(W[i]["text"]) == word.lower():
                pos[0] = i + 1
                return W[i][key]
        raise SystemExit(f"missing {word} after index {pos[0]}")
    return f
cta = W[-1]["end"] + 0.5
fs = finder()
scenes = [[spec["scenes"][0][0], 0]] + [[img, fs(w)] for img, w in spec["scenes"][1:]] + [[spec["cta_img"], cta]]
graphics = []
fg = finder()
for g in spec["graphics"]:
    g = dict(g); g["start"] = fg(g.pop("from")); to = g.pop("to"); g["end"] = fg(to, "end") + g.pop("pad", 0.0)
    graphics.append(g)
if spec.get("end_title", True): graphics.append({"type": "title", "kicker": "FOLG MIR FÜR", "text": "mehr geheime Orte", "size": 92, "start": cta + 0.1, "end": "end"})
stickers = []
fk = finder()
for s in spec["stickers"]:
    s = dict(s); s["start"] = fk(s.pop("from")); s["end"] = fk(s.pop("to"), "end") + 0.4
    stickers.append(s)
if spec.get("cta_sticker", True): stickers.append({"file": "jubel", "start": cta + 0.2, "end": "end"})
P = {"speed": 1.0, "cta_mode": "append", "scenes": scenes, "graphics": graphics, "stickers": stickers}
if "intro" in spec:
    fi = finder(); it = dict(spec["intro"])
    it["start"] = 0.0 if it.pop("at_start", False) else fi(it.pop("after"), "end") + 0.1
    it.pop("after", None)
    P["intro"] = it
if "clips" in spec:
    fc = finder(); P["clips"] = []
    for c in spec["clips"]:
        c = dict(c); c["start"] = fc(c.pop("from")); P["clips"].append(c)
if "cards" in spec:
    fd = finder(); P["cards"] = []
    for c in spec["cards"]:
        c = dict(c); c["start"] = fd(c.pop("from")); c["end"] = fd(c.pop("to"), "end") + c.pop("pad", 0.4); P["cards"].append(c)
if spec.get("no_cta"): P["cta"] = False
if "lumi_talk" in spec:
    fl = finder(); lt = []
    for word, pose in spec["lumi_talk"]:
        t = cta if word == "__cta__" else (0.0 if word == "__start__" else fl(word))
        lt.append([t, pose])
    P["lumi_talk"] = lt
json.dump(P, open(d + "/project.json", "w"), indent=1)
print(d.split("/")[-1], "ok", len(scenes), "scenes")
