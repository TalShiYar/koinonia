// ============================================================================
// nuncs.js — os habitantes de Platônia · v1.0 (2026-12-22)
//
// Um Nunc recebe um SACO de instantes: fotos do mundo, embaralhadas e sem data. Ninguém conta a ele a lei do lugar, nem
// que existe "antes". Ele procura pares de fotos que caibam numa lei só: "toda célula nesta situação fica assim na outra foto".
// Se a mesma lei explica vários pares, ele a propõe; só vale se também funcionar num lugar que ele nunca viu.
// Ligando foto a foto pela lei, aparece uma ordem que ninguém deu: o relógio dele.
//
// Situação de uma célula = viva ou não (2) × vizinhas vivas (0–8) = 18 classes. Um par de fotos é conferido em 18 × 32
// operações de 32 bits, com as classes de cada foto calculadas uma vez só.
// ============================================================================
import { Bloco, passoToro, sorteio, lerRegra, nomeRegra, pop32 } from './atemporal.js';

export const LADO = 32;
export const LEIS_POSSIVEIS = ['B3/S23', 'B36/S23', 'B3678/S34678', 'B368/S245', 'B34/S34', 'B36/S125', 'B2/S', 'B1357/S1357', 'B35678/S5678', 'B3/S012345678', 'B38/S23', 'B37/S23', 'B35/S236', 'B3578/S24678', 'B25/S4', 'B2/S345'];
export const TIPOS = {
    ordem: 'cada instante tem um seguinte',
    maodupla: 'a lei liga três instantes e vale igual para a frente e para trás',
    controle: 'fotos sem parentesco nenhum: não há ordem para achar'
};

// ---------------------------------------------------------------- mundo e lugares
const novaSopa = (rnd, dens) => { const a = new Uint32Array(LADO); for (let y = 0; y < LADO; y++) { let m = 0; for (let x = 0; x < 32; x++) if (rnd() < dens) m |= 1 << x; a[y] = m; } return a; };
export const umPasso = (a, B, S) => passoToro(a, new Uint32Array(LADO), 1, LADO, B, S);
const ouEx = (a, b) => { const o = new Uint32Array(LADO); for (let y = 0; y < LADO; y++) o[y] = a[y] ^ b[y]; return o; };
const mesma = (a, b) => { for (let y = 0; y < LADO; y++) if (a[y] !== b[y]) return false; return true; };

/** N instantes consecutivos de um lugar novo, na ordem verdadeira. null se o lugar repetiu uma foto (parou ou entrou em ciclo). */
function historia(mundo, rnd, N) {
    const { B, S } = mundo.regra, L = [];
    if (mundo.tipo === 'controle') for (let i = 0; i < N; i++) { let a = novaSopa(rnd, 0.2 + 0.3 * rnd()); for (let t = 0; t < 3 + (i % 5); t++) a = umPasso(a, B, S); L.push(a); }
    else if (mundo.tipo === 'maodupla') { let p = novaSopa(rnd, 0.12), a = novaSopa(rnd, 0.12); for (let t = 0; t < 4 + N; t++) { if (t >= 4) L.push(a); const n = ouEx(umPasso(a, B, S), p); p = a; a = n; } }
    else { let a = novaSopa(rnd, 0.2 + 0.3 * rnd()); for (let t = 0; t < 4 + N; t++) { if (t >= 4) L.push(a); a = umPasso(a, B, S); } }
    return new Set(L.map(a => a.join())).size === N ? L : null;
}
export function fazerLugar(mundo, rnd, N = LADO) { for (let k = 0; k < 60; k++) { const h = historia(mundo, rnd, N); if (h) return h; } return null; }
/** Sorteia um mundo cuja lei fica escondida. Só aceita leis que mantêm o mundo mexendo. */
export function criarMundo(tipo, semente, lei = null) {
    const rnd = sorteio(semente);
    for (let k = 0; k < 80; k++) { const m = { tipo, semente, regra: lerRegra(lei || LEIS_POSSIVEIS[Math.floor(rnd() * LEIS_POSSIVEIS.length)]) }; if (fazerLugar(m, rnd)) return m; if (lei) break; }
    throw new Error('esta lei congela ou se repete cedo demais para um mundo de Nuncs');
}
export function embaralhar(L, rnd) { const de = L.map((_, i) => i); for (let i = de.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [de[i], de[j]] = [de[j], de[i]]; } return { fotos: de.map(i => L[i]), de }; }

