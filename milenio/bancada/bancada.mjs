// Bancada da 1ª rodada do M.I.L.Ê.N.I.O. (31/12/2026). Roda em Node, com a matemática DO PRÓPRIO milenio.js.
// Uso: node bancada.mjs <milenio.mjs> <curvas.json> <semente> [t0 t1 sal]   (zeros de ζ entre t0 e t1; padrão 10 e 6000, sem sal)
//   curvas.json: {primes, curvas: [{N, a: [a1..a6], r, ap}]} feito por ap.py (contagem independente em Python/numpy)
// O que mede (pré-registro em milenio/PREREGISTRO.md):
//   1. os a_p do módulo (JS) são iguais aos da contagem independente (Python)
//   2. em cada sala: a regra humana nos guardados, a melhor lei de um corte só, e o que o compositor do museu (as "formas" da sala)
//      consegue sozinho: quantas conjecturas passariam no Hardy e quantas venceriam a regra humana
//   3. o tempo de cada conta (neste computador; o celular costuma ser 5 a 10 vezes mais lento)
import fs from 'node:fs';
const [, , modPath, curvasPath, sementeTxt, t0Txt, t1Txt, salTxt] = process.argv;
const T0 = +(t0Txt || 10), T1 = +(t1Txt || 6000), SAL = salTxt || '';
const { MIL_MAT: M } = await import(modPath);
const semente = +(sementeTxt || 1);
const R = M._rng(semente * 7919 + 13);
const agora = () => performance.now();
const saida = { semente };

