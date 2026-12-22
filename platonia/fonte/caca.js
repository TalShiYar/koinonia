// ============================================================================
// caca.js — Nuncs exploradores: procuram leis com coisas que andam, piscam ou ficam · v1.0 (2026-12-22)
//
// Cada exploradora carrega uma lei (genoma B/S). Joga sopas aleatórias, deixa assentar, recorta o que sobrou, isola cada
// pedaço no plano infinito e confere se ele volta a si mesmo (parado, piscando ou deslocado). O que volta ganha nome no
// formato apgcode do Catagolue (o arquivo mundial de objetos de autômatos), em forma canônica: dá para conferir lá se
// alguém já viu. Não há garantia de novidade; há garantia de que o objeto existe: o RLE refaz o objeto no Golly.
// ============================================================================
import { passoToro, sorteio, nomeRegra } from './atemporal.js';

// ---------------------------------------------------------------- plano infinito, passo a passo
// Uma grade de bytes do tamanho da caixa do objeto (+2 de cada lado). A versão com Set/Map de chaves grandes criava milhões
// de números embrulhados por segundo na caça, e o trabalhador inchava ~130 MB antes de limpar (a queda no hub, D-2026-12-22-04).
export function passoPlano(cel, B, S) {
    if (!cel.length) return [];
    const b = caixa(cel), W = b.w + 4, H = b.h + 4, ox = b.x0 - 2, oy = b.y0 - 2, g = new Uint8Array(W * H), n = new Uint8Array(W * H);
    for (const [x, y] of cel) g[(y - oy) * W + (x - ox)] = 1;
    for (const [x, y] of cel) { const i = (y - oy) * W + (x - ox); n[i - W - 1]++; n[i - W]++; n[i - W + 1]++; n[i - 1]++; n[i + 1]++; n[i + W - 1]++; n[i + W]++; n[i + W + 1]++; }
    const o = []; for (let y = 1; y < H - 1; y++) for (let x = 1, i = y * W + 1; x < W - 1; x++, i++) { const v = g[i], c = n[i]; if ((v || c) && (((v ? S : B) >> c) & 1)) o.push([x + ox, y + oy]); }
    return o;
}
const caixa = c => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of c) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; } return { x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }; };
const forma = c => { const b = caixa(c); return c.map(([x, y]) => (x - b.x0) * 4096 + (y - b.y0)).sort((a, b) => a - b).join(','); };

/** O objeto volta a si mesmo? { p, dx, dy, fases } ou null. */
export function periodo(cel, B, S, maxP = 60) {
    if (!cel.length) return null; const f0 = forma(cel), b0 = caixa(cel), fases = [cel]; let c = cel;
    for (let p = 1; p <= maxP; p++) { c = passoPlano(c, B, S); if (!c.length || c.length > 4 * cel.length + 20) return null; const b = caixa(c); if (b.w > 64 || b.h > 64) return null; if (c.length === cel.length && forma(c) === f0) return { p, dx: b.x0 - b0.x0, dy: b.y0 - b0.y0, fases }; fases.push(c); }
    return null;
}

