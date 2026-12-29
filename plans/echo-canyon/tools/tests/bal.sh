# bash bal.sh : time every part of both roads with three drivers, side by side
cd /tmp/claude-0/s/310907360945/scratchpad/p24; export NO_PROXY=127.0.0.1,localhost; for k in good mid plain; do node segs.js $k > g-$k.txt & done; wait; cat g-good.txt g-mid.txt g-plain.txt
