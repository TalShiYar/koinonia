// ============================================================================
// caca.js — Nuncs exploradores: procuram leis com coisas que andam, piscam ou ficam · v1.1 (2026-12-23)
//
// Cada exploradora carrega uma lei (genoma B/S). Joga sopas aleatórias, deixa assentar, recorta o que sobrou, isola cada
// pedaço no plano infinito e confere se ele volta a si mesmo (parado, piscando ou deslocado). O que volta ganha nome no
// formato apgcode do Catagolue (o arquivo mundial de objetos de autômatos), em forma canônica: dá para conferir lá se
// alguém já viu. Não há garantia de novidade; há garantia de que o objeto existe: o RLE refaz o objeto no Golly.
//
// v1.1: dois objetos vizinhos que não se influenciam contam como dois (separar); ponto solto não é achado; as exploradoras continuam de
// onde pararam (exportar/estado); no teto da coleção só saem parados (aparar). Antes, a coleção cortava por idade e perdia naves.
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

/** O caminho de volta: RLE → células. */
export function lerRLE(txt) { const c = []; let x = 0, y = 0, n = ''; const corpo = String(txt).split('\n').filter(l => l && l[0] !== '#' && !/^x\s*=/.test(l)).join(''); for (const ch of corpo) { if (ch >= '0' && ch <= '9') { n += ch; continue; } const k = n ? +n : 1; n = ''; if (ch === 'b') x += k; else if (ch === 'o') { for (let i = 0; i < k; i++) c.push([x + i, y]); x += k; } else if (ch === '$') { y += k; x = 0; } else if (ch === '!') break; } return c; }

// ---------------------------------------------------------------- um objeto ou vários lado a lado?
const lugarDe = (x, y) => (x + 4096) * 16384 + (y + 4096);
/** Ilhas: grupos de células que se tocam (8 vizinhas). */
function ilhas(cel) {
    const M = new Map(cel.map(c => [lugarDe(c[0], c[1]), c])), G = [];
    for (const [k0, c0] of M) { M.delete(k0); const g = [], fila = [c0]; while (fila.length) { const c = fila.pop(); g.push(c); for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const k = lugarDe(c[0] + dx, c[1] + dy), v = M.get(k); if (v) { M.delete(k); fila.push(v); } } } G.push(g); }
    return G;
}
/**
 * Separa um pedaço em objetos que não se influenciam: durante um período inteiro, a soma dos futuros de cada parte tem de ser
 * igual ao futuro do todo. Onde a conta diverge, as partes dali se juntam, e a prova recomeça. Devolve [cel] se for um objeto só.
 */
export function separar(cel, B, S, p) {
    let G = ilhas(cel);
    while (G.length > 1) {
        let E = G, todo = cel, junta = null;
        for (let t = 0; t < p && !junta; t++) {
            const n = passoPlano(todo, B, S), N = E.map(g => passoPlano(g, B, S)), conta = new Map(n.map(([x, y]) => [lugarDe(x, y), [x, y, 1]])), ruins = [];
            for (const g of N) for (const [x, y] of g) { const k = lugarDe(x, y), v = conta.get(k); if (v && v[2] === 1) v[2] = 0; else ruins.push([x, y]); }
            for (const v of conta.values()) if (v[2]) ruins.push(v);
            if (ruins.length) { junta = new Set(); const [x, y] = ruins[0]; E.forEach((g, i) => { if (g.some(([a, b]) => Math.abs(a - x) < 2 && Math.abs(b - y) < 2)) junta.add(i); }); if (junta.size < 2) return [cel]; }
            todo = n; E = N;
        }
        if (!junta) return G.every(g => periodo(g, B, S)) ? G : [cel];
        const um = []; G = G.filter((g, i) => { if (junta.has(i)) { um.push(...g); return false; } return true; }); G.push(um);
    }
    return [cel];
}
/** O que um pedaço contém de verdade: { objetos: [achado…], soltos } (ponto solto = uma célula sem vizinha nenhuma: não é achado). null se não volta a si. */
export function abrirPedaco(cel, B, S) {
    const r = periodo(cel, B, S); if (!r) return null; const P = separar(cel, B, S, r.p), bons = P.filter(g => g.length > 1);
    return { partes: P.length, soltos: P.length - bons.length, objetos: bons.map(g => { const a = P.length === 1 ? r : periodo(g, B, S); return { ...a, tipo: tipo(a), cod: apgcode(a), cel: g }; }) };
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
    const ach = []; let soltos = 0; for (const pc of pedacos(a, w, lado)) { if (pc.length > 120) continue; if (pc.length === 1) { soltos++; continue; } const r = abrirPedaco(pc, B, S); if (r) { ach.push(...r.objetos); soltos += r.soltos; } }
    return { explosiva: false, pop, achados: ach, soltos };
}
/** A ficha de um achado, como fica na coleção. */
export const ficha = (a, B, S, quando = Date.now()) => { const regra = nomeRegra(B, S); return { chave: regra + ' ' + a.cod, regra, B, S, cod: a.cod, tipo: a.tipo, p: a.p, dx: a.dx, dy: a.dy, pop: a.cel.length, vezes: 1, rle: rle(a.cel, B, S), link: linkCatagolue(a.cod, B, S), quando, ok: 1 }; };

