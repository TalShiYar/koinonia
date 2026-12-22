// ============================================================================
// capacidades.js — pergunta 5: até onde vai o jeito Nunc de pensar? · v1.0 (2026-12-22)
//
// Uma escada, do mais perto ao mais longe: ruído, leis nunca vistas, intruso, restaurar, ordenar dados reais, causa e efeito.
// Nos quatro primeiros degraus competem dois Nuncs:
//   'hoje'   — o de nuncs.js: um único par que contradiz a lei já a derruba.
//   'perdoa' — o mesmo raciocínio com exceções: para cada situação, conta quantas vezes a célula acendeu, e descobre junto
//              a lei e a taxa de erro das fotos. O ruído também troca a SITUAÇÃO que ele acha que viu (8 vizinhas e a própria
//              célula podem estar erradas), então ele desfaz essa mistura antes de decidir a lei.
// Nos dois últimos os dados não são fotos de células; a ideia (ligar estados pela relação, notar o que não cabe ao contrário)
// é refeita com outra máquina, e isso é dito na página.
// ============================================================================
import { sorteio, pop32, lerRegra, nomeRegra } from './atemporal.js';
import { LADO, classes, aplicar, pensarTudo, provar, ligacoes, relogioDe, concordancia, acertoReal, criarMundo, fazerLugar, embaralhar, umPasso } from './nuncs.js';

const TOT = LADO * 32, LIM = 12;   // LIM: quanto uma ligação tem de ser mais provável que o acaso (em nats) para valer
export function sujar(a, p, rnd) { if (!p) return a.slice(); const o = a.slice(); for (let y = 0; y < LADO; y++) for (let x = 0; x < 32; x++) if (rnd() < p) o[y] ^= 1 << x; return o; }

