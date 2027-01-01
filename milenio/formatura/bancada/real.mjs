// a prova do futuro com blocos REAIS do Bitcoin.   node real.mjs blocos.json semente diasDeFuturo leis
// As criaturas só veem os blocos até o dia do corte; a lei campeã é congelada pela própria laurea.js; depois chegam os dias seguintes.
import fs from 'node:fs'; import { montar, julgar } from './bench.mjs';
const B = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), seed = +process.argv[3] || 1, FUT = +process.argv[4] || 10, N = +process.argv[5] || 80, DIA = 86400, hs = Object.keys(B).map(Number).sort((a, b) => a - b);
const fim = Math.floor(B[hs[hs.length - 1]] / DIA) * DIA, corte = fim - FUT * DIA, antes = Object.fromEntries(hs.filter(h => B[h] < corte).map(h => [h, B[h]])), real = Date.now;
Date.now = () => (corte - 3600) * 1000; const { A, W, U, LM } = await montar(seed, { pulso: false, teto: false }); A._raw.bitcoin = { blocos: antes }; A._montarBitcoin(); A._sala = 'bitcoin'; const S = A._salas.get('bitcoin'); A.salaDe = () => S;
let n = 0, t = 0, formou = null; while (n < N && t < N * 6) { t++; const e = { id: 1 + Math.floor(Math.random() * 1e6) }, k = A.conjectura(e); if (!k) continue; const r = julgar(A, W, U, S, k, e.id); if (!r) continue; n++; if (r.formou && !formou) formou = n; }
const st = U._estado(S), C = st.campea, F0 = st.futuro && { lei: st.futuro.lei, desde: new Date(st.futuro.desde * DIA * 1000).toISOString().slice(0, 10) };
Date.now = () => (fim + 3600) * 1000; A._raw.bitcoin = { blocos: Object.fromEntries(hs.map(h => [h, B[h]])) }; A._montarBitcoin(); U._estado(S); U._provaFuturo(S, st); Date.now = real;
console.log(JSON.stringify({ seed, blocosAntes: Object.keys(antes).length, blocosDepois: hs.length - Object.keys(antes).length, corte: new Date(corte * 1000).toISOString().slice(0, 10), formou, campea: C && C.texto, acertoAntes: C && C.H, corteAntes: C && C.corte, congelada: F0, final: st.futuro && st.futuro.final, veredito: st.futuro && st.futuro.veredito, ev: U._ev.filter(e => /VENCEU|CAIU/.test(e.tipo)).map(e => e.msg) }));
