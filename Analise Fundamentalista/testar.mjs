// node testar.mjs [referencia.json]   (a referência sai do referencia.py; sem ela, a AN-6 é pulada e isso é dito)
import fs from 'node:fs'; import * as M from './motor.mjs';
const D = JSON.parse(fs.readFileSync(new URL('./dados/balancos.json', import.meta.url))), A = M.acervo(D); let falhas = 0;
const ok = (nome, v, extra = '') => { console.log(v ? 'ok   ' : 'FALHA', nome, extra); if (!v) falhas++; }, f = x => x.toFixed(2), roda = (A, D, passos, genes, est = M.inicio(D)) => { while (est.passo < passos) est = M.passo(A, est, genes); return est; }, igual = (a, b) => JSON.stringify(a, (k, v) => ArrayBuffer.isView(v) ? Array.from(v) : v) === JSON.stringify(b, (k, v) => ArrayBuffer.isView(v) ? Array.from(v) : v);

// a prova inteira
const t0 = performance.now(), fim = roda(A, D, M.PASSOS.length), ms = performance.now() - t0, R = M.placar(fim); console.log(`prova inteira: ${M.PASSOS.length} passos em ${Math.round(ms)} ms neste servidor`);
for (const q of ['A', 'B']) console.log(q, Object.entries({ criaturas: R[q].criaturas, ingenuo: R[q].ingenuo, contador: R[q].contador, embaralhado: R[q].mexido, juntas: R[q].juntas }).map(([k, v]) => k + ' ' + f(v)).join(' · '), '| × ingênuo', f(R[q].xIngenuo.dif), 't', f(R[q].xIngenuo.t), R[q].xIngenuo.ganhou, 'de 10 | × contador', f(R[q].xContador.dif), 't', f(R[q].xContador.t), R[q].xContador.ganhou, 'de 10');
ok('AN-1 nota A a até 1 ponto de 62,5', Math.abs(R.A.criaturas - 62.5) <= 1, f(R.A.criaturas)); ok('AN-1 nota B a até 1 ponto de 79,2', Math.abs(R.B.criaturas - 79.2) <= 1, f(R.B.criaturas));
ok('AN-4 embaralhado A entre 47 e 53', R.A.mexido > 47 && R.A.mexido < 53, f(R.A.mexido)); ok('AN-4 embaralhado B entre 44,5 e 55,5', R.B.mexido > 44.5 && R.B.mexido < 55.5, f(R.B.mexido));

// AN-3: cair a cada passo, guardando e lendo de volta, dá o mesmo resultado
{ let e = M.inicio(D); while (e.passo < M.PASSOS.length) e = structuredClone(M.passo(M.acervo(D), e)); ok('AN-3 cair depois de cada passo não muda nada', igual(e, fim)); }

// AN-5: estragar o futuro não muda o passado
for (const corte of [2018, 2022]) { const z = M.sorteio(corte), d = structuredClone(D), c = M.dia(corte + 1); let n = 0; for (let i = 0; i < d.fim.length; i++) if (d.entrega[i] >= c) { n++; for (const v of d.valores) v[i] = Math.round((z() - .3) * 1e7); d.valores[0][i] = Math.round(2e4 + z() * 1e7); d.valores[8][i] = Math.round(1 + z() * 1e7); }
    const B = M.acervo(d), pal = (A, D) => ['A', 'B'].flatMap(q => { let e = M.inicio(D), s = []; e.passo = M.PASSOS.findIndex(p => p.q === q); while (M.PASSOS[e.passo].ano <= corte) { const { ano } = M.PASSOS[e.passo]; e = M.passo(A, e); const l = e.anos[q].at(-1); s.push(l.linhas.map((i, a) => [i, l.palpite[a]])); } return s; }), a = pal(A, D), b = pal(B, d); let dif = 0, comum = 0; a.forEach((v, k) => { const m = new Map(b[k]); for (const [i, p] of v) if (m.has(i)) { comum++; if (m.get(i) !== p) dif++; } });
    ok(`AN-5 ${n} balanços estragados depois de ${corte}`, dif === 0 && comum > 1000, `${comum} palpites iguais, ${dif} diferentes`); }
// o acervo se recusa a responder antes da hora
{ let cedo = 0, certo = 0; for (const i of A.licoes('A', -1e9, 1e9)) { const e = D.entrega[i + 1]; if (A.resposta('A', i, e) !== null) cedo++; if (A.resposta('A', i, e + 1) !== null) certo++; } ok('o acervo não responde antes da entrega', cedo === 0 && certo > 5000, `${certo} respostas, ${cedo} antes da hora`); }

// AN-6: com os genes do Python, as mesmas notas do Python
const ref = process.argv.slice(2).find(a => a.endsWith('.json')); if (ref) { const P = JSON.parse(fs.readFileSync(ref)); let pior = 0, piorC = 0, piorI = 0; for (const q of ['A', 'B']) { let e = M.inicio(D); e.passo = M.PASSOS.findIndex(p => p.q === q); for (const l of P[q].anos) { e = M.passo(A, e, () => P[q].genes); const m = e.anos[q].at(-1); if (m.n !== l.n) ok('mesmas empresas em ' + l.ano, false, m.n + ' × ' + l.n); l.casas.forEach((x, k) => pior = Math.max(pior, Math.abs(100 * x - m.casas[k]))); piorC = Math.max(piorC, Math.abs(100 * l.contador - m.contador)); piorI = Math.max(piorI, Math.abs(100 * l.ingenuo - m.ingenuo)); } }
    ok('AN-6 100 notas de casa iguais às do Python', pior < .01, `maior diferença ${pior.toExponential(1)}`); ok('AN-6 contador igual', piorC < .01, piorC.toExponential(1)); ok('AN-6 ingênuo igual', piorI < .01, piorI.toExponential(1)); } else console.log('PULADA a AN-6: falta a referência do Python');

// a etapa 2 ensaiada no passado (node testar.mjs ensaio): em 26/12 de cada ano, lacrar e corrigir com o ano seguinte
if (process.argv.includes('ensaio')) for (let a = 2016; a <= 2025; a++) { const d = M.recorta(D, M.dia(a, 12, 27)), B = M.acervo(d); let e = M.inicio(d); for (const q of ['A', 'B']) { e.passo = M.PASSOS.findIndex(p => p.q === q); while (M.PASSOS[e.passo].ano < a) e = M.passo(B, e); e.passo = M.PASSOS.findIndex(p => p.q === q && p.ano === 'agora'); e = M.passo(B, e); }
    const c = M.corrige(M.lacra(B, e), D), g = x => `${f(x.nota)} [${f(x.margem[0])} a ${f(x.margem[1])}] ingênuo ${f(x.ingenuo)} contador ${f(x.contador)} · ${x.responderam} de ${x.palpites}`; console.log(a, c.veredito.padEnd(10), 'A', g(c.A), '| B', g(c.B)); }
console.log(falhas ? falhas + ' FALHAS' : 'tudo certo'); process.exit(falhas ? 1 : 0);