// ---------------------------------------------------------------- o Nunc que perdoa
const PS = [0.0002, 0.001, 0.003, 0.006, 0.01, 0.015, 0.02, 0.03, 0.04, 0.05, 0.065, 0.08, 0.1, 0.125, 0.15, 0.2, 0.25];
/** Chance de VER a situação k quando a verdadeira é v, se cada célula da foto está errada com chance p. */
const misturas = new Map();
function mistura(p) {
    if (misturas.has(p)) return misturas.get(p);
    const bin = (n, q) => { let v = [1]; for (let i = 0; i < n; i++) { const w = new Array(v.length + 1).fill(0); v.forEach((x, j) => { w[j] += x * (1 - q); w[j + 1] += x * q; }); v = w; } return v; };
    const viz = []; for (let v = 0; v < 9; v++) { const a = bin(v, 1 - p), b = bin(8 - v, p), o = new Array(9).fill(0); a.forEach((x, i) => b.forEach((y, j) => { o[i + j] += x * y; })); viz.push(o); }
    const F = []; for (let v = 0; v < 18; v++) F.push(Float64Array.from({ length: 18 }, (_, k) => viz[v % 9][k % 9] * ((v < 9) === (k < 9) ? 1 - p : p)));
    misturas.set(p, F); return F;
}
/** Conta, para todo par (i, j) do saco, quantas células de i estavam em cada situação e quantas dessas acenderam em j. */
function contarPares(fotos, cl = fotos.map(classes)) {
    const n = fotos.length, tot = new Int32Array(n * 18), on = new Int32Array(n * n * 18), cheia = fotos.map(f => { let s = 0; for (let y = 0; y < LADO; y++) s += pop32(f[y]); return s; });
    for (let i = 0; i < n; i++) for (let k = 0; k < 18; k++) { const o = k * LADO; let s = 0; for (let y = 0; y < LADO; y++) s += pop32(cl[i][o + y]); tot[i * 18 + k] = s; if (s) for (let j = 0; j < n; j++) if (j !== i) { let v = 0; const f = fotos[j]; for (let y = 0; y < LADO; y++) v += pop32(cl[i][o + y] & f[y]); on[(i * n + j) * 18 + k] = v; } }
    return { n, tot, on, cheia };
}
const lim = x => Math.min(1 - 1e-6, Math.max(1e-6, x)), llBin = (n, s, q) => s * Math.log(q) + (n - s) * Math.log(1 - q);
/** Das contagens somadas, a lei e a taxa de erro que melhor as explicam. */
function ajustar(N, S) {
    const soma = N.reduce((a, b) => a + b, 0); if (!soma) return null; let melhor = null;
    for (const p of PS) {
        const F = mistura(p); let pi = Float64Array.from(N, x => (x + 0.01) / (soma + 0.18));   // situações verdadeiras, desfazendo a mistura
        const ve = q => { const o = new Float64Array(18); for (let v = 0; v < 18; v++) for (let k = 0; k < 18; k++) o[k] += q[v] * F[v][k]; return o; };
        for (let it = 0; it < 40; it++) { const o = ve(pi), q = new Float64Array(18); for (let v = 0; v < 18; v++) { let s = 0; for (let k = 0; k < 18; k++) if (N[k]) s += F[v][k] * N[k] / soma / o[k]; q[v] = pi[v] * s; } pi = q; }
        const o = ve(pi), Q = []; for (let k = 0; k < 18; k++) Q.push(Float64Array.from({ length: 18 }, (_, v) => o[k] > 0 ? F[v][k] * pi[v] / o[k] : 0));
        const T = Float64Array.from({ length: 18 }, (_, k) => N[k] && S[k] / N[k] > 0.5 ? 1 : 0), m = new Float64Array(18); for (let k = 0; k < 18; k++) for (let v = 0; v < 18; v++) m[k] += Q[k][v] * T[v];
        const custo = (v, d) => { let L = 0; for (let k = 0; k < 18; k++) if (N[k]) L += llBin(N[k], S[k], lim((1 - 2 * p) * (m[k] + (v < 0 ? 0 : d * Q[k][v])) + p)); return L; };
        let L = custo(-1, 0); for (let volta = 0; volta < 40; volta++) { let bv = -1, bL = L + 1e-9; for (let v = 0; v < 18; v++) { const c = custo(v, T[v] ? -1 : 1); if (c > bL) { bL = c; bv = v; } } if (bv < 0) break; const d = T[bv] ? -1 : 1; for (let k = 0; k < 18; k++) m[k] += d * Q[k][bv]; T[bv] += d; L = bL; }
        if (!melhor || L > melhor.L) { let tab = 0, conh = 0; for (let v = 0; v < 18; v++) { if (T[v]) tab |= 1 << v; if (L - custo(v, T[v] ? -1 : 1) >= 4) conh |= 1 << v; } melhor = { L, p, tab: tab & conh, conh, q: Float64Array.from(m, x => lim((1 - 2 * p) * x + p)) }; }
    }
    return melhor;
}
/** Quanto a lei explica a foto j a partir da i, acima de "acendeu ao acaso com a mesma quantidade de células". */
function pontuar(C, lei) {
    const { n, tot, on, cheia } = C, P = new Float64Array(n * n).fill(-Infinity), a = Float64Array.from(lei.q, Math.log), b = Float64Array.from(lei.q, x => Math.log(1 - x));
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { const r = lim(cheia[j] / TOT); let L = -llBin(TOT, cheia[j], r); for (let k = 0; k < 18; k++) { const N = tot[i * 18 + k], s = on[(i * n + j) * 18 + k]; if (N) L += s * a[k] + (N - s) * b[k]; } P[i * n + j] = L; }
    return P;
}
/** Cada foto tem no máximo uma seguinte e uma anterior; as ligações mais fortes escolhem primeiro; nada de roda. */
function ligar(P, n, piso = LIM) {
    const c = []; for (let k = 0; k < n * n; k++) if (P[k] > piso) c.push(k); c.sort((x, y) => P[y] - P[x]); const dep = new Int32Array(n).fill(-1), ant = new Int32Array(n).fill(-1), L = []; let soma = 0;
    for (const k of c) { const i = Math.floor(k / n), j = k % n; if (dep[i] >= 0 || ant[j] >= 0) continue; let z = j; while (dep[z] >= 0) z = dep[z]; if (z === i) continue; dep[i] = j; ant[j] = i; L.push([i, j]); soma += P[k]; }
    return { L, dep, ant, soma };
}
const somar = (C, L) => { const N = new Float64Array(18), S = new Float64Array(18); for (const [i, j] of L) for (let k = 0; k < 18; k++) { N[k] += C.tot[i * 18 + k]; S[k] += C.on[(i * C.n + j) * 18 + k]; } return [N, S]; };
/** Um saco de fotos com erros → { lei, ligs, dep, ant, P, C } ou lei null. */
export function pensarPerdoando(fotos) {
    const C = contarPares(fotos), n = C.n, G = new Float64Array(n * n).fill(-Infinity);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { const r = lim(C.cheia[j] / TOT); let g = 0; for (let k = 0; k < 18; k++) { const N = C.tot[i * 18 + k], s = C.on[(i * n + j) * 18 + k]; if (N) g += llBin(N, s, lim(s / N)) - llBin(N, s, r); } G[i * n + j] = g / -llBin(TOT, C.cheia[j], r); }
    const { L: base } = ligar(G, n, 0.02); let melhor = null; if (!base.length) return { lei: null, C };
    for (const quantos of [3, 8, n]) for (const vira of [false, true]) {
        let L = base.slice(0, quantos); if (vira) L = L.map(([i, j]) => [j, i]); let r = null, antes = '';
        for (let it = 0; it < 8; it++) { const lei = ajustar(...somar(C, L)); if (!lei) break; const P = pontuar(C, lei), l = ligar(P, n); if (!r || l.soma > r.soma) r = { lei, P, ...l }; const ch = l.L.map(x => x.join()).sort().join(' '); if (!l.L.length || ch === antes) break; antes = ch; L = l.L; }
        if (r && (!melhor || r.soma > melhor.soma)) melhor = r;
    }
    if (!melhor || melhor.L.length < 3) return { lei: null, C };
    return { lei: { ordem: 1, tab: melhor.lei.tab, conh: melhor.lei.conh, q: melhor.lei.q, p: melhor.lei.p }, ligs: melhor.L, dep: melhor.dep, ant: melhor.ant, P: melhor.P, C };
}
export function provarPerdoando(lei, fotos) { const C = contarPares(fotos), l = ligar(pontuar(C, lei), C.n); return { liga: l.L.length, vale: l.L.length >= (C.n - 1) / 2 }; }
const filasDe = (dep, ant) => { const f = []; for (let i = 0; i < dep.length; i++) if (ant[i] < 0) { const g = []; for (let k = i; k >= 0; k = dep[k]) g.push(k); f.push(g); } return f; };
/** Ordem recuperada do saco INTEIRO: +1 = toda a fila certa; pares que o Nunc não soube ligar contam 0. */
export const ordemInteira = (filas, de, anel) => { const c = concordancia(filas, de, anel), n = de.length; return c.tau * c.pares / (n * (n - 1) / 2); };

export const NUNCS5 = ['hoje', 'perdoa'];
/** Os dois Nuncs com a mesma cara: saco → { lei, filas, solta(i) } */
function pensa(quem, fotos, rnd) {
    if (quem === 'hoje') { const r = pensarTudo(fotos, { rnd }); if (!r.lei) return { lei: null }; const l = ligacoes(r.lei, fotos), rl = relogioDe(r.lei, fotos), g = new Set(l.flat()); return { lei: r.lei, filas: rl.filas, anel: rl.anel, solta: i => !g.has(i) }; }
    const r = pensarPerdoando(fotos); if (!r.lei) return { lei: null }; return { lei: r.lei, filas: filasDe(r.dep, r.ant), solta: i => r.dep[i] < 0 && r.ant[i] < 0, ...r };
}
const provaDe = (quem, lei, fotos) => quem === 'hoje' ? provar(lei, fotos).vale : provarPerdoando(lei, fotos).vale;
const lugar = (mundo, rnd, p) => { const h = fazerLugar(mundo, rnd); if (!h) return null; const s = embaralhar(h, rnd); return { de: s.de, limpas: s.fotos, fotos: s.fotos.map(f => sujar(f, p, rnd)) }; };

