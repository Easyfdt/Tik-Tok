# Mystery Lost – Kurzfilm-Produktion (Standard ab Film 10)

## Zeitplan
Die automatische Produktion **startet täglich um 10 Uhr (Europe/Berlin)**. Bis **12 Uhr** sind 3 Filme fertig, gepusht und mit Caption geschickt.

## Story-Quelle ab Film 13
Grundlage sind die 50 Drehbücher in `DREHBUECHER.md`. Sie werden der Reihe nach umgesetzt (Nr. 1, 2, 3 …), der Fortschritt steht in der Filmliste.

**Stand:** Drehbuch 1–3 erledigt (Filme 13–15). **Drehbücher pausiert:** Ab Film 16 kommen echte deutsche Orte mit Legenden (siehe Abschnitt „Deutschlands dunkelste Orte“).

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
- Bisher: 1 Die Regel, 2 Das Lächeln, 3 Etage 13, 4 Das Echo, 5 Das Wrack (Unterwasser), 6 Die letzte Bahn (Stadt), 7 Die Glocke (Ruine), 8 Der Stollen (Höhle, Mia/Jonas), 9 Verstecken (Backrooms, Kind Lina), 10 Der Stausee (Unterwasser, Taucherin Sara), 11 Das Schaufenster (Stadt, Walter 74), 12 Das letzte Foto (Burgruine, Paar Emma/David), 13 Die dritte Stimme (Drehbuch 1, Kinderzimmer, Lea), 14 Das falsche Stockwerk (Drehbuch 2, Altbau-Aufzug, Nora), 15 Der Nachbar (Drehbuch 3, 20 Uhr, Ben), 16 Burg Frankenstein (Dunkelste Orte Nr. 1, Odenwald, Streamer Tarek), 17 Das Brockengespenst (Nr. 2, Harz, Wanderin Hanna), 18 Die Weiße Frau (Nr. 3, Plassenburg Kulmbach, 20 Uhr, Nachtwächter Gerd), 19 Die Teufelsmauer (Nr. 4, Harz, Mila 16), 20 Die Externsteine (Nr. 5, Teutoburger Wald, Paul), 21 Der Rattenfänger (Nr. 6, Hameln, 20 Uhr, Mutter Sabine), 22 Die Loreley (Nr. 7, Rhein, Matrose Lukas 19), 23 Die Wilde Jagd (Nr. 8, Odenwald, Krankenpflegerin Elif), 24 Der Mäuseturm (Nr. 9, Bingen, 20 Uhr, Jana), 25 Der Mummelsee (Nr. 10, Schwarzwald, Student Felix 22), 26 Der Kyffhäuser (Nr. 11, Thüringen, Wanderer Tobias), 27 Der Schimmelreiter (Nr. 12, Nordfriesland, 20 Uhr, Merle 26), 28 Vineta (Nr. 13, Usedom/Koserow, Nils), 29 Burg Eltz (Nr. 14, Mosel/Elzbachtal, Wanderin Sophie), 30 Die Rosstrappe (Nr. 15, Harz/Thale, 20 Uhr, Fotograf Daniel), 31 Der Untersberg (Nr. 16, Berchtesgaden, Wanderin Lena), 32 König Goldemar (Nr. 17, Witten, Radfahrer Emre), 33 Der Bergmönch (Nr. 18, Clausthal, Bergwerksführerin Katrin), 34 Frau Holle (Nr. 19, Hoher Meißner, Wanderin Mira), 35 Die Mittagsfrau (Nr. 20, Spreewald, Bauer Wilhelm), 36 Der Wassermann (Nr. 21, Halle/Saale, Angler Jonas), 37 Hinzelmann (Nr. 22, Burg Hudemühlen, Schülerin Lotta), 38 Der Blautopf (Nr. 23, Blaubeuren, Taucherin Sandra), 39 Die weiße Lilie (Nr. 24, Kloster Lehnin, Bruder Anselm), 40 Der Klabautermann (Nr. 25, Hamburger Hafen, Nachtwache Malte).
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

Film 8 nutzte C, Film 9 B, Film 10 A, Film 11 B, Film 12 C, Film 13 A, Film 14 B, Film 15 C, Film 16 A, Film 17 B, Film 18 C, Film 19 A, Film 20 B, Film 21 C, Film 22 A, Film 23 B, Film 24 C, Film 25 A, Film 26 B, Film 27 C, Film 28 A, Film 29 B, Film 30 C. Film 31 A, Film 32 B, Film 33 C, Film 34 A, Film 35 B. Film 36 C. Film 37 A. Film 38 B. Film 39 C. Film 40 A. Weiter mit B (Film 41).

