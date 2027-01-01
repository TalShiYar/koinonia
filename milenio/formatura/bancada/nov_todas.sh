# nov_todas.sh NA REP CAP "salas" seeds...   (4 por vez)
export LAU_DIR=$(cd .. && pwd)/; NA=$1; RP=$2; CP=$3; SL=$4; shift 4; for a in $SL; do for s in "$@"; do echo "$a $s"; done; done | xargs -P 4 -L 1 sh -c 'd=n_$0_$1; mkdir -p $d; cp harness.mjs bench.mjs novata.mjs $d/; cd $d && timeout 100 node novata.mjs $1 $0 '"$NA $RP $CP"
