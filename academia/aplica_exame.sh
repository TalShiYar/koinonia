# bash aplica_exame.sh pasta_srsd pasta_saida : aplica o exame inteiro, 4 provas por vez, um núcleo cada. Só lê as medições; o gabarito fica com julga_exame.py.
# passada 1: as 120 leis, escola = licoes.json (53 leis de treino). Passada 2: só as que a própria turma sabe que não fechou, com os moldes do que ela fechou na passada 1.
S=$1; O=$2; mkdir -p $O; cd "$(dirname "$0")"; QS=$(cd $S && for n in easy medium hard; do ls $n/train | sed "s#^#$n/#"; done)
[ -f $O/p1.fim ] || { rm -f $O/p1.jsonl; echo "$QS" | xargs -P4 -I{} node exame.mjs $S {} 1 60 licoes.json >> $O/p1.jsonl; echo fim > $O/p1.fim; }
node junta_licoes.mjs licoes.json $O/p1.jsonl > $O/licoes2.json
[ -f $O/p2.fim ] || { rm -f $O/p2.jsonl; node -e 'for (const l of require("fs").readFileSync(process.argv[1], "utf8").trim().split("\n")) { const r = JSON.parse(l); if (!r.resolvida) console.log(r.q); }' $O/p1.jsonl | xargs -P4 -I{} node exame.mjs $S {} 2 60 $O/licoes2.json >> $O/p2.jsonl; echo fim > $O/p2.fim; }
# controle da passada 2: as mesmas questões, mesma semente e mesmo tempo, sem escola. Serve só para saber se a escola ajudou ou se foi a segunda chance; não entra no placar.
[ -f $O/p2c.fim ] || { rm -f $O/p2c.jsonl; node -e 'for (const l of require("fs").readFileSync(process.argv[1], "utf8").trim().split("\n")) { const r = JSON.parse(l); if (!r.resolvida) console.log(r.q); }' $O/p1.jsonl | xargs -P4 -I{} node exame.mjs $S {} 2 60 >> $O/p2c.jsonl; echo fim > $O/p2c.fim; }
node -e 'const fs = require("fs"), L = f => fs.readFileSync(f, "utf8").trim().split("\n").filter(Boolean).map(JSON.parse), b = new Map(L(process.argv[1]).map(r => [r.q, r])); for (const r of L(process.argv[2])) { const a = b.get(r.q); if (r.resolvida || (!a.resolvida && (r.teste95 ?? 99) < (a.teste95 ?? 99))) b.set(r.q, r); } console.log([...b.values()].map(r => JSON.stringify(r)).join("\n"));' $O/p1.jsonl $O/p2.jsonl > $O/final.jsonl
# poucas medições com erro: os quatro braços
[ -f $O/poucas.fim ] || { rm -f $O/poucas.jsonl; for b in 11 10 01 00; do echo "$QS" | sed "s/$/ $b/"; done | xargs -P4 -L1 sh -c 'node poucos_exame.mjs "$0" "$2" 1 "$3" "$1/licoes2.json"' $S $O >> $O/poucas.jsonl; echo fim > $O/poucas.fim; }
