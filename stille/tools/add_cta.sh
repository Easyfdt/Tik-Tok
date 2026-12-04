#!/bin/bash
# Ersetzt die Endkarte einer gerenderten Folge durch eine CTA-Endkarte (Liken/Kommentieren/Folgen, Pop-in) mit gesprochenem CTA
# und blendet bei ~50 % für 2 s ein dezentes Overlay oben ein. Ergebnis ohne Musik -> danach add_music_v2.sh (Cliff = <cliff>).
# Nutzung: add_cta.sh <render.mp4> <out.mp4> <cliff_sek> <naechste_folge> <cta_stimme.mp3>
set -e
IN=$1; OUT=$2; CUT=$3; NXT=$4; VO=$5
HERE=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d)
python3 "$HERE/cta_images.py" $T "${CTA_TITLE:-FOLGE $NXT – MORGEN}" "${CTA_MID:-Folge für Teil $NXT}"
VD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$VO"); CD=$(python3 -c "print(max(2.8, $VD+0.9))")
MID=${MIDAT:-$(python3 -c "print(round($CUT*0.5,2))")}; R=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$IN")
# Hauptteil bis zum Cliffhanger, mit Mid-Overlay
ffmpeg -v error -y -i "$IN" -loop 1 -i $T/mid.png -filter_complex "[1:v]format=rgba,fade=in:st=$MID:d=0.25:alpha=1,fade=out:st=$(python3 -c "print($MID+1.75)"):d=0.25:alpha=1[m];[0:v][m]overlay=0:215:enable='between(t,$MID,$MID+2)':shortest=1[v]" \
  -map "[v]" -map 0:a -t $CUT -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -r $R -c:a aac -ar 44100 -ac 2 $T/a.mp4
# CTA-Endkarte mit Pop-in
ffmpeg -v error -y -loop 1 -t $CD -i $T/card.png -loop 1 -t $CD -i $T/cta.png -i "$VO" -filter_complex \
 "[0:v]format=yuv420p,fade=in:st=0:d=0.2[bg];[1:v]format=rgba,scale=w='iw*min(1,0.55+0.45*t/0.35)':h=-1:eval=frame,fade=in:st=0.25:d=0.2:alpha=1[c];[bg][c]overlay=x=(W-w)/2:y=1050+(560-h)/2:enable='gte(t,0.25)'[v];[2:a]aresample=44100,aformat=channel_layouts=stereo,adelay=350:all=1,apad[a]" \
 -map "[v]" -map "[a]" -t $CD -r $R -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -ar 44100 -ac 2 $T/b.mp4
printf "file '%s'\nfile '%s'\n" $T/a.mp4 $T/b.mp4 > $T/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy -movflags +faststart "$OUT"
rm -rf $T; echo "$OUT $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")s"
