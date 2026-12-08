#!/bin/bash
# Hängt die ruhige Standard-Endkarte an (letztes Szenenbild unscharf + dunkler, Titel, feine Linie, eine CTA-Zeile).
# Nutzung: add_endcard.sh <render.mp4> <out.mp4> <schnitt_sek> "<TITEL|ZEILE2>" "<UNTERZEILE>" "<CTA-Zeile>" <cta_stimme.mp3>
# Danach: add_music_licht.sh <out.mp4> <final.mp4> <schnitt_sek>
set -e
IN=$1; OUT=$2; CUT=$3; TITLE=$4; SUB=$5; CTA=$6; VO=$7
HERE=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d)
R=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$IN"); FPS=$(python3 -c "a,b='$R'.split('/');print(round(int(a)/int(b)))")
VDUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN"); ffmpeg -v error -y -ss $(python3 -c "print(max(0,min($CUT,$VDUR)-0.12))") -i "$IN" -frames:v 1 $T/last.png
VD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$VO"); VOD=${ENDCARD_VO_DELAY:-1.25}; CD=${ENDCARD_DUR:-$(python3 -c "print(round(max(4.2, $VOD+$VD+1.3),2))")}
python3 "$HERE/endcard.py" $T/last.png $T/f "$CD" "$TITLE" "$SUB" "$CTA" $FPS
ffmpeg -v error -y -i "$IN" -t $CUT -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -fps_mode passthrough -c:a aac -ar 44100 -ac 2 $T/a.mp4
ffmpeg -v error -y -framerate $FPS -i $T/f/%04d.jpg -i "$VO" -filter_complex "[1:a]aresample=44100,aformat=channel_layouts=stereo,adelay=$(python3 -c "print(int($VOD*1000))"):all=1,apad[a]" \
  -map 0:v -map "[a]" -t $CD -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -r $R -c:a aac -ar 44100 -ac 2 $T/b.mp4
printf "file '%s'\nfile '%s'\n" $T/a.mp4 $T/b.mp4 > $T/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy -movflags +faststart "$OUT"
rm -rf $T; echo "$OUT $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")s"