// ---------------------------------------------------------------- degrau 1: ruído
export const RUIDOS = [0, 0.1, 1, 5, 10, 20];
export function* degrauRuido({ lugares = 12, semente = 51, ruidos = RUIDOS } = {}) {
    const rnd = sorteio(semente), G = []; for (const tipo of ['ordem', 'controle']) for (const ruido of ruidos) for (const quem of NUNCS5) if (tipo === 'ordem' || ruido === 0 || ruido === 5) G.push({ tipo, ruido, quem, n: 0, provadas: 0, certas: 0, acerto: 0, ordem: 0, p: [] });
    for (let q = 0; q < lugares; q++) for (const tipo of ['ordem', 'controle']) {
        const mundo = criarMundo(tipo, Math.floor(rnd() * 2 ** 32)), sX = Math.floor(rnd() * 2 ** 32);
        for (const g of G) if (g.tipo === tipo) {
            const r = sorteio(sX), a = lugar(mundo, r, g.ruido / 100), b = lugar(mundo, r, g.ruido / 100), v = pensa(g.quem, a.fotos, r); g.n++;
            if (v.lei && provaDe(g.quem, v.lei, b.fotos)) { g.provadas++; if (tipo === 'ordem') { const ac = acertoReal(v.lei, mundo, r); g.acerto += ac; if (ac >= 0.995) g.certas++; g.ordem += ordemInteira(v.filas, a.de, v.anel); if (v.lei.p != null) g.p.push(v.lei.p); } }
            yield { degrau: 'ruído', feito: q, de: lugares };
        }
    }
    return G;
}

// ---------------------------------------------------------------- degrau 2: leis que ninguém escolheu, e leis de outra família
/** Vizinhança de 4 lados: esta lei NÃO cabe na linguagem dos Nuncs (eles só contam as 8 em volta). */
function passo4(a, tab) { const o = new Uint32Array(LADO); for (let y = 0; y < LADO; y++) { const m = a[y], v = [a[(y + 31) & 31], a[(y + 1) & 31], (m << 1) | (m >>> 31), (m >>> 1) | (m << 31)]; let s = 0; for (let x = 0; x < 32; x++) { let c = 0; for (const u of v) c += (u >>> x) & 1; if ((tab >> (c + 5 * ((m >>> x) & 1))) & 1) s |= 1 << x; } o[y] = s; } return o; }
function lugar4(tab, rnd, N = LADO) { for (let k = 0; k < 20; k++) { let a = sujar(new Uint32Array(LADO), 0.2 + 0.3 * rnd(), rnd); const L = []; for (let t = 0; t < 4 + N; t++) { if (t >= 4) L.push(a); a = passo4(a, tab); } if (new Set(L.map(x => x.join())).size === N) return L; } return null; }
export function* degrauLeis({ lugares = 12, semente = 52 } = {}) {
    const rnd = sorteio(semente), G = []; for (const familia of ['mesma', 'outra']) for (const quem of NUNCS5) G.push({ familia, quem, n: 0, provadas: 0, certas: 0, ordem: 0 });
    for (let q = 0; q < lugares; q++) {
        const sorteiaLei = () => { for (;;) { try { return criarMundo('ordem', Math.floor(rnd() * 2 ** 32), nomeRegra(Math.floor(rnd() * 512) & ~1, Math.floor(rnd() * 512))); } catch (_) { } } }; let mundo = sorteiaLei();
        let tab = 0, L4 = null, M4 = null; while (!L4 || !M4) { tab = Math.floor(rnd() * 1024) & ~1; L4 = lugar4(tab, rnd); M4 = L4 && lugar4(tab, rnd); }
        let a = null, b = null; for (;;) { a = lugar(mundo, rnd, 0); b = a && lugar(mundo, rnd, 0); if (b) break; mundo = sorteiaLei(); }   // há leis que rendem um lugar e não o segundo: sorteia outra
        const a4 = embaralhar(L4, rnd), b4 = embaralhar(M4, rnd);
        for (const g of G) { const x = g.familia === 'mesma' ? a : a4, y = g.familia === 'mesma' ? b : b4, v = pensa(g.quem, x.fotos, rnd); g.n++; if (v.lei && provaDe(g.quem, v.lei, y.fotos)) { g.provadas++; g.ordem += ordemInteira(v.filas, x.de, v.anel); if (g.familia === 'mesma' && acertoReal(v.lei, mundo, rnd) >= 0.995) g.certas++; } yield { degrau: 'leis nunca vistas', feito: q, de: lugares }; }
    }
    return G;
}