// ── o museu: divisão vistos/guardados por grupo, igual ao _montar do alexandria.js 1.7.2 (permutação com chave) ──
const _hn = s => M._h32(String(s));
function dividir(id, linhas, chave) {
  const k = chave || id;
  const gs = [...new Set(linhas.map(x => String(x.g)))].sort((p, q) => (_hn(k + '#p#' + p) - _hn(k + '#p#' + q)) || (p < q ? -1 : p > q ? 1 : 0));
  const kv = Math.round(0.6 * gs.length), Mp = new Map(); gs.forEach((g, i) => Mp.set(g, i < kv));
  let V = [], G = []; for (const x of linhas) (Mp.get(String(x.g)) ? V : G).push(x);
  const corta = (L, n) => L.length <= n ? L : L.filter((r, i) => _hn(id + ':' + i) % L.length < n);
  return { V: corta(V, 6000), G: corta(G, 4000) };
}
// acerto equilibrado e z por jackknife de grupo (contra o acaso, ou contra outra previsão nas mesmas linhas)
const bal = (L, f) => { let tp = 0, p = 0, tn = 0, q = 0; for (const r of L) { const y = f(r); if (r.v) { p++; if (y) tp++; } else { q++; if (!y) tn++; } } return p && q ? (tp / p + tn / q) / 2 : NaN; };
function jk(L, f, g0) {
  // contagens por grupo (O(n)) e "deixa um grupo de fora" (O(grupos)): mesma conta, sem refazer as linhas
  const por = new Map();
  for (const r of L) { const k = String(r.g); let c = por.get(k); if (!c) por.set(k, c = [0, 0, 0, 0, 0, 0, 0, 0]); const y = f(r), y0 = g0 ? g0(r) : null;
    if (r.v) { c[1]++; if (y) c[0]++; if (y0) c[4]++; } else { c[3]++; if (!y) c[2]++; if (g0 && !y0) c[6]++; } }
  const tot = [0, 0, 0, 0, 0, 0, 0, 0]; for (const c of por.values()) for (let i = 0; i < 8; i++) tot[i] += c[i];
  const b = (t, sem) => { const tp = t[0] - (sem ? sem[0] : 0), p = t[1] - (sem ? sem[1] : 0), tn = t[2] - (sem ? sem[2] : 0), q = t[3] - (sem ? sem[3] : 0); return p && q ? (tp / p + tn / q) / 2 : NaN; };
  const b0 = (t, sem) => { if (!g0) return 0.5; const tp = t[4] - (sem ? sem[4] : 0), p = t[1] - (sem ? sem[1] : 0), tn = t[6] - (sem ? sem[6] : 0), q = t[3] - (sem ? sem[3] : 0); return p && q ? (tp / p + tn / q) / 2 : NaN; };
  const H = b(tot), H0 = b0(tot); if (por.size < 3) return { H, H0, z: NaN };
  const d = [...por.values()].map(c => b(tot, c) - b0(tot, c)).filter(Number.isFinite), n = d.length, m = d.reduce((x, y) => x + y, 0) / n;
  const se = Math.sqrt((n - 1) / n * d.reduce((x, y) => x + (y - m) ** 2, 0)); return { H, H0, z: se > 0 ? (H - H0) / se : NaN };
}
// o compositor do museu (_predGenerico) com as formas DO MÓDULO (MIL_MAT.formaDe): um termo, constante dos quantis desse termo nos
// vistos; átomo "termo REL constante" ou, em 25%, dois átomos (do mesmo sorteio de forma) com "e"/"ou"
function compositor(tipo, Varr, cache) {
  const F = M.formaDe(tipo, Varr, R, cache), pk = a => a[Math.floor(R() * a.length)];
  const atomo = () => { const t = pk(F.termos), rel = pk(['lt', 'gt']), c = pk(F.consts); return { txt: t.txt + (rel === 'lt' ? ' < ' : ' > ') + c, f: r => { const x = t.f([r.a, r.b]); return rel === 'lt' ? x < c : x > c; } }; };
  if (R() < 0.25) { const a = atomo(), b = atomo(), e = R() < 0.5; return { txt: '(' + a.txt + ')' + (e ? ' e ' : ' ou ') + '(' + b.txt + ')', f: e ? r => a.f(r) && b.f(r) : r => a.f(r) || b.f(r) }; }
  return atomo();
}
const ate = (a, b, p = 1) => { const o = []; for (let x = a; x <= b; x += p) o.push(x); return o; };
const T = { A: { txt: 'oA', f: r => r.a }, B: { txt: 'oB', f: r => r.b }, AB: { txt: '(oA + oB)', f: r => r.a + r.b } };
const peso = (k, m) => ({ txt: '(' + k + '·oA + ' + m + '·oB)', f: r => k * r.a + m * r.b });
function julgarSala(nome, linhas, tipo, comTeoria, K) {
  const { V, G } = dividir(nome, linhas);
  const o = { linhas: linhas.length, vistos: V.length, guardados: G.length, fracV: +(V.filter(r => r.v).length / V.length).toFixed(3) };
  if (comTeoria) { const t = jk(G, r => r.t); o.teoria = { E: +bal(V, r => r.t).toFixed(4), H: +t.H.toFixed(4), z: +t.z.toFixed(1) }; }
  // a melhor lei de um corte só (a "referência" do museu)
  let ref = null; for (const [nm, f] of [['oA', r => r.a], ['oB', r => r.b]]) { const c = M.melhorCorte(V.map(f), V.map(r => r.v)); if (c && (!ref || c.E > ref.E)) ref = { lei: nm + (c.s > 0 ? ' > ' : ' < ') + c.c, E: c.E, f: r => c.s * (f(r) - c.c) > 0 }; }
  if (ref) { const j = jk(G, ref.f, comTeoria ? r => r.t : null); o.referencia = { lei: ref.lei, E: +ref.E.toFixed(4), H: +j.H.toFixed(4), zContraTeoria: comTeoria ? +j.z.toFixed(1) : null }; }
  // o compositor sozinho: K conjecturas; "passa" = acerto ≥ 55% e z ≥ 3 nos vistos E nos guardados (a régua do museu)
  let passam = 0, vencem = 0, melhor = null; const t0 = agora(), Varr = V.map(r => [r.a, r.b, r.v ? 1 : 0, r.g]), cache = new Map();
  for (let i = 0; i < K; i++) {
    const c = compositor(tipo, Varr, cache), E = bal(V, c.f); if (!(E >= 0.55)) continue;
    const jv = jk(V, c.f); if (!(jv.z >= 3)) continue;
    const jg = jk(G, c.f); if (!(jg.H >= 0.55 && jg.z >= 3)) continue;
    passam++;
    let zt = null; if (comTeoria) { zt = jk(G, c.f, r => r.t).z; if (zt >= 3) vencem++; }
    if (!melhor || jg.H > melhor.H) melhor = { lei: c.txt, E: +E.toFixed(4), H: +jg.H.toFixed(4), z: +jg.z.toFixed(1), zContraTeoria: zt === null ? null : +zt.toFixed(1) };
  }
  o.compositor = { conjecturas: K, passam, vencemATeoria: comTeoria ? vencem : null, melhor, ms: Math.round(agora() - t0) };
  return o;
}

