#!/bin/bash
# refaz o pacote para a set.mm com o nome de quem assina: ./refaz_setmm.sh "Nome"   (numa pasta de trabalho com dados/set.mm,
# (2º argumento, opcional: só estes rótulos, separados por vírgula)
# mmexe/metamath compilado de github.com/metamath/metamath-exe e knife/bin/metamath-knife; veja baixar.sh)
set -e; NOME="$1"; AQUI=$(dirname "$(readlink -f "$0")"); mkdir -p pacote
python3 "$AQUI/monta_setmm.py" "$NOME" $2
cd pacote; cp ../dados/set.mm orig.mm
L=$(python3 -c "import json;print(' '.join(i['rot'] for i in json.load(open('info.json'))))")
args=("read set.mm"); for r in $L; do args+=("save proof $r /compressed"); done
args+=("write source set.mm" erase "read set.mm" "write source set.mm /rewrap" erase "read set.mm" "save proof */compressed/fast" "verify markup */file_skip/top_date_skip" "verify proof *" "write source set.mm" quit)
../mmexe/metamath "${args[@]}" > log.txt 2>&1; rm -f set.mm~*
grep -c "Warning\|Error" log.txt || true; grep "verified" log.txt
../knife/bin/metamath-knife --verify set.mm 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | tail -1
diff orig.mm set.mm > encurtamentos.diff || true; echo "pronto: pacote/set.mm e pacote/encurtamentos.diff"
