// A prova da dúvida (P-DUV, em PREREGISTRO.md). Os critérios foram escritos antes de rodar isto.
// Uso: node platonia/testes/prova_duvida.mjs plantados [relogio,medida,memoria] · sorte [passos] [começo] [quantos] · credito [mundo] · lorenz
//      node platonia/testes/prova_duvida.mjs jena <jena_climate_2009_2016.csv> <ano,ano…>       (o CSV vem de storage.googleapis.com/tensorflow/tf-keras-datasets/jena_climate_2009_2016.csv.zip)
//      node platonia/testes/prova_duvida.mjs preco <série.json> <passos por ciclo> [outra.json]  (JSON: [[segundos, preço], …])
import { readFileSync } from 'node:fs';
import { duvidar, examinar, ganhoDoPassado, creditoDe, ateOFim } from '../fonte/duvida.js';
import { lorenz } from '../fonte/previsao.js';
import { MUNDOS } from './mundos.mjs';

const [parte, a1, a2, a3] = process.argv.slice(2), media = v => v.reduce((a, b) => a + b, 0) / v.length, p1 = x => (100 * x).toFixed(1) + '%', S0 = 5001;
const certa = (w, c) => c.tipo === w.falta && (w.falta !== 'medida' || c.medida === w.cols[w.j].nome), isca = c => c.medida && c.medida.startsWith('isca');
const errosNoFim = (r, q) => { const U = r.serie.slice(-q), m = i => media(U.map(s => Math.abs(s[1] - s[i]))); return { duvida: m(2), fixo: m(3), parado: m(4), ciclo: r.ciclo ? m(6) : null }; };
const tercos = r => { const s = r.serie.slice().sort((p, q) => p[5] - q[5]), T = Math.floor(s.length / 3), m = v => media(v.map(q => Math.abs(q[1] - q[2]))); return m(s.slice(-T)) / m(s.slice(0, T)); };
const PE = [], pe = r => { for (const c of r.certezas) if (c.n >= 50) PE.push([c.prometeu, c.entregou]); }, cumpriu = () => `prometeu ${p1(media(PE.map(q => q[0])))} e entregou ${p1(media(PE.map(q => q[1])))} em média, em ${PE.length} certezas (${(PE.reduce((a, q) => a + q[1], 0) / PE.reduce((a, q) => a + q[0], 0)).toFixed(2)} do prometido) · somas ${PE.reduce((a, q) => a + q[1], 0).toFixed(3)}/${PE.reduce((a, q) => a + q[0], 0).toFixed(3)}`;

