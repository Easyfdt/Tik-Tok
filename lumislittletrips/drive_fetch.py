#!/usr/bin/env python3
"""Holt neue Bildserien aus einem öffentlich geteilten Google-Drive-Ordner.

Aufruf: python3 drive_fetch.py <ORDNER-ID> <ZIELORDNER> [--min 10]
- liest alle Unterordner des Hauptordners (öffentliche Ansicht, keine Anmeldung nötig)
- lädt Bilder einer Serie nur, wenn mindestens --min Bilder darin liegen
- bereits geladene Serien stehen in state/erledigt.json (im Repo) und werden übersprungen
"""
import json, os, re, sys, urllib.request

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()

def listing(folder_id):
    html = get(f"https://drive.google.com/embeddedfolderview?id={folder_id}").decode("utf-8", "replace")
    items = []
    for m in re.finditer(r'href="https://drive\.google\.com/(drive/folders|file/d)/([\w-]+)[^"]*".*?flip-entry-title">([^<]*)', html, re.S):
        kind = "folder" if m.group(1) == "drive/folders" else "file"
        items.append({"kind": kind, "id": m.group(2), "name": m.group(3).strip()})
    return items

def main():
    root, dest = sys.argv[1], sys.argv[2]
    need = int(sys.argv[sys.argv.index("--min") + 1]) if "--min" in sys.argv else 10
    os.makedirs(dest, exist_ok=True)
    state_f = os.environ.get("LUMI_STATE", os.path.join(os.path.dirname(os.path.abspath(__file__)), "state", "erledigt.json"))
    os.makedirs(os.path.dirname(state_f), exist_ok=True)
    done = json.load(open(state_f)) if os.path.exists(state_f) else []
    for f in sorted((i for i in listing(root) if i["kind"] == "folder"), key=lambda i: i["name"]):
        if f["id"] in done:
            print(f"überspringe (erledigt): {f['name']}"); continue
        imgs = sorted((i for i in listing(f["id"]) if i["kind"] == "file" and re.search(r"\.(png|jpe?g|webp)$", i["name"], re.I)), key=lambda i: i["name"])
        if len(imgs) < need:
            print(f"unvollständig ({len(imgs)}/{need}): {f['name']}"); continue
        out = os.path.join(dest, re.sub(r"[^\w.-]+", "_", f["name"]))
        os.makedirs(out, exist_ok=True)
        for n, im in enumerate(imgs, 1):
            ext = os.path.splitext(im["name"])[1].lower()
            data = get(f"https://drive.usercontent.google.com/download?id={im['id']}&export=download")
            open(os.path.join(out, f"{n:02d}{ext}"), "wb").write(data)
        done.append(f["id"]); json.dump(done, open(state_f, "w"), indent=1)
        print(f"geladen: {f['name']} -> {out} ({len(imgs)} Bilder)")

if __name__ == "__main__":
    main()