// ---------------------------------------------------------------- olhar uma foto
/** As 18 classes de uma foto: máscara k·32+y = células da linha y que estão na situação k (k = vizinhas + 9 se viva). */
export function classes(a) {
    const M = new Uint32Array(18 * LADO);
    for (let y = 0; y < LADO; y++) {
        const u = a[(y + 31) & 31], m = a[y], d = a[(y + 1) & 31], g = v => (v << 1) | (v >>> 31), h = v => (v >>> 1) | (v << 31);
        const uL = g(u), uR = h(u), mL = g(m), mR = h(m), dL = g(d), dR = h(d);
        const a1 = uL ^ u, s0 = a1 ^ uR, c0 = (uL & u) | (a1 & uR), b1 = dL ^ d, s1 = b1 ^ dR, c1 = (dL & d) | (b1 & dR), s2 = mL ^ mR, c2 = mL & mR;
        const q = s0 ^ s1, o = q ^ s2, c3 = (s0 & s1) | (q & s2), t1 = c0 ^ c1, k1 = c0 & c1, t2 = c2 ^ c3, k2 = c2 & c3, w = t1 ^ t2, k3 = t1 & t2, f = k1 ^ k2 ^ k3, e = (k1 & k2) | (k1 & k3) | (k2 & k3);
        for (let n = 0; n < 9; n++) { const eq = (n & 1 ? o : ~o) & (n & 2 ? w : ~w) & (n & 4 ? f : ~f) & (n & 8 ? e : ~e); M[n * LADO + y] = eq & ~m; M[(n + 9) * LADO + y] = eq & m; }
    }
    return M;
}
const P18 = 262144;
/** Este par cabe em ALGUMA lei? Devolve −1 (contradição) ou conhecidas·2^18 + tabela. `x` é a outra foto (ou a diferença das duas de fora). */
export function confere(M, x) {
    let tab = 0, conh = 0;
    for (let k = 0; k < 18; k++) { let on = 0, off = 0; const o = k * LADO; for (let y = 0; y < LADO; y++) { const m = M[o + y]; if (m) { on |= m & x[y]; off |= m & ~x[y]; } } if (on && off) return -1; if (on) tab |= 1 << k; if (on || off) conh |= 1 << k; }
    return conh * P18 + tab;
}
/** O que a lei diz da foto: { pred, nao } — `nao` marca as células em situações que o Nunc nunca viu. */
export function aplicar(lei, M) { const pred = new Uint32Array(LADO), nao = new Uint32Array(LADO); for (let k = 0; k < 18; k++) { const o = k * LADO, t = (lei.tab >> k) & 1, c = (lei.conh >> k) & 1; if (t) for (let y = 0; y < LADO; y++) pred[y] |= M[o + y]; if (!c) for (let y = 0; y < LADO; y++) nao[y] |= M[o + y]; } return { pred, nao }; }
const casa = (p, nao, x, antes) => { for (let y = 0; y < LADO; y++) if (((p[y] ^ x[y] ^ (antes ? antes[y] : 0)) & ~nao[y])) return false; return true; };
const cheias = a => { let s = 0; for (let y = 0; y < LADO; y++) s += pop32(a[y]); return s; };

