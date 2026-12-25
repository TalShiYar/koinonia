// O motor do garimpo. Entrada: ativos com {s, linhas:[[mês, preço, ajustado, volume]], div:[[mês, valor]], morte?}. Só usa o que era sabido na data.
export const REGRAS = ['BARATO', 'CAIDO', 'SUBINDO', 'CHATO', 'MISTURA', 'PENEIRA'];
export const media = v => v.reduce((a, b) => a + b, 0) / v.length;
export const desvio = v => { const m = media(v); return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1)); };
export const tStudent = v => media(v) / desvio(v) * Math.sqrt(v.length);
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export function grade(ativos) {
  const meses = [...new Set(ativos.flatMap(a => a.linhas.map(l => l[0])))].sort(), ix = new Map(meses.map((m, i) => [m, i]));
  const A = ativos.map(a => { const n = meses.length, p = new Float64Array(n), j = new Float64Array(n), v = new Float64Array(n), d = new Float64Array(n); for (const [m, x, y, z] of a.linhas) { const i = ix.get(m); p[i] = x; j[i] = y; v[i] = z; } for (const [m, x] of a.div || []) if (ix.has(m)) d[ix.get(m)] += x; return { s: a.s, nome: a.nome, p, j, v, d, fim: j.findLastIndex(x => x > 0), morte: a.morte ?? 0 }; });
  return { meses, A };
}
export const ret = (a, t) => a.j[t] > 0 && a.j[t - 1] > 0 ? a.j[t] / a.j[t - 1] - 1 : a.j[t - 1] > 0 && t - 1 === a.fim ? a.morte : 0; // sumiu da bolsa: usa o retorno de saída
export function medidas(a, t) { // tudo com dados até o fim do mês t
  for (let k = 0; k <= 36; k++) if (!(a.j[t - k] > 0)) return null; const r = []; for (let k = 0; k < 36; k++) r.push(a.j[t - k] / a.j[t - k - 1] - 1); if (r.some(x => x > 4 || x < -0.95)) return null; // cotação quebrada
  let dy = 0; for (let k = 0; k < 12; k++) dy += a.d[t - k]; let v = []; for (let k = 0; k < 12; k++) v.push(a.v[t - k]); v.sort((x, y) => x - y);
  return { a, dy: dy / a.p[t], q36: a.j[t] / a.j[t - 36] - 1, m12: a.j[t - 1] / a.j[t - 12] - 1, vol: desvio(r), liq: v[5] };
}
export function universo(G, t, max) { let u = G.A.map(a => medidas(a, t)).filter(m => m && !(m.dy > G.tetoDy)); if (max) u = u.filter(m => m.liq > 0).sort((x, y) => y.liq - x.liq).slice(0, max); return u; }
const posto = (u, f) => { const o = [...u].sort((x, y) => f(x) - f(y)), m = new Map(); o.forEach((x, i) => m.set(x, i / (o.length - 1 || 1))); return m; };
export function escolhe(regra, u) { const n = Math.max(3, Math.round(u.length / 5)), topo = f => [...u].sort((x, y) => f(y) - f(x)).slice(0, n);
  if (regra === 'TUDO') return u; if (regra === 'BARATO') return topo(m => m.dy); if (regra === 'CAIDO') return topo(m => -m.q36); if (regra === 'SUBINDO') return topo(m => m.m12); if (regra === 'CHATO') return topo(m => -m.vol);
  if (regra === 'MISTURA') { const a = posto(u, m => m.dy), b = posto(u, m => m.m12), c = posto(u, m => -m.vol); return topo(m => a.get(m) + b.get(m) + c.get(m)); }
  if (regra === 'PENEIRA') return [...u].sort((x, y) => x.vol - y.vol).slice(0, Math.round(u.length * 0.7)); throw new Error(regra); }