// ---------------------------------------------------------------- nome canônico (apgcode, como o apgsearch)
const CH = '0123456789abcdefghijklmnopqrstuvwxyz';
function wechsler(cel) {
    const b = caixa(cel), g = new Set(cel.map(([x, y]) => (x - b.x0) * 4096 + (y - b.y0))); let s = '';
    for (let v = 0; v * 5 < b.h; v++) { if (v) s += 'z'; let z = 0; for (let u = 0; u < b.w; u++) { let c = 0; for (let w = 0; w < 5; w++) if (g.has(u * 4096 + 5 * v + w)) c |= 1 << w; if (!c) { z++; continue; } while (z > 39) { s += 'yz'; z -= 39; } if (z === 1) s += '0'; else if (z === 2) s += 'w'; else if (z === 3) s += 'x'; else if (z) s += 'y' + CH[z - 4]; z = 0; s += CH[c]; } }
    return s;
}
const ORI = [[1, 0, 0, 1], [-1, 0, 0, 1], [1, 0, 0, -1], [-1, 0, 0, -1], [0, 1, 1, 0], [0, -1, 1, 0], [0, 1, -1, 0], [0, -1, -1, 0]];
const melhor = (a, b) => a === null ? b : (b.length < a.length || (b.length === a.length && b < a)) ? b : a;
export function apgcode(achado) {
    const { p, dx, dy, fases } = achado; let m = null;
    for (const f of fases) { const b = caixa(f); if (b.w > 40 || b.h > 40) continue; for (const [a, bb, c, d] of ORI) m = melhor(m, wechsler(f.map(([x, y]) => [a * x + bb * y, c * x + d * y]))); }
    return (p === 1 ? 'xs' + fases[0].length : (dx || dy) ? 'xq' + p : 'xp' + p) + '_' + m;
}
export function tipo(a) { return a.p === 1 ? 'parado' : (a.dx || a.dy) ? 'nave' : 'pisca'; }
export const regraCatagolue = (B, S) => nomeRegra(B, S).toLowerCase().replace('/', '');
export const linkCatagolue = (cod, B, S) => `https://catagolue.hatsya.com/object/${cod}/${regraCatagolue(B, S)}`;

/** RLE do Golly (lê-se no Golly, no LifeViewer e no Catagolue). */
export function rle(cel, B, S) {
    const b = caixa(cel), g = new Set(cel.map(([x, y]) => (x - b.x0) * 4096 + (y - b.y0))); let corpo = '';
    const run = (n, c) => (n > 1 ? n : '') + c;
    let vaz = 0; for (let y = 0; y < b.h; y++) { let lin = '', ant = '', n = 0; for (let x = 0; x < b.w; x++) { const c = g.has(x * 4096 + y) ? 'o' : 'b'; if (c === ant) n++; else { if (n) lin += run(n, ant); ant = c; n = 1; } } if (ant === 'o') lin += run(n, 'o'); if (!lin) { vaz++; continue; } corpo += (corpo ? run(vaz + 1, '$') : (vaz ? run(vaz, '$') : '')) + lin; vaz = 0; }
    corpo += '!'; let txt = `x = ${b.w}, y = ${b.h}, rule = ${nomeRegra(B, S)}\n`, l = ''; for (const t of corpo.match(/\d*[ob$!]/g)) { if (l.length + t.length > 70) { txt += l + '\n'; l = ''; } l += t; } return txt + l + '\n';
}

// ---------------------------------------------------------------- recortar uma sopa assentada
/** Pedaços de um toro w×32 por h (vizinhos a até 2 casas são o mesmo pedaço; desenrola as bordas). */
export function pedacos(lin, w, h) {
    const W = w * 32, viva = (x, y) => (lin[((y % h + h) % h) * w + (((x % W) + W) % W >> 5)] >>> (((x % W) + W) % W & 31)) & 1, visto = new Uint8Array(W * h), P = [];
    for (let y0 = 0; y0 < h; y0++) for (let x0 = 0; x0 < W; x0++) {
        if (!viva(x0, y0) || visto[y0 * W + x0]) continue; const pc = [], fila = [[x0, y0]]; visto[y0 * W + x0] = 1;
        while (fila.length) { const [x, y] = fila.pop(); pc.push([x, y]); if (pc.length > 400) break; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const X = x + dx, Y = y + dy, i = ((Y % h + h) % h) * W + ((X % W + W) % W); if (!visto[i] && viva(X, Y)) { visto[i] = 1; fila.push([X, Y]); } } }
        P.push(pc);
    }
    return P;
}
export const VALOR = { nave: 12, pisca: 3, parado: 0.25 };
/** Uma sopa: devolve os objetos que voltaram a si. Explosiva = a sopa tomou o toro (a lei não assenta). */
export function jogarSopa(B, S, rnd, { lado = 64, passos = 320 } = {}) {
    const w = lado / 32; let a = new Uint32Array(w * lado), b = new Uint32Array(a.length);
    for (let y = lado / 2 - 8; y < lado / 2 + 8; y++) for (let x = lado / 2 - 8; x < lado / 2 + 8; x++) if (rnd() < 0.5) a[y * w + (x >> 5)] |= 1 << (x & 31);
    let pop = 0; for (let t = 0; t < passos; t++) { passoToro(a, b, w, lado, B, S); [a, b] = [b, a]; }
    for (const v of a) { let x = v; while (x) { x &= x - 1; pop++; } }
    if (pop > lado * lado * 0.3) return { explosiva: true, achados: [] };
    const ach = []; for (const pc of pedacos(a, w, lado)) { if (pc.length > 120) continue; const r = periodo(pc, B, S); if (r) { const t = tipo(r); ach.push({ ...r, tipo: t, cod: apgcode(r), cel: pc }); } }
    return { explosiva: false, pop, achados: ach };
}