// ---------------------------------------------------------------- a lei em palavras
const lista = m => [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(n => (m >> n) & 1);
export function leiEmTexto(l) {
    const f = (s) => { const viva = s ? 9 : 0, t = lista(l.tab >> viva), n = lista(~(l.conh >> viva) & 511); return { t, n }; }, a = f(0), b = f(1), e = v => v.length ? v.join(', ') : 'nenhuma';
    const base = `célula apagada acende com ${e(a.t)} vizinhas; acesa continua com ${e(b.t)}`, falta = [a.n.length ? 'apagada com ' + a.n.join(', ') : '', b.n.length ? 'acesa com ' + b.n.join(', ') : ''].filter(Boolean).join(' e ');
    return (l.ordem === 2 ? 'a foto do meio decide o que muda entre as duas de fora: ' : '') + base + (falta ? ` (nunca viu: ${falta})` : '');
}
export const leiEmRegra = l => nomeRegra(l.tab & 511, (l.tab >> 9) & 511);

// ---------------------------------------------------------------- pensar
/** Junta pares que cabem na mesma lei. A lei com mais pares é a hipótese do Nunc. */
// Apoio = fotos de saída e de chegada DIFERENTES. "Tudo acaba igual" cabe em qualquer saco e não explica nada, então conta 1, não N.
class Hipoteses {
    constructor() { this.h = []; }
    static apoio(h) { return Math.min(h.de.size, h.para.size); }
    por(cod, i, j, k = -1) { const conh = Math.floor(cod / P18), tab = cod % P18; for (const h of this.h) if (((h.tab ^ tab) & h.conh & conh) === 0) { h.tab |= tab; h.conh |= conh; h.pares.push([i, j, k]); h.de.add(i); h.para.add(j); return h; } const h = { tab, conh, pares: [[i, j, k]], de: new Set([i]), para: new Set([j]) }; this.h.push(h); return h; }
}
/** Ordena os pares pelos mais parecidos primeiro (instantes vizinhos costumam se parecer). */
function paresParecidos(fotos) { const v = []; for (let i = 0; i < fotos.length; i++) for (let j = 0; j < fotos.length; j++) if (i !== j) { let d = 0; const a = fotos[i], b = fotos[j]; for (let y = 0; y < LADO; y++) d += pop32(a[y] ^ b[y]); v.push([d, i, j]); } return v.sort((a, b) => a[0] - b[0]).map(p => [p[1], p[2]]); }

/**
 * Um Nunc diante de um saco. Gera uma vez por conferência; no fim devolve { lei, conferencias } (lei null = "não achei lei").
 * braco 'relacoes': confere qualquer par (ou trio). braco 'sequencia': confia no relógio que recebe, só confere fotos vizinhas em `relogio`.
 */
export function* procurarLei(fotos, { braco = 'relacoes', ordemMax = 2, busca = 'parecidas', ceticismo = 3, relogio = null, rnd = Math.random } = {}) {
    const n = fotos.length, M = fotos.map(classes); let k = 0; const fila = relogio || fotos.map((_, i) => i);
    for (let ordem = 1; ordem <= ordemMax; ordem++) {
        const H = new Hipoteses(), ap = Hipoteses.apoio; let melhor = null;
        if (ordem === 1) {
            let C; if (braco === 'sequencia') { C = []; for (let i = 0; i + 1 < n; i++) C.push([fila[i], fila[i + 1]]); } else if (busca === 'parecidas') C = paresParecidos(fotos); else { C = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) C.push([i, j]); for (let i = C.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [C[i], C[j]] = [C[j], C[i]]; } }
            for (const [i, j] of C) { k++; const c = confere(M[i], fotos[j]); yield k; if (c < 0) continue; const h = H.por(c, i, j); if (!melhor || ap(h) > ap(melhor)) melhor = h; if (ap(melhor) >= ceticismo && braco === 'relacoes') break; }
        } else {
            const x = new Uint32Array(LADO), olha = (a, b, c) => { for (let y = 0; y < LADO; y++) x[y] = fotos[a][y] ^ fotos[c][y]; k++; const r = confere(M[b], x); if (r >= 0) { const h = H.por(r, a, b, c); if (!melhor || ap(h) > ap(melhor)) melhor = h; } };
            if (braco === 'sequencia') for (let i = 0; i + 2 < n; i++) { olha(fila[i], fila[i + 1], fila[i + 2]); yield k; }
            else fim: for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) if (a !== b) { for (let c = a + 1; c < n; c++) if (c !== b) { olha(a, b, c); if (melhor && ap(melhor) >= ceticismo) break fim; } yield k; }
        }
        if (!melhor || ap(melhor) < ceticismo) continue;
        const lei = { ordem, tab: melhor.tab, conh: melhor.conh };
        // com a hipótese na mão, quem pensa por relações a usa para achar os parentes de cada foto e completar o que a lei ainda não viu (1 conferência por foto)
        if (braco === 'relacoes') for (const [a, b, c] of ligacoes(lei, fotos)) { let cod; if (ordem === 1) cod = confere(M[a], fotos[b]); else { const x = ouEx(fotos[a], fotos[c]); cod = confere(M[b], x); } k++; if (cod >= 0) { const conh = Math.floor(cod / P18), tab = cod % P18; if (((lei.tab ^ tab) & lei.conh & conh) === 0) { lei.tab |= tab; lei.conh |= conh; } } yield k; }
        return { lei, pares: melhor.pares, conferencias: k };
    }
    return { lei: null, pares: [], conferencias: k };
}
export function pensarTudo(fotos, op) { const g = procurarLei(fotos, op); for (;;) { const r = g.next(); if (r.done) return r.value; } }

