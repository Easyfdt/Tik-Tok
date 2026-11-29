#!/bin/bash
# WEISSE STILLE Sounddesign v2: Musik deutlich hörbar (-9 dB), weiches Ducking (~6 dB),
# Herzschlag + Riser vor dem Cliffhanger, harter Schnitt in Stille mit Schlag, Stinger an Schreckmomenten,
# Gesamtlautheit -14 LUFS.
# Nutzung: add_music_v2.sh <in.mp4> <out.mp4> <cliff_sek> ["stinger_sek stinger_sek ..."]
set -e
IN="$1"; OUT="$2"; CUT="$3"; STINGS="$4"
DIR=$(cd "$(dirname "$0")/.." && pwd)
MUS="$DIR/assets/music/stille-theme.mp3"; SFX="$DIR/assets/sfx"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
read HB RS <<<"$(python3 -c "c=$CUT; print(max(0,c-12), max(0,c-5))")"
ms(){ python3 -c "print(int($1*1000))"; }
F="[0:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=2[voice][sc];"
F+="[1:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=-9dB,atrim=0:$D,afade=t=in:d=1,volume=enable='gte(t,$CUT)':volume=0[mus0];"
F+="[mus0][sc]sidechaincompress=threshold=0.06:ratio=2.2:attack=15:release=150:makeup=1[mus];"
F+="[2:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=-6dB,atrim=0:$(python3 -c "print($CUT-$HB)"),afade=t=in:d=2,adelay=$(ms $HB):all=1[hb];"
F+="[3:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=-4dB,atrim=0:$(python3 -c "print($CUT-$RS)"),adelay=$(ms $RS):all=1[rs];"
F+="[4:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=0dB,adelay=$(ms $CUT):all=1[hit];"
MIX="[voice][mus][hb][rs][hit]"; N=5; i=5; IDX=5; INS=()
for s in $STINGS; do INS+=(-i "$SFX/hit.mp3"); F+="[$IDX:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=-5dB,adelay=$(ms $s):all=1[st$IDX];"; MIX+="[st$IDX]"; N=$((N+1)); IDX=$((IDX+1)); done
F+="${MIX}amix=inputs=$N:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]"
ffmpeg -y -v error -i "$IN" -stream_loop -1 -i "$MUS" -i "$SFX/heartbeat.mp3" -i "$SFX/riser.mp3" -i "$SFX/hit.mp3" "${INS[@]}" \
  -filter_complex "$F" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 44100 -movflags +faststart -t "$D" "$OUT"
