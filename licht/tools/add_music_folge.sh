#!/bin/bash
# Musik für Folgen von WENN DAS LICHT STIRBT (eigenes Thema), nach add_endcard.sh anwenden.
# - eigenes Staffel-Thema (licht/assets/musik/licht-theme.mp3) mit weichem Ducking unter Dialog
# - Stereo-Regen-Bett (links/rechts unabhängig), leise
# - Stille vor dem Schreck: Musik zwischen SIL0 und LOUT komplett weg, stattdessen Laternen-Brummen,
#   das langsam lauter wird und bei LOUT (Lichter aus) abreißt + tiefer Schlag
# - nach LOUT kommt das Thema leise zurück; ab CUT klingt alles aus, tiefer Schlag auf den Endkarten-Titel
# - -14 LUFS
# Nutzung: add_music_folge.sh <in.mp4> <out.mp4> <CUT> <SIL0> <LOUT> [KNOCK]
#   KNOCK (optional): Zeitpunkt, an dem auf der Endkarte dreimal an die Autoscheibe geklopft wird (letzter Impuls)
set -e
IN="$1"; OUT="$2"; CUT="$3"; SIL0="$4"; LOUT="$5"; KNOCK="$6"
HERE=$(cd "$(dirname "$0")" && pwd); MUS="$HERE/../assets/musik/licht-theme.mp3"
SFX=$(cd "$HERE/../../stille/assets/sfx" && pwd)
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
P(){ python3 -c "print($1)"; }
ms(){ python3 -c "print(int(($1)*1000))"; }
# Musik-Lautstärke-Hüllkurve: normal -> bei SIL0 in 0.8 s auf 0 -> ab LOUT+0.9 in 2.5 s wieder auf 0.7 -> ab CUT-0.3 in 2.2 s aus
VOL="if(lt(t,$SIL0),1,if(lt(t,$SIL0+0.8),1-(t-$SIL0)/0.8,if(lt(t,$LOUT+0.9),0,if(lt(t,$LOUT+3.4),0.7*(t-$LOUT-0.9)/2.5,if(lt(t,$CUT-0.3),0.7,max(0,0.7*(1-(t-$CUT+0.3)/2.2)))))))"
HUM_D=$(P "$LOUT-$SIL0")
F="[0:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=2[voice][sc];"
F+="[1:a]aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:$D,volume=-10dB,afade=t=in:d=1.5,volume='$VOL':eval=frame[mus0];"
F+="[mus0][sc]sidechaincompress=threshold=0.05:ratio=2.5:attack=30:release=600:makeup=1[mus];"
# Stereo-Regen: zwei unabhängige Rauschquellen, gefiltert, links/rechts getrennt
F+="anoisesrc=c=pink:r=44100:a=0.5:seed=7:d=$CUT,highpass=f=400,lowpass=f=5200[rl];"
F+="anoisesrc=c=pink:r=44100:a=0.5:seed=91:d=$CUT,highpass=f=400,lowpass=f=5200[rr];"
F+="[rl][rr]join=inputs=2:channel_layout=stereo,volume=-31dB,afade=t=in:d=0.6,afade=t=out:st=$(P "$CUT-1.2"):d=1.2[rain];"
# Laternen-Brummen (100/200/300 Hz, sanftes Schweben), schwillt an, reißt bei LOUT ab
F+="aevalsrc='(0.5*sin(2*PI*100*t)+0.28*sin(2*PI*200*t)+0.12*sin(2*PI*300.6*t))*(0.85+0.15*sin(2*PI*0.7*t))*min(1,0.15+t/$HUM_D)':d=$HUM_D:s=44100,"
F+="aformat=channel_layouts=stereo,volume=-24dB,afade=t=in:d=0.8,afade=t=out:st=$(P "$HUM_D-0.06"):d=0.06,adelay=$(ms $SIL0):all=1[hum];"
# tiefer Schlag bei LOUT und auf den Endkarten-Titel (CUT+0.45)
for k in 1 2; do T0=$([ $k = 1 ] && echo $LOUT || P "$CUT+0.45"); A=$([ $k = 1 ] && echo 0.6 || echo 0.55)
  F+="aevalsrc='$A*sin(2*PI*42*t)*exp(-3.0*t)':d=2.5:s=44100,aformat=channel_layouts=stereo,adelay=$(ms $T0):all=1[boom$k];"; done
F+="[2:a]aformat=sample_rates=44100:channel_layouts=stereo,lowpass=f=180,lowpass=f=180,volume=+1dB,asplit=2[h1][h2];"
F+="[h1]adelay=$(ms $LOUT):all=1[hit1];[h2]adelay=$(ms "$CUT+0.45"):all=1[hit2];"
KIN=(); KM=""; KN=8
if [ -n "$KNOCK" ]; then KIN=(-i "$HERE/../assets/klopfen.mp3"); KM="[knock]"; KN=9
  F+="[3:a]aformat=sample_rates=44100:channel_layouts=stereo,highpass=f=70,volume=+4dB,adelay=$(ms $KNOCK):all=1[knock];"; fi
F+="[voice][mus][rain][hum][boom1][boom2][hit1][hit2]$KM""amix=inputs=$KN:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]"
ffmpeg -y -v error -i "$IN" -i "$MUS" -i "$SFX/hit.mp3" "${KIN[@]}" \
  -filter_complex "$F" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 44100 -movflags +faststart -t "$D" "$OUT"
echo "$OUT"