/** Todas as ligações foto→foto que a lei afirma dentro de um saco. Para ordem 2: [antes, meio, depois], com antes < depois (vale nos dois sentidos). */
export function ligacoes(lei, fotos) {
    const L = [], n = fotos.length;
    for (let j = 0; j < n; j++) { const { pred, nao } = aplicar(lei, classes(fotos[j])); if (cheias(nao) > 40) continue; if (lei.ordem === 1) { for (let i = 0; i < n; i++) if (i !== j && casa(pred, nao, fotos[i])) L.push([j, i]); } else for (let a = 0; a < n; a++) if (a !== j) for (let c = a + 1; c < n; c++) if (c !== j && casa(pred, nao, fotos[c], fotos[a])) L.push([a, j, c]); }
    return L;
}
/** Prova: a lei tem de ligar pelo menos metade das fotos de um saco que o Nunc nunca viu. */
export function provar(lei, fotos) { const l = ligacoes(lei, fotos), possivel = fotos.length - lei.ordem, liga = Math.min(new Set(l.map(x => x[0])).size, new Set(l.map(x => x[1])).size); return { liga, possivel, vale: liga >= possivel / 2 }; }

/** O relógio: encadeia as ligações. Devolve { filas (listas de índices de fotos), maior, seta }. */
export function relogioDe(lei, fotos) {
    const L = ligacoes(lei, fotos), n = fotos.length; let filas = [], seta = true;
    if (lei.ordem === 1) {
        const dep = new Int32Array(n).fill(-1), ant = new Int32Array(n).fill(-1); for (const [i, j] of L) if (dep[i] < 0 && ant[j] < 0) { dep[i] = j; ant[j] = i; }
        const visto = new Set(); for (let i = 0; i < n; i++) if (ant[i] < 0) { const f = []; for (let k = i; k >= 0 && !visto.has(k); k = dep[k]) { visto.add(k); f.push(k); } filas.push(f); } for (let i = 0; i < n; i++) if (!visto.has(i)) { const f = []; for (let k = i; k >= 0 && !visto.has(k); k = dep[k]) { visto.add(k); f.push(k); } filas.push(f); }
        // há seta se a lei NÃO couber lida ao contrário (o depois não determina o antes)
        const M = fotos.map(classes); let volta = 0, conta = 0; const H = new Hipoteses(); for (const [i, j] of L) { conta++; const c = confere(M[j], fotos[i]); if (c >= 0) { H.por(c, j, i); volta++; } }
        seta = !(volta >= conta * 0.8 && H.h.length && Math.max(...H.h.map(h => h.pares.length)) >= conta * 0.8);
    } else {
        // cada foto do meio tem dois vizinhos; sem seta, a ponta por onde se começa é sorteio
        const viz = new Map(); for (const [a, b, c] of L) viz.set(b, [a, c]); const visto = new Set();
        for (const [ini] of [...viz.entries()].sort((p, q) => p[0] - q[0])) { if (visto.has(ini)) continue; const f = [ini]; visto.add(ini); for (const lado of [0, 1]) { let prev = ini, k = viz.get(ini)[lado]; while (k !== undefined && !visto.has(k)) { visto.add(k); lado ? f.push(k) : f.unshift(k); const v = viz.get(k); if (!v) break; const nx = v[0] === prev ? v[1] : v[0]; prev = k; k = nx; } } filas.push(f); }
        for (let i = 0; i < n; i++) if (!visto.has(i)) filas.push([i]); seta = false;
    }
    filas.sort((a, b) => b.length - a.length);
    // anel: toda foto tem vizinha dos dois lados e a fila única se fecha sobre si mesma. O tempo desse lugar é uma roda.
    const g = new Set(lei.ordem === 1 ? L.map(l => l[0]) : L.map(l => l[1])), anel = n > 2 && filas.length === 1 && g.size === n;
    return { filas, maior: filas[0]?.length || 0, seta, anel };
}
/** Concordância com a ordem verdadeira, só entre fotos que o Nunc pôs na mesma fila: +1 igual, −1 ao contrário, 0 acaso. */
export function concordancia(filas, de, anel = false) { let c = 0, d = 0; if (anel) { const f = filas[0], v = f.map(i => de[i]), z = v.indexOf(0), u = v[(z + 1) % v.length] === 1; filas = [u ? [...f.slice(z), ...f.slice(0, z)] : [...f.slice(z + 1), ...f.slice(0, z + 1)]]; }   // numa roda não há primeira foto: gira até a 0 ficar na ponta
    for (const f of filas) for (let i = 0; i < f.length; i++) for (let j = i + 1; j < f.length; j++) { const s = de[f[j]] - de[f[i]]; if (s > 0) c++; else if (s < 0) d++; } return c + d ? { tau: (c - d) / (c + d), pares: c + d } : { tau: 0, pares: 0 }; }