// ═════════ 1. curvas ═════════
if (curvasPath && fs.existsSync(curvasPath)) {
  const D = JSON.parse(fs.readFileSync(curvasPath, 'utf8')); const P = D.primes;
  let iguais = 0, total = 0, difs = []; const t0 = agora();
  const linhas = [];
  for (const c of D.curvas) {
    for (let j = 0; j < P.length && P[j] < 200; j++) { const a = M.apCurva(c.a, P[j]); total++; if (a === c.ap[j]) iguais++; else if (difs.length < 5) difs.push([c.N, P[j], a, c.ap[j]]); }
  }
  const tAp = agora() - t0, t1 = agora();
  for (const c of D.curvas) { const x = M.numerosCurva(c.N, c.a); linhas.push({ ...M.linhaCurva({ N: c.N, r: c.r, oA: x.oA, oB: x.oB, bsd: x.bsd }) }); }
  const tNum = agora() - t1;
  saida.ap = { conferidos: total, iguais, diferencas: difs, msPorCurva: +(tNum / D.curvas.length).toFixed(3) };
  // a regra de 1965: corte escolhido só nos vistos
  const { V } = dividir('curvas', linhas); const corte = M.melhorCorte(V.map(r => r.bsd), V.map(r => r.v));
  for (const r of linhas) r.t = corte.s * (r.bsd - corte.c) > 0;
  saida.curvas = julgarSala('curvas', linhas, 'curvas', true, 20000);
  saida.curvas.corteBSD = { c: +corte.c.toFixed(4), s: corte.s, E: +corte.E.toFixed(4) };
  // as leis com pesos que a bancada de Python achou (para saber se a língua delas consegue escrever o que vence)
  const { G } = dividir('curvas', linhas); saida.curvas.pesos = {};
  { const f = r => 2 * r.a + 3 * r.b > 5, j = jk(G, f, r => r.t), j0 = jk(G, f); saida.curvas.lacrada = { lei: '2·oA + 3·oB > 5', H: +j.H.toFixed(4), zContraAcaso: +j0.z.toFixed(1), zContraTeoria: +j.z.toFixed(1) }; }   // P-MIL-4: corte FIXO
  for (const [k, m] of [[1, 1], [1, 2], [2, 3], [1, 3]]) { const f = r => k * r.a + m * r.b, c = M.melhorCorte(V.map(f), V.map(r => r.v)), g = r => c.s * (f(r) - c.c) > 0, j = jk(G, g, r => r.t); saida.curvas.pesos[k + '·oA+' + m + '·oB'] = { corte: c.c, E: +c.E.toFixed(4), H: +j.H.toFixed(4), zContraTeoria: +j.z.toFixed(1) }; }
}

