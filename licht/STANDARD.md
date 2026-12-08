# WENN DAS LICHT STIRBT – Produktionsstandard (gilt für die ganze Staffel)

Basis: Three.js-Engine im Look von WEISSE STILLE Folge 9 (look2).

## Kein Flackern – Pflichtprüfung vor jedem Posten
Nach jedem Render (Folge und Teaser):

    python3 licht/tools/flacker_check.py <video.mp4> out/<serie>-<NN>/timeline.json

- Exit 0 = OK. Exit 1 = Flackern gefunden: **nicht posten**, Ursache beheben, neu rendern, erneut prüfen.
- Geprüft wird jedes Bild-Paar innerhalb einer Einstellung (Schnitte ausgenommen), gesamt und in 9 Bildzonen.

Bekannte Ursachen und feste Regeln:
- Augen dürfen nicht bildweise zwischen klein/groß springen (Engine: look2 nutzt `wide` nur bei `scared`).
- GTAO ist auf der Landstraße aus (machte ganze Bilder sprunghaft dunkel).
- Laternen dimmen nur langsam (cos, ~18 s Periode) oder gehen per `lampsOut` weich aus – nie flackern.
- Kein `flicker`, `glitch`, `lightning`, keine Kamera-Wackler.
- Autos fahren nie durch die Kamera (rechte Spur x ≈ -1.6, Kamera daneben).
- Kamera fährt nicht direkt über die Mittellinie (Linie verschwindet sonst ruckartig).
- Scheinwerfer: `car.beam` ≤ 0.6 und `cones:false`, wenn die Kamera vor dem Auto steht (sonst Überstrahlung).
- Sprech-Gestik wird weich überblendet (geglätteter Pegel ±0,4 s), kein Ein/Aus pro Silbe.
- Nebelschleier (wisps) blenden am Rand ihres Bereichs und in Kameranähe (< 2–6 m) weich aus – sonst ein milchiges Einzelbild.
- Leucht-Sprites (Laternen, Scheinwerfer) werden nicht per Frustum-Culling entfernt (sonst springt der Bloom).
- Scheibenwischer nie direkt vor einem Gesicht in Nahaufnahmen (`wiper:false`), nur in weiteren Einstellungen.
- Kamera nicht so bewegen, dass eine helle Lichtquelle (Scheinwerfer/Laternen-Glow) abrupt aus dem Bild fällt.

## Endkarte (Standard ab Staffel 3)
    licht/tools/add_endcard.sh <render.mp4> <out.mp4> <schnitt> "<TITEL|ZEILE2>" "FOLGE N · TITEL" "<eine CTA-Zeile>" <cta.mp3>
    licht/tools/add_music_licht.sh <out.mp4> <final.mp4> <schnitt>
Letztes Bild unscharf + dunkler, Cormorant-Titel mit zusammenlaufender Sperrung, feine Linie, eine ruhige CTA-Zeile,
monochrome Linien-Icons, keine Emojis, nur langsame Fades; Musik klingt aus, dumpfer Schlag auf den Titel.

## Folgen-Aufbau (ab Folge 1)
- Hook im ersten Bild, versteckter Hinweis (Rätsel) im ersten Bild, Auflösung als Frage am Ende.
- Eigenständige Prämisse in den ersten 10 s (wer, wo, was ist falsch).
- 60–75 s Laufzeit + Endkarte. Viele Gesichts-Nahaufnahmen, Unbekannter nur als Silhouette.
- Warm-orange Laternen gegen kaltes Blau (Armaturen, Mond).
- Stille vor dem Schreck: Musik weg, Laternen-Brummen schwillt an, reißt bei „Lichter aus“ ab + tiefer Schlag.
- A/B-Frage als Overlay am Ende (Kommentar-Hebel), gesprochen vom Erzähler.

Komplette Nachbearbeitung (Endkarte, A/B-Overlay, eigene Musik, Stereo-Regen, Brummen, Flacker-Check):

    licht/tools/post_folge.sh <render.mp4> <timeline.json> <final.mp4> <nr> "<TITEL>" "<CTA-Zeile>" <cta.mp3>         <stille_shot_idx> <lichtaus_shot_idx> "<Frage>" "<A>" "<B>"

## Ab Folge 1 v2
- Endkarte kurz: 2,8 s (`ENDCARD_SPEED=2 ENDCARD_DUR=2.8 ENDCARD_VO_DELAY=0.4 ENDCARD_KNOCK=1.75`), CTA kurz („Folge zwei kommt bald."), dreimaliges Klopfen an die Autoscheibe als letzter Impuls.
- Licht-Wechsel nie über die Bloom-Schwelle animieren (Farbe eines leuchtenden Objekts konstant lassen) – sonst springt der Lichthof in 2 Frames an. Anschwellen nur über Punktlicht + Lichtkegel, Tür schließt in ≥ 1,8 s.
- `noBlink` gehört an die Figur (`chars[]`), nicht an den Shot.
