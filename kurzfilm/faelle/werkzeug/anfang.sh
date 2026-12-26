# Nur den Anfang neu: HDWORK=<ordner> bash werkzeug/anfang.sh NN FRAMES alter_film.mp4 → <ordner>/hd(40+NN)p2/film.mp4
# FRAMES muss ein Schlüsselbild des alten Films sein (Schnitt nach dem Titel), der Zeitplan dahinter unverändert.
set -e; W=$HDWORK/hd$((40+10#$1))p2; D=$(dirname "$0"); rm -rf $W/bereich $W/teil; mkdir -p $W/teil; bash $D/render.sh $1 --range 0,$2 --workers 4
A=$(ls $HDWORK/f$1/traeger/*.mp4); T=$(python3 -c "print(f'{($2-0.5)/30:.4f}')")
ffmpeg -y -v error -framerate 30 -i $W/bereich/%05d.jpg -c:v libx264 -preset medium -pix_fmt yuv420p -crf 21 -bsf:v h264_mp4toannexb -f mpegts $W/teil/a.ts
ffmpeg -y -v error -i $3 -an -c copy -f segment -segment_times $T -reset_timestamps 1 -segment_format mpegts $W/teil/s%d.ts
ffmpeg -y -v error -f concat -safe 0 -i <(printf "file '%s'\n" $W/teil/a.ts $W/teil/s1.ts) -i $A -map 0:v -map 1:a -c copy -movflags +faststart $W/film.mp4
echo FERTIG $1 $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 $W/film.mp4)