/** A lei é a verdadeira? Confere célula por célula em passos de um lugar novo. Situação nunca vista conta como erro. */
export function acertoReal(lei, mundo, rnd, passos = 16) {
    if (mundo.tipo === 'controle') return 0; const L = fazerLugar(mundo, rnd, passos + 2); let certas = 0, tot = 0;
    for (let t = 1; t + 1 < L.length; t++) { const { pred, nao } = aplicar(lei, classes(L[t])), alvo = L[t + 1], ant = lei.ordem === 2 ? L[t - 1] : null; for (let y = 0; y < LADO; y++) { certas += 32 - pop32((pred[y] ^ alvo[y] ^ (ant ? ant[y] : 0)) | nao[y]); tot += 32; } }
    return certas / tot;
}

// ---------------------------------------------------------------- o poder: ler o próprio futuro
/** Com a lei que ele mesmo provou, o Nunc diz como o lugar dele estará em T passos; o universo confere com a lei verdadeira. */
export function lerFuturo(lei, mundo, semente, T) {
    const L = fazerLugar(mundo, sorteio(semente)); const agora = L[L.length - 1], ant = L[L.length - 2];
    const anda = (B, S) => {
        if (lei.ordem === 1 && mundo.tipo === 'ordem') { const b = new Bloco({ B: B & ~1, S }); return b.paraLinhas(b.saltarToro(b.deLinhas(agora, 1, 5), T), 1); }
        let p = ant, a = agora; for (let t = 0; t < T; t++) { const n = ouEx(umPasso(a, B, S), p); p = a; a = n; } return a;
    };
    const dele = anda(lei.tab & 511, (lei.tab >> 9) & 511), real = anda(mundo.regra.B, mundo.regra.S); let e = 0; for (let y = 0; y < LADO; y++) e += pop32(dele[y] ^ real[y]); return { T, erradas: e, total: LADO * 32, dele, real, agora };
}

// ---------------------------------------------------------------- pergunta 1: perceber de dentro
export function* pergunta1({ lugares = 12, semente = 1 } = {}) {
    const rnd = sorteio(semente), R = {};
    for (const tipo of ['ordem', 'maodupla', 'controle']) {
        const r = R[tipo] = { tipo, n: 0, propostas: 0, provadas: 0, certas: 0, taus: [], filas: [], comSeta: 0, aneis: 0, conferencias: 0, casos: [] };
        for (let q = 0; q < lugares; q++) {
            const mundo = criarMundo(tipo, Math.floor(rnd() * 2 ** 32)), s1 = embaralhar(fazerLugar(mundo, rnd), rnd), s2 = embaralhar(fazerLugar(mundo, rnd), rnd);
            const p = pensarTudo(s1.fotos, { rnd }); r.n++; r.conferencias += p.conferencias; const caso = { regra: mundo.regra.nome, lei: null };
            if (p.lei) { r.propostas++; const pv = provar(p.lei, s2.fotos); caso.lei = leiEmTexto(p.lei); if (pv.vale) { r.provadas++; const ac = acertoReal(p.lei, mundo, rnd), rl = relogioDe(p.lei, s1.fotos), t = concordancia(rl.filas, s1.de, rl.anel); if (rl.anel) r.aneis++; caso.anel = rl.anel; if (ac >= 0.995) r.certas++; r.taus.push(t.tau); r.filas.push(rl.filas.length); if (rl.seta) r.comSeta++; caso.tau = t.tau; caso.seta = rl.seta; caso.acerto = ac; caso.maior = rl.maior; } }
            r.casos.push(caso); yield { feito: r.n, tipo, R };
        }
    }
    return R;
}