// ---------------------------------------------------------------- degrau 3: achar o intruso
/** Maior concentração de erros num quadrado de 12×12 (em desvios do que é normal neste saco), entre a foto j e o que a lei prevê a partir da i. */
function manchas(lei, cl, fotos, L) {
    const R = L.map(([i, j]) => { const { pred, nao } = aplicar(lei, cl[i]), e = new Uint32Array(LADO); let s = 0; for (let y = 0; y < LADO; y++) { e[y] = (pred[y] ^ fotos[j][y]) & ~nao[y]; s += pop32(e[y]); } return { i, j, e, s }; });
    for (const r of R) { let mx = 0; for (let x = 0; x < 32; x++) { const jan = x <= 20 ? (0xFFF << x) >>> 0 : ((0xFFF << x) | (0xFFF >>> (32 - x))) >>> 0, lin = Array.from(r.e, v => pop32(v & jan)); let v = 0; for (let y = 0; y < 12; y++) v += lin[y]; for (let y = 0; y < 32; y++) { if (v > mx) mx = v; v += lin[(y + 12) & 31] - lin[y]; } } r.mx = mx; }
    // o normal é o que este próprio saco mostra: a mediana das ligações e o quanto elas variam
    const med = v => v.slice().sort((a, b) => a - b)[v.length >> 1], m = med(R.map(r => r.mx)), d = Math.max(2, 1.48 * med(R.map(r => Math.abs(r.mx - m)))); for (const r of R) r.z = (r.mx - m) / d;
    return R;
}
/** Suspeitas: fotos sem parente nenhum; e, para quem perdoa, fotos que não encaixam num mesmo canto nem com a de antes nem com a de depois. */
function suspeitas(quem, v, fotos) {
    const so = fotos.map((_, i) => i).filter(i => v.solta(i)); if (quem === 'hoje') return so;
    const R = manchas(v.lei, fotos.map(classes), fotos, v.ligs), chega = new Map(R.map(r => [r.j, r.z])), sai = new Map(R.map(r => [r.i, r.z]));
    for (let i = 0; i < fotos.length; i++) if (chega.has(i) && sai.has(i) && Math.min(chega.get(i), sai.get(i)) > 5) so.push(i); return so;
}
export function* degrauIntruso({ sacos = 20, semente = 53, ruidos = [0, 1, 5] } = {}) {
    const rnd = sorteio(semente), G = []; for (const tipo of ['estranha', 'remendo']) for (const ruido of ruidos) for (const quem of NUNCS5) G.push({ tipo, ruido, quem, com: 0, achou: 0, sem: 0, alarme: 0 });
    for (let q = 0; q < sacos; q++) {
        const mundo = criarMundo('ordem', Math.floor(rnd() * 2 ** 32)), sX = Math.floor(rnd() * 2 ** 32), tem = q % 2 === 0;
        for (const g of G) {
            const r = sorteio(sX), L = fazerLugar(mundo, r).map(f => f.slice()), fora = fazerLugar(mundo, r)[10]; let alvo = -1;
            if (tem) { if (g.tipo === 'estranha') { alvo = L.length; L.push(fora); } else { alvo = 8 + Math.floor(r() * 16); const x0 = Math.floor(r() * 32), y0 = Math.floor(r() * 32); let m = 0; for (let x = 0; x < 12; x++) m |= 1 << ((x0 + x) & 31); for (let y = 0; y < 12; y++) { const Y = (y0 + y) & 31; L[alvo][Y] = (L[alvo][Y] & ~m) | (fora[Y] & m); } } }
            const s = embaralhar(L, r), fotos = s.fotos.map(f => sujar(f, g.ruido / 100, r)), v = pensa(g.quem, fotos, r), so = v.lei ? suspeitas(g.quem, v, fotos) : [];
            if (tem) { g.com++; if (so.length === 1 && s.de[so[0]] === alvo) g.achou++; } else { g.sem++; if (so.length) g.alarme++; }
            yield { degrau: 'intruso', feito: q, de: sacos };
        }
    }
    return G;
}

// ---------------------------------------------------------------- degrau 4: restaurar um pedaço apagado
/** Um quadrado de 12×12 apagado numa foto. O Nunc sabe ONDE falta, não o quê. */
export function* degrauRestaurar({ sacos = 12, semente = 54, ruidos = [0, 1, 5], q0 = 12 } = {}) {
    const rnd = sorteio(semente), G = []; for (const ruido of ruidos) for (const quem of NUNCS5) G.push({ ruido, quem, n: 0, tentou: 0, celulas: 0, erros: 0, errosChute: 0 });
    for (let q = 0; q < sacos; q++) {
        const mundo = criarMundo('ordem', Math.floor(rnd() * 2 ** 32)), sX = Math.floor(rnd() * 2 ** 32);
        for (const g of G) {
            const r = sorteio(sX), a = lugar(mundo, r, g.ruido / 100), alvo = a.de.indexOf(8 + Math.floor(r() * 16)), x0 = Math.floor(r() * 32), y0 = Math.floor(r() * 32), falta = new Uint32Array(LADO); for (let y = 0; y < q0; y++) for (let x = 0; x < q0; x++) falta[(y0 + y) & 31] |= 1 << ((x0 + x) & 31);
            const rasgada = a.fotos[alvo].map((v, y) => v & ~falta[y]), outras = a.fotos.filter((_, i) => i !== alvo), v = pensa(g.quem, outras, r); g.n++; let livres = 0; for (let y = 0; y < LADO; y++) livres += pop32(rasgada[y]);
            const chute = livres > (TOT - q0 * q0) / 2; let feita = falta.map(() => chute ? 0xFFFFFFFF : 0);
            if (v.lei) { let b = null; for (const f of outras) { const { pred } = aplicar(v.lei, classes(f)); let e = 0; for (let y = 0; y < LADO; y++) e += pop32((pred[y] ^ rasgada[y]) & ~falta[y]); if (!b || e < b.e) b = { e, pred }; } if (b.e < 0.75 * TOT * 2 * (livres / TOT) * (1 - livres / TOT) + 1) { g.tentou++; feita = b.pred; } }
            const certa = a.limpas[alvo]; for (let y = 0; y < LADO; y++) { g.celulas += pop32(falta[y]); g.erros += pop32((feita[y] ^ certa[y]) & falta[y]); g.errosChute += pop32(((chute ? 0xFFFFFFFF : 0) ^ certa[y]) & falta[y]); }
            yield { degrau: 'restaurar', feito: q, de: sacos };
        }
    }
    return G;
}