if (parte === 'plantados') for (const m of (a1 || 'relogio,medida,memoria').split(',')) {
    let achou = 0, iscas = 0; const erro = []; PE.length = 0;
    for (let s = S0; s < S0 + 40; s++) { const w = MUNDOS[m](s, 1000), r = ateOFim(duvidar(w.x, { ciclo: w.ciclo, cols: w.cols })); if (r.certezas.some(c => certa(w, c))) achou++; if (r.certezas.some(isca)) iscas++; erro.push(r.erros.duvida / r.erros.fixo); pe(r); }
    console.log(`P-DUV-1 ${m}: achou ${achou} de 40 · séries com isca ${iscas} · erro ${p1(media(erro) - 1)} · ${cumpriu()}`);
}
if (parte === 'sorte') { const h = +(a1 || 1), de = +(a2 || 0), Q = +(a3 || 50), T = {}; let falso = 0; for (const m of ['nada', 'preco']) for (let s = S0 + de; s < S0 + de + Q; s++) { const w = MUNDOS[m](s, 1000), r = ateOFim(duvidar(w.x, { h, ciclo: w.ciclo, cols: w.cols })), todas = [...r.certezas, ...r.desfeitas]; if (todas.some(c => c.tipo === 'relogio' || isca(c))) falso++; for (const c of todas) T[c.tipo] = (T[c.tipo] || 0) + 1; } console.log(`P-DUV-2 a ${h} passo(s): enganou-se em ${falso} de ${2 * Q} mundos · o que aceitou: ${JSON.stringify(T)}`); }
if (parte === 'credito') for (const m of (a1 || 'relogio,medida,memoria').split(',')) {
    const livro = {}, corre = (s, credito) => { const w = MUNDOS[m](s, 1000); return { w, r: ateOFim(duvidar(w.x, { ciclo: w.ciclo, cols: w.cols, credito })) }; };
    for (let s = S0 + 100; s < S0 + 112; s++) { const { r } = corre(s, {}), tipos = {}; for (const d of r.abertas) tipos[d.tipo] = null; for (const c of r.certezas) if (!tipos[c.tipo] || c.prometeu > tipos[c.tipo].prometeu) tipos[c.tipo] = { prometeu: c.prometeu, entregou: c.entregou }; livro[s] = { tipos }; }
    const C = creditoDe(livro), em = [[], []]; let iscas = 0; for (let s = S0 + 200; s < S0 + 230; s++) { const q = [{}, C].map(cr => { const { w, r } = corre(s, cr), c = r.certezas.find(c => certa(w, c)); if (cr === C && r.certezas.some(isca)) iscas++; return c ? c.em : null; }); if (q[0] && q[1]) { em[0].push(q[0]); em[1].push(q[1]); } }
    const d = em[0].map((v, i) => v - em[1][i]), md = media(d), sd = Math.sqrt(media(d.map(v => (v - md) ** 2)) * d.length / (d.length - 1)); console.log(`P-DUV-9 ${m}: descobre no ponto ${media(em[0]).toFixed(0)} sem crédito e ${media(em[1]).toFixed(0)} com (${md.toFixed(0)} antes, t ${(md / (sd / Math.sqrt(d.length))).toFixed(1)}, ${d.length} pares) · séries com isca ${iscas} de 30`);
}
// P-DUV-7: o que o dobro do passado promete e o que entrega, nas mesmas previsões
const dobro = (x2, N, r, op) => { const x = x2.slice(-N), e1 = ateOFim(examinar(x, r, op)), e2 = ateOFim(examinar(x2, { jeito: r.jeito, t0: r.t0, desde: e1.desde + x2.length - N }, op)); return { promete: ganhoDoPassado(e1.passado, (x2.length - N + 0.8 * N) / (0.8 * N)), entrega: 1 - e2.passado.um / e1.passado.um, partes: e1.partes }; };
if (parte === 'lorenz') { const L = lorenz(24000), D = []; for (let i = 0; i < 10; i++) { const x2 = L.slice(2400 * i, 2400 * i + 2000), r = ateOFim(duvidar(x2.slice(-1000), {})), q = dobro(x2, 1000, r, {}); D.push(q); console.log(`  trecho ${i}: erro fixo ${r.erros.fixo.toFixed(3)} dúvida ${r.erros.duvida.toFixed(3)} · dobro do passado promete ${p1(q.promete)} entrega ${p1(q.entrega)}`); } console.log(`P-DUV-7 Lorenz: promete ${p1(media(D.map(q => q.promete)))} entrega ${p1(media(D.map(q => q.entrega)))} · distância média ${p1(media(D.map(q => Math.abs(q.promete - q.entrega))))} · soma ${D.reduce((a, q) => a + Math.abs(q.promete - q.entrega), 0).toFixed(4)}/${D.length}`); }
if (parte === 'jena') {
    // de 10 em 10 minutos → de hora em hora (a linha do minuto 00); -9999 no vento é falha do aparelho e vira a hora anterior
    const L = readFileSync(a1, 'utf8').split(/\r?\n/), cab = L[0].split(',').map(s => s.replace(/"/g, '')), Q = [['temperatura', 'T (degC)'], ['pressão', 'p (mbar)'], ['umidade', 'rh (%)'], ['secura do ar', 'VPdef (mbar)'], ['vento', 'wv (m/s)'], ['ponto de orvalho', 'Tdew (degC)']].map(([nome, c]) => ({ nome, i: cab.indexOf(c) }));
    for (const ano of a2.split(',')) { const V = []; for (const l of L) if (l.slice(6, 10) === ano && l.slice(14, 16) === '00') { const c = l.split(','); V.push(Q.map(q => +c[q.i])); } for (let i = 1; i < V.length; i++) for (let j = 0; j < Q.length; j++) if (V[i][j] < -999) V[i][j] = V[i - 1][j];
        for (const h of [6, 1]) for (const ini of [1500, 4300, 7200]) { const x2 = V.slice(ini - 1440, ini + 1440), cols = N => Q.slice(1).map((q, j) => ({ nome: q.nome, v: x2.slice(-N).map(l => l[j + 1]) })), x = x2.map(l => l[0]), r = ateOFim(duvidar(x.slice(-1440), { h, ciclo: 24, cols: cols(1440) })), e = errosNoFim(r, 900);
            // o dobro do passado, com as mesmas medidas: 1.440 horas antes destas
            const e1 = ateOFim(examinar(x.slice(-1440), r, { h, ciclo: 24, cols: cols(1440) })), e2 = ateOFim(examinar(x, { jeito: r.jeito, t0: r.t0, desde: e1.desde + 1440 }, { h, ciclo: 24, cols: cols(2880) })), promete = ganhoDoPassado(e1.passado, 2.25), entrega = 1 - e2.passado.um / e1.passado.um;
            console.log(JSON.stringify({ ano, h, ini, fixo: +(e.duvida / e.fixo).toFixed(4), ciclo: +(e.duvida / e.ciclo).toFixed(4), parado: +(e.duvida / e.parado).toFixed(4), cobriu: +r.cobriu.toFixed(3), tercos: +tercos(r).toFixed(2), promete: +promete.toFixed(4), entrega: +entrega.toFixed(4), partes: Object.values(e1.partes).map(v => +v.toFixed(2)), certezas: r.certezas.map(c => [c.nome, c.em, +c.prometeu.toFixed(3), +c.entregou.toFixed(3), c.n]), desfeitas: r.desfeitas.length })); } }
}
if (parte === 'preco') {
    const A = JSON.parse(readFileSync(a1)), B = a3 ? new Map(JSON.parse(readFileSync(a3))) : null, P = +a2, D = []; let ult = null; const outra = B ? A.map(([t]) => ult = B.get(t) ?? ult) : null; if (outra) for (let i = outra.length - 2; i >= 0; i--) outra[i] ??= outra[i + 1];
    for (let i = A.length; i >= 1000; i -= 1000) { const x = A.slice(i - 1000, i).map(q => q[1]), r = ateOFim(duvidar(x, { ciclo: P, cols: outra ? [{ nome: 'a outra moeda', v: outra.slice(i - 1000, i) }] : [] })), e = errosNoFim(r, 600), ex = ateOFim(examinar(x, r, { ciclo: P, cols: outra ? [{ nome: 'a outra moeda', v: outra.slice(i - 1000, i) }] : [] })); D.push({ f: e.duvida / e.fixo, p: e.duvida / e.parado, c: r.cobriu, n: ex.partes.naoVejo, q: [...r.certezas].map(c => c.nome) }); }
    const T = {}; for (const d of D) for (const q of d.q) T[q] = (T[q] || 0) + 1; console.log(`P-DUV-6 ${a1.split('/').pop()}: ${D.length} janelas de 1.000 · dúvida/fixo ${media(D.map(d => d.f)).toFixed(4)} · dúvida/parado ${media(D.map(d => d.p)).toFixed(4)} (de ${Math.min(...D.map(d => d.p)).toFixed(3)} a ${Math.max(...D.map(d => d.p)).toFixed(3)}) · não vejo ${p1(media(D.map(d => d.n)))} · faixa cobriu ${p1(media(D.map(d => d.c)))} · certezas ${JSON.stringify(T)}`);
}
