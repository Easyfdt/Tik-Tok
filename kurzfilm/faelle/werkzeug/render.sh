export HDWORK=${HDWORK} HDORIG=${HDWORK}/f$1/traeger HDLOOK=2 HDTAG=${TAG:-p2}; cd /home/user/Tik-Tok/kurzfilm; n=$((40+10#$1)); shift; exec node hd/render_hd.js $n "$@"