// ---------------------------------------------------------------- degrau 5: pôr em ordem dados sem data
// Aqui não há lei célula a célula. A relação que sobra é a parecença: estados vizinhos no tempo se parecem. O Nunc de medidas
// liga cada estado aos mais parecidos e procura a fila em que os parentes ficam perto (o 2º modo do Laplaciano: "seriação").
// Não há seta: a fila pode sair ao contrário, por isso a nota usa |τ|.
/** Distâncias (n×n) → posição de cada item na fila. */
export function enfileirar(D, n, viz = 7) {
    const sig = new Float64Array(n), W = new Float64Array(n * n), g = new Float64Array(n); viz = Math.min(viz, n - 1);
    for (let i = 0; i < n; i++) { const v = []; for (let j = 0; j < n; j++) if (j !== i) v.push(D[i * n + j]); v.sort((a, b) => a - b); sig[i] = v[viz - 1] || 1e-9; }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { const w = Math.exp(-(D[i * n + j] ** 2) / (sig[i] * sig[j])) + 1e-6; W[i * n + j] = w; g[i] += w; }
    const r = sorteio(77), u = Float64Array.from(g, Math.sqrt), nu = Math.hypot(...u); let v = Float64Array.from({ length: n }, () => r() - 0.5);
    for (let it = 0; it < 3000; it++) { let d = 0; for (let i = 0; i < n; i++) d += v[i] * u[i]; for (let i = 0; i < n; i++) v[i] -= d * u[i] / nu / nu; const z = new Float64Array(n); let s = 0; for (let i = 0; i < n; i++) { let t = v[i]; for (let j = 0; j < n; j++) t += W[i * n + j] * v[j] / u[i] / u[j]; z[i] = t / 2; s += z[i] ** 2; } s = Math.sqrt(s) || 1; let dif = 0; for (let i = 0; i < n; i++) { z[i] /= s; dif = Math.max(dif, Math.abs(z[i] - v[i])); } v = z; if (dif < 1e-10) break; }
    return Float64Array.from(v, (x, i) => x / u[i]);
}
/**
 * 2ª tentativa, escrita depois de ver a 1ª falhar em textos: uma grande reescrita quebrava a fila em pedaços certos colados ao
 * contrário. Depois da reescrita tudo fica igualmente longe, e a pista que sobra está na emenda: a última versão de um bloco
 * ainda lembra a primeira do seguinte. Então: a fila mais curta que passa por todos, elo a elo, como os Nuncs ligam fotos.
 */
export function enfileirarCurta(D, n) {
    const d = (a, b) => a < 0 || b < 0 || a >= n || b >= n ? 0 : D[f[a] * n + f[b]], comprimento = () => { let s = 0; for (let i = 1; i < n; i++) s += d(i - 1, i); return s; };
    // começo: os elos mais curtos primeiro; cada item com no máximo dois vizinhos e nenhuma roda
    const elos = []; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) elos.push([D[i * n + j], i, j]); elos.sort((a, b) => a[0] - b[0]); const pai = Array.from({ length: n }, (_, i) => i), raiz = i => { while (pai[i] !== i) i = pai[i]; return i; }, viz = Array.from({ length: n }, () => []);
    for (const [, i, j] of elos) if (viz[i].length < 2 && viz[j].length < 2 && raiz(i) !== raiz(j)) { viz[i].push(j); viz[j].push(i); pai[raiz(i)] = raiz(j); }
    let f = [], k = viz.findIndex(v => v.length < 2), ant = -1; while (k !== undefined && k >= 0) { f.push(k); const x = viz[k].find(v => v !== ant); ant = k; k = x; }
    const melhora = () => {
        for (let mudou = true, v = 0; mudou && v < 60; v++) {
            mudou = false;
            for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (d(i - 1, j) + d(i, j + 1) < d(i - 1, i) + d(j, j + 1) - 1e-12) { for (let a = i, b = j; a < b; a++, b--) [f[a], f[b]] = [f[b], f[a]]; mudou = true; }   // vira um trecho
            for (let t = 1; t <= 12; t++) for (let i = 0; i + t <= n; i++) {   // muda um trecho de lugar
                const ganho = d(i - 1, i) + d(i + t - 1, i + t) - (i > 0 && i + t < n ? d(i - 1, i + t) : 0); let bg = 1e-12, bo = -1, bv = false;
                for (let o = 0; o <= n; o++) { if (o >= i && o <= i + t) continue; const base = o > 0 && o < n ? d(o - 1, o) : 0; for (const v of [false, true]) { const c = d(o - 1, v ? i + t - 1 : i) + d(v ? i : i + t - 1, o) - base; if (ganho - c > bg) { bg = ganho - c; bo = o; bv = v; } } }
                if (bo >= 0) { const p = f.splice(i, t); if (bv) p.reverse(); f.splice(bo > i ? bo - t : bo, 0, ...p); mudou = true; }
            }
        }
    };
    melhora(); let melhor = f.slice(), L = comprimento(); const r = sorteio(79);
    for (let q = 0; q < 30; q++) { f = melhor.slice(); const [a, b, c] = [0, 0, 0].map(() => Math.floor(r() * (n + 1))).sort((x, y) => x - y); f = [...f.slice(0, a), ...f.slice(b, c), ...f.slice(a, b), ...f.slice(c)]; melhora(); const M = comprimento(); if (M < L - 1e-12) { L = M; melhor = f.slice(); } }
    const pos = new Float64Array(n); melhor.forEach((i, p) => { pos[i] = p; }); return pos;
}
/** Concordância entre a posição na fila e a data: |τ| só com pares de datas diferentes. */
export function tauAbs(pos, data) { let c = 0, m = 0; for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) { const a = Math.sign(data[i] - data[j]); if (!a) continue; m++; c += a * Math.sign(pos[i] - pos[j]); } return Math.abs(c) / Math.max(1, m); }
/** Distância euclidiana entre linhas, com cada coluna padronizada; ou 1 − correlação entre as linhas. */
export function distancias(X, modo = 'euclid') {
    const n = X.length, m = X[0].length, Z = X.map(l => Float64Array.from(l)), D = new Float64Array(n * n), pad = (get, set, k) => { let a = 0, b = 0; for (let i = 0; i < k; i++) a += get(i); a /= k; for (let i = 0; i < k; i++) b += (get(i) - a) ** 2; b = Math.sqrt(b / k) || 1; for (let i = 0; i < k; i++) set(i, (get(i) - a) / b); };
    if (modo === 'euclid') for (let c = 0; c < m; c++) pad(i => Z[i][c], (i, v) => { Z[i][c] = v; }, n); else for (const l of Z) pad(i => l[i], (i, v) => { l[i] = v; }, m);
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) { let s = 0; for (let c = 0; c < m; c++) s += modo === 'euclid' ? (Z[i][c] - Z[j][c]) ** 2 : Z[i][c] * Z[j][c]; D[i * n + j] = D[j * n + i] = modo === 'euclid' ? Math.sqrt(s) : Math.max(0, 1 - s / m); }
    return D;
}
/** Um conjunto { D, n, data } embaralhado antes de pensar; controle: as mesmas distâncias trocadas de lugar entre si. */
export function ordenarDados({ D, n, data }, semente = 55, fila = enfileirar) {
    const r = sorteio(semente), p = embaralhar([...Array(n).keys()], r).fotos, E = new Float64Array(n * n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) E[i * n + j] = D[p[i] * n + p[j]]; const d = p.map(i => data[i]), tau = tauAbs(fila(E, n), d);
    let soma = 0; const K = 6; for (let k = 0; k < K; k++) { const v = []; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) v.push(E[i * n + j]); const w = embaralhar(v, r).fotos, C = new Float64Array(n * n); let q = 0; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) C[i * n + j] = C[j * n + i] = w[q++]; soma += tauAbs(fila(C, n), d); }
    return { n, tau, controle: soma / K };
}

