import fs from 'node:fs'; import { todos } from './dados.mjs'; import { grade, mede, tabela } from './motor.mjs'; const S = process.argv[2] || '.';
const d = (await todos(fs.readFileSync(S + '/reits.txt', 'utf8').trim().split(/\s+/), '1mo', S + '/reits.json')).filter(a => !['VNQ'].includes(a.s)); const G = grade(d); G.meses.pop(); // o mês corrente ainda não fechou
console.log(d.length, 'ativos', G.meses[0], G.meses.at(-1)); const o = mede(G, { ini: 36, custo: 0.001, minimo: 40 }); tabela(o); fs.writeFileSync(S + '/reits_saida.json', JSON.stringify(o));
