# Einen fertigen Fall neu rendern

1. Einmalig: `npm i three@0.187.0` (nach `/node_modules` im Projekt), `pip install numpy scipy pillow`. Die Geräusche liegen in `echo/assets/sfx`.
2. Arbeitsordner anlegen, `stimme/akte-NN.mp3` als `fNN/raw.mp3` und `akte-NN.words.json` als `fNN/words_dl.json` hineinlegen.
3. `HDWORK=<ordner> node build_fall.js NN <ordner>/fNN` baut Ton, Seite und Zeitplan.
4. `HDWORK=<ordner> bash werkzeug/render.sh NN --workers 4` rendert nach `<ordner>/hd(40+NN)p2/film.mp4`.
5. Cover: `TAG=c … render.sh NN --clean --at SEKUNDE`, dann `werkzeug/titel.py bild ziel "ZEILE 1" "ZEILE 2" schrift.ttf`.

Fertige Videos und Cover immer sofort nach `kurzfilm/abgabe/` legen und pushen.
`stimme/quellen/`: Schlusssätze aller elf Akten (cta) und Sätze mit Namen und Orten (c: 01–03, 07, 08; d: 09–11).
