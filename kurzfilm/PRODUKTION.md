# Mystery Lost – Kurzfilm-Produktion (Standard ab Film 10)

## Zeitplan
Die automatische Produktion **startet täglich um 10 Uhr (Europe/Berlin)**. Bis **12 Uhr** sind 3 Filme fertig, gepusht und mit Caption geschickt.

## Story-Quelle ab Film 13
Grundlage sind die 50 Drehbücher in `DREHBUECHER.md`. Sie werden der Reihe nach umgesetzt (Nr. 1, 2, 3 …), der Fortschritt steht in der Filmliste.

**Stand:** Drehbuch 1–3 erledigt (Filme 13–15). Nächster Lauf: **Drehbuch 4, 5, 6** (Filme 16–18).

- Sie sind reine Story-Vorlagen. Umgesetzt wird im eigenen Format: Erzähler in der 3. Person plus Figurenstimmen, wechselnde Hauptfigur, 2:00 lang.
- **Offenes Ende:** Nie auflösen. Der Film endet mitten im Konflikt mit einem starken Open Loop.
- **Eskalation alle 10–12 s:** Die Spannung steigt spürbar, neue Open Loops öffnen sich, bevor alte geschlossen werden.
- **Folgen-Aufruf ab etwa 0:30** (zwischen 0:30 und 0:45), fließend im Erzählfluss, dazu `tl.follow`. Am Ende ein starker Kommentar-Impuls (End-CTA).
- **Ton nach Sendeplatz:** Pro Tag sind Film 1 und 2 für den Nachmittag gedacht (skurril-unheimlich), Film 3 für 20:00 Uhr (maximal düster, psychologisch intensiv).
- Am Ende jedes Films kommt direkt die fertige **TikTok-Serial-Caption** zum Kopieren.

Täglich 3 neue Kurzfilme. Jeder Film ist ein eigenständiger Horror-Kurzfilm, Teil 1 einer möglichen Reihe.

## Feste Regeln
- Sprache: Deutsch. Kanal: „Mystery Lost“. Kein KI-Label.
- Länge exakt **2:00** (120,0 s), 1080×1920, 30 fps.
- Stil: **PS1-Low-Poly** (Zylinder-Glieder, Ikosaeder-Köpfe, neblig, dunkel, aber detailreich). Keine Roblox- oder Klötzchen-Figuren.
- **Kein Blut**, kein Flackern, kein Glitch, kein Wackeln (Prüfung mit `chk3.py`: keine Sprünge außerhalb von Schnitten).
- Erzähler in der 3. Person plus kurze Figurenstimmen (ElevenLabs, eleven_v3, ein Take pro Zeile).
- Hook: 1,4 s Vorschau auf die schlimmste Stelle. Schnitt alle 2–5 s. Etwa alle 20 s eine neue Wendung oder offene Frage.
- Musik: Horror-Musik, laut genug, aber die Stimme muss immer darüber liegen (Sidechain, loudnorm −14 LUFS).
- **Hauptfigur wechselt jedes Mal** (Mann, Frau, Kind, alter Mensch, Paar …), Namen nicht wiederholen.
- Settings rotieren: Ruinen → Stadt → Höhle → Unterwasser → Backrooms → …
- Bisher: 1 Die Regel, 2 Das Lächeln, 3 Etage 13, 4 Das Echo, 5 Das Wrack (Unterwasser), 6 Die letzte Bahn (Stadt), 7 Die Glocke (Ruine), 8 Der Stollen (Höhle, Mia/Jonas), 9 Verstecken (Backrooms, Kind Lina), 10 Der Stausee (Unterwasser, Taucherin Sara), 11 Das Schaufenster (Stadt, Walter 74), 12 Das letzte Foto (Burgruine, Paar Emma/David), 13 Die dritte Stimme (Drehbuch 1, Kinderzimmer, Lea), 14 Das falsche Stockwerk (Drehbuch 2, Altbau-Aufzug, Nora), 15 Der Nachbar (Drehbuch 3, 20 Uhr, Ben).
- **Umgebung detailreich** (Requisiten, Texturen, Licht, Nebel), aber immer **PS1-Auflösung** (niedrige Auflösung, Pixel-Look, Low-Poly).

## Folgen-Aufruf mitten in der Geschichte (Pflicht)
- An einem echten Cliffhanger zwischen etwa 0:25 und 0:45, nicht nach Stoppuhr, sondern dort, wo die Spannung am größten ist.
- Der Erzähler spricht ihn in der Stimmung der Geschichte, zum Beispiel: „Bevor du mit X durch diese Tür gehst: Folg Mystery Lost. Denn was dahinter wartet …“
- Dazu kommt `tl.follow = [t0, t1, 'DAMIT DU TEIL 2 NICHT VERPASST']`, das Overlay steht in `stausee_tail.js`.

## End-CTA (Varianten rotieren A → B → C)
1. Gesprochene Frage beim letzten Schock.
2. Grund zum Folgen auf dem Bildschirm.
3. Harter Schnitt.