// ---------------------------------------------------------------- a coleção
export const TETO_LIVRO = 300;
/** No teto, saem as misturas antigas e depois os parados mais velhos. Naves nunca saem; os que piscam só acima de 5 tetos. Devolve quantos saíram. `livro`: do mais novo ao mais velho. */
export function aparar(livro, teto = TETO_LIVRO) {
    let n = livro.length; const tira = (cond, ate) => { for (let i = livro.length - 1; i >= 0 && livro.length > ate; i--) if (cond(livro[i])) livro.splice(i, 1); };
    tira(d => d.mistura && d.tipo !== 'nave', teto); tira(d => d.tipo === 'parado', teto); tira(d => d.tipo === 'pisca', teto * 5); return n - livro.length;
}
/**
 * Passa a limpo uma coleção da versão antiga, sem apagar nada: marca as misturas (dois objetos lado a lado, pontos soltos), acrescenta os
 * objetos que estavam dentro delas e traz de volta o que o corte por idade tirou, lendo os textos da caixa de saída.
 */
export function passarALimpo(livro, textos = []) {
    const L = livro.map(d => ({ ...d })), tem = new Set(L.map(d => d.chave)), R = { livro: L, misturas: 0, separados: 0, voltaram: 0 }, novos = [];
    const por = (o, B, S, q, qual) => { const f = ficha(o, B, S, q); if (tem.has(f.chave)) return; tem.add(f.chave); novos.push(f); R[qual]++; };
    const olha = (d, volta) => { const a = abrirPedaco(lerRLE(d.rle), d.B, d.S); if (!a) { d.ok = 1; return; } if (a.partes > 1 || a.soltos) { if (!volta) { d.mistura = a.objetos.length ? (a.objetos.length > 1 ? a.objetos.length + ' objetos lado a lado' : 'um objeto') + (a.soltos ? ' com pontos soltos' : '') : 'só pontos soltos'; R.misturas++; } for (const o of a.objetos) por(o, d.B, d.S, d.quando, volta ? 'voltaram' : 'separados'); } else if (volta) for (const o of a.objetos) por(o, d.B, d.S, d.quando, 'voltaram'); d.ok = 1; };
    for (const d of L) if (!d.ok) olha(d, false);
    for (const t of textos) { const m = /```\n([\s\S]*?)```/.exec(t.texto || ''), r = /rule = B(\d*)\/S(\d*)/.exec(m ? m[1] : ''); if (!r) continue; const f = d => [...d].reduce((a, c) => a | (1 << +c), 0); try { olha({ rle: m[1], B: f(r[1]) & ~1, S: f(r[2]), quando: t.q || Date.now() }, true); } catch (_) {} }
    L.push(...novos); L.sort((a, b) => b.quando - a.quando); return R;
}