// ---------------------------------------------------------------- pergunta 4: pensar em sequência ou em relações
export const RELOGIOS = [0, 30, 60, 100];
export function* pergunta4({ repeticoes = 16, semente = 4, falta = 25 } = {}) {
    const rnd = sorteio(semente), G = []; for (const quebrado of RELOGIOS) for (const braco of ['sequencia', 'relacoes']) G.push({ quebrado, braco, n: 0, certas: 0, conferencias: 0 });
    for (let q = 0; q < repeticoes; q++) {
        const mundo = criarMundo('ordem', Math.floor(rnd() * 2 ** 32)), L = fazerLugar(mundo, rnd), vivas = L.map((_, i) => i).filter(() => rnd() * 100 >= falta), base = vivas.map(i => L[i]), sX = Math.floor(rnd() * 2 ** 32);
        for (const g of G) {
            // o relógio: começa certo; uma fração das posições troca de lugar entre si
            const r2 = sorteio(sX + g.quebrado), relogio = base.map((_, i) => i), sai = relogio.filter(() => r2() * 100 < g.quebrado), novo = embaralhar(sai, r2).fotos; sai.forEach((p, i) => { relogio[p] = novo[i]; });
            const p = pensarTudo(base, { braco: g.braco, ordemMax: 1, relogio, rnd: r2, ceticismo: 2 }); g.n++; g.conferencias += p.conferencias; if (p.lei && acertoReal(p.lei, mundo, r2) >= 0.995) g.certas++;
        }
        yield { feito: q + 1, de: repeticoes, G };
    }
    return G;
}

