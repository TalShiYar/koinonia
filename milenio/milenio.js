// ./js/modules/OMEGA/milenio.js
// ════════════════════════════════════════════════════════════════════════════════════════════════════════
//  M.I.L.Ê.N.I.O. — a ala dos problemas do milênio no museu (31/12/2026) · v1.0.3
// ════════════════════════════════════════════════════════════════════════════════════════════════════════
//  ANALOGIA
//   Em 1960, Birch e Swinnerton-Dyer contaram pontos de curvas num computador (o EDSAC) mais fraco que este celular e viram
//   uma regra que até hoje ninguém provou. Esta ala põe as criaturas diante dos mesmos números e de uma pergunta simples:
//   com o que você vê, adivinhe o posto. E põe ao lado delas a regra dos humanos daquele ano, para ver quem acerta mais.
//
//  DECISÕES DO OPERADOR (31/12/2026, milenio/PLANO.md): módulo novo com janela própria e botão dentro do painel do
//   A.L.E.X.A.N.D.R.I.A. · a descoberta só muda a vida onde faz sentido · a vitória é bater um método humano conhecido no
//   mesmo tempo · pode custar mais, se rodar só de vez em quando · 1ª rodada: curvas + zeta juntas · resultados no repositório.
//
//  O QUE ESTE ARQUIVO FAZ
//   Não roda nada por quadro. Ele monta TRÊS salas novas DENTRO do museu (o A.L.E.X.A.N.D.R.I.A. as trata como as dele:
//   curiosidade, linhagens, o Hardy do R.A.M.A.N.U.J.A.N. julga contra o que ninguém viu, e paga energia só pelo que provar).
//   O alexandria.js não é alterado: as salas entram por window.alexandria._salas e os dados por montarExterna().
//
//  AS SALAS (oA · oB → oV)                                                          a regra humana (o duelo, coluna r[4])
//   curvas     10·Σ log(N_p/p) nos primos p < 50 · o mesmo nos primos               Birch e Swinnerton-Dyer (1965): o produto
//              50 ≤ p < 200 → a curva tem posto ≥ 1?                                Π N_p/p nos MESMOS primos, com o corte
//              (curvas reais de Cremona, condutor 10 000–40 000, uma por classe)    escolhido nas linhas vistas
//   zeta_par   10·espaçamento entre dois zeros vizinhos · 10·o espaçamento seguinte  Wigner (1957): a "suposição de Wigner"
//              → zeros de verdade (falso = autovalores de matrizes GOE, β = 1)      β = 2 contra β = 1, com UM espaçamento só
//   zeta_gue   os mesmos números → zeros de verdade (falso = matrizes GUE grandes)   nenhuma. É a pergunta da altura finita: Montgomery
//                                                                                    e Odlyzko dizem "iguais às matrizes" quando t → ∞;
//                                                                                    Bogomolny, Bohigas, Leboeuf e Monastra (2006): em
//                                                                                    altura t, os zeros desviam como matrizes unitárias
//                                                                                    PEQUENAS, de tamanho log(t/2π)/4,34 (≈ 1,4 aqui).
//                                                                                    Na bancada (t ≤ 6000): variância 0,152 contra 0,176.
//   Por que essas regras: são as dos próprios humanos que acharam as conjecturas. Vencer a de 1965 exige descobrir que os
//   primos grandes pesam mais (Mestre achou isso nos anos 80). Vencer Wigner exige usar dois espaçamentos (a "rigidez" de
//   Dyson e Mehta). A sala zeta_gue NÃO é um controle nulo: uma lei que passar ali redescobre a correção de 2006 (ou a régua
//   errou; o placebo SHA-256 do museu continua sendo o controle de falsa descoberta).
//
//  DE ONDE VÊM OS DADOS
//   curvas: a base de Cremona (a mesma que o LMFDB usa), em blocos prontos no repositório do operador (milenio/curvas/); se faltar
//           algum, pelo Worker do operador (parazeta-gateway v6, rota /curvas?de=N).
//           O LMFDB pede "não sou um robô" a programas; o Worker lê o espelho da base no Hugging Face. Conferido em 31/12 contra
//           conta própria: em 300 curvas sorteadas, o sinal da equação funcional, calculado na bancada, bate com a paridade do posto da tabela (milenio/bancada/).
//           Os blocos de condutor são sorteados UMA vez por aparelho (semente guardada): o celular vê curvas que a bancada não usou
//           para escolher nada. Os a_p são contados aqui (pontos da curva módulo p), em fatias de 8 ms.
//   zeta:   zeros de ζ(1/2+it) por Riemann–Siegel até t = 6000 (a fórmula prevê ~5 600) e matrizes tridiagonais de Dumitriu e
//           Edelman (2002) para GOE e GUE, desdobradas pelo semicírculo. Tudo calculado aqui, em fatias de 8 ms.
//
//  CUSTO: zero por quadro. Contas em fatias de no máximo 8 ms, uma fatia a cada 40 ms, só com a aba visível. Rede: 1 pedido a
//   cada 20 s, no máximo 22 blocos por aparelho, guardados no IndexedDB (sem banco: localStorage).
//  JANELA: botão "🏆 Milênio" no título do painel 🏛 A.L.E.X.A.N.D.R.I.A.; abre a janela própria com o placar do duelo.
//  ABLAÇÃO: window.milenioOff = true antes de abrir o mundo (nenhuma sala, nenhuma conta, nenhum pedido).
//   Só uma sala: window.milenioSemCurvas = true · window.milenioSemZeta = true.
//  GLASS_BOX: window.milenio.getStats() · window.milenio.relatorio() (o texto do botão "Copiar relatório").
// ════════════════════════════════════════════════════════════════════════════════════════════════════════

const MIL_VERSAO = '1.0.3', MIL_ZETA_V = '1.0.0';   // a conta da zeta não mudou: o que o aparelho já calculou continua valendo
const MIL_REPO = 'https://raw.githubusercontent.com/TalShiYar/koinonia/main/milenio/curvas/';   // [1.0.1] os 300 blocos, prontos: o Hugging Face adormece e responde 503
const MIL_LS = 'milenio_v1', MIL_DB = 'pytronicos_milenio';
const MIL_GW_PADRAO = 'https://parazeta-gateway.caio-marciahelena.workers.dev';
const MIL_FAIXA = [10000, 40000], MIL_BLOCO = 100, MIL_BLOCOS = 22;   // condutores [de, de + 100); 22 blocos ≈ 9 600 curvas
const MIL_P_MAX = 200, MIL_P_CORTE = 50;                                // primos que elas (e a regra humana) veem
const MIL_REDE_MS = 20000, MIL_TIMEOUT_MS = 60000;   // um bloco que o Worker ainda não leu levou de 11 a 20 s no ar, às vezes mais de 30 s (medido em 31/12/2026)
const MIL_FATIA_MS = 8, MIL_PAUSA_MS = 40;
const MIL_T_ZETA = 6000, MIL_N_MATRIZ = 120;
const MIL_MONTA_MIN = 12;                                              // com a rede parada, a sala abre com o que houver (≥ 12 blocos)

