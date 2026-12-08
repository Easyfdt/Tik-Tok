#!/bin/bash
# Komplette Nachbearbeitung einer Folge von WENN DAS LICHT STIRBT:
#   Endkarte -> A/B-Frage-Overlay -> eigene Musik (Stille vor dem Schreck, Laternen-Brummen, Stereo-Regen) -> Flacker-Check
# Nutzung: post_folge.sh <render.mp4> <timeline.json> <final.mp4> <folge-nr> "<Folgentitel>" "<CTA-Zeile>" <cta.mp3> \
#                        <stille_shot_idx> <lichtaus_shot_idx> "<Frage>" "<A>" "<B>"
# Kurze Endkarte (Standard ab S3): ENDCARD_SPEED=2 ENDCARD_DUR=2.8 ENDCARD_VO_DELAY=0.4 ENDCARD_KNOCK=1.75
#   (Endkarte 2,8 s, Animation doppelt so schnell, Klopfen an der Scheibe als letzter Impuls)
set -e
IN=$1; TLJ=$2; OUT=$3; NR=$4; TITEL=$5; CTA=$6; VO=$7; SIL=$8; LO=$9; FRAGE=${10}; A=${11}; B=${12}
HERE=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d)
read CL SIL0 LOUT ABT <<<"$(python3 -c "
import json; t=json.load(open('$TLJ')); s=t['shots']
lo=s[$LO]; print(round(t['duration'],3), round(s[$SIL]['t0'],3), round(lo['t0']+(lo.get('lampsOut') or 0),3), round(s[-1]['t0']+0.3,3))")"
echo "CL=$CL Stille ab $SIL0, Lichter aus $LOUT, A/B ab $ABT"
"$HERE/add_endcard.sh" "$IN" $T/e.mp4 $CL "WENN DAS|LICHT STIRBT" "FOLGE $NR · $TITEL" "$CTA" "$VO"
python3 "$HERE/ab_frage.py" $T/ab.png "$FRAGE" "$A" "$B" "Schreib A oder B in die Kommentare"
ffmpeg -v error -y -i $T/e.mp4 -framerate 30 -loop 1 -i $T/ab.png -filter_complex \
  "[1:v]format=rgba,fade=t=in:st=$ABT:d=0.9:alpha=1,fade=t=out:st=$(python3 -c "print($CL-0.5)"):d=0.5:alpha=1[o];[0:v][o]overlay=0:0:enable='between(t,$ABT,$CL)':shortest=1[v]" \
  -map "[v]" -map 0:a -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -fps_mode passthrough -c:a copy $T/ab.mp4
KN=${ENDCARD_KNOCK:+$(python3 -c "print(round($CL+$ENDCARD_KNOCK,3))")}
"$HERE/add_music_folge.sh" $T/ab.mp4 "$OUT" $CL $SIL0 $LOUT $KN
rm -rf $T
python3 "$HERE/flacker_check.py" "$OUT" "$TLJ"
