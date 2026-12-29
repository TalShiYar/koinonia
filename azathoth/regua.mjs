// A régua: roda uma mente imortal sobre uma pasta de países e soma os erros. Erro 1 = o erro do palpite simples naquele momento.
import fs from 'node:fs'; import path from 'node:path'; import { Mente, DEGRAUS, sorteador } from './motor.mjs';
export function carrega(pasta, nSorteios = 2) {
  const paises = fs.readdirSync(pasta).filter(f => f.endsWith('.json')).sort().map(f => JSON.parse(fs.readFileSync(path.join(pasta, f)))), nomes = [], series = [], ln = x => x === null || !(x > 0) ? null : Math.log(x);
  for (const p of paises) { nomes.push(p.pais + ' escuridão'); series.push(p.escuro.map(ln)); nomes.push(p.pais + ' pulso'); series.push(p.pulso.map(ln)); }
  const T = series[0].length; for (let k = 0; k < nSorteios; k++) { const r = sorteador(9001 + k); nomes.push('sorteio ' + (k + 1)); series.push(Array.from({ length: T }, () => r())); }
  return { nomes, series, T, h0: Date.parse(paises[0].de + 'T00:00:00Z') / 3600e3 };
}
export function mede(D, ops, desde = 24 * 28) {
  const M = new Mente(D.series.length, ops), acc = new Map(), t0 = Date.now(), meio = (D.T + desde) / 2;
  for (let t = 0; t < D.T; t++) for (const { a, eM, eS } of M.hora(D.series.map(s => s[t]), D.h0 + t)) { if (t < desde) continue; const k = a.s * 10 + DEGRAUS.indexOf(a.h); let z = acc.get(k); if (!z) acc.set(k, z = { s: a.s, h: a.h, eM: 0, eS: 0, n: 0, m: [0, 0], c: [0, 0] }); z.eM += eM; z.eS += eS; z.n++; const q = t < meio ? 0 : 1; z.m[q] += eM; z.c[q]++; }
  const L = M.lyapunov(); return { lyapPos: L.filter(x => x > 0).length, lyapN: L.length, linhas: [...acc.values()].map(z => ({ s: z.s, h: z.h, eM: z.eM / z.n, eS: z.eS / z.n, met: [z.m[0] / z.c[0], z.m[1] / z.c[1]] })), lyap: L.length ? [Math.min(...L), L.reduce((a, b) => a + b, 0) / L.length, Math.max(...L)] : null, dose: M.dose(), nascidos: M.nascidos, devorados: M.devorados, seg: (Date.now() - t0) / 1000 };
}