// ════════ matemática (pura; a bancada em Node importa MIL_MAT) ════════
const _rng = seed => { let t = seed >>> 0; return () => { t = (t + 0x6D2B79F5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };
const _h32 = s => { let a = 0x811c9dc5 | 0; for (let i = 0; i < s.length; i++) a = Math.imul(a ^ s.charCodeAt(i), 0x01000193); return a >>> 0; };
const primosAte = n => { const c = new Uint8Array(n + 1), o = []; for (let i = 2; i <= n; i++) { if (c[i]) continue; o.push(i); for (let j = i * i; j <= n; j += i) c[j] = 1; } return o; };
const MIL_PRIMOS = primosAte(MIL_P_MAX - 1);
// tabela de quadrados módulo p (χ(x) = 1 quadrado não nulo, −1 não quadrado, 0 zero), uma vez por primo
const _QR = new Map();
const _qr = p => { let t = _QR.get(p); if (t) return t; t = new Int8Array(p).fill(-1); t[0] = 0; for (let x = 1; x < p; x++) t[(x * x) % p] = 1; _QR.set(p, t); return t; };
// coeficiente (texto ou número, pode ser enorme) módulo p, entre 0 e p − 1
const _mod = (c, p) => {
  if (typeof c === 'number' && Number.isSafeInteger(c)) return ((c % p) + p) % p;
  const s = String(c).trim();
  if (s.length < 16) { const v = Number(s); return ((v % p) + p) % p; }
  const B = BigInt(s) % BigInt(p); return Number(B < 0n ? B + BigInt(p) : B);
};
/** a_p = p − #{(x, y) em F_p² : y² + a1·xy + a3·y = x³ + a2·x² + a4·x + a6}, num modelo mínimo (vale também nos primos ruins:
 *  0 aditivo, +1 multiplicativo partido, −1 não partido). O(p) por primo. */
function apCurva(ai, p) {
  const [a1, a2, a3, a4, a6] = ai.map(c => _mod(c, p));
  if (p === 2) { let n = 0; for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) if (((y * y + a1 * x * y + a3 * y) - (x * x * x + a2 * x * x + a4 * x + a6)) % 2 === 0) n++; return 2 - n; }
  const Q = _qr(p); let soma = 0;
  for (let x = 0; x < p; x++) {
    const f = ((((x * x) % p) * x) % p + (a2 * ((x * x) % p)) % p + (a4 * x) % p + a6) % p, b = (a1 * x + a3) % p;
    soma += Q[(b * b + 4 * f) % p];
  }
  return p - (p + soma);   // #afins = Σ_x (1 + χ(D)) = p + soma
}
/** os números que a sala das curvas mostra: oA, oB (×10, arredondados) e o produto exato de Birch e Swinnerton-Dyer */
function numerosCurva(N, ai) {
  let sA = 0, sB = 0;
  for (const p of MIL_PRIMOS) { if (N % p === 0) continue; const a = apCurva(ai, p), L = Math.log((p + 1 - a) / p); if (p < MIL_P_CORTE) sA += L; else sB += L; }
  return { oA: Math.round(10 * sA), oB: Math.round(10 * sB), bsd: sA + sB };
}
// ── zeta: Riemann–Siegel (as mesmas fórmulas da Oficina do museu) ──
const theta = t => t / 2 * Math.log(t / (2 * Math.PI)) - t / 2 - Math.PI / 8 + 1 / (48 * t) + 7 / (5760 * t * t * t);
const _LN = [0], _RS = [0];   // log n e 1/√n guardados (n ≤ 40 basta até t ≈ 10 000)
function Zrs(t) {
  const a = Math.sqrt(t / (2 * Math.PI)), N = Math.floor(a), th = theta(t); let s = 0;
  while (_LN.length <= N) { const n = _LN.length; _LN.push(Math.log(n)); _RS.push(1 / Math.sqrt(n)); }
  for (let n = 1; n <= N; n++) s += Math.cos(th - t * _LN[n]) * _RS[n];
  let p = a - N, c = Math.cos(2 * Math.PI * p); if (Math.abs(c) < 1e-7) { p += 1e-6; c = Math.cos(2 * Math.PI * p); }
  const C0 = Math.cos(2 * Math.PI * (p * p - p - 1 / 16)) / c;
  return 2 * s + ((N - 1) % 2 === 0 ? 1 : -1) * Math.pow(t / (2 * Math.PI), -0.25) * C0;
}
/** zeros por troca de sinal de Z(t), em pedaços: estado {t, z0, zs}; avança até tAlvo ou até o prazo (ms). */
function zerosPasso(E, tAlvo, prazoMs, agora) {
  const fim = agora() + prazoMs;
  while (E.t < tAlvo && agora() < fim) {
    const t = E.t, h = Math.min(0.05, (2 * Math.PI / Math.log(t / (2 * Math.PI))) / 16), t1 = t + h, z1 = Zrs(t1);
    if ((E.z0 < 0) !== (z1 < 0)) { let lo = t, hi = t1, flo = E.z0; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, fm = Zrs(m); if ((fm < 0) === (flo < 0)) { lo = m; flo = fm; } else hi = m; } E.zs.push((lo + hi) / 2); }
    E.t = t1; E.z0 = z1;
  }
  return E.t >= tAlvo;
}
/** espaçamentos desdobrados (média 1): s_i = (γ_{i+1} − γ_i)·log(γ_i/2π)/2π */
const espacamentosZeta = zs => { const o = []; for (let i = 0; i + 1 < zs.length; i++) o.push((zs[i + 1] - zs[i]) * Math.log(zs[i] / (2 * Math.PI)) / (2 * Math.PI)); return o; };
// ── matrizes aleatórias: β-Hermite tridiagonal (Dumitriu e Edelman 2002), densidade ∝ |Δ|^β e^(−Σλ²/2) ──
const _normal = R => { let u = R(); while (u <= 1e-300) u = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * R()); };
const _chi = (k, R) => { let s = 0; for (let i = 0; i < k; i++) { const z = _normal(R); s += z * z; } return Math.sqrt(s); };
/** autovalores de uma matriz simétrica tridiagonal (QL implícito, Numerical Recipes "tqli" sem vetores). O(n²). */
function autovaloresTri(diag, fora) {
  const n = diag.length, d = Float64Array.from(diag), e = new Float64Array(n);
  for (let i = 0; i < n - 1; i++) e[i] = fora[i];
  for (let l = 0; l < n; l++) {
    let iter = 0, m;
    do {
      for (m = l; m < n - 1; m++) { const dd = Math.abs(d[m]) + Math.abs(d[m + 1]); if (Math.abs(e[m]) <= 1e-15 * dd) break; }
      if (m !== l) {
        if (iter++ === 60) break;
        let g = (d[l + 1] - d[l]) / (2 * e[l]), r = Math.hypot(g, 1);
        g = d[m] - d[l] + e[l] / (g + (g >= 0 ? r : -r));
        let s = 1, c = 1, p = 0, i, sub = false;
        for (i = m - 1; i >= l; i--) {
          const f = s * e[i], b = c * e[i];
          e[i + 1] = (r = Math.hypot(f, g));
          if (r === 0) { d[i + 1] -= p; e[m] = 0; sub = true; break; }
          s = f / r; c = g / r; g = d[i + 1] - p; r = (d[i] - g) * s + 2 * c * b; p = s * r; d[i + 1] = g + p; g = c * r - b;
        }
        if (sub) continue;
        d[l] -= p; e[l] = g; e[m] = 0;
      }
    } while (m !== l);
  }
  return Array.from(d).sort((a, b) => a - b);
}
/** espaçamentos desdobrados (média 1) do meio do espectro de UMA matriz β-Hermite n × n */
function espacamentosMatriz(beta, n, R) {
  const diag = [], fora = [];
  for (let i = 0; i < n; i++) diag.push(_normal(R));
  for (let k = 1; k < n; k++) fora.push(_chi(beta * (n - k), R) / Math.SQRT2);
  const L = autovaloresTri(diag, fora), R2 = 2 * beta * n, Rr = Math.sqrt(R2);
  const F = x => { const y = Math.max(-Rr, Math.min(Rr, x)); return n / 2 + (y / 2 * Math.sqrt(Math.max(0, R2 - y * y)) + R2 / 2 * Math.asin(y / Rr)) / (beta * Math.PI); };
  const i0 = Math.floor(0.3 * n), i1 = Math.ceil(0.7 * n), o = [];
  for (let i = i0; i < i1; i++) o.push(F(L[i + 1]) - F(L[i]));
  return o;
}
// ── a regra de Wigner: P_β(s) da "suposição de Wigner" (β = 1 e β = 2) ──
const wigner1 = s => Math.PI / 2 * s * Math.exp(-Math.PI * s * s / 4);
const wigner2 = s => 32 / (Math.PI * Math.PI) * s * s * Math.exp(-4 * s * s / Math.PI);
/** linhas {a, b, v, g, t} da zeta: pares de espaçamentos vizinhos reais (v = true) e de matrizes (v = false), no mesmo grupo */
// sal: muda só o NOME dos grupos (o museu divide vistos/guardados pela ordem do hash do nome). Os zeros são os mesmos em todo aparelho e
// a bancada os viu; com o sal do aparelho, os guardados do celular não são os mesmos guardados da bancada.
function linhasZeta(espReais, espFalsos, comTeoria, sal) {
  const L = [], par = (S, i) => [S[i], S[i + 1]], sx = sal ? ':' + sal : '';
  const nr = espReais.length - 1, nf = espFalsos.length - 1, n = Math.min(nr, nf);
  for (let i = 0; i < n; i++) {
    const g = 'b' + Math.floor(i / 40) + sx;
    for (const [S, v] of [[espReais, true], [espFalsos, false]]) {
      const [s0, s1] = par(S, i), r = { a: Math.round(10 * s0), b: Math.round(10 * s1), v, g };
      if (comTeoria) r.t = wigner2(s0) > wigner1(s0);
      L.push(r);
    }
  }
  return L;
}
/** linhas {a, b, v, g} das curvas (a regra humana r.t entra depois, com o corte dos vistos) */
const linhaCurva = c => ({ a: c.oA, b: c.oB, v: c.r >= 1, g: 'n' + Math.floor(c.N / 20), bsd: c.bsd });
/** o melhor corte de um número nos VISTOS (acerto equilibrado): devolve {c, s, E} com previsão (s·(x − c) > 0) */
function melhorCorte(xs, vs) {
  const ord = xs.map((x, i) => i).sort((p, q) => xs[p] - xs[q]), P = vs.reduce((a, v) => a + (v ? 1 : 0), 0), Nn = vs.length - P;
  if (!P || !Nn) return null;
  let best = null, pos = 0;
  for (let k = 0; k < ord.length; k++) {
    if (k > 0 && xs[ord[k]] !== xs[ord[k - 1]]) {
      const c = (xs[ord[k]] + xs[ord[k - 1]]) / 2, neg = k - pos, acimaV = (P - pos) / P, acimaF = (Nn - neg) / Nn;
      const E1 = (acimaV + (1 - acimaF)) / 2, E2 = ((1 - acimaV) + acimaF) / 2;   // s = +1: acima é verdadeiro · s = −1: abaixo é verdadeiro
      if (!best || E1 > best.E) best = { c, s: 1, E: E1 }; if (E2 > best.E) best = { c, s: -1, E: E2 };
    }
    pos += vs[ord[k]] ? 1 : 0;
  }
  return best;
}
// ── as formas das salas (o que o compositor do museu sabe escrever) ──
// Uma conjectura usa UM termo e uma constante tirada dos quantis desse termo nas linhas VISTAS (5% a 95%): a régua dá a escala do
// termo, nunca o corte nem a direção (o mesmo princípio da régua graduada do museu, R35). Quais pesos e qual corte vencem, o Hardy confere.
const _Q = [0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95];
function quantis(vistos, f) { const o = []; for (const r of vistos || []) { const x = f(r); if (Number.isFinite(x)) o.push(x); } if (o.length < 20) return null; o.sort((a, b) => a - b); return [...new Set(_Q.map(p => Math.round(o[Math.min(o.length - 1, Math.floor(p * o.length))])))]; }
const _A = 'var_obs_a', _B = 'var_obs_b', _L = 'paren_l', _R = 'paren_r';
const _op = (x, o, y) => [_L, ...x, o, ...y, _R];
const MIL_TERMOS = {
  curvas: R => { const x = R(); if (x < 0.2) return { txt: 'oA', tok: [_A], f: r => r[0] }; if (x < 0.4) return { txt: 'oB', tok: [_B], f: r => r[1] }; if (x < 0.55) return { txt: 'oA + oB', tok: _op([_A], 'op_plus', [_B]), f: r => r[0] + r[1] };
    const k = 1 + Math.floor(R() * 3), m = 1 + Math.floor(R() * 3); return { txt: k + '·oA + ' + m + '·oB', tok: _op(_op([_A], 'op_times', _numKeysMil(k)), 'op_plus', _op([_B], 'op_times', _numKeysMil(m))), f: r => k * r[0] + m * r[1] }; },
  zeta: R => { const T = [
      { txt: 'oA', tok: [_A], f: r => r[0] }, { txt: 'oB', tok: [_B], f: r => r[1] }, { txt: 'oA + oB', tok: _op([_A], 'op_plus', [_B]), f: r => r[0] + r[1] },
      { txt: '|oA − oB|', tok: ['func_abs', _L, _A, 'op_minus', _B, _R], f: r => Math.abs(r[0] - r[1]) }, { txt: 'oA·oB', tok: _op([_A], 'op_times', [_B]), f: r => r[0] * r[1] },
      { txt: '|oA + oB − 20|', tok: ['func_abs', _L, _A, 'op_plus', _B, 'op_minus', ..._numKeysMil(20), _R], f: r => Math.abs(r[0] + r[1] - 20) },
      { txt: '|oA − 10|', tok: ['func_abs', _L, _A, 'op_minus', ..._numKeysMil(10), _R], f: r => Math.abs(r[0] - 10) }];
    return T[Math.floor(R() * T.length)]; }
};
/** uma forma: {termos, consts}. Curvas: UM termo. Zeta: DOIS termos diferentes (a lei de dois espaçamentos que vence Wigner na
 *  bancada junta dois termos com "e"), e as constantes são a união dos quantis dos dois. vistos = linhas [a, b, v, g, …] do museu. */