## NEU ab Film 16: „Deutschlands dunkelste Orte“ (echte Orte, echte Legenden)
**Ab sofort sind alle 3 Filme pro Tag echte Horror-Kurzfilme über reale Orte in Deutschland mit einer dort wirklich erzählten Sage, Legende oder Spukgeschichte.** Die 50 Drehbücher in `DREHBUECHER.md` sind pausiert (nächstes wäre Nr. 4) und nur noch Reserve.

- **Look: nur PS1** (kein PS2). Zylinder-Glieder, Ikosaeder-Köpfe, niedrige Auflösung, Pixel-Texturen, Nebel, detailreiche Umgebung. Keine realistischen Figuren.
- **Echter Ort, wiedererkennbar:** Name im Titel oder Hook (z. B. „BURG FRANKENSTEIN“), typische Merkmale nachgebaut (Silhouette, Landschaft, Gebäude). Ortsname plus Region in Caption und Hashtags (#harz #odenwald …).
- **Echte Legende:** Kern der Geschichte ist das, was dort wirklich erzählt wird. Die Hauptfigur ist ein heutiger Besucher oder eine Figur aus der Sage. Dazu kommen Erzähler in der 3. Person, Figurenstimmen und offenes Ende. Formulierung: „Man erzählt sich …“, „Die Leute im Ort sagen …“, nie „Das ist wirklich passiert“.
- **Grenzen:**
  - Keine echten Verbrechen mit identifizierbaren Opfern oder lebenden Angehörigen.
  - Keine Firmen, Hotels oder Privatpersonen als „verflucht“.
  - Niemanden zum Betreten verbotener oder einsturzgefährdeter Lost Places animieren.
  - Weiterhin kein Blut, kein Flackern, kein Glitch, kein Wackeln.
  - **Keine Hexen, keine Teufel, keine Dämonen** (Wunsch seit 19.12., ab Film 22). Geister, Spuk, Nixen, Wiedergänger, Fluch-Sagen usw. sind okay.
- **Ton:** Alle 3 Filme sind echter Horror. Film 1 und 2 sind gruselig und atmosphärisch, Film 3 um 20 Uhr ist maximal düster und psychologisch.
- **Weiterschicken:** „📩 Schick das jemandem aus [Region]“ oder „… der schon mal auf/in [Ort] war“. Das versteckte Detail ist ein echtes Element der Sage.
- **Serie:** Titelzeile „DEUTSCHLANDS DUNKELSTE ORTE · Nr. X“ im angepinnten Kommentar. Dort steht auch: „Welcher Ort aus deiner Gegend soll als Nächstes kommen?“

### Orte (der Reihe nach, erledigte abhaken)
Erledigt: Nr. 1–25 (Filme 16–40). Als Nächstes: Nr. 26–35 (Filme 41–50).

1. ✅ (Film 16) **Burg Frankenstein (Odenwald):** Alchemist Johann Konrad Dippel, der in der Burg Leichen zum Leben erwecken wollte. Ruine, Nebel, Gewitter. (Nachmittag)
2. ✅ (Film 17) **Brocken (Harz):** Walpurgisnacht, Hexentanzplatz, Brockengespenst. Eine Wanderin wird oben vom Nebel eingeschlossen, und ihr eigener riesiger Schatten bewegt sich anders als sie. (Nachmittag)
3. ✅ (Film 18) **Plassenburg (Kulmbach): Die Weiße Frau.** Gräfin Kunigunde von Orlamünde soll ihre Kinder getötet haben, um heiraten zu können. Seitdem erscheint sie als Weiße Frau, und wer sie sieht, dem stirbt angeblich jemand. Ein Nachtwächter sieht sie. Ohne Gewalt im Bild, alles nur angedeutet. (20 Uhr)

4. ✅ (Film 19) **Teufelsmauer (Harz):** Der Teufel baut die Mauer bis zum ersten Hahnenschrei, die Bäuerin lässt den Hahn zu früh krähen. Mila (16) sieht nachts die Lücken wieder zuwachsen. (Nachmittag)
5. ✅ (Film 20) **Externsteine (Teutoburger Wald):** Der Teufel wollte die Felsen umstoßen, das Kreuz hielt sie, Krallenspuren im Felsengrab, der Wackelstein fällt eines Tages. Paul bleibt nach Schließung. (Nachmittag)
6. ✅ (Film 21) **Rattenfänger von Hameln:** 1284, 130 Kinder, Bungelosenstraße ohne Musik. Sabines Sohn Tim steht nachts in der Reihe. Detail: das lahme Kind mit Krücke, das damals zurückblieb. (20 Uhr)

Danach:

7. ✅ (Film 22) **Loreley (Rhein):** Die Frau auf dem Felsen kämmt ihr goldenes Haar und singt, die Schiffer fahren auf das Riff. Matrose Lukas (19) steht nachts allein am Steuer eines Frachtschiffs. Detail: ein goldener Kamm auf der Konsole. (Nachmittag)
8. ✅ (Film 23) **Die Wilde Jagd (Odenwald, Rodensteiner):** Das Geisterheer zieht vor einem Krieg von Burg Schnellerts zur Burg Rodenstein. Elif bleibt nach der Nachtschicht auf der Waldstraße stehen, ein gesatteltes Pferd ohne Reiter wartet. Detail: eine Scheune an der Straße mit weit offenen Toren. (Nachmittag)
9. ✅ (Film 24) **Der Mäuseturm (Bingen):** Bischof Hatto ließ die Armen in der Scheune verbrennen und floh vor den Mäusen in den Turm. Jana hat der alten Frau nicht aufgemacht, nachts sitzen Mäuse in Reihen am Ufer. Detail: eine glimmende Scheune am anderen Ufer. (20 Uhr)
10. ✅ (Film 25) **Der Mummelsee (Schwarzwald):** Wer den See vermessen will, den holt der Seekönig – die Stimme vom Grund: „Wollt ihr mich messen, so will ich euch fressen.“ Felix lässt nachts ein Seil hinab, ein Mädchen aus dem See kommt über den Steg. Detail: ein altes, abgerissenes Knotenseil am Endpfosten des Stegs.
11. ✅ (Film 26) **Der Kyffhäuser (Thüringen):** Barbarossa schläft im Berg, sein roter Bart wächst um den steinernen Tisch; der Zwerg prüft, ob die Raben noch fliegen. Tobias folgt dem Zwerg in die Halle, der Kaiser fragt ihn nach den Raben – der Bart fehlt nur noch ein Stück. Detail: ein einzelner Rabe sitzt reglos auf der Brüstung des Denkmals, während es heißt „kein einziger Rabe“.
12. ✅ (Film 27) **Der Schimmelreiter (Nordfriesland):** Hauke Haien stürzte sich mit dem Schimmel in den Deichbruch; wer ihn reiten sieht, weiß, dass etwas bricht. Merle sieht ihn über dem Haus halten und auf die undichte Stelle zeigen – Opas Stiefel sind weg. Detail: ein bleiches Pferdeskelett auf der Hallig im Watt. (20 Uhr)
13. ✅ (Film 28) **Vineta (Usedom/Koserow):** Die reiche, hochmütige Stadt versank im Meer; alle hundert Jahre steigt sie für eine Stunde auf, wer ihr mit einer Münze etwas abkauft, erlöst sie. Nils hört nachts Glocken, die Stadt steigt auf, der tropfende Händler will einen Pfennig – Nils hat keine Münze. Detail: eine alte Münze glänzt im Sand direkt neben Nils’ Schuh.
14. ✅ (Film 29) **Burg Eltz (Mosel/Elzbachtal):** Agnes zog gegen einen abgewiesenen Ritter selbst die Rüstung an und kehrte nicht zurück; nachts bewacht sie die Burg. Sophie verläuft sich im Nebel, auf der Brücke steht die kleine Gestalt mit geschlossenem Visier, hinter ihr klirrt es auch. Detail: im einzigen erleuchteten Fenster ein leerer Rüstungsständer neben einer vollen Rüstung.
15. ✅ (Film 30) **Die Rosstrappe (Harz/Thale):** Brunhildes Pferd sprang über das Bodetal und drückte den Huf in den Fels, Bodo stürzte und bewacht als schwarzer Hund die Krone im Fluss. Daniel fotografiert nachts, sieht Krone und Hund – dann sitzt der Hund auf dem einzigen Weg zurück, und die Krone liegt neben seinen Füßen. Detail: eine reglose Reiterin auf dem Felsen gegenüber. (20 Uhr)
**Block ab Film 31 (Wunsch 22.12.): 20 Filme, alle RICHTIG GRUSELIG** – kein Nachmittags-Wohlfühlton mehr; jeder Film baut Grauen auf (Stille, etwas steht zu nah, etwas ist falsch), letzter Schock wie bei Film 3 (20 Uhr). Weiter: kein Blut, kein Flackern, keine Hexen/Teufel/Dämonen.
16. ✅ (Film 31) Der Untersberg (Berchtesgaden): Kaiser Karl schläft im Berg, die Zeit läuft dort anders. Lena folgt dem Untersberger Mandl in die Halle und kommt im Winter wieder heraus. Detail: unter den gerüsteten Schläfern sitzt einer in roter Wanderjacke.
17. ✅ (Film 32) König Goldemar (Burg Hardenstein, Witten/Ruhrgebiet): Unsichtbarer Zwergenkönig, der auf der Burg wohnte, mitaß und Harfe spielte. Ein Küchenjunge streute Mehl, um seine Fußspuren zu sehen – danach war der Junge verschwunden (nur angedeutet).
18. ✅ (Film 33) Der Bergmönch (Harz/Clausthal): Der Geist im Bergwerk mit dem Grubenlicht; wer flucht oder ihn verspottet, den holt der Berg.
19. ✅ (Film 34) Frau Holle (Hoher Meißner, Nordhessen): Im Frau-Holle-Teich sollen die Seelen wohnen; wer in der Nacht am Teich ruft, dem antwortet etwas von unten. Sie belohnt die Fleißigen und straft die Faulen.
20. ✅ (Film 35) Die Mittagsfrau (Spreewald/Lausitz): Um Punkt Mittag erscheint die weiße Frau auf dem Feld und stellt Fragen; wer nicht bis zum Glockenschlag redet, kommt nicht heim.
21. ✅ (Film 36) Der Wassermann der Saale (Halle): „Die Saale will jedes Jahr ihr Opfer.“ Ein Mann mit nassem Rocksaum steht am Ufer.
22. ✅ (Film 37) Der Kobold Hinzelmann (Burg Hudemühlen, Lüneburger Heide): Unsichtbarer Hausgeist, der mitredete, am Tisch einen eigenen Teller hatte – und nur einmal eine Kinderhand zeigte.
23. ✅ (Film 38) Der Blautopf (Blaubeuren): Der bodenlose blaue Quelltopf; wer zu tief hinabsieht, den zieht es hinab (Schöne Lau, nur angedeutet).
24. ✅ (Film 39) Die weiße Lilie von Kloster Lehnin (Brandenburg): Vor dem Tod eines Mönchs lag eine weiße Lilie auf seinem Platz im Chorgestühl.
25. ✅ (Film 40) Der Klabautermann (Hamburg/Elbe): Der Schiffsgeist klopft im Rumpf; wenn man ihn sieht, ist das Schiff verloren.
26. Der Nachtkrapp (Franken): Riesiger schwarzer Rabe, der nachts Kinder holt, die nicht schlafen.
27. Der Tatzelwurm (Oberbayerische Alpen): Echsenwesen mit Katzenkopf in Felsspalten, Almbauern sahen es zischen.
28. Die Irrlichter im Moor (Großes Moor bei Gifhorn): Lichter, die Wanderer vom Weg locken; es heißt, es sind die Seelen der Ertrunkenen.
29. Die Weiße Frau (Berliner Schloss): Erscheint vor dem Tod eines Hohenzollern, in den langen Gängen.
30. Der Watzmann (Berchtesgaden): König Watzmann und seine Familie zu Stein verflucht, die Kinder stehen als Gipfel neben ihm.
31. Störtebeker (Hamburg/Grasbrook): Der kopflose Gang an seinen Männern vorbei (nur angedeutet, kein Blut).
32. Der Arendsee (Altmark): Unter dem See liegt ein versunkenes Dorf, in stillen Nächten läuten die Glocken.
33. Burg Stolpen (Sachsen): Gräfin Cosel, 49 Jahre gefangen im Turm, geht noch nachts auf der Burg um.
34. Burg Wolfsegg (Oberpfalz): Die Weiße Frau von Wolfsegg, die als „spukreichste Burg Bayerns“ gilt.
35. Rungholt (Nordfriesland): Die hochmütige Stadt ging in der Sturmflut unter; bei Ebbe hört man im Watt die Glocken.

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

- **Caption (ab Film 31, ausführlicher):** Hook-Satz / TITEL · Teil 1 / 📜 *Die Sage:* 2–3 kurze Sätze, was man sich dort erzählt / 🎬 *Im Film:* 1–2 Sätze über die Hauptfigur, endet offen (nichts verraten) / Frage 👇 / 📩 Schick das … / `❤️ Liken · 💬 Kommentieren · ➕ Folgen` / Hashtags. Insgesamt kompakt, etwa 600–900 Zeichen.
- **Angepinnter Kommentar** (CTA-Frage + Hinweis auf das versteckte Detail)
- Wo das versteckte Detail im Film ist

## Pipeline (siehe `werkzeug/`)
1. Stimmen und SFX mit ElevenLabs generieren (Flow `Q1G9EDMFupvDAju5u1eq`). Erzähler ab Film 31: `18X2yBovneA0q06wd8E9` (Vincent Crowe, dunkel/ruhig). **`DoHz70qrC3ss60PDk9cg` nie mehr für Mystery Lost verwenden** – die Stimme gehört zu Mystery Minutes. Junger Mann `5rcNUqWNX3O3CWtoa74o`, junge Frau/Kind `yWJ7hVkexxVG70fCINyw`, Frau `19XBIXVDTRBpMrO8uObd`, alter Mann `4Xg9AicinH9mkjyX3jai`. Statt „whisper“ immer „quietly“ verwenden.
2. `python3 werkzeug/prep_voice.py <status.json> --out kfN --sfxdir kurzfilm/assets/<name> --map sess=id,... --sfx sess=name,...`
3. **Neues Baukasten-System (ab Film 13):** `build_X.js` = `cat X_top.js gen_mid.js X_audio.js gen_render.js` (alles in `werkzeug/teile`). `X_top.js` enthält TEMPO, CLIPS, CTA_ID, EARLY (zieht den Folgen-Aufruf nach vorn), Marken, Shots, TITLE, CTA. Seite = `X_head.html` + `X_body.js` + `echo_ovl.js` + `X_tail.js`. Shot-Namen müssen eindeutig sein (sonst Alias-Shot). Ältere Variante: Szene aus `werkzeug/teile` (Kopf + Körper + `echo_ovl.js` + Ende) zu `kurzfilm/<name>.html` zusammensetzen. Dann `build_<name>.js` nach dem Vorbild `build_stausee.js` schreiben.
4. `node kurzfilm/build_<name>.js kfN --audio`, danach `--preview --at …` und die Kontaktbögen prüfen: Licht, Kamera nicht in Figuren oder Wänden.
5. `--workers 4` rendern, `chk3.py`, mit ffmpeg auf crf 23 komprimieren.
6. Cover: `clean.js` + `compose.py`.
7. Commit auf `claude/tiktok-automation-yjt6i0`.

## HD-Fassung der Kurzfilme (kurzfilm/hd)
- `hd.js` legt sich zur Laufzeit über die Original-Szenen: Relief/Schmutz/Moos/Nässe auf allen Materialien, echte Schatten, Umgebungsverdeckung, Bodennebel, Lichtstrahlen, Farblook und automatische Umgebungsdetails (Gras, Farn, Laub, Steine, Efeu, Schutt, Spinnweben). Die Originalseiten bleiben unverändert, Figuren bleiben im PS1-Look.
- `filme.js`: Zuordnung Film → Seite und Einstellungen je Film.
- `render_hd.js NN --sheet 7` = Vorschau, `--workers 4` = ganzer Film. Ton wird unverändert aus dem Originalfilm kopiert.
- Umgebungsvariablen: `HDWORK` (Arbeitsordner), `HDSRC` (Ordner mit Originalfilmen und Timelines).

### HD-Look Stufe 2 und 3 (Requisiten, Fototexturen, Spiegelungen)

- Requisiten je Film (Fässer, Kisten, Ketten, kahle Bäume …): Tabelle `SET` in `hd/filme.js`; `trees: 0` hält Bäume aus Szenen mit bewegten Figuren heraus.
- Fototexturen: `hd/foto_c.jpg` (Farbe als Verhältnis) und `hd/foto_n.jpg` (Relief) enthalten 21 Materialebenen mit je 512 Pixeln, gebaut mit `hd/foto_backen.py`. Quelle: OpenGameArt, „50 free textures“ 3, 4 und 5, Lizenz CC0.
- Zuordnung über die Texturnamen der Filmseiten (`NAME2` in `hd/hd.js`). Vergrößert wird ohne Weichzeichnen, damit der PS1-Look bleibt.
- Feuchte Böden spiegeln im Bildraum (`ssr`, je Film einstellbar; 0 = aus).
- Backstein ist bewusst entsättigt, damit er nicht an Blut erinnert.