// ---------------------------------------------------------------- degrau 6: causa e efeito
// A seta dos Nuncs é "a lei cabe de ida e não de volta". Com medidas e ruído: se y = f(x) + acaso, o que sobra (y − f(x)) não
// depende de x; ao contrário, x − g(y) costuma depender de y. (Modelo de ruído aditivo, Hoyer et al. 2009.) O sentido em que a
// sobra fica mais independente é apontado como causa → efeito.
const padrao = a => { const n = a.length, m = a.reduce((s, x) => s + x, 0) / n, d = Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / n) || 1; return Float64Array.from(a, x => (x - m) / d); };
/** O que sobra de y depois da melhor curva suave em x (largura escolhida deixando um ponto de fora). */
function sobra(x, y) {
    const n = x.length; let b = null; for (const h of [0.05, 0.08, 0.13, 0.2, 0.32, 0.5, 0.8, 1.3]) { let e = 0; const r = new Float64Array(n); for (let i = 0; i < n; i++) { let a = 0, c = 0; for (let j = 0; j < n; j++) if (j !== i) { const w = Math.exp(-((x[i] - x[j]) ** 2) / (2 * h * h)) + 1e-12; a += w; c += w * y[j]; } r[i] = y[i] - c / a; e += r[i] ** 2; } if (!b || e < b.e) b = { e, r }; }
    return b.r;
}
/** Matriz de parecenças de uma medida, centrada (peça do HSIC). */
function nucleoDe(v) {
    v = padrao(v); const n = v.length, d = []; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) d.push((v[i] - v[j]) ** 2); d.sort((p, q) => p - q); const s = d[d.length >> 1] || d.find(x => x > 0) || 1, K = new Float64Array(n * n), l = new Float64Array(n); let g = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = Math.exp(-((v[i] - v[j]) ** 2) / s); K[i * n + j] = k; l[i] += k / n; g += k / n / n; } for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) K[i * n + j] += g - l[i] - l[j]; return K;
}
/** HSIC normalizado: 0 = independentes. */
export function dependencia(a, b) { const A = nucleoDe(a), B = nucleoDe(b); let ab = 0, aa = 0, bb = 0; for (let k = 0; k < A.length; k++) { ab += A[k] * B[k]; aa += A[k] ** 2; bb += B[k] ** 2; } return ab / Math.sqrt(aa * bb); }
/** > 0: x causa y; < 0: y causa x. |v| = confiança. `liga` = quanto os dois têm a ver um com o outro. */
export function seta(x, y) { x = padrao(x); y = padrao(y); const ida = dependencia(x, sobra(x, y)), volta = dependencia(y, sobra(y, x)); return { v: Math.log((volta + 1e-6) / (ida + 1e-6)), ida, volta, liga: dependencia(x, y) }; }
/** Os dois têm a ver um com o outro? Compara com 39 embaralhamentos: se algum empata, a resposta é "não sei". */
export function ligados(x, y, rnd) {
    const n = x.length, dep = p => { let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += A[i * n + j] * B[p[i] * n + p[j]]; return s; }, A = nucleoDe(x), B = nucleoDe(y), id = [...Array(n).keys()], real = dep(id);
    for (let k = 0; k < 39; k++) if (dep(embaralhar(id, rnd).fotos) >= real) return false; return true;
}

