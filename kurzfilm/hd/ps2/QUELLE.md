# PS2-Look: Herkunft der Daten

- Köpfe, Hände, Frisuren und Wimpern: aus dem Grundkörper und den Formzielen von **MakeHuman** (Grafikdaten unter **CC0**) mit `backen2.py` erzeugt.
- Kleidung, Rüstung, Pferde, Hund, Bärte, Schleier, Kronen, Lilie, Bäume und alle Stoff- und Felltexturen: selbst gebaut in `ps2.js`.
- `hd/ps2seite.js` baut die Filmseiten beim Rendern um, die Seiten selbst bleiben unverändert. Aufruf: `HDLOOK=2 node hd/render_hd.js NN …`

`backen2.py` erwartet die MakeHuman-Daten lokal (Pfad `TZP` oben im Skript anpassen).
