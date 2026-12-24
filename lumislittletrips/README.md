# Lumi's Little Trips – Video-Pipeline

Werkzeuge für @lumislittletrips: Bilder + Stimme (ElevenLabs, Ela) → fertiges 9:16-Video
mit Untertiteln, sprechender Lumi, 3D-Globus, Routenkarte und Tipp-Karten.

## Voraussetzungen
- ffmpeg, Python 3 mit Pillow und numpy, Schrift `fonts-inter` (`apt-get install -y fonts-inter`)
- Node + Playwright/Chromium (für Globus und Karte)

## Ablauf pro Ort
1. `python3 drive_fetch.py <DRIVE-ORDNER-ID> serien/` – holt neue, vollständige Serien (öffentlich geteilter Ordner)
2. Projektordner `nXX/` anlegen: `img/01.png …`, `voice.mp3`, `words.json` (ElevenLabs Scribe)
3. Globus/Karte rendern: `cd geo && node render.js globe.html out 4 30 "lat0=..&lon0=..&lat1=..&lon1=..&icon=train"`
   bzw. `node render.js map2.html out 6 30 "cfg=cfg_ORT.json"`, dann mit ffmpeg zu mp4
4. Tipp-Karten: `python3 mkcards.py nXX/cards '[["1","SPEICHER DIR DAS",["Zeile 1","Zeile 2"]]]'`
5. `python3 mkproj2.py nXX specs/nXX.json` → `project.json`
6. `cd nXX && python3 ../build.py .` → `final.mp4`

Regeln, Stil und Ortslisten: `MASTER_BRIEFING.md`, `100_ORTE.md`.
