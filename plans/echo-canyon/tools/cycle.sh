# one design round: search with three seeds, then check connecting roads and time both main roads. cycle.sh TAG
cd /tmp/claude-0/s/310907360945/scratchpad/echo; export NO_PROXY=127.0.0.1,localhost TAG=$1
(node opt.js 1 ${SECS:-20} & node opt.js 2 ${SECS:-20} | tail -2 | cut -c1-90 & GAP=${GAP3:-230} node opt.js 3 ${SECS:-20} | tail -2 | cut -c1-90 & wait)
b=$(for i in 1 2 3; do echo "$(node -p "JSON.parse(require('fs').readFileSync('fit-$i$1.json')).cost") $i"; done | sort -n | head -1 | cut -d' ' -f2); cp fit-$b$1.json best-$1.json; echo "best seed $b"
node see.js best-$1.json
(node pick.js best-$1.json 0down,0up,1down,1up > p1.txt & node pick.js best-$1.json 2down,2up,3down,3up > p2.txt & PH=${PH:-5} PL=${PL:-0} timeout 100 node drive.js best-$1.json ${KINDS:-good,plain} 2 > d1.txt; wait); cat p1.txt p2.txt d1.txt
node links.js best-$1.json >/dev/null; node shot.js best-$1-links.html a.png 1200