// ---------------------------------------------------------------- os dados reais (fonte/dados_reais.js, feito por dados/preparar.py)
const de64 = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Uint16Array(u.buffer); };
export function abrirOrdem(c) {
    const v = de64(c.b), n = c.n; if (c.tipo === 'D') { const D = new Float64Array(n * n); let q = 0; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) D[i * n + j] = D[j * n + i] = v[q++] / 65535; return { D, n, data: c.data }; }
    const m = c.m, X = Array.from({ length: n }, (_, i) => v.subarray(i * m, i * m + m)); return { D: distancias(X, c.tipo), n, data: c.data };
}
export function* degrauOrdenar(dados) { const R = []; for (const c of dados.ordem) { const o = abrirOrdem(c), b = c.tipo === 'D' ? ordenarDados(o, 55, enfileirarCurta) : {}; R.push({ nome: c.nome, grupo: c.grupo, ...ordenarDados(o), tau2: b.tau, controle2: b.controle }); yield { degrau: 'ordenar dados reais', feito: R.length, de: dados.ordem.length }; } return R; }
/** Cada família de pares (que dividem uma mesma medida) vale um voto. */
export function* degrauCausa(dados, semente = 56) {
    const v = de64(dados.causa.b), m = dados.causa.m, P = dados.causa.pares, rnd = sorteio(semente), R = []; let q = 0, calados = 0;
    for (const p of P) {
        const x = Float64Array.from(v.subarray(q, q + m)), y = Float64Array.from(v.subarray(q + m, q + 2 * m)); q += 2 * m;
        // p.v = 1: a primeira coluna é a causa; −1: a segunda. O Nunc não vê p.v.
        const sabe = ligados(x, y, rnd), s = seta(x, y); R.push({ id: p.id, f: p.f, sabe, certo: sabe && Math.sign(s.v) === p.v, conf: Math.abs(s.v) });
        if (!ligados(x, Float64Array.from(embaralhar(Array.from(y), rnd).fotos), rnd)) calados++;
        yield { degrau: 'causa e efeito', feito: R.length, de: P.length };
    }
    const tam = new Map(); for (const r of R) tam.set(r.f, (tam.get(r.f) || 0) + 1); const conta = L => { let w = 0, w2 = 0, a = 0; for (const r of L) { const u = 1 / tam.get(r.f); w += u; w2 += u * u; a += u * (r.sabe ? +r.certo : 0.5); } const nef = w * w / w2; return { n: L.length, acerto: a / w, nef, z: (a / w - 0.5) / Math.sqrt(0.25 / nef) }; };
    const L = R.filter(r => r.sabe).sort((a, b) => b.conf - a.conf); return { ...conta(R), familias: tam.size, naoSei: R.filter(r => !r.sabe).length, certos: R.filter(r => r.certo).length, confiante: conta(L.slice(0, L.length >> 1)), controleCalado: calados / P.length };
}