// ═════════ 2. zeta ═════════
{
  const t0 = agora(), E = { t: T0, z0: M.Zrs(T0), zs: [] }; M.zerosPasso(E, T1, 1e9, agora); const tZ = agora() - t0;
  const reais = M.espacamentosZeta(E.zs);
  const t1 = agora(), goe = [], gue = [], R1 = M._rng(semente ^ 0x51), R2 = M._rng(semente ^ 0xA7);
  while (goe.length < reais.length + 2) goe.push(...M.espacamentosMatriz(1, 120, R1));
  while (gue.length < reais.length + 2) gue.push(...M.espacamentosMatriz(2, 120, R2));
  const tM = agora() - t1, media = a => a.reduce((x, y) => x + y, 0) / a.length, var_ = a => { const m = media(a); return media(a.map(x => (x - m) ** 2)); };
  const soma2 = a => { const o = []; for (let i = 0; i + 1 < a.length; i++) o.push(a[i] + a[i + 1]); return o; };
  const Nrvm = t => (t / 2) * Math.log(t / (2 * Math.PI)) - t / 2 - Math.PI / 8 + 1 / (48 * t);   // π·(N(t) − 1) sem S(t)
  saida.zeta = { t0: T0, t1: T1, zeros: E.zs.length, previstos: +((Nrvm(T1) - Nrvm(T0)) / Math.PI + (T0 <= 14 ? 1 : 0)).toFixed(1), msZeros: Math.round(tZ), msMatrizes: Math.round(tM),
    media: { reais: +media(reais).toFixed(4), goe: +media(goe).toFixed(4), gue: +media(gue).toFixed(4) },
    variancia: { reais: +var_(reais).toFixed(4), goe: +var_(goe).toFixed(4), gue: +var_(gue).toFixed(4), teoriaGUE: 0.178, teoriaGOE: 0.286 },
    varianciaSomaDeDois: { reais: +var_(soma2(reais)).toFixed(4), goe: +var_(soma2(goe)).toFixed(4), gue: +var_(soma2(gue)).toFixed(4) },
    fracMenos02: { reais: +(reais.filter(x => x < 0.2).length / reais.length).toFixed(4), goe: +(goe.filter(x => x < 0.2).length / goe.length).toFixed(4), gue: +(gue.filter(x => x < 0.2).length / gue.length).toFixed(4) } };
  saida.zeta_par = julgarSala('zeta_par', M.linhasZeta(reais, goe, true, SAL), 'zeta', true, 20000);
  saida.zeta_gue = julgarSala('zeta_gue', M.linhasZeta(reais, gue, false, SAL), 'zeta', false, 20000);
  // duas leis pensadas (não do compositor): a soma de dois (rigidez) e a de um só, com o corte nos vistos
  const P_ = [['oA + oB', r => r.a + r.b], ['oA', r => r.a], ['|oA − oB|', r => Math.abs(r.a - r.b)], ['|oA + oB − 20|', r => Math.abs(r.a + r.b - 20)], ['oA·oB', r => r.a * r.b]];
  for (const [id, fal, teo] of [['zeta_par', goe, true], ['zeta_gue', gue, false]]) {
    const L = M.linhasZeta(reais, fal, teo, SAL), { V, G } = dividir(id, L); saida[id].pensadas = {};
    for (const [nm, f] of P_) { const c = M.melhorCorte(V.map(f), V.map(r => r.v)), g = r => c.s * (f(r) - c.c) > 0, j = jk(G, g, teo ? r => r.t : null); saida[id].pensadas[nm] = { corte: c.c, s: c.s, E: +c.E.toFixed(4), H: +j.H.toFixed(4), z: +j.z.toFixed(1) }; }
  }
  // as leis LACRADAS no pré-registro (P-MIL-6 e P-MIL-8), com as constantes fixas de antemão
  { const L = M.linhasZeta(reais, goe, true, SAL), { G } = dividir('zeta_par', L), f = r => Math.abs(r.a + r.b - 20) < 7 && Math.abs(r.a - r.b) < 11, j = jk(G, f, r => r.t), j0 = jk(G, f);
    saida.zeta_par.lacrada = { lei: '(|oA + oB − 20| < 7) e (|oA − oB| < 11)', H: +j.H.toFixed(4), zContraAcaso: +j0.z.toFixed(1), zContraTeoria: +j.z.toFixed(1) }; }
  { const L = M.linhasZeta(reais, gue, false, SAL), { G } = dividir('zeta_gue', L), f = r => Math.abs(r.a + r.b - 20) < 7, j = jk(G, f);
    saida.zeta_gue.lacrada = { lei: '|oA + oB − 20| < 7', H: +j.H.toFixed(4), zContraAcaso: +j.z.toFixed(1) }; }
}
console.log(JSON.stringify(saida, null, 1));
