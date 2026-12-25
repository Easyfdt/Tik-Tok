#!/bin/bash
# setzt nur die Seite neu zusammen (ohne Ton): seite.sh 01
cd "$(dirname "$0")"; cat kopf.html baukasten.js film.js orte.js fall$1_szene.js detail.js fuss.js > ../fall$1.html