- **A:** „Die beste Theorie wird Teil 2“.
- **B:** „X oder Y? Die Mehrheit entscheidet“, Overlay „A: X · B: Y“.
- **C:** „Würdest du …?“, Overlay „TEIL 2: … – FOLG, AUF DER FYP FINDEST DU IHN NICHT WIEDER“.

Film 8 nutzte C, Film 9 B, Film 10 A, Film 11 B, Film 12 C, Film 13 A, Film 14 B, Film 15 C. Weiter mit A (Film 16).

## Weiterschicken (Pflicht ab Film 16, „Kaffeeküchen-Effekt“)
Jeder Film soll nicht nur gelikt, sondern **per „Senden an“ weitergeschickt** werden. Dafür hat jeder Film diese drei Bausteine:

1. **Empfänger:** Das Setting greift eine Alltagssituation auf, die viele kennen (allein wohnen, Nachtschicht, Aufzug, Sprachnachricht …). Caption und angepinnter Kommentar enthalten je einen Satz „Schick das der Person, die …“ mit einer klaren, wiedererkennbaren Person, z. B. „… die nachts nie die Vorhänge zumacht“. Kein generisches „Schick das deinen Freunden“.
2. **Status (versteckter Hinweis):** Jeder Film hat **ein verstecktes Detail**, das man beim ersten Ansehen leicht übersieht (Zahl, Name, Gegenstand im Hintergrund, Spiegelung, Text auf einem Display). Es ist mindestens 1,5 s klar sichtbar, wird aber nicht erklärt. Im angepinnten Kommentar steht ein Hinweis darauf, z. B. „Wer hat das Detail bei 1:12 gesehen? 👀“. Der Hinweis passt zum offenen Ende, die Geschichte wird damit nicht aufgelöst.
3. **Gefühl:** Den stärksten Schock- oder Staun-Moment (Hook und letzter Schock) so bauen, dass man sofort jemandem zeigen will: „Schau dir das an“.

- Im **Film selbst** kommt kein zusätzlicher Sprech-Aufruf dazu, denn Folgen-Aufruf und End-CTA reichen. Der Weiterschicken-Satz steht nur in Caption und Kommentar.
- **Neues Caption-Muster:** Hook-Satz / TITEL · Teil 1 / Frage 👇 / „📩 Schick das der Person, die …“ / `❤️ Liken · 💬 Kommentieren · ➕ Folgen` / Hashtags
- **Angepinnter Kommentar:** CTA-Frage (A/B/C) + Hinweis auf das versteckte Detail.
- Im Bericht an den Nutzer zu jedem Film nennen, **wo das versteckte Detail ist** (Zeit und was es ist).

## Bericht an den Nutzer pro Film
Film (`SendUserFile`) + Cover (nur der Titel, ohne Uhrzeit), dazu:

- **Caption:** Hook-Satz / TITEL · Teil 1 / Frage 👇 / 📩 Schick das der Person, die … / `❤️ Liken · 💬 Kommentieren · ➕ Folgen` / Hashtags
- **Angepinnter Kommentar** (CTA-Frage + Hinweis auf das versteckte Detail)
- Wo das versteckte Detail im Film ist

## Pipeline (siehe `werkzeug/`)
1. Stimmen und SFX mit ElevenLabs generieren (Flow `Q1G9EDMFupvDAju5u1eq`). Erzähler `DoHz70qrC3ss60PDk9cg`, junger Mann `5rcNUqWNX3O3CWtoa74o`, junge Frau/Kind `yWJ7hVkexxVG70fCINyw`, Frau `19XBIXVDTRBpMrO8uObd`, alter Mann `4Xg9AicinH9mkjyX3jai`. Statt „whisper“ immer „quietly“ verwenden.
2. `python3 werkzeug/prep_voice.py <status.json> --out kfN --sfxdir kurzfilm/assets/<name> --map sess=id,... --sfx sess=name,...`
3. **Neues Baukasten-System (ab Film 13):** `build_X.js` = `cat X_top.js gen_mid.js X_audio.js gen_render.js` (alles in `werkzeug/teile`). `X_top.js` enthält TEMPO, CLIPS, CTA_ID, EARLY (zieht den Folgen-Aufruf nach vorn), Marken, Shots, TITLE, CTA. Seite = `X_head.html` + `X_body.js` + `echo_ovl.js` + `X_tail.js`. Shot-Namen müssen eindeutig sein (sonst Alias-Shot). Ältere Variante: Szene aus `werkzeug/teile` (Kopf + Körper + `echo_ovl.js` + Ende) zu `kurzfilm/<name>.html` zusammensetzen. Dann `build_<name>.js` nach dem Vorbild `build_stausee.js` schreiben.
4. `node kurzfilm/build_<name>.js kfN --audio`, danach `--preview --at …` und die Kontaktbögen prüfen: Licht, Kamera nicht in Figuren oder Wänden.
5. `--workers 4` rendern, `chk3.py`, mit ffmpeg auf crf 23 komprimieren.
6. Cover: `clean.js` + `compose.py`.
7. Commit auf `claude/tiktok-automation-yjt6i0`.
