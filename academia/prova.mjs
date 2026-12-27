// node prova.mjs <escada|surpresa> <semente> <academia|sorteio|semescola> [ciências] — uma linha de JSON por turma
import * as escada from './dados.mjs'; import * as surpresa from './surpresa.mjs'; import { estuda, banca, preve, inventa, texto } from './motor.mjs';
const [, , qual, s = '1', braco = 'academia', so = ''] = process.argv, B = [], out = { semente: +s, braco, r: {} };
for (const C of (qual === 'surpresa' ? surpresa : escada).ciencias()) { if (so && !so.split(',').includes(C.id)) continue; const t0 = performance.now(), T = estuda(C, { semente: +s, B: braco === 'semescola' ? [] : B, debate: braco !== 'sorteio', contas: C.contas }), b = banca(C, xs => preve(T.lei, T.D, xs));
  const novas = braco === 'semescola' ? [] : inventa(T.lei, B, C.id); const r = out.r[C.id] = { achou: b.achou, cega: +b.cega.toPrecision(3), pior: +b.pior.toPrecision(3), lei: texto(T.lei, C.vars), medidas: T.medidas, quedas: T.quedas, seg: +((performance.now() - t0) / 1000).toFixed(1), novas: novas.map(w => w.nome) };
  if (C.id === 'einstein') { const p = preve(T.lei, T.D, C.treino.map(q => q.x)), e = C.treino.map((q, i) => [q.nome, Math.log(q.y / p[i])]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])); r.estranhos = e.slice(0, 2).map(([n, v]) => [n, +v.toFixed(3)]);
    // Mercúrio e a estrela S2: o que a lei diz fora da Terra dos pulsares (ver PREREGISTRO)
    const [m, s2] = preve(T.lei, T.D, [[87.969, .2056], [16.0455 * 365.25, .884649]]), giro = 1.10 * 12.1 / 60 / 16.0455, b = Math.log(giro / s2) / Math.log(4.261e6 / 2.7); r.expoentePeso = +b.toFixed(3); r.mercurio = +(m * 2.7 ** -b * 3600 * 100).toFixed(1); } }
console.log(JSON.stringify(out));