// ---------------------------------------------------------------- o julgamento: os critérios do PREREGISTRO.md, num lugar só
export const DEGRAUS = [
    { id: 'ruido', nome: 'Aguentar fotos com erro', falta: 'acima de ~10% de erro a ordem se desfaz' },
    { id: 'leis', nome: 'Descobrir leis nunca vistas', falta: 'perceber que o mundo fala outra língua, em vez de forçar uma lei aproximada' },
    { id: 'intruso', nome: 'Achar o intruso', falta: 'ver um remendo pequeno em fotos já sujas' },
    { id: 'restaurar', nome: 'Restaurar um pedaço apagado', falta: 'usar também a foto de depois, não só a de antes' },
    { id: 'ordenar', nome: 'Pôr em ordem dados reais sem data', falta: 'histórias que andam em paralelo, versões que quase nada têm em comum, e coisas que vão e voltam' },
    { id: 'causa', nome: 'Dizer quem causa quem, em dados reais', falta: 'mexer numa coisa e ver a outra responder: só olhar não bastou' }
];
const p100 = (a, b) => Math.round(100 * a / Math.max(1, b)) + '%', dec = (x, d = 2) => x.toFixed(d).replace('.', ','), media = v => v.reduce((a, b) => a + b, 0) / Math.max(1, v.length);
/** → { cab, linhas, hoje: true|false|null, novo: true|false|null, resumo }. null = nem se aplica. */
export function julgar(id, R) {
    const acha = o => R.find(g => Object.keys(o).every(k => g[k] === o[k]));
    if (id === 'ruido') {
        const ate = quem => { let m = null; for (const g of R) if (g.tipo === 'ordem' && g.quem === quem) { if (g.certas >= 0.8 * g.n) m = g.ruido; else break; } return m; }, falsas = quem => R.filter(g => g.tipo === 'controle' && g.quem === quem).reduce((s, g) => s + g.provadas, 0), h = ate('hoje'), p = ate('perdoa'), d = x => String(x).replace('.', ',') + '%';
        return { cab: ['Células erradas em cada foto', 'Hoje: lei certa', 'Hoje: ordem', 'Perdoa: lei certa', 'Perdoa: ordem'], linhas: [...new Set(R.filter(g => g.tipo === 'ordem').map(g => g.ruido))].map(q => { const a = acha({ tipo: 'ordem', ruido: q, quem: 'hoje' }), b = acha({ tipo: 'ordem', ruido: q, quem: 'perdoa' }); return [d(q), `${a.certas} de ${a.n}`, p100(a.ordem, a.n), `${b.certas} de ${b.n}`, p100(b.ordem, b.n)]; }),
            hoje: h > 0 && !falsas('hoje'), novo: p >= 1 && !falsas('perdoa'), resumo: `O de hoje ${h > 0 ? `aguenta até ${d(h)}` : 'só funciona com fotos perfeitas'}; o que perdoa ${p == null ? 'não funciona' : `aguenta até ${d(p)}`}. Leis falsas provadas em fotos sem parentesco: ${falsas('hoje')} e ${falsas('perdoa')}.` };
    }
    if (id === 'leis') {
        const f = (fam, quem) => acha({ familia: fam, quem }), mesmo = q => f('mesma', q).certas >= 0.9 * f('mesma', q).n, fora = q => { const g = f('outra', q); return g.provadas === 0 || g.ordem / g.provadas >= 0.8; }, x = f('outra', 'perdoa');
        return { cab: ['Lei do lugar', 'Nunc', 'Diz que achou', 'Lei certa', 'Ordem'], linhas: R.map(g => [g.familia === 'mesma' ? 'sorteada, na língua dele' : 'de outra língua (4 vizinhas)', NOME5[g.quem], `${g.provadas} de ${g.n}`, g.familia === 'mesma' ? `${g.certas} de ${g.n}` : 'impossível', p100(g.ordem, g.n)]), hoje: mesmo('hoje') && fora('hoje'), novo: mesmo('perdoa') && fora('perdoa'), parcial: mesmo('perdoa'),
            resumo: `Diante de uma língua que não conhece, o de hoje ${f('outra', 'hoje').provadas ? 'se engana às vezes' : 'diz "não sei"'}; o que perdoa inventa uma lei aproximada em ${x.provadas} de ${x.n}, errada, e mesmo assim acerta ${p100(x.ordem, x.n)} da ordem.` };
    }
    if (id === 'intruso') {
        const bom = g => g.achou >= 0.8 * g.com && g.alarme <= 0.1 * g.sem, passa = (q, t, r) => bom(acha({ quem: q, tipo: t, ruido: r }));
        return { cab: ['Intruso', 'Erro nas fotos', 'Hoje: achou', 'Perdoa: achou', 'Alarmes falsos (hoje, perdoa)'], linhas: R.filter(g => g.quem === 'hoje').map(a => { const b = acha({ quem: 'perdoa', tipo: a.tipo, ruido: a.ruido }); return [a.tipo === 'estranha' ? 'foto de outro lugar' : 'foto verdadeira com remendo', a.ruido + '%', `${a.achou} de ${a.com}`, `${b.achou} de ${b.com}`, `${a.alarme}, ${b.alarme} de ${a.sem}`]; }),
            hoje: passa('hoje', 'estranha', 1), novo: passa('perdoa', 'estranha', 5) && passa('perdoa', 'remendo', 0), resumo: `Com fotos perfeitas, os dois acham. Com 5% de erro, só o que perdoa acha a foto estranha (${acha({ quem: 'perdoa', tipo: 'estranha', ruido: 5 }).achou} de ${acha({ quem: 'perdoa', tipo: 'estranha', ruido: 5 }).com}); o remendo pequeno se esconde na sujeira (${acha({ quem: 'perdoa', tipo: 'remendo', ruido: 5 }).achou} de ${acha({ quem: 'perdoa', tipo: 'remendo', ruido: 5 }).com}).` };
    }
    if (id === 'restaurar') {
        const passa = (q, r) => { const g = acha({ quem: q, ruido: r }); return g.erros <= 0.5 * g.errosChute; }, c = q => { const g = acha({ quem: q, ruido: 5 }); return p100(g.celulas - g.erros, g.celulas); };
        return { cab: ['Erro nas fotos', 'Hoje: células certas', 'Perdoa: células certas', 'Chute: células certas'], linhas: R.filter(g => g.quem === 'hoje').map(a => { const b = acha({ quem: 'perdoa', ruido: a.ruido }), f = (g, e) => p100(g.celulas - e, g.celulas); return [a.ruido + '%', f(a, a.erros), f(b, b.erros), f(a, a.errosChute)]; }), hoje: passa('hoje', 1), novo: passa('perdoa', 5), parcial: passa('perdoa', 1), resumo: `Com 5% de erro, o que perdoa refaz ${c('perdoa')} do pedaço; o de hoje não acha lei e fica no chute (${c('hoje')}).` };
    }
    if (id === 'ordenar') {
        const gr = g => R.filter(r => r.grupo === g), m = (g, k) => media(gr(g).map(r => r[k])), ok = (t, c) => t >= 0.8 && c <= 0.2, t1 = m('texto', 'tau'), t2 = m('texto novo', 'tau2'), so = g => ok(m(g, 'tau'), m(g, 'controle')), txt = ok(t2, m('texto novo', 'controle2'));
        return { cab: ['Dados', 'Itens', 'Ordem certa, 1ª tentativa', '2ª tentativa', 'Embaralhado (controle)'], linhas: R.map(r => [r.nome + (r.grupo === 'texto novo' ? ' (teste limpo)' : ''), r.n, dec(r.tau), r.tau2 == null ? '—' : dec(r.tau2), dec(Math.max(r.controle, r.controle2 || 0))]), hoje: null, novo: so('células') && so('economia') && txt && so('clima'),
            partes: [['texto, 1ª tentativa', ok(t1, m('texto', 'controle')), t1], ['texto, 2ª tentativa em programas novos', txt, t2], ['células', so('células'), m('células', 'tau')], ['economia', so('economia'), m('economia', 'tau')], ['clima', so('clima'), m('clima', 'tau')]], parcial: so('células') || so('economia'),
            resumo: 'Funciona onde algo se acumula (células mudando, economia crescendo). A temperatura do Pacífico vai e volta, e aí não há fila para achar. Nas versões de programas a primeira tentativa reprovou; o método foi refeito e testado em seis programas novos, e ficou perto do mínimo de 0,80 sem alcançar. A nota vai de 0 (acaso) a 1 (ordem perfeita), sem dizer qual ponta é o começo.' };
    }
    return { cab: ['Medida', 'Valor'], linhas: [['pares de causa conhecida', `${R.n}, em ${R.familias} famílias`], ['acerto (cada família vale um voto)', p100(R.acerto, 1)], ['cara ou coroa daria', '50%'], ['quão longe do acaso (z; precisa de 1,64)', dec(R.z)], ['respondeu "não sei"', `${R.naoSei} pares`], ['acerto na metade em que ele tinha mais certeza', p100(R.confiante.acerto, 1)], ['controle: pares desfeitos em que ele disse "não sei"', p100(R.controleCalado, 1)]],
        hoje: null, novo: R.acerto >= 0.6 && R.z >= 1.645 && R.controleCalado >= 0.9, resumo: `Acertou ${p100(R.acerto, 1)}, perto demais de cara ou coroa para confiar. Em dados inventados que obedecem à suposição dele, passava de 90%; o mundo real parece não obedecer.` };
}
export const NOME5 = { hoje: 'de hoje', perdoa: 'que perdoa' };
export function* pergunta5({ degrau, semente = 5, dados }) {
    if (degrau === 'ordenar') return yield* degrauOrdenar(dados); if (degrau === 'causa') return yield* degrauCausa(dados);
    return yield* { ruido: degrauRuido, leis: degrauLeis, intruso: degrauIntruso, restaurar: degrauRestaurar }[degrau]({ semente });
}