// ---------------------------------------------------------------- a colônia viva
const NOMES = ['Ágora', 'Hic', 'Iam', 'Semper', 'Modo', 'Olim', 'Cras', 'Heri', 'Simul', 'Usque', 'Adhuc', 'Dum', 'Quando', 'Tunc', 'Saepe', 'Mox', 'Diu', 'Interim', 'Denique', 'Rursus', 'Iterum', 'Postea', 'Antea', 'Nuper'];
export class Colonia {
    /** quebrado: % do relógio que chega trocado aos Nuncs de sequência. */
    constructor(mundo, { n = 12, semente = 7, quebrado = 40 } = {}) { this.mundo = mundo; this.rnd = sorteio(semente); this.quebrado = quebrado; this.nuncs = []; this.eventos = []; this.batidas = 0; this.nascidos = 0; this.vistas = new Set(); for (let i = 0; i < n; i++) this.nuncs.push(this._nasce(null, i % 2 ? 'relacoes' : 'sequencia')); }
    _nasce(pai, braco) {
        const r = this.rnd, g = pai ? { ...pai.genes } : { ordemMax: r() < 0.5 ? 1 : 2, busca: r() < 0.5 ? 'parecidas' : 'acaso', ceticismo: 2 + Math.floor(r() * 5) };
        if (pai) { if (r() < 0.25) g.ordemMax = 3 - g.ordemMax; if (r() < 0.25) g.busca = g.busca === 'acaso' ? 'parecidas' : 'acaso'; if (r() < 0.4) g.ceticismo = Math.max(2, Math.min(7, g.ceticismo + (r() < 0.5 ? -1 : 1))); }
        const i = this.nascidos++, n = { id: i, nome: NOMES[i % NOMES.length] + (i >= NOMES.length ? ' ' + (1 + Math.floor(i / NOMES.length)) : ''), braco, genes: g, geracao: pai ? pai.geracao + 1 : 0, provadas: 0, refutadas: 0, nadas: 0, conferencias: 0, lei: null, ultima: 'acabou de acordar', gen: null };
        n.gen = this._vida(n); return n;
    }
    *_vida(n) {
        for (;;) {   // no máximo um saco por batida
            const b0 = this.batidas, L = fazerLugar(this.mundo, this.rnd), s = embaralhar(L, this.rnd); let relogio = null;
            if (n.braco === 'sequencia') { relogio = s.de.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]).map(p => p[1]); const sai = relogio.map((_, i) => i).filter(() => this.rnd() * 100 < this.quebrado), novo = embaralhar(sai.map(i => relogio[i]), this.rnd).fotos; sai.forEach((p, i) => { relogio[p] = novo[i]; }); }
            const g = procurarLei(s.fotos, { ...n.genes, braco: n.braco, relogio, rnd: this.rnd }); let r, antes = 0; while (!(r = g.next()).done) { n.conferencias += r.value - antes; antes = r.value; yield; }
            const lei = r.value.lei; if (!lei) { n.nadas++; n.ultima = 'não achou lei neste saco'; yield; continue; }
            yield; const s2 = embaralhar(fazerLugar(this.mundo, this.rnd), this.rnd), pv = provar(lei, s2.fotos); if (!pv.vale) { n.refutadas++; n.ultima = `propôs uma lei que falhou num lugar novo (ligou ${pv.liga} de ${pv.possivel})`; yield; continue; }
            n.provadas++; 
            // a lei cresce: o que ele viu em lugares anteriores se junta ao que viu agora, se não brigar
            const v = n.lei, cresce = v && v.ordem === lei.ordem && ((v.tab ^ lei.tab) & v.conh & lei.conh) === 0; if (cresce) { lei.tab |= v.tab; lei.conh |= v.conh; }
            const rl = relogioDe(lei, s.fotos), t = concordancia(rl.filas, s.de, rl.anel), ch = lei.ordem + ':' + lei.tab + ':' + lei.conh, prim = !this.vistas.has(ch), nova = !cresce || v.conh !== lei.conh; this.vistas.add(ch); n.lei = { anel: rl.anel, ordem: lei.ordem, tab: lei.tab, conh: lei.conh, texto: leiEmTexto(lei), regra: leiEmRegra(lei), relogio: rl.maior, filas: rl.filas.length, seta: rl.seta, tau: t.tau, fila: rl.filas[0].map(i => s.de[i]) }; n.ultima = `provou uma lei e pôs ${rl.maior} fotos em fila`;
            if (nova) this.eventos.push({ tipo: 'provada', nunc: n.nome, braco: n.braco, primeira: prim, conferencias: n.conferencias, lei: n.lei, batida: this.batidas }); while (this.batidas === b0) yield; }
    }
    batida(orcamento = 6000) {
        this.batidas++; const cota = Math.ceil(orcamento / this.nuncs.length); for (const n of this.nuncs) { const ate = n.conferencias + cota; let i = 0; while (i++ < cota && n.conferencias < ate) n.gen.next(); }
        // seleção: a cada 12 batidas quem menos prova por conferência dá lugar a um filho mutante de quem mais prova. O braço do filho é sorteado: não se herda.
        if (this.batidas % 12 === 0) { const f = n => (n.provadas - 2 * n.refutadas) / Math.max(400, n.conferencias) + (n.provadas ? 0 : -1e-9 * n.conferencias), v = [...this.nuncs].filter(n => n.conferencias > 300).sort((a, b) => f(b) - f(a)); if (v.length > 2 && f(v[0]) > f(v[v.length - 1])) { const sai = v[v.length - 1], novo = this._nasce(v[0], this.rnd() < 0.5 ? 'relacoes' : 'sequencia'); this.nuncs[this.nuncs.indexOf(sai)] = novo; this.eventos.push({ tipo: 'nasceu', nunc: novo.nome, pai: v[0].nome, saiu: sai.nome, batida: this.batidas }); } }
        const e = this.eventos; this.eventos = []; return e;
    }
    resumo() { return this.nuncs.map(({ id, nome, braco, genes, geracao, provadas, refutadas, nadas, conferencias, lei, ultima }) => ({ id, nome, braco, genes, geracao, provadas, refutadas, nadas, conferencias, lei, ultima })); }
}
