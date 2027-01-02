import { mundo, museu, carregar, blocosBitcoin, pulsoSintetico } from './harness.mjs'; import path from 'node:path';
const F = process.env.LAU_DIR || new URL('..', import.meta.url).pathname;
export async function montar(seed, { pulso = true, teto = true } = {}) {
  mundo(seed); window.__laureaSemAuto = true; const { A, M } = await museu(F + 'alexandria.js');
  A._raw.bitcoin = { blocos: blocosBitcoin(2100) }; A._montarBitcoin(); if (pulso) pulsoSintetico(A);
  for (const op of ['zeta', 'automatos', 'mandelbrot', 'regra30', 'collatz', 'decifra', 'sha']) await A._job(op);
  if (teto) { // sala de teto: a verdade É um corte simples com ruído; nada pode vencer a régua. Alarme da régua.
    const d = A._salas.get('codigo'); A._salas.set('teto', Object.assign({}, d, { id: 'teto', nome: 'a sala de teto', dados: null, sig: 'teto:0', ref: null })); const R = [];
    for (let i = 0; i < 5000; i++) { const a = Math.floor(Math.random() * 100), b = Math.floor(Math.random() * 100); R.push({ a, b, v: Math.random() < (a < 50 ? 0.75 : 0.25), g: Math.floor(i / 100) }); } A._montar('teto', R); }
  const RM = await carregar(F + 'ramanujan.js', ['__ramWorker', '__ramCatalogo'], '_h'); globalThis.__RAM_CAT__ = RM.__ramCatalogo;
  const W = RM.__ramWorker({}); const LM = await carregar(F + 'laurea.js', ['_abstrair', '_encaixar', '_nome', '_arvore', '_simbolos', '_funcao', '_duelo', '_linha', '__lauCamara', '_fonteCamara'], '_h');
  window.ramanujan = { _m: { juizos: {} }, preverSala: (keys, x, y, e) => W.preverSala(W.parseMare(keys), x, y, e), melhoresPorSala: () => ({}) };
  const U = new LM.LAUREA({ semJanela: true, semRelogio: true, semFreio: true });
  return { A, W, U, LM, M };
}
export function julgar(A, W, U, S, keys, autor) {
  const ch = keys.join('|') + '@S' + S.sig, J = window.ramanujan._m.juizos; if (J[ch]) return null;
  const r = W.julgar({ keys, sala: Object.assign(A.pacote(S.id), { nome: S.nome }), regra: 'bootstrap' }); r.autor = autor; r.keys = keys; r.criado = 'agora'; J[ch] = r; U.juizo(r, ch); A.notaJuizo(r); return r;
}
export async function correr(seed, N, op = {}) {
  const X = await montar(seed, op), { A, W, U } = X; A._sala = 'bitcoin'; A._m.eras = {}; if (op.semTransf) window.laureaSemTransferencia = true; else delete window.laureaSemTransferencia;
  const salas = (op.salas || ['bitcoin', 'zeta', 'mandelbrot', 'automatos', 'collatz', 'pulso', 'prever', 'decifra', 'placebo', 'regra30', 'teto']).map(id => A._salas.get(id)).filter(S => S && S.dados && S.dados.n >= 60);
  const forma = {}; let jul = 0, t = 0; const quem = {};
  while (jul < N && t < N * 4) { t++; const S = op.ordem ? op.ordem(jul, salas) : salas[Math.floor(Math.random() * salas.length)], ent = { id: 1 + Math.floor(Math.random() * 4000) }; A.salaDe = () => S; const k = A.conjectura(ent); if (!k) continue; const r = julgar(A, W, U, S, k, ent.id); if (!r) continue; jul++; if (r.formou && !forma[S.id]) { forma[S.id] = jul; quem[S.id] = U.braco(ent); } }
  return { ...X, forma, quem, jul };
}
if (process.argv[1].endsWith('bench.mjs')) {
  const seed = +process.argv[2] || 1, N = +process.argv[3] || 1500, sem = process.argv[4] === 'sem'; const t0 = Date.now(); const X = await correr(seed, N, { semTransf: sem });
  const rr = Object.fromEntries(Object.entries(X.U._m.remendos).map(([k, v]) => [k, Object.values(v).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0])]));
  if (process.env.REL) console.log(X.U.relatorio()); console.log(JSON.stringify({ seed, sem, s: ((Date.now() - t0) / 1000).toFixed(1), forma: X.forma, quem: X.quem, teste: X.U.teste(), falsas: X.U._m.falsas, ctrl: X.U._m.controles, rotas: X.U._m.rotas, custo: X.U.getStats().custo, rr, porSala: X.U._m.teste.porSala }));
}