export function carteira(G, regra, { max = 0, custo = 0, ini, minimo = 20, sorteio = null }) { // retornos mensais, pesos iguais a cada 3 meses, custo dos dois lados
  let w = new Map(); const R = [], quando = []; for (let t = ini; t < G.meses.length - 1; t++) { let c = 0; if ((t - ini) % 3 === 0) { const u = universo(G, t, max); if (u.length < minimo) { if (R.length) throw new Error('universo encolheu em ' + G.meses[t]); ini = t + 1; continue; }
      const e = sorteio ? sorteio(u) : escolhe(regra, u), nw = new Map(e.map(m => [m.a, 1 / e.length])); let troca = 0; for (const k of new Set([...w.keys(), ...nw.keys()])) troca += Math.abs((nw.get(k) || 0) - (w.get(k) || 0)); c = troca * custo; w = nw; }
    let r = 0, s = 0; for (const [a, p] of w) { const x = ret(a, t + 1); r += p * x; w.set(a, p * (1 + x)); s += p * (1 + x); } for (const [a, p] of w) w.set(a, p / s); R.push((1 + r) * (1 - c) - 1); quando.push(G.meses[t + 1]); }
  return { R, quando }; }
export function resumo(R) { let v = 1, p = 1, q = 0; for (const r of R) { v *= 1 + r; p = Math.max(p, v); q = Math.min(q, v / p - 1); } const ano = v ** (12 / R.length) - 1, bal = desvio(R) * Math.sqrt(12); return { ano, bal, razao: media(R) * 12 / bal, queda: q, vira: v }; }
export function julga(R, B, macacos) { const d = R.map((x, i) => x - B[i]), h = d.length >> 1, a = resumo(R), b = resumo(B), t = tStudent(d), met = [d.slice(0, h), d.slice(h)].map(x => media(x) * 12); const acima = macacos ? macacos.filter(m => m < a.vira).length / macacos.length : NaN;
  const pos = met.every(x => x > 0), g1 = t >= 2.9 && pos && !(acima < 0.95) ? 'VALE' : t >= 2 && pos ? 'PROMISSORA' : 'NÃO VALE', prot = [[0, h], [h, d.length]].every(([i, f]) => { const x = resumo(R.slice(i, f)), y = resumo(B.slice(i, f)); return x.razao > y.razao && x.queda > y.queda; });
  return { ...a, vant: media(d) * 12, t, met, acima, g1, protege: prot }; }
export function mede(G, o) { const base = carteira(G, 'TUDO', o), out = { TUDO: { ...resumo(base.R), de: base.quando[0], ate: base.quando.at(-1), meses: base.R.length } }; const U = new Map();
  const mac = []; for (let k = 0; k < (o.macacos ?? 1000); k++) { const z = rng(1000 + k), nota = new Map(); mac.push(k); mac[k] = resumo(carteiraRapida(G, o, U, z)).vira; }
  for (const r of REGRAS) out[r] = julga(carteira(G, r, o).R, base.R, mac); out.macacos = [...mac].sort((a, b) => a - b); return out; }
function carteiraRapida(G, o, U, z) { // o sorteio: mesma mecânica, sem custo, 1/5 do universo; o universo de cada data é calculado uma vez só
  let ini = o.ini, w = null; const R = []; for (let t = ini; t < G.meses.length - 1; t++) { if ((t - ini) % 3 === 0) { if (!U.has(t)) U.set(t, universo(G, t, o.max)); const u = U.get(t); if (u.length < (o.minimo ?? 20)) { ini = t + 1; continue; } const n = Math.max(3, Math.round(u.length / 5)), b = u.slice(); for (let i = 0; i < n; i++) { const j = i + Math.floor(z() * (b.length - i)); [b[i], b[j]] = [b[j], b[i]]; } w = b.slice(0, n).map(m => [m.a, 1 / n]); }
    let r = 0, s = 0; for (const x of w) { const y = ret(x[0], t + 1); r += x[1] * y; x[1] *= 1 + y; s += x[1]; } for (const x of w) x[1] /= s; R.push(r); } return R; }
export const tabela = (o) => { const f = x => (100 * x).toFixed(1).padStart(6); console.log(`rival ${o.TUDO.de}..${o.TUDO.ate} ${o.TUDO.meses}m | ano ${f(o.TUDO.ano)} balanço ${f(o.TUDO.bal)} razão ${o.TUDO.razao.toFixed(2)} queda ${f(o.TUDO.queda)} | 1 vira ${o.TUDO.vira.toFixed(1)}`); for (const r of REGRAS) { const x = o[r]; console.log(r.padEnd(8), `ano ${f(x.ano)} balanço ${f(x.bal)} razão ${x.razao.toFixed(2)} queda ${f(x.queda)} | vant ${f(x.vant)} t ${x.t.toFixed(1)} metades ${x.met.map(f)} macacos ${(100 * x.acima).toFixed(0)}% → ${x.g1}${x.protege ? ' + PROTEGE' : ''}`); } };