// ---------------------------------------------------------------- as exploradoras
export class Caca {
    /** estado: o que exportar() devolveu numa sessão anterior (as leis já evoluídas). conhecidos: chaves que já estão na coleção (não contam como novidade). */
    constructor({ n = 10, semente = 3, leis = null, estado = null, conhecidos = [] } = {}) {
        this.rnd = sorteio(semente); this.sopas = 0; this.sopasAntes = 0; this.livro = new Map(conhecidos.map(c => [c, { vezes: 0 }])); this.revistos = new Map(); this.expl = [];
        const vale = e => e && Number.isInteger(e.B) && Number.isInteger(e.S) && (e.B & ~1) > 0 && e.B < 512 && e.S >= 0 && e.S < 512, velhas = estado && Array.isArray(estado.expl) ? estado.expl : [];
        this.sopasAntes = velhas.some(vale) ? +estado.sopas || 0 : 0;
        const ini = leis || ['B3/S23', 'B36/S23', 'B3678/S34678', 'B368/S245', 'B34/S34', 'B36/S125', 'B35/S236', 'B37/S23', 'B38/S23', 'B3/S238'];
        for (let i = 0; i < n; i++) { const e = velhas[i]; if (vale(e)) { this.expl.push({ ...this._nova(e.B, e.S, e.pai || null), pontos: +e.pontos || 0, sopas: +e.sopas || 0, explosoes: +e.explosoes || 0, achou: +e.achou || 0 }); continue; } const m = /B(\d*)\/S(\d*)/.exec(ini[i % ini.length]), f = d => [...d].reduce((a, c) => a | (1 << +c), 0); this.expl.push(this._nova(f(m[1]), f(m[2]))); }
    }
    _nova(B, S, pai = null) { return { B: B & ~1, S, regra: nomeRegra(B & ~1, S), pontos: 0, sopas: 0, explosoes: 0, achou: 0, pai }; }
    /** Uma sopa por exploradora sorteada. Devolve as descobertas novas (objeto nunca visto NESTE aparelho). */
    passo() {
        const e = this.expl[Math.floor(this.rnd() * this.expl.length)], r = jogarSopa(e.B, e.S, this.rnd); this.sopas++; e.sopas++; const novos = [];
        if (r.explosiva) e.explosoes++;
        for (const a of r.achados) { const ch = e.regra + ' ' + a.cod, ja = this.livro.get(ch); e.pontos += VALOR[a.tipo] * (ja ? 0.05 : 1); if (ja) { ja.vezes++; this.revistos.set(ch, (this.revistos.get(ch) || 0) + 1); continue; } this.livro.set(ch, { cod: a.cod, regra: e.regra, tipo: a.tipo, p: a.p, vezes: 1 }); e.achou++; novos.push(ficha(a, e.B, e.S)); }
        // seleção a cada 40 sopas: a pior (por ponto por sopa; explosão pesa) é trocada por uma filha da melhor com 1 ou 2 bits trocados
        if ((this.sopas + this.sopasAntes) % 40 === 0) { const f = x => (x.pontos - 2 * x.explosoes) / Math.max(4, x.sopas), v = [...this.expl].sort((a, b) => f(b) - f(a)), pior = v[v.length - 1], mae = v[0]; let B, S; do { B = mae.B; S = mae.S; const k = 1 + (this.rnd() < 0.4); for (let i = 0; i < k; i++) { const bit = Math.floor(this.rnd() * 17); if (bit < 8) B ^= 1 << (bit + 1); else S ^= 1 << (bit - 8); } } while (!(B & ~1));   // uma lei em que nada nasce não acha nada
             this.expl[this.expl.indexOf(pior)] = this._nova(B, S, mae.regra); }
        return novos;
    }
    /** As leis de agora, para continuar daqui na próxima vez. */
    exportar() { return { v: 1, sopas: this.sopas + this.sopasAntes, expl: this.expl.map(({ B, S, pai, pontos, sopas, explosoes, achou }) => ({ B, S, pai, pontos: Math.round(pontos * 100) / 100, sopas, explosoes, achou })) }; }
    descobertas() { return [...this.livro.values()].filter(d => d.tipo).sort((a, b) => VALOR[b.tipo] - VALOR[a.tipo] || b.p - a.p); }
}