function formaDe(tipo, vistos, R, cache) {
  const qs = t => { const k = tipo + '|' + t.txt; let c = cache ? cache.get(k) : null; if (!c) { c = quantis(vistos, t.f) || (tipo === 'curvas' ? [-20, -10, 0, 5, 10, 20, 40] : [2, 5, 8, 10, 12, 15, 20, 30]); if (cache) cache.set(k, c); } return c; };
  const t1 = MIL_TERMOS[tipo](R); if (tipo === 'curvas') return { termos: [t1], consts: qs(t1) };
  let t2 = MIL_TERMOS[tipo](R); for (let i = 0; i < 8 && t2.txt === t1.txt; i++) t2 = MIL_TERMOS[tipo](R);
  return { termos: t2.txt === t1.txt ? [t1] : [t1, t2], consts: [...new Set([...qs(t1), ...(t2.txt === t1.txt ? [] : qs(t2))])].sort((a, b) => a - b) };
}
/** a divisão vistos/guardados do museu (alexandria.js 1.7.2, _montar): os grupos em ordem do hash com chave (FNV-1a, o mesmo do museu)
 *  e os primeiros round(0,6·n) são vistos. Com window.alexandriaDivisaoMoeda = true, a regra antiga: moeda por grupo (3 em 5). */
