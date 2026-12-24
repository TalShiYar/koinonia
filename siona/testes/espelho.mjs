// O espelho engana? Compara N mundos de brinquedo "verdadeiros" com N espelhos, medida por medida.
// AUC = a chance de um juiz que só olha aquela medida acertar qual é qual. 0,50 = cara ou coroa. Meta escrita antes: ≤ 0,65 em todas.
// Uso: node siona/testes/espelho.mjs [N] [figurino|sem] [semente]     ("sem" = ablação: espelho sem o figurino do hub)
import { espelhar, figurino, sha } from '../siona_nucleo.js'; import { hubToy, acaso } from './mundo_toy.mjs';
const N = +(process.argv[2] || 200), S0 = +(process.argv[4] || 0), com = process.argv[3] !== 'sem', med = v => v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0, H = 3600e3;
const M = {
    'criaturas vivas': m => m.criaturas.filter(c => c.viva).length, 'criaturas mortas': m => m.criaturas.filter(c => !c.viva).length, leis: m => m.verdades.length, cadeiras: m => m.verdades.filter(v => v.c).length,
    'energia média': m => med(m.criaturas.filter(c => c.viva).map(c => c.e)), 'geração média': m => med(m.criaturas.map(c => c.g)), 'fração de fundadoras': m => med(m.criaturas.map(c => c.n.includes('.') ? 0 : 1)), 'seiva das criaturas': m => med(m.criaturas.map(c => c.s)), 'usos das criaturas': m => med(m.criaturas.map(c => c.u)),
    'idade das criaturas (h)': m => med(m.criaturas.map(c => (m.em - c.nasc) / H)), 'mãe também no mapa': m => { const s = new Set(m.criaturas.map(c => c.n.split('.')[0])), f = m.criaturas.filter(c => c.n.includes('.')); return f.length ? med(f.map(c => s.has(c.n.split('.')[1]) ? 1 : 0)) : 0.5; },
    'tamanho do nome': m => med(m.criaturas.map(c => c.n.length)), 'letras por lei': m => med(m.verdades.map(v => v.l.length)), 'testes por lei': m => med(m.verdades.map(v => v.nt)), 'acerto das leis': m => med(m.verdades.filter(v => v.nt).map(v => v.ok / v.nt)), 'seiva das leis': m => med(m.verdades.map(v => v.s)), 'idade das leis (h)': m => med(m.verdades.map(v => (m.em - v.nasc) / H)), 'usos das leis': m => med(m.verdades.map(v => v.u)),
    'cadeira por voto': m => med(m.verdades.filter(v => v.c).map(v => /juízas \(/.test(v.por) ? 1 : 0)), 'autora ainda no mapa': m => { const s = new Set(m.criaturas.map(c => c.n.split('.')[0])); return med(m.verdades.map(v => s.has(v.a) ? 1 : 0)); }, 'tamanho do texto': m => JSON.stringify(m).length
};
const auc = (a, b) => { let s = 0; for (const x of a) for (const y of b) s += x > y ? 1 : x === y ? 0.5 : 0; const p = s / (a.length * b.length); return Math.max(p, 1 - p); };
// O intruso compara o espelho com mundos do MESMO dono em outros momentos: por isso cada espelho é vestido com o figurino de um mundo e julgado contra outros.
const V = [], E = [];
for (let i = 0; i < N; i++) { const r = acaso(S0 + 9000 + i), a = hubToy(S0 + 100 + i, r.int(60, 400)), b = hubToy(S0 + 50000 + i, r.int(60, 400)); a.col.esmaecer(a.t); b.col.esmaecer(b.t); V.push(a.col.exportar(a.t)); E.push(await espelhar(await sha('e' + S0 + '|' + i), r.int(20, 500), b.t, com ? figurino(b.col.exportar(b.t), b.ref, b.t) : null)); }
let pior = 0; console.log(`${N} verdadeiros × ${N} espelhos (${com ? 'com' : 'SEM'} figurino)\n${'medida'.padEnd(28)}verdadeiro  espelho   AUC`);
for (const [n, f] of Object.entries(M)) { const a = V.map(f), b = E.map(f), u = auc(a, b); pior = Math.max(pior, u); console.log(n.padEnd(28) + med(a).toFixed(2).padStart(9) + med(b).toFixed(2).padStart(10) + u.toFixed(2).padStart(7) + (u > 0.65 ? '  ← denuncia' : '')); }
// Juiz que junta tudo: regressão logística, metade para aprender e metade para a prova.
const X = [...V.map(m => [...Object.values(M).map(f => f(m)), 1]), ...E.map(m => [...Object.values(M).map(f => f(m)), 0])], d = X[0].length - 1, mu = [], sd = []; for (let j = 0; j < d; j++) { const c = X.map(x => x[j]); mu[j] = med(c); sd[j] = Math.sqrt(med(c.map(v => (v - mu[j]) ** 2))) || 1; }
const Z = X.map(x => [...x.slice(0, d).map((v, j) => (v - mu[j]) / sd[j]), x[d]]), tr = Z.filter((_, i) => i % 2), te = Z.filter((_, i) => !(i % 2)), w = Array(d + 1).fill(0), sai = x => 1 / (1 + Math.exp(-(w[d] + x.slice(0, d).reduce((s, v, j) => s + v * w[j], 0))));
for (let k = 0; k < 1500; k++) { const g = Array(d + 1).fill(0); for (const x of tr) { const e = sai(x) - x[d]; for (let j = 0; j < d; j++) g[j] += e * x[j]; g[d] += e; } for (let j = 0; j <= d; j++) w[j] -= 0.3 * (g[j] / tr.length + (j < d ? 0.01 * w[j] : 0)); }
const J = auc(te.filter(x => x[d]).map(sai), te.filter(x => !x[d]).map(sai)); console.log(`\npior medida sozinha: ${pior.toFixed(2)} · juiz que junta todas: ${J.toFixed(2)}`);
