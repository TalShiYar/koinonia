# museu_x_laurea.sh N seeds...   (4 por vez)
export LAU_DIR=$(cd .. && pwd)/; N=$1; shift; for s in "$@"; do for m in museu laurea; do echo "$s $m"; done; done | xargs -P 4 -L 1 sh -c 'd=v_$0_$1; mkdir -p $d; cp harness.mjs bench.mjs museu_so.mjs $d/; cd $d && timeout 100 node museu_so.mjs $0 '$N' $1'