function divisaoMuseu(id, grupos) {
  if (typeof window !== 'undefined' && window.alexandriaDivisaoMoeda === true) return g => _h32(id + '#' + g) % 5 < 3;
  const gs = [...new Set(grupos.map(String))].sort((p, q) => (_h32(id + '#p#' + p) - _h32(id + '#p#' + q)) || (p < q ? -1 : p > q ? 1 : 0));
  const kv = Math.round(0.6 * gs.length), M = new Map(); gs.forEach((g, k) => M.set(g, k < kv)); return g => M.get(String(g)) === true;
}
export const MIL_MAT = { primosAte, MIL_PRIMOS, apCurva, numerosCurva, Zrs, zerosPasso, espacamentosZeta, autovaloresTri, espacamentosMatriz, wigner1, wigner2, linhasZeta, linhaCurva, melhorCorte, _rng, _h32, formaDe, quantis, divisaoMuseu };

// ════════ banco (IndexedDB com prazo; sem banco, localStorage) ════════
const _ls = { get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); return true; } catch (_) { return false; } }, tira(k) { try { if (localStorage.getItem(k) !== null) localStorage.removeItem(k); } catch (_) {} } };
const _db = {
  db: null, onde: '?',
  // [1.0.2] o prazo é contado em passos de 100 ms: uma página congelada gasta um passo, não o prazo todo.
  _prazo(p, ms, v) { return new Promise(ok => { let k = Math.ceil(ms / 100), fim = false; p.then(x => { fim = true; ok(x); }, () => { fim = true; ok(v); }); const passo = () => { if (fim) return; if (--k <= 0) { ok(v); return; } setTimeout(passo, 100); }; setTimeout(passo, 100); }); },
  abrir() { if (this.db) return this.db; this.db = this._prazo(new Promise(ok => { try { if (typeof indexedDB === 'undefined') return ok(null); const rq = indexedDB.open(MIL_DB, 1); rq.onupgradeneeded = () => { const d = rq.result; if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv'); }; rq.onsuccess = () => ok(rq.result); rq.onerror = () => ok(null); rq.onblocked = () => ok(null); } catch (_) { ok(null); } }), 4000, null).then(d => { this.onde = d ? 'IndexedDB' : 'localStorage'; return d; }); return this.db; },
  async get(k) { const d = await this.abrir(); if (d) { const v = await this._prazo(new Promise(ok => { try { const rq = d.transaction('kv', 'readonly').objectStore('kv').get(k); rq.onsuccess = () => ok(rq.result === undefined ? null : rq.result); rq.onerror = () => ok(null); } catch (_) { ok(null); } }), 4000, null); if (v !== null) { _ls.tira('mil_raw_' + k); return v; } }
    // [1.0.3] a reserva do localStorage só sai quando o banco tem a mesma coisa: se ela serviu, volta para o banco (e o put a tira)
    try { const s = _ls.get('mil_raw_' + k), v = s ? JSON.parse(s) : null; if (v !== null && d) await this.put(k, v); return v; } catch (_) { return null; } },
  async put(k, v) { const d = await this.abrir(); let feito = false;
    if (d) feito = await this._prazo(new Promise(ok => { try { const tx = d.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = () => ok(true); tx.onerror = () => ok(false); tx.onabort = () => ok(false); } catch (_) { ok(false); } }), 4000, false);
    if (feito) _ls.tira('mil_raw_' + k); else { try { const s = JSON.stringify(v); if (s.length < 1.2e6) feito = _ls.set('mil_raw_' + k, s); } catch (_) {} }
    return feito; }
};
const _agora = () => (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
const _dataLocal = () => { try { return new Date().toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' }).slice(0, 16); } catch (_) { return new Date().toISOString().slice(0, 16).replace('T', ' '); } };
const _visivel = () => typeof document === 'undefined' || document.visibilityState !== 'hidden';
const _esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const _pct = x => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : (100 * x).toFixed(1).replace('.', ',') + '%';

// ════════ o módulo ════════
class MILENIO {
  constructor() {
    this.versao = MIL_VERSAO;
    this._m = this._carregar();
    this._ev = [];
    this._curvas = {};          // de → [[N, posto, oA, oB, bsd]]
    this._zeta = { estado: 'esperando', zeros: 0, previstos: null, goe: 0, gue: 0, ms: 0 };
    this._salas = { curvas: null, zeta_par: null, zeta_gue: null };   // glass-box de cada montagem
    this._rede = { pedidos: 0, ok: 0, falhas: 0, ultimoErro: null, seguidas: 0, pausaAte: 0, emCurso: false };
    this._custo = { fatias: 0, msTotal: 0, msMax: 0 };
    this._fila = [];            // trabalhos em fatias
    this._injetadas = false;
    if (typeof window !== 'undefined') window.milenio = this;
    this._evento('INÍCIO', 'M.I.L.Ê.N.I.O. ' + MIL_VERSAO + ' acordou · ' + (this._m.sessoes | 0) + 'ª sessão neste aparelho');
    this._esperarMuseu(0);
  }
  _carregar() {
    let m = null; try { m = JSON.parse(_ls.get(MIL_LS) || 'null'); } catch (_) { m = null; }
    if (!m || m.v !== 1) m = { v: 1, sessoes: 0, semente: null, blocos: null, criado: _dataLocal() };
    m.sessoes = (m.sessoes | 0) + 1;
    if (!Number.isFinite(m.semente)) m.semente = (Date.now() ^ Math.floor(Math.random() * 4294967296)) >>> 0;
    if (!Array.isArray(m.blocos) || m.blocos.length !== MIL_BLOCOS) {   // sorteio UMA vez por aparelho, sem repetição
      const R = _rng(m.semente), todos = []; for (let de = MIL_FAIXA[0]; de < MIL_FAIXA[1]; de += MIL_BLOCO) todos.push(de);
      for (let i = todos.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [todos[i], todos[j]] = [todos[j], todos[i]]; }
      m.blocos = todos.slice(0, MIL_BLOCOS).sort((a, b) => a - b);
    }
    _ls.set(MIL_LS, JSON.stringify(m));
    return m;
  }
  _salvar() { _ls.set(MIL_LS, JSON.stringify(this._m)); }
  _evento(tipo, msg) { this._ev.unshift({ quando: _dataLocal(), tipo, msg }); if (this._ev.length > 60) this._ev.length = 60; this._renderSeAberta(); }
  _gateway() { let g = MIL_GW_PADRAO; try { g = localStorage.getItem('PZ_POLY_WORKER') || g; } catch (_) {} return g.replace(/\/+$/, ''); }

  // ── espera o museu existir (o ERATOSTHENES o cria depois de carregar a classe) ──
  _esperarMuseu(k) {
    if (typeof window === 'undefined') return;
    const A = window.alexandria;
    if (A && A._salas instanceof Map && typeof A.montarExterna === 'function') { this._injetar(A); return; }
    if (k > 900) { this._evento('ERRO', 'o museu (window.alexandria) não apareceu em 30 min; a ala não abriu'); return; }
    setTimeout(() => this._esperarMuseu(k + 1), 2000);
  }
  _injetar(A) {
    const LT = ['rel_lt', 'rel_gt'];
    const defs = [];
    const forma = (id, tipo) => () => {   // cache por assinatura da sala (os quantis mudam se a sala for montada de novo)
      const S = A._salas.get(id), sig = S && S.sig, C = this._qcs || (this._qcs = new Map());
      if (!C.has(id + sig)) { C.set(id + sig, new Map()); if (C.size > 6) C.delete(C.keys().next().value); }
      const F = formaDe(tipo, S && S.dados ? S.dados.vistos : null, Math.random, C.get(id + sig)); return { termos: F.termos.map(t => t.tok), consts: F.consts, rels: LT };
    };
    if (!window.milenioSemCurvas) defs.push({ id: 'curvas', nome: 'o posto das curvas (Birch e Swinnerton-Dyer)', A: '10·Σ log(N_p/p) nos primos p < 50', B: '10·Σ log(N_p/p) nos primos 50 ≤ p < 200', V: 'a curva tem posto ≥ 1 (infinitos pontos racionais)', grupo: 'condutor ÷ 20', modo: 'classe', teoria: true, teoriaNome: 'Birch e Swinnerton-Dyer (1965): o produto Π N_p/p nos mesmos primos', milenio: true,
      formas: forma('curvas', 'curvas') });
    if (!window.milenioSemZeta) {
      defs.push({ id: 'zeta_par', nome: 'a rigidez dos zeros (zeta × GOE)', A: '10 × espaçamento entre dois zeros vizinhos (média 10)', B: '10 × o espaçamento seguinte', V: 'zeros da zeta (falso = autovalores de matrizes GOE, β = 1)', grupo: 'bloco de 40 pares', modo: 'classe', teoria: true, teoriaNome: 'Wigner (1957): a suposição de Wigner β = 2 contra β = 1, um espaçamento só', milenio: true,
        formas: forma('zeta_par', 'zeta') });
      defs.push({ id: 'zeta_gue', nome: 'os zeros e as matrizes grandes (zeta × GUE, a pergunta de 2006)', A: '10 × espaçamento entre dois zeros vizinhos (média 10)', B: '10 × o espaçamento seguinte', V: 'zeros da zeta (falso = autovalores de matrizes GUE grandes, β = 2)', grupo: 'bloco de 40 pares', modo: 'classe', aberto: true, milenio: true,
        formas: forma('zeta_gue', 'zeta') });
    }
    for (const d of defs) if (!A._salas.has(d.id)) A._salas.set(d.id, d);
    this._injetadas = true;
    this._evento('MUSEU', defs.length + ' salas novas no museu: ' + defs.map(d => d.id).join(', ') + ' (abrem quando os dados chegarem)');
    this._botao();
    this._restaurar().then(() => { this._agendar(); this._relogio(); });
  }

  // ── o que já foi baixado ou calculado antes ──
  async _restaurar() {
    if (!window.milenioSemCurvas) {
      const C = await _db.get('curvas'); if (C && typeof C === 'object') this._curvas = C;
      const n = Object.keys(this._curvas).length; if (n) { this._evento('CURVAS', n + ' blocos de curvas guardados neste aparelho (' + this._nCurvas() + ' curvas)'); if (n >= MIL_BLOCOS || Array.isArray(this._m.congelados)) this._montarCurvas(); }
    }
    if (!window.milenioSemZeta) {
      const Z = await _db.get('zeta'); if (Z && Z.versao === MIL_ZETA_V && Array.isArray(Z.reais) && Array.isArray(Z.goe) && Array.isArray(Z.gue)) { this._zetaDados = Z; this._zeta = Object.assign(this._zeta, Z.resumo || {}, { estado: 'guardada' }); this._evento('BANCO', 'zeta guardada neste aparelho: não precisa refazer a conta'); this._montarZeta(); }
      else this._evento('BANCO', Z ? 'a zeta guardada é de outra versão (' + Z.versao + '): refaço a conta' : 'nenhuma zeta guardada (banco: ' + _db.onde + '): faço a conta');
    }
  }
  _nCurvas() { let n = 0; for (const k in this._curvas) n += this._curvas[k].length; return n; }

  // ── trabalho em fatias (nunca mais de 8 ms seguidos; só com a aba visível) ──
  _agendar() {
    if (!window.milenioSemZeta && !this._zetaDados) this._fila.push(Object.assign(this._trabalhoZeta(), { nome: 'conta da zeta' }));
  }
  _relogio() {
    const passo = () => {
      try {
        if (_visivel() && this._fila.length) {
          const t0 = _agora(), it = this._fila[0], r = it.next(t0 + MIL_FATIA_MS);
          const dt = _agora() - t0; this._custo.fatias++; this._custo.msTotal += dt; if (dt > this._custo.msMax) { this._custo.msMax = dt; this._custo.onde = (it.nome || '?') + ' (' + this._zeta.estado + ')'; }
          if (r.done) this._fila.shift();
        }
        if (_visivel()) this._redeTalvez();
      } catch (e) { this._evento('ERRO', 'fatia: ' + String((e && e.message) || e).slice(0, 120)); this._fila.shift(); }
      setTimeout(passo, MIL_PAUSA_MS);
    };
    setTimeout(passo, MIL_PAUSA_MS);
  }
  *_trabalhoZeta() {
    const t0 = Date.now(); this._zeta.estado = 'calculando zeros';
    const E = { t: 10, z0: Zrs(10), zs: [] };
    let prazo = yield;
    while (!zerosPasso(E, MIL_T_ZETA, Math.max(1, prazo - _agora()), _agora)) { this._zeta.zeros = E.zs.length; prazo = yield; }
    const reais = espacamentosZeta(E.zs), previstos = +(theta(MIL_T_ZETA) / Math.PI + 1).toFixed(1);
    this._zeta.zeros = E.zs.length; this._zeta.previstos = previstos; this._zeta.estado = 'sorteando matrizes';
    const precisa = reais.length + 2, goe = [], gue = [], R1 = _rng(this._m.semente ^ 0x51), R2 = _rng(this._m.semente ^ 0xA7);
    while (goe.length < precisa || gue.length < precisa) {
      if (goe.length < precisa) goe.push(...espacamentosMatriz(1, MIL_N_MATRIZ, R1));
      if (gue.length < precisa) gue.push(...espacamentosMatriz(2, MIL_N_MATRIZ, R2));
      this._zeta.goe = goe.length; this._zeta.gue = gue.length;
      if (_agora() > prazo) prazo = yield;
    }
    const red = x => +x.toFixed(4);
    this._zeta.ms = Date.now() - t0;
    this._zetaDados = { versao: MIL_ZETA_V, reais: reais.map(red), goe: goe.slice(0, precisa).map(red), gue: gue.slice(0, precisa).map(red), resumo: { zeros: this._zeta.zeros, previstos, goe: precisa, gue: precisa, ms: this._zeta.ms } };
    // [1.0.3] a 1.0.2 punha aqui uma cópia no localStorage. Tirada: são 320 mil letras, e no celular ele está cheio (9,99 de 10 MB em 01/01/2027).
    // Os bancos IndexedDB do hub às vezes voltam vazios depois de uma queda (F-BANCOS-VAZIOS); se acontecer, a conta é refeita, em ~3 min.
    _db.put('zeta', this._zetaDados).then(ok => { if (!ok) this._evento('BANCO', 'a zeta não coube no IndexedDB nem no localStorage'); });
    this._evento('ZETA', E.zs.length + ' zeros até t = ' + MIL_T_ZETA + ' (a fórmula de Riemann–von Mangoldt prevê ' + previstos + ') · ' + precisa + ' espaçamentos de matrizes GOE e GUE · ' + (this._zeta.ms / 1000).toFixed(1) + ' s de relógio em fatias');
    this._zeta.estado = 'conta pronta, montando as salas'; this._montarZeta();
  }
  // [1.0.2] a montagem fura a fila: entra logo depois do trabalho em curso, na frente dos blocos de curvas que esperam a conta
  _naFrente(job, nome) { job.nome = nome; this._fila.splice(Math.min(1, this._fila.length), 0, job); }
  // As montagens são trabalhos da fila (uma etapa pesada por fatia): montarExterna do museu leva 10 a 20 ms em Node por sala.
  _montarZeta() { if (!this._zMont) { this._zMont = true; this._naFrente(this._jobZeta(), 'montagem da zeta'); } }
  *_jobZeta() {
    let prazo = yield;
    try {
      const A = window.alexandria, Z = this._zetaDados; if (!A || !Z) return;
      const sal = (this._m.semente % 1679616).toString(36);
      for (const [id, falsos, teoria] of [['zeta_par', Z.goe, true], ['zeta_gue', Z.gue, false]]) {
        if (!A._salas.has(id)) continue;
        const L = linhasZeta(Z.reais, falsos, teoria, sal); prazo = yield;
        if (!A.montarExterna(id, L, { milenio: MIL_VERSAO })) continue; prazo = yield;
        this._salas[id] = this._resumoSala(A, id, L, teoria ? 'Wigner (1957)' : null);
      }
      this._zeta.estado = 'pronta'; this._renderSeAberta();
    } finally { this._zMont = false; }
  }

  // ── curvas: um bloco por vez, pelo Worker do operador ──
  async _redeTalvez() {
    if (window.milenioSemCurvas || !this._injetadas) return;
    const R = this._rede, agora = Date.now(); if (R.emCurso || agora < R.pausaAte || agora - (R.ult || 0) < MIL_REDE_MS) return;
    if (Array.isArray(this._m.congelados)) return;   // a sala já foi montada com blocos fixos: nada mais a baixar
    const fila = this._naFila || (this._naFila = new Set());   // baixados que ainda esperam a conta: não pedir de novo
    const falta = this._m.blocos.filter(de => !this._curvas[de] && !fila.has(de)); if (!falta.length) return;
    R.emCurso = true; R.ult = agora; R.pedidos++;
    // depois de cada falha, o próximo da lista: um bloco que o Worker não consegue ler não trava os outros (e, se só sobrarem blocos
    // assim, a sala abre com os que vieram, ≥ 12, depois de 3 falhas seguidas)
    const de = falta[R.falhas % falta.length], ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null, tid = setTimeout(() => { try { ctrl && ctrl.abort(); } catch (_) {} }, MIL_TIMEOUT_MS);
    try {
      // [1.0.1] primeiro o bloco pronto no repositório do operador; se faltar, o Worker (que lê do Hugging Face)
      const op = { method: 'GET', mode: 'cors', credentials: 'omit', cache: 'no-store', signal: ctrl ? ctrl.signal : undefined };
      let r = null; try { r = await fetch(MIL_REPO + de + '.json', op); } catch (e) { if (ctrl && ctrl.signal.aborted) throw e; }
      if (!r || !r.ok) r = await fetch(this._gateway() + '/curvas?de=' + de, op);
      if (!r.ok) throw new Error('http ' + r.status + (r.status === 404 ? ' (o Worker ainda não tem a rota /curvas: precisa da v6)' : ''));
      const j = await r.json(); if (!j || !Array.isArray(j.linhas)) throw new Error('resposta sem linhas');
      this._naFila.add(de); this._fila.push(Object.assign(this._trabalhoBloco(de, j.linhas), { nome: 'bloco de curvas ' + de }));
      R.ok++; R.seguidas = 0; R.ultimoErro = null;
    } catch (e) {
      R.falhas++; R.seguidas++; R.ultimoErro = String((e && e.message) || e).slice(0, 120) + ' · ' + _dataLocal();
      if (R.seguidas >= 3) { R.pausaAte = Date.now() + 10 * 60000; this._evento('REDE', '3 falhas seguidas no bloco ' + de + ' (' + R.ultimoErro + '); pausa de 10 min');
        if (!Array.isArray(this._m.congelados) && Object.keys(this._curvas).length >= MIL_MONTA_MIN) this._montarCurvas(); }
    } finally { clearTimeout(tid); R.emCurso = false; }
  }
  *_trabalhoBloco(de, linhas) {
    let prazo = yield; const out = [];
    for (const l of linhas) {
      // l = [N, classe, a1, a2, a3, a4, a6, posto]
      const N = +l[0], posto = +l[7]; if (!Number.isFinite(N) || !Number.isFinite(posto) || N < de || N >= de + MIL_BLOCO) continue;
      const x = numerosCurva(N, l.slice(2, 7)); out.push([N, posto, x.oA, x.oB, +x.bsd.toFixed(4)]);
      if (_agora() > prazo) prazo = yield;
    }
    this._curvas[de] = out; if (this._naFila) this._naFila.delete(de); _db.put('curvas', this._curvas);
    const nb = Object.keys(this._curvas).length;
    this._evento('CURVAS', 'bloco ' + de + '–' + (de + MIL_BLOCO - 1) + ': ' + out.length + ' curvas (' + nb + ' de ' + MIL_BLOCOS + ' blocos)');
    if (nb >= MIL_BLOCOS) this._montarCurvas();
  }
  // A sala é montada UMA vez por aparelho, com os blocos que houver nesse momento (todos os 22, ou ≥ 12 se a rede parou), e esses
  // blocos ficam congelados: montar de novo com mais grupos mudaria quem é visto e quem é guardado, e o que elas já viram poderia
  // virar prova. Blocos que chegarem depois ficam guardados no aparelho e não entram.
  _montarCurvas() { if (!this._cMont) { this._cMont = true; this._naFrente(this._jobCurvas(), 'montagem das curvas'); } }
  *_jobCurvas() {
    let prazo = yield;
    try {
      const A = window.alexandria; if (!A || !A._salas.has('curvas')) return;
      if (!Array.isArray(this._m.congelados)) { this._m.congelados = Object.keys(this._curvas).map(Number).sort((a, b) => a - b); this._m.congeladosEm = _dataLocal(); this._salvar(); this._evento('CURVAS', 'sala montada com ' + this._m.congelados.length + ' blocos; esses ficam fixos neste aparelho'); }
      const L = []; for (const k of this._m.congelados) for (const c of (this._curvas[k] || [])) L.push(linhaCurva({ N: c[0], r: c[1], oA: c[2], oB: c[3], bsd: c[4] }));
      if (L.length < 60) return;
      // a regra humana escolhe o corte SÓ nas vistas; quem é visto é a divisão do próprio museu, calculada aqui com o mesmo hash
      let vis = divisaoMuseu('curvas', L.map(r => r.g)); prazo = yield;
      let corte = melhorCorte(L.filter(r => vis(r.g)).map(r => r.bsd), L.filter(r => vis(r.g)).map(r => r.v)); prazo = yield;
      const linhas = () => L.map(r => { const o = { a: r.a, b: r.b, v: r.v, g: r.g }; if (corte) o.t = corte.s * (r.bsd - corte.c) > 0; return o; });
      if (!A.montarExterna('curvas', linhas(), { milenio: MIL_VERSAO })) return; prazo = yield;
      // confere: a divisão que o museu fez é a que o corte usou? (se o museu mudar a regra, monta de novo com a dele)
      const S = A._salas.get('curvas'), mapa = S && S._mapaDiv; let difere = 0;
      if (mapa) for (const [g, v] of mapa) if (v !== vis(g)) difere++;
      this._divisao = { confere: mapa ? difere === 0 : null, gruposDiferentes: difere };
      if (difere) {
        this._evento('ERRO', 'a divisão do museu mudou (' + difere + ' grupos diferentes); monto de novo com a dele');
        vis = g => mapa.has(String(g)) ? mapa.get(String(g)) === true : false; prazo = yield;
        corte = melhorCorte(L.filter(r => vis(r.g)).map(r => r.bsd), L.filter(r => vis(r.g)).map(r => r.v)); prazo = yield;
        A.montarExterna('curvas', linhas(), { milenio: MIL_VERSAO }); prazo = yield;
      }
      this._corteBSD = corte;
      this._salas.curvas = this._resumoSala(A, 'curvas', L, 'Birch e Swinnerton-Dyer (1965)');
      this._renderSeAberta();
    } finally { this._cMont = false; }
  }
  /** glass-box da montagem: linhas, vistos/guardados e o acerto da regra humana nos GUARDADOS (o que o Hardy terá de bater) */
  _resumoSala(A, id, L, nomeTeoria) {
    const S = A._salas.get(id); if (!S || !S.dados) return null;
    const G = S.dados.guardados, out = { linhas: S.dados.n, vistos: S.dados.vistos.length, guardados: G.length, quando: _dataLocal(), referencia: S.ref || null };
    if (nomeTeoria) {
      let tp = 0, p = 0, tn = 0, q = 0; for (const r of G) { const t = r[4]; if (t === null || t === undefined) continue; if (r[2]) { p++; if (t) tp++; } else { q++; if (!t) tn++; } }
      out.teoria = { nome: nomeTeoria, H: p && q ? (tp / p + tn / q) / 2 : null };
    }
    let pv = 0; for (const r of S.dados.vistos) pv += r[2]; out.fracVerdadeVistos = S.dados.vistos.length ? pv / S.dados.vistos.length : null;
    return out;
  }

  // ════════ janela ════════
  _botao() {
    if (typeof document === 'undefined') return;
    let k = 0;
    const tenta = () => {
      if (document.getElementById('milBotao')) return;
      const ref = document.getElementById('alxDiario');
      if (!ref) { if (++k < 600) setTimeout(tenta, 2000); return; }
      const b = document.createElement('button'); b.id = 'milBotao'; b.textContent = '🏆 Milênio'; b.style.cssText = 'font-size:0.8em;padding:4px 8px;margin-left:4px;';
      b.onclick = () => this.abrir(); ref.insertAdjacentElement('afterend', b);
    };
    tenta();
  }
  abrir() {
    if (typeof document === 'undefined') return;
    let w = document.getElementById('milJanela');
    if (!w) {
      w = document.createElement('div'); w.id = 'milJanela';
      w.style.cssText = 'position:fixed;inset:4% 3%;z-index:99999;background:#0e0b16;color:#e6dcff;border:2px solid #f0c04a;border-radius:8px;font-family:"Courier New",monospace;font-size:13px;line-height:1.45;display:flex;flex-direction:column;';
      w.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-bottom:1px solid #5a4a80;gap:6px;flex-wrap:wrap;"><b>🏆 M.I.L.Ê.N.I.O. · a ala dos problemas do milênio</b><span><button id="milCopiar" style="padding:4px 8px;">Copiar relatório</button> <button id="milFechar" style="padding:4px 8px;">Fechar</button></span></div>' +
        '<div id="milCorpo" style="overflow-y:auto;padding:8px 10px;flex:1;"></div><textarea id="milTexto" readonly style="display:none;height:30%;margin:6px;background:#120d1c;color:#dcccff;border:1px solid #5a4a80;font-size:12px;"></textarea>';
      document.body.appendChild(w);
      w.querySelector('#milFechar').onclick = () => { w.style.display = 'none'; };
      w.querySelector('#milCopiar').onclick = () => { const t = this.relatorio(), ta = w.querySelector('#milTexto'); ta.value = t; ta.style.display = 'block'; try { navigator.clipboard && navigator.clipboard.writeText(t).catch(() => {}); } catch (_) {} };
    }
    w.style.display = 'flex'; this._render();
  }
  _renderSeAberta() { try { const w = typeof document !== 'undefined' && document.getElementById('milJanela'); if (w && w.style.display !== 'none') this._render(); } catch (_) {} }
  _render() {
    const w = typeof document !== 'undefined' && document.getElementById('milJanela'); if (!w) return;
    const st = this.getStats(), linha = s => '<div style="margin:2px 0;">' + s + '</div>';
    let h = '<div style="color:#bba;margin-bottom:6px;">Cada sala mostra 2 números (oA, oB) e esconde a resposta (oV). O Hardy julga as leis delas no que ninguém viu. Numa sala com regra humana, ele só aprova (e só paga) a lei que acerta MAIS que a regra, com folga (z ≥ 3); a que só vence o acaso fica ABAIXO_DA_TEORIA.</div>';
    for (const s of st.salas) {
      h += '<div style="border:1px solid #3a2f55;border-radius:6px;padding:6px 8px;margin:6px 0;">';
      h += linha('<b style="color:#f0c04a;">' + _esc(s.nome) + '</b>' + (s.aberta ? ' <span style="color:#ffe08a;">· aberta agora no museu</span>' : '') + (s.eras ? ' · ' + s.eras + ' era(s)' : ''));
      h += linha('oA = ' + _esc(s.A) + ' · oB = ' + _esc(s.B) + ' → oV = ' + _esc(s.V));
      if (!s.montagem) h += linha('<span style="color:#c99;">ainda sem dados: ' + _esc(s.falta) + '</span>');
      else {
        h += linha(s.montagem.linhas + ' linhas (' + s.montagem.vistos + ' vistas · ' + s.montagem.guardados + ' guardadas) · montada ' + s.montagem.quando);
        if (s.montagem.teoria) h += linha('regra humana — ' + _esc(s.teoriaNome || s.montagem.teoria.nome) + ': <b>' + _pct(s.montagem.teoria.H) + '</b> nos guardados');
        else h += linha('sem regra humana: uma lei aprovada aqui redescobre a correção de 2006 (em alturas baixas os zeros são mais rígidos que as matrizes grandes)');
        if (s.montagem.referencia) h += linha('referência do museu (um corte só): ' + _esc(s.montagem.referencia.lei) + ' ' + _pct(s.montagem.referencia.E) + ' / ' + _pct(s.montagem.referencia.H));
      }
      h += linha('melhor lei delas: ' + (s.melhor ? '<b>' + _esc(s.melhor.status) + '</b> ' + _esc(s.melhor.lei) + ' ' + _pct(s.melhor.E) + ' / ' + _pct(s.melhor.H) + (s.venceu === true ? ' <b style="color:#7f7;">· venceu a regra humana</b>' : s.venceu === false ? ' · ainda não venceu a regra humana' : '') : 'nenhuma julgada ainda'));
      h += '</div>';
    }
    h += '<div style="margin-top:8px;color:#bba;">' + _esc(st.fontes.curvas) + '<br>' + _esc(st.fontes.zeta) + '<br>custo: ' + st.custo.fatias + ' fatias, ' + st.custo.msTotal + ' ms no total, maior fatia ' + st.custo.msMax + ' ms' + (st.custo.onde ? ' em: ' + _esc(st.custo.onde) : '') + ' · nada roda por quadro</div>';
    h += '<div style="margin-top:6px;color:#999;max-height:160px;overflow-y:auto;">' + this._ev.slice(0, 14).map(e => '<div>' + _esc(e.quando + ' [' + e.tipo + '] ' + e.msg) + '</div>').join('') + '</div>';
    w.querySelector('#milCorpo').innerHTML = h;
  }

  // ════════ glass-box ════════
  getStats() {
    const A = typeof window !== 'undefined' ? window.alexandria : null;
    const J = (typeof window !== 'undefined' && window.ramanujan && typeof window.ramanujan.melhoresPorSala === 'function') ? (() => { try { return window.ramanujan.melhoresPorSala() || {}; } catch (_) { return {}; } })() : {};
    const aberta = A && typeof A.salaAtual === 'function' ? (A.salaAtual() || {}).id : null, eras = (A && A._m && A._m.eras) || {};
    const salas = ['curvas', 'zeta_par', 'zeta_gue'].filter(id => A && A._salas && A._salas.has(id)).map(id => {
      const d = A._salas.get(id), mont = this._salas[id], mel = J[id] || null;
      // numa sala com regra humana, o Hardy (R.A.M.A.N.U.J.A.N. 1.7.1) só dá SALA_COMPROVADA se a lei acertar MAIS que a regra nos guardados,
      // com z ≥ 3 por grupo; senão ABAIXO_DA_TEORIA (não paga). Então "venceu" é o próprio veredito dele, sem régua nova aqui.
      let venceu = null; if (mel && d.teoria) venceu = mel.status === 'SALA_COMPROVADA';
      return { id, nome: d.nome, A: d.A, B: d.B, V: d.V, teoriaNome: d.teoriaNome || null, aberta: aberta === id, eras: eras[id] | 0, montagem: mont, melhor: mel, venceu,
        falta: id === 'curvas' ? (Object.keys(this._curvas).length + ' de ' + MIL_BLOCOS + ' blocos baixados (a sala abre com os ' + MIL_BLOCOS + ')') : this._zeta.estado };
    });
    const R = this._rede;
    return { modulo: 'MILENIO', versao: MIL_VERSAO, salas, corteBSD: this._corteBSD || null, divisao: this._divisao || null,
      fontes: { curvas: 'curvas: ' + Object.keys(this._curvas).length + '/' + MIL_BLOCOS + ' blocos, ' + this._nCurvas() + ' curvas · pedidos ' + R.pedidos + ' (ok ' + R.ok + ', falhas ' + R.falhas + ')' + (R.ultimoErro ? ' · último erro: ' + R.ultimoErro : '') + ' · blocos do repositório, reserva: Worker ' + this._gateway() + ' · banco ' + _db.onde,
        zeta: 'zeta: ' + this._zeta.estado + ' · ' + this._zeta.zeros + ' zeros' + (this._zeta.previstos ? ' (previstos ' + this._zeta.previstos + ')' : '') + ' · GOE ' + this._zeta.goe + ' · GUE ' + this._zeta.gue + ' espaçamentos' + (this._zeta.ms ? ' · ' + (this._zeta.ms / 1000).toFixed(1) + ' s' : '') },
      blocos: this._m.blocos, custo: { fatias: this._custo.fatias, msTotal: Math.round(this._custo.msTotal), msMax: +this._custo.msMax.toFixed(1), onde: this._custo.onde || null }, eventos: this._ev.slice(0, 10) };
  }
  relatorio() {
    const st = this.getStats(), L = [];
    L.push('# M.I.L.Ê.N.I.O. ' + MIL_VERSAO + ' — relatório (' + _dataLocal() + ')', '');
    for (const s of st.salas) {
      L.push('## ' + s.id + ' — ' + s.nome, '- oA = ' + s.A + ' · oB = ' + s.B + ' → oV = ' + s.V);
      if (s.montagem) { L.push('- linhas ' + s.montagem.linhas + ' (vistas ' + s.montagem.vistos + ', guardadas ' + s.montagem.guardados + '), montada ' + s.montagem.quando + ', fração verdadeira nas vistas ' + _pct(s.montagem.fracVerdadeVistos));
        if (s.montagem.teoria) L.push('- regra humana (' + s.montagem.teoria.nome + '): ' + _pct(s.montagem.teoria.H) + ' nos guardados');
        if (s.montagem.referencia) L.push('- referência do museu: ' + s.montagem.referencia.lei + ' ' + _pct(s.montagem.referencia.E) + ' / ' + _pct(s.montagem.referencia.H)); }
      else L.push('- sem dados: ' + s.falta);
      L.push('- melhor lei delas: ' + (s.melhor ? s.melhor.status + ' `' + s.melhor.lei + '` ' + _pct(s.melhor.E) + ' / ' + _pct(s.melhor.H) + (s.venceu === true ? ' · VENCEU a regra humana' : s.venceu === false ? ' · não venceu' : '') : 'nenhuma'), '- eras no museu: ' + s.eras + (s.aberta ? ' (aberta agora)' : ''), '');
    }
    if (st.corteBSD) L.push('Corte da regra de 1965 escolhido nas vistas: Σ log(N_p/p) ' + (st.corteBSD.s > 0 ? '>' : '<') + ' ' + st.corteBSD.c.toFixed(3) + ' (acerto nas vistas ' + _pct(st.corteBSD.E) + ')', '');
    L.push('- ' + st.fontes.curvas, '- ' + st.fontes.zeta, '- blocos sorteados neste aparelho: ' + st.blocos.join(', '), '- custo: ' + st.custo.fatias + ' fatias, ' + st.custo.msTotal + ' ms, maior ' + st.custo.msMax + ' ms' + (st.custo.onde ? ' em: ' + st.custo.onde : ''), '', '## Eventos', '');
    for (const e of this._ev.slice(0, 30)) L.push('- ' + e.quando + ' [' + e.tipo + '] ' + e.msg);
    return L.join('\n');
  }
}
// número → símbolos da língua delas (o mesmo jeito do museu): 24 = (4 × 6), 37 = ((4 × 9) + 1)
function _numKeysMil(n) {
  n = Math.round(n);
  if (n < 0) return ['paren_l', 'op_minus', ..._numKeysMil(-n), 'paren_r'];
  if (n <= 9) return ['num_' + n];
  for (let d = 9; d >= 2; d--) if (n % d === 0 && n / d > 1) return ['paren_l', 'num_' + d, 'op_times', ..._numKeysMil(n / d), 'paren_r'];
  const r = n % 9; return ['paren_l', ..._numKeysMil(n - r), 'op_plus', 'num_' + r, 'paren_r'];
}

if (typeof window !== 'undefined' && typeof document !== 'undefined' && window.milenioOff !== true && !window.milenio) {
  try { new MILENIO(); } catch (e) { try { console.warn('[MILÊNIO] não iniciou:', e); } catch (_) {} }
}
export { MILENIO };
