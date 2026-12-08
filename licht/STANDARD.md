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
