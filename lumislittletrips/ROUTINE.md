# Tägliche Routine – 9:00 Uhr (Europe/Berlin)

ChatGPT legt um 2, 4 und 6 Uhr je einen Ortsordner (Name = Ort) mit 10 Bildern im Drive-Hauptordner an.
Drive-Hauptordner (öffentlich lesbar): `1LiyxnnJjVLiqB6RmUi6pkwMVLgJB63do`

## Ablauf pro Lauf
1. `python3 drive_fetch.py 1LiyxnnJjVLiqB6RmUi6pkwMVLgJB63do serien/ --min 10`
   - Bereits erledigte Ordner stehen in `state/erledigt.json` (im Repo, damit frische Sessions sie kennen).
   - Unvollständige Ordner (< 10 Bilder) überspringen und im Bericht nennen.
   - Bilder unter 1080 px Breite hochskalieren + nachschärfen, im Bericht erwähnen.
2. Für jeden neuen Ort (max. 3):
   a. **Recherche** (Websuche): Anreise ab Deutschland (Flug/Zug/Bus/Fähre mit Zeiten), Preise, Öffnungs-/Zugangsregeln,
      **2 echte Geheimtipps** (besuchbar, konkret, mit Grund warum hingehen). Nur belegte Fakten; Quellen notieren.
   b. **Skript** (~55–65 s, Lumi in Ich-Form, Stimme Ela):
      - Hook ≤ 10 Wörter, bricht eine Erwartung / öffnet eine Lücke, gehört dem Ort
      - Open Loop direkt danach („Bleib bis zum Schluss, denn …“), wird erst am Ende eingelöst
      - Re-Hook alle 10–15 s („Aber Achtung …“, „Und jetzt kommt’s …“)
      - Anreise-Block → Geheimtipp 1 → Geheimtipp 2 → Auflösung des Open Loops
      - Schluss: „Schick das der Person, mit der du hinwillst! Und folg mir, ich zeig dir Traumorte, und wie du wirklich hinkommst.“
      - Zahlen ausschreiben, keine Anführungszeichen, Audio-Tags [excited] [sweetly] [whispers] [giggles]
   c. **Stimme**: ElevenLabs `creative_generate_speech`, voice_id `NE7AIW5DoJ7lUosXV2KR` (Ela), model `eleven_v4`,
      generations_count 1; danach `creative_transcribe_audio` (eleven_scribe_v1) → `words.json`.
   d. **3D-Globus** (Start Frankfurt/München → Zielflughafen oder -bahnhof) und **2D-Routenkarte** (`geo/www/cfg_<ort>.json`
      nach Vorlage der vorhandenen cfg-Dateien) rendern.
   e. **Tipp-Karten** mit `mkcards.py` (Geheimtipp 1, Geheimtipp 2, ggf. Spar-/Achtung-Tipp).
   f. Spec nach Vorlage `specs/n17.json`–`n19.json` (Hook-Text, Ortspill, Clips, Karten, Lumi-Posen, no_cta) → `mkproj2.py` → `build.py`.
   g. **Prüfen**: Standbilder ziehen und ansehen (Hook-Text lesbar, Globus/Karte zur richtigen Stelle, Karten nicht über Untertiteln).
   h. **Cover** (Hook-Bild + „LUMIS REISE-TIPP“ + Hook in 2 Zeilen + jubelnde Lumi) und **TikTok-Beschreibung** mit Hashtags
      (immer #lumislittletrips #fyp #fürdich, Teilen-Aufruf, Speicher-Hinweis).
3. Ergebnis: 3 Videos + 3 Cover + 3 Beschreibungen an die Nutzerin/den Nutzer schicken; Erinnerung „KI-generierter Inhalt“ einschalten.
4. `state/erledigt.json` aktualisieren, committen und pushen.

## Kosten
Pro Video ca. 550–650 ElevenLabs-Credits (nur Stimme; Bilder kommen von ChatGPT) → ca. 1.800 pro Tag.
