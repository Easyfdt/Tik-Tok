#!/bin/bash
# Musik für WENN DAS LICHT STIRBT: Musik gut hörbar mit weichem Ducking, Herzschlag + Riser vor dem Schnitt,
# danach klingt die Musik aus (kein harter Abriss), auf den Titel der Endkarte ein tiefer, dumpfer Schlag. -14 LUFS.
# Nutzung: add_music_licht.sh <in.mp4> <out.mp4> <schnitt_sek>
set -e
IN="$1"; OUT="$2"; CUT="$3"
SD=$(cd "$(dirname "$0")/../../stille" && pwd); MUS="$SD/assets/music/stille-theme.mp3"; SFX="$SD/assets/sfx"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
read HB RS FO HIT <<<"$(python3 -c "c=$CUT; print(max(0,c-12), max(0,c-5), c-0.3, c+0.45)")"
ms(){ python3 -c "print(int($1*1000))"; }
F="[0:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=2[voice][sc];"
F+="[1:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=-9dB,atrim=0:$D,afade=t=in:d=1,afade=t=out:st=$FO:d=2.2[mus0];"
F+="[mus0][sc]sidechaincompress=threshold=0.06:ratio=2:attack=30:release=550:makeup=1[mus];"
F+="[2:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=-6dB,atrim=0:$(python3 -c "print($CUT-$HB)"),afade=t=in:d=2,afade=t=out:st=$(python3 -c "print($CUT-$HB-0.6)"):d=0.6,adelay=$(ms $HB):all=1[hb];"
F+="[3:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=-6dB,atrim=0:$(python3 -c "print($CUT-$RS)"),adelay=$(ms $RS):all=1[rs];"
# tiefer, dumpfer Schlag: Hit tiefpassgefiltert + 42-Hz-Sinus mit Abklingen
F+="[4:a]aformat=sample_rates=44100:channel_layouts=stereo,lowpass=f=180,lowpass=f=180,volume=+2dB,adelay=$(ms $HIT):all=1[hit];"
F+="aevalsrc='0.55*sin(2*PI*42*t)*exp(-3.2*t)':d=2.5:s=44100,aformat=channel_layouts=stereo,adelay=$(ms $HIT):all=1[boom];"
F+="[voice][mus][hb][rs][hit][boom]amix=inputs=6:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]"
ffmpeg -y -v error -i "$IN" -stream_loop -1 -i "$MUS" -i "$SFX/heartbeat.mp3" -i "$SFX/riser.mp3" -i "$SFX/hit.mp3" \
  -filter_complex "$F" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 44100 -movflags +faststart -t "$D" "$OUT"
echo "$OUT"