// ---------------------------------------------------------------- as exploradoras
export class Caca {
    constructor({ n = 10, semente = 3, leis = null } = {}) {
        this.rnd = sorteio(semente); this.sopas = 0; this.livro = new Map(); this.expl = [];
        const ini = leis || ['B3/S23', 'B36/S23', 'B3678/S34678', 'B368/S245', 'B34/S34', 'B36/S125', 'B35/S236', 'B37/S23', 'B38/S23', 'B3/S238'];
        for (let i = 0; i < n; i++) { const m = /B(\d*)\/S(\d*)/.exec(ini[i % ini.length]), f = d => [...d].reduce((a, c) => a | (1 << +c), 0); this.expl.push(this._nova(f(m[1]), f(m[2]))); }
    }
    _nova(B, S, pai = null) { return { B: B & ~1, S, regra: nomeRegra(B & ~1, S), pontos: 0, sopas: 0, explosoes: 0, achou: 0, pai }; }
    /** Uma sopa por exploradora sorteada. Devolve as descobertas novas (objeto nunca visto NESTE aparelho). */
    passo() {
        const e = this.expl[Math.floor(this.rnd() * this.expl.length)], r = jogarSopa(e.B, e.S, this.rnd); this.sopas++; e.sopas++; const novos = [];
        if (r.explosiva) e.explosoes++;
        for (const a of r.achados) { const ch = e.regra + ' ' + a.cod; e.pontos += VALOR[a.tipo] * (this.livro.has(ch) ? 0.05 : 1); if (this.livro.has(ch)) { this.livro.get(ch).vezes++; continue; } const d = { chave: ch, regra: e.regra, B: e.B, S: e.S, cod: a.cod, tipo: a.tipo, p: a.p, dx: a.dx, dy: a.dy, pop: a.cel.length, vezes: 1, rle: rle(a.cel, e.B, e.S), link: linkCatagolue(a.cod, e.B, e.S), quando: Date.now() }; this.livro.set(ch, d); e.achou++; novos.push(d); }
        // seleção a cada 40 sopas: a pior (por ponto por sopa; explosão pesa) é trocada por uma filha da melhor com 1 ou 2 bits trocados
        if (this.sopas % 40 === 0) { const f = x => (x.pontos - 2 * x.explosoes) / Math.max(4, x.sopas), v = [...this.expl].sort((a, b) => f(b) - f(a)), pior = v[v.length - 1], mae = v[0]; let B = mae.B, S = mae.S; const k = 1 + (this.rnd() < 0.4); for (let i = 0; i < k; i++) { const bit = Math.floor(this.rnd() * 17); if (bit < 8) B ^= 1 << (bit + 1); else S ^= 1 << (bit - 8); } this.expl[this.expl.indexOf(pior)] = this._nova(B, S, mae.regra); }
        return novos;
    }
    descobertas() { return [...this.livro.values()].sort((a, b) => VALOR[b.tipo] - VALOR[a.tipo] || b.p - a.p); }
}
