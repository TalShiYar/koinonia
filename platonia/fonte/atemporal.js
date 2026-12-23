// ============================================================================
// atemporal.js — truques de programação que tratam o tempo como RELAÇÃO, não como passo · v1.0 (2026-12-22)
//
// A semente é o capítulo 28 do HPMOR: a varinha não "muda" a borracha ao longo do tempo, ela impõe uma relação entre
// passado e futuro. Em programa isso vira cinco ferramentas, todas sem dependências (navegador ou Node ≥ 18):
//
//   Bloco        o filme já no rolo: guarda pedaços de espaço-tempo prontos e salta 2^j passos sem calcular o meio
//                (algoritmo HashLife, Bill Gosper, 1984). O(log T) em mundos com repetição; em mundo caótico PERDE, e avisa.
//   SoOndeMuda   a borracha pela metade: planilha de regras em que só recalcula o que depende do que mudou. Se o resultado
//                novo é igual ao velho, o recálculo para ali ("para quem vem depois, o tempo não passou").
//   Agenda       entre dois acontecimentos nada é calculado: o valor em qualquer instante sai de uma conta direta, O(1).
//   saltarAfim   x(t+1) = M·x(t) + b, direto para qualquer T em O(log T). saltarCiclo faz o mesmo quando o sistema se repete.
//   resolverSAT  "sei reconhecer a resposta, não sei achá-la": busca que, a cada passo, só confere as regras tocadas.
//                Não é o Vira-Tempo de verdade: a busca continua custando.
//
// Uso:  import { Bloco, lerRegra, SoOndeMuda, Agenda, saltarAfim, resolverSAT } from './atemporal.js';
// ============================================================================

export const pop32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return Math.imul((x + (x >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24; };

/** Sorteio reproduzível (mulberry32): a mesma semente dá sempre a mesma história. */
export function sorteio(semente) {
    let s = semente >>> 0;
    return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** "B3/S23" → { B, S, nome }: B e S são máscaras de bits do número de vizinhas vivas (0–8) que faz nascer / sobreviver. */
export function lerRegra(txt) {
    const m = /^\s*b?([0-8]*)\s*\/?\s*s?([0-8]*)\s*$/i.exec(String(txt)); if (!m) throw new Error('regra ilegível: ' + txt);
    const f = d => [...d].reduce((a, c) => a | (1 << +c), 0), B = f(m[1]), S = f(m[2]);
    if (B & 1) throw new Error('B0 não é aceito: o vazio inteiro acenderia de uma vez');
    return { B, S, nome: nomeRegra(B, S) };
}
export const nomeRegra = (B, S) => { const d = m => [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(i => (m >> i) & 1).join(''); return 'B' + d(B) + '/S' + d(S); };

// ---------------------------------------------------------------- passo a passo (a régua contra a qual o salto é conferido)
/** Um passo num toro de w palavras de 32 colunas por h linhas. Bit x da palavra = coluna x. O(w·h). */
export function passoToro(src, dst, w, h, B, S) {
    for (let y = 0; y < h; y++) {
        const u = ((y + h - 1) % h) * w, m = y * w, d = ((y + 1) % h) * w;
        for (let i = 0; i < w; i++) {
            const e = (i + w - 1) % w, r = (i + 1) % w;
            const u0 = src[u + i], m0 = src[m + i], d0 = src[d + i];
            const uL = (u0 << 1) | (src[u + e] >>> 31), uR = (u0 >>> 1) | (src[u + r] << 31);
            const mL = (m0 << 1) | (src[m + e] >>> 31), mR = (m0 >>> 1) | (src[m + r] << 31);
            const dL = (d0 << 1) | (src[d + e] >>> 31), dR = (d0 >>> 1) | (src[d + r] << 31);
            const a = uL ^ u0, s0 = a ^ uR, c0 = (uL & u0) | (a & uR), b = dL ^ d0, s1 = b ^ dR, c1 = (dL & d0) | (b & dR), s2 = mL ^ mR, c2 = mL & mR;
            const q = s0 ^ s1, o = q ^ s2, c3 = (s0 & s1) | (q & s2);
            const t1 = c0 ^ c1, k1 = c0 & c1, t2 = c2 ^ c3, k2 = c2 & c3, dois = t1 ^ t2, k3 = t1 & t2, quatro = k1 ^ k2 ^ k3, oito = (k1 & k2) | (k1 & k3) | (k2 & k3);
            let nasce = 0, vive = 0;
            for (let n = 0; n < 9; n++) if (((B | S) >> n) & 1) {
                const eq = (n & 1 ? o : ~o) & (n & 2 ? dois : ~dois) & (n & 4 ? quatro : ~quatro) & (n & 8 ? oito : ~oito);
                if ((B >> n) & 1) nasce |= eq; if ((S >> n) & 1) vive |= eq;
            }
            dst[m + i] = (nasce & ~m0) | (vive & m0);
        }
    }
    return dst;
}
export function andarToro(ini, w, h, regra, T) { let a = Uint32Array.from(ini), b = new Uint32Array(a.length); for (let t = 0; t < T; t++) { passoToro(a, b, w, h, regra.B, regra.S); const c = a; a = b; b = c; } return a; }
export function sopa(w, h, dens, rnd) { const r = new Uint32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w * 32; x++) if (rnd() < dens) r[y * w + (x >> 5)] |= 1 << (x & 31); return r; }

// ---------------------------------------------------------------- o Bloco
/** O salto não coube no limite pedido. Não é defeito: é a resposta "neste mundo não dá para pular o meio". */
export class Estouro extends Error { constructor(m) { super(m); this.name = 'Estouro'; } }
/** O aparelho recusou a memória. É outra coisa: o mundo talvez se repita, mas o celular não tem espaço para conferir. */
export class SemMemoria extends Error { constructor(m) { super(m); this.name = 'SemMemoria'; } }
const pedirEspaco = (f, n) => { try { return f(); } catch (e) { if (e instanceof RangeError) throw new SemMemoria(`o aparelho não deu memória para ${n} pedaços`); throw e; } };

export class Bloco {
    /** Teto de pedaços para todos os blocos deste programa (dentro do hub, a página baixa para 2^19: ~23 MB por bloco). */
    static teto = 1 << 21;
    constructor(regra, { maxNos = 1 << 21, maxMs = Infinity } = {}) {
        this.regra = typeof regra === 'string' ? lerRegra(regra) : regra; this.maxNos = Math.min(maxNos, Bloco.teto); this.maxMs = maxMs; this.calculados = 0; this._ate = Infinity;
        this._t4 = new Uint8Array(65536); this._tabela();
        this.n = 0; this._cap = 0; this._cresce(1 << 14); this._tam = 1 << 15; this._tab = pedirEspaco(() => new Int32Array(this._tam), this._tam).fill(-1);
        for (let i = 0; i < 2; i++) { this.lv[i] = 0; this.pop[i] = i; this.res[i] = -1; } this.n = 2; this._vazios = [0]; this._lento = new Map(); this._lentoJ = -1;
    }
    /** O futuro do miolo de cada 4×4 possível, nesta lei. */
    _tabela() {
        const { B, S } = this.regra, T = this._t4;
        for (let k = 0; k < 65536; k++) { let r = 0; for (let j = 0; j < 4; j++) { const x = 1 + (j & 1), y = 1 + (j >> 1); let c = 0; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) if (dx || dy) c += (k >> ((y + dy) * 4 + x + dx)) & 1; if (((((k >> (y * 4 + x)) & 1) ? S : B) >> c) & 1) r |= 1 << j; } T[k] = r; }
    }
    /** Esquece todos os pedaços e fica com a memória já pedida (e troca de lei, se vier outra). Os números de antes deixam de valer. */
    limpar(regra) { if (regra) { this.regra = typeof regra === 'string' ? lerRegra(regra) : regra; this._tabela(); } this.n = 2; this._tab.fill(-1); this._vazios = [0]; this._lento.clear(); this._lentoJ = -1; this.calculados = 0; return this; }
    _cresce(cap) { const g = (T, v) => { const a = pedirEspaco(() => new T(cap), cap); if (v) a.set(v); return a; }; for (const c of ['nw', 'ne', 'sw', 'se', 'res', '_prox']) this[c] = g(Int32Array, this[c]); this.lv = g(Uint8Array, this.lv); this.pop = g(Float64Array, this.pop); this._cap = cap; }
    _hash(a, b, c, d) { let h = Math.imul(a, 0x9E3779B1) ^ Math.imul(b, 0x85EBCA6B) ^ Math.imul(c, 0xC2B2AE35) ^ Math.imul(d, 0x27D4EB2F); h ^= h >>> 15; h = Math.imul(h, 0x2C1B3C6D); return (h ^ (h >>> 13)) & (this._tam - 1); }
    /** Pedaço de espaço com 4 quadrantes. Dois pedaços iguais são O MESMO número: é daí que vem toda a economia. */
    no(a, b, c, d) {
        let h = this._hash(a, b, c, d); for (let i = this._tab[h]; i >= 0; i = this._prox[i]) if (this.nw[i] === a && this.ne[i] === b && this.sw[i] === c && this.se[i] === d) return i;
        if (this.n >= this._cap) { if (this._cap >= this.maxNos) throw new Estouro('memória: ' + this.n + ' pedaços diferentes'); this._cresce(Math.min(this.maxNos, this._cap * 2)); }
        const i = this.n++; this.nw[i] = a; this.ne[i] = b; this.sw[i] = c; this.se[i] = d; this.lv[i] = this.lv[a] + 1; this.pop[i] = this.pop[a] + this.pop[b] + this.pop[c] + this.pop[d]; this.res[i] = -1;
        if (this.n > this._tam * 0.75) { this._tab = pedirEspaco(() => new Int32Array(this._tam * 2), this.n).fill(-1); this._tam *= 2; for (let k = 2; k <= i; k++) { const g = this._hash(this.nw[k], this.ne[k], this.sw[k], this.se[k]); this._prox[k] = this._tab[g]; this._tab[g] = k; } }
        else { this._prox[i] = this._tab[h]; this._tab[h] = i; }
        return i;
    }
    vazio(l) { while (this._vazios.length <= l) { const e = this._vazios[this._vazios.length - 1]; this._vazios.push(this.no(e, e, e, e)); } return this._vazios[l]; }
    /** O centro do pedaço, 2^(nível−2) passos à frente. Cada pedaço é calculado UMA vez na vida. */
    futuro(n) {
        const r0 = this.res[n]; if (r0 >= 0) return r0;
        if ((++this.calculados & 2047) === 0 && performance.now() > this._ate) throw new Estouro('tempo: ' + this.calculados + ' pedaços calculados');
        const l = this.lv[n]; let r;
        if (this.pop[n] === 0) r = this.vazio(l - 1);
        else if (l === 2) {
            const a = this.nw[n], b = this.ne[n], c = this.sw[n], d = this.se[n], N = this.nw, E = this.ne, W = this.sw, S = this.se;
            const t = this._t4[N[a] | E[a] << 1 | N[b] << 2 | E[b] << 3 | W[a] << 4 | S[a] << 5 | W[b] << 6 | S[b] << 7 | N[c] << 8 | E[c] << 9 | N[d] << 10 | E[d] << 11 | W[c] << 12 | S[c] << 13 | W[d] << 14 | S[d] << 15];
            r = this.no(t & 1, (t >> 1) & 1, (t >> 2) & 1, t >> 3);
        } else {
            const p = this._nove(n), q = p.map(k => this.futuro(k));
            r = this.no(this.futuro(this.no(q[0], q[1], q[3], q[4])), this.futuro(this.no(q[1], q[2], q[4], q[5])), this.futuro(this.no(q[3], q[4], q[6], q[7])), this.futuro(this.no(q[4], q[5], q[7], q[8])));
        }
        this.res[n] = r; return r;
    }
    _nove(n) { const a = this.nw[n], b = this.ne[n], c = this.sw[n], d = this.se[n]; return [a, this.no(this.ne[a], this.nw[b], this.se[a], this.sw[b]), b, this.no(this.sw[a], this.se[a], this.nw[c], this.ne[c]), this.no(this.se[a], this.sw[b], this.ne[c], this.nw[d]), this.no(this.sw[b], this.se[b], this.nw[d], this.ne[d]), c, this.no(this.ne[c], this.nw[d], this.se[c], this.sw[d]), d]; }
    /** O centro do pedaço, 2^j passos à frente (j ≤ nível − 2). */
    avancar(n, j) {
        const l = this.lv[n]; if (l - 2 === j) return this.futuro(n); if (l - 2 < j) throw new Error('pedaço pequeno demais para 2^' + j);
        if (this._lentoJ !== j) { this._lento.clear(); this._lentoJ = j; } const g = this._lento.get(n); if (g !== undefined) return g;
        const q = this._nove(n).map(k => this.avancar(k, j)), { nw, ne, sw, se } = this;
        const r = this.no(this.no(se[q[0]], sw[q[1]], ne[q[3]], nw[q[4]]), this.no(se[q[1]], sw[q[2]], ne[q[4]], nw[q[5]]), this.no(se[q[3]], sw[q[4]], ne[q[6]], nw[q[7]]), this.no(se[q[4]], sw[q[5]], ne[q[7]], nw[q[8]]));
        this._lento.set(n, r); return r;
    }
    _marca() { this._ate = Math.min(this.maxMs === Infinity ? Infinity : performance.now() + this.maxMs, this._prazo ?? Infinity); }
    // ---- mundo em toro (dá a volta nas bordas), lado 2^L
    deLinhas(lin, w, L) { const f = (l, x, y) => { if (l === 0) return (lin[y * w + (x >> 5)] >>> (x & 31)) & 1; const h = 1 << (l - 1); return this.no(f(l - 1, x, y), f(l - 1, x + h, y), f(l - 1, x, y + h), f(l - 1, x + h, y + h)); }; return f(L, 0, 0); }
    paraLinhas(n, w) { const L = this.lv[n], o = new Uint32Array(w << L); const f = (n, l, x, y) => { if (!this.pop[n]) return; if (l === 0) { o[y * w + (x >> 5)] |= 1 << (x & 31); return; } const h = 1 << (l - 1); f(this.nw[n], l - 1, x, y); f(this.ne[n], l - 1, x + h, y); f(this.sw[n], l - 1, x, y + h); f(this.se[n], l - 1, x + h, y + h); }; f(n, L, 0, 0); return o; }
    /** T passos à frente num toro. T até 2^52. */
    saltarToro(telha, T) {
        this._marca(); const L = this.lv[telha];
        for (let j = 0; T > 0; j++, T = Math.floor(T / 2)) { if (T % 2 === 0) continue; let p = telha; const alvo = Math.max(j + 2, L + 2); for (let l = L; l < alvo; l++) p = this.no(p, p, p, p); let r = this.avancar(p, j); while (this.lv[r] > L) r = this.nw[r]; telha = r; }
        return telha;
    }
    /**
     * O mesmo salto com pouca memória, bit a bit igual: anda os primeiros passos um a um (é no começo que quase tudo é novidade)
     * e salta o resto dobrando, esvaziando a memória entre as dobras. Medido em Life 64×64 a 2^40: 558 pedaços em vez de 49 296. Nas leis
     * que demoram a assentar o ganho é menor (B2/S345: 18 mil em vez de 41 mil), e nas caóticas não há ganho.
     */
    saltarMagro(lin, w, L, T, andar = 8192) {
        this._prazo = this.maxMs === Infinity ? Infinity : performance.now() + this.maxMs; const n0 = Math.min(T, andar); let a = andarToro(lin, w, 1 << L, this.regra, n0), R = T - n0;
        try { for (let j = 0; R > 0; j++, R = Math.floor(R / 2)) { if (R % 2 === 0) continue; if (this.n > this.maxNos / 4) this.limpar(); a = this.paraLinhas(this.saltarToro(this.deLinhas(a, w, L), 2 ** j), w); } } finally { this._prazo = Infinity; }
        return a;
    }
    // ---- mundo sem borda: células [[x, y], …] e um pedaço cujo centro é a origem
    deCelulas(cel) { let L = 3; for (const [x, y] of cel) while (Math.max(x + 1, -x, y + 1, -y) > 2 ** (L - 1)) L++; const f = (cs, l, x0, y0) => { if (!cs.length) return this.vazio(l); if (l === 0) return 1; const h = 2 ** (l - 1), q = [[], [], [], []]; for (const c of cs) q[(c[1] >= y0 + h ? 2 : 0) + (c[0] >= x0 + h ? 1 : 0)].push(c); return this.no(f(q[0], l - 1, x0, y0), f(q[1], l - 1, x0 + h, y0), f(q[2], l - 1, x0, y0 + h), f(q[3], l - 1, x0 + h, y0 + h)); }; const m = 2 ** (L - 1); return f(cel, L, -m, -m); }
    paraCelulas(n, max = 200000) { const o = [], L = this.lv[n], m = 2 ** (L - 1); const f = (n, l, x, y) => { if (!this.pop[n] || o.length >= max) return; if (l === 0) { o.push([x, y]); return; } const h = 2 ** (l - 1); f(this.nw[n], l - 1, x, y); f(this.ne[n], l - 1, x + h, y); f(this.sw[n], l - 1, x, y + h); f(this.se[n], l - 1, x + h, y + h); }; f(n, L, -m, -m); return o; }
    moldura(n) { const v = this.vazio(this.lv[n] - 1); return this.no(this.no(v, v, v, this.nw[n]), this.no(v, v, this.ne[n], v), this.no(v, this.sw[n], v, v), this.no(this.se[n], v, v, v)); }
    /** 2^j passos à frente no plano infinito. */
    saltarPlano(n, j) {
        this._marca(); while (this.lv[n] < j + 2) n = this.moldura(n); n = this.moldura(this.moldura(n)); let r = this.avancar(n, j);
        for (;;) { const l = this.lv[r]; if (l <= 3) break; const c = this.no(this.se[this.nw[r]], this.sw[this.ne[r]], this.ne[this.sw[r]], this.nw[this.se[r]]); if (this.pop[c] !== this.pop[r]) break; r = c; } return r;
    }
}

// ---------------------------------------------------------------- Só onde muda
export class SoOndeMuda {
    constructor() { this._n = new Map(); this.calculos = 0; this.poupados = 0; }
    /** Um dado que vem de fora. */
    fonte(nome, valor) { this._n.set(nome, { f: null, deps: [], filhos: [], v: valor, sujo: false, ord: this._o = (this._o || 0) + 1 }); return this; }
    /** Um valor que é RELAÇÃO entre outros: regra('area', ['lado'], l => l * l). As dependências já têm de existir. */
    regra(nome, deps, f) { const no = { f, deps: deps.map(d => { const x = this._n.get(d); if (!x) throw new Error(nome + ' depende de ' + d + ', que não existe'); return x; }), filhos: [], v: undefined, sujo: true, usado: null, ord: this._o = (this._o || 0) + 1 }; for (const d of no.deps) d.filhos.push(no); this._n.set(nome, no); return this; }
    por(nome, valor) { const x = this._n.get(nome); if (!x || x.f) throw new Error(nome + ' não é uma fonte'); if (Object.is(x.v, valor)) return this; x.v = valor; const pilha = [...x.filhos]; while (pilha.length) { const y = pilha.pop(); if (!y.sujo) { y.sujo = true; pilha.push(...y.filhos); } } return this; }
    ler(nome) { const x = this._n.get(nome); if (!x) throw new Error('não existe: ' + nome); return this._val(x); }
    _val(x) {
        if (!x.sujo) return x.v;
        // sem recursão (cadeias de milhares de células): junta os sujos de que x depende e calcula na ordem em que foram criados
        const fila = [], visto = new Set([x]), pilha = [x]; while (pilha.length) { const y = pilha.pop(); fila.push(y); for (const d of y.deps) if (d.sujo && !visto.has(d)) { visto.add(d); pilha.push(d); } }
        fila.sort((p, q) => p.ord - q.ord);
        for (const y of fila) { const a = y.deps.map(d => d.v); y.sujo = false; if (y.usado && a.every((v, i) => Object.is(v, y.usado[i]))) { this.poupados++; continue; }   // nada mudou de fato: aqui o tempo não passou
            this.calculos++; y.usado = a; y.v = y.f(...a); }
        return x.v;
    }
}

// ---------------------------------------------------------------- Agenda: só acontecimentos custam
export class Agenda {
    constructor() { this.agora = 0; this._h = []; this.acontecimentos = 0; this._o = 0; }
    /** fn(agora) acontece no instante t. Devolve um bilhete com .cancelar(). */
    marcar(t, fn) { const e = { t: Math.max(t, this.agora), o: this._o++, fn, cancelar() { this.fn = null; } }, h = this._h; let i = h.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (menor(h[p], e)) break; h[i] = h[p]; i = p; } h[i] = e; return e; }
    _tira() { const h = this._h, r = h[0], u = h.pop(); if (h.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= h.length) break; if (c + 1 < h.length && menor(h[c + 1], h[c])) c++; if (menor(u, h[c])) break; h[i] = h[c]; i = c; } h[i] = u; } return r; }
    /** Leva a agenda até o instante t, parando só onde algo acontece. O(k log n) para k acontecimentos, seja qual for t. */
    ate(t, max = Infinity) { let k = 0; while (this._h.length && this._h[0].t <= t && k < max) { const e = this._tira(); if (!e.fn) continue; this.agora = e.t; this.acontecimentos++; k++; e.fn(e.t); } if (k < max) this.agora = t; return k; }
}
const menor = (a, b) => a.t < b.t || (a.t === b.t && a.o < b.o);
/** Um valor que escorre em linha reta: lê em qualquer instante sem simular o caminho. */
export class Reta { constructor(v, taxa, t = 0) { this.v = v; this.taxa = taxa; this.t = t; } em(t) { return this.v + this.taxa * (t - this.t); } mudar(t, { valor, taxa } = {}) { this.v = valor ?? this.em(t); this.taxa = taxa ?? this.taxa; this.t = t; return this; } quando(alvo) { const dt = (alvo - this.v) / this.taxa; return this.taxa !== 0 && dt >= 0 ? this.t + dt : Infinity; } }

// ---------------------------------------------------------------- saltos de conta
/** x(T) de x(t+1) = M·x(t) + b. Com `mod` (BigInt) a conta é exata. O(d³ log T). */
export function saltarAfim(M, x, T, b = null, mod = null) {
    const big = mod !== null, z = big ? 0n : 0, u = big ? 1n : 1, c = v => big ? ((BigInt(v) % mod) + mod) % mod : v, d = M.length, D = d + 1;
    const mul = (A, C) => A.map(l => C[0].map((_, j) => { let s = z; for (let k = 0; k < D; k++) s += l[k] * C[k][j]; return big ? s % mod : s; }));
    let A = [...M.map((l, i) => [...l.map(c), c(b ? b[i] : 0)]), [...Array(d).fill(z), u]], v = [...x.map(c), u]; let t = BigInt(T);
    while (t > 0n) { if (t & 1n) v = A.map(l => { let s = z; for (let k = 0; k < D; k++) s += l[k] * v[k]; return big ? s % mod : s; }); t >>= 1n; if (t) A = mul(A, A); }
    return v.slice(0, d);
}
/** f determinística com poucos estados: acha o ciclo (Brent) e salta. Devolve { x, passos, cauda, periodo }. */
export function saltarCiclo(f, x0, T, chave = x => x, max = 1e7) {
    let pot = 1, per = 1, a = x0, b = f(x0), n = 1; while (chave(a) !== chave(b)) { if (n++ > max) throw new Estouro('sem ciclo em ' + max + ' passos'); if (pot === per) { a = b; pot *= 2; per = 0; } b = f(b); per++; }
    a = b = x0; for (let i = 0; i < per; i++) b = f(b); let cauda = 0; while (chave(a) !== chave(b)) { a = f(a); b = f(b); cauda++; }
    let r = T <= cauda ? T : cauda + Number((BigInt(T) - BigInt(cauda)) % BigInt(per)), x = x0; for (let i = 0; i < r; i++) x = f(x); return { x, passos: n + per + 2 * cauda + r, cauda, periodo: per };
}

// ---------------------------------------------------------------- SAT: reconhecer é fácil, achar custa
/** Sorteia um 3-SAT que com certeza tem resposta (a resposta plantada não é devolvida). */
export function gerarSAT(n, m, rnd) { const p = Array.from({ length: n + 1 }, () => rnd() < 0.5), cl = []; while (cl.length < m) { const v = new Set(); while (v.size < 3) v.add(1 + Math.floor(rnd() * n)); const c = [...v].map(x => rnd() < 0.5 ? x : -x); if (c.some(l => (l > 0) === p[Math.abs(l)])) cl.push(c); } return { n, cl }; }
export function lerDIMACS(txt) { let n = 0; const cl = []; let c = []; for (const l of txt.split('\n')) { const s = l.trim(); if (!s || s[0] === 'c' || s[0] === '%') continue; if (s[0] === 'p') { n = +s.split(/\s+/)[2]; continue; } for (const t of s.split(/\s+/)) { const v = parseInt(t, 10); if (!Number.isFinite(v)) throw new Error('DIMACS: "' + t + '" não é número'); if (v === 0) { if (c.length) cl.push(c); c = []; } else { c.push(v); n = Math.max(n, Math.abs(v)); } } } if (c.length) cl.push(c); if (!cl.length) throw new Error('DIMACS sem nenhuma cláusula'); return { n, cl }; }
export const confereSAT = (P, a) => P.cl.every(c => c.some(l => (l > 0) === !!a[Math.abs(l)]));
/** Busca local (ProbSAT, Balint e Schöning 2012). modo 'muda' só reconta as cláusulas tocadas; 'tudo' reconta todas (para comparar). */
export function* resolverSAT(P, { rnd = Math.random, passos = 2e6, modo = 'muda', cb = 2.06 } = {}) {
    const { n, cl } = P, m = cl.length, oc = Array.from({ length: 2 * n + 2 }, () => []), id = l => 2 * Math.abs(l) + (l < 0 ? 1 : 0);
    cl.forEach((c, i) => c.forEach(l => oc[id(l)].push(i))); const a = new Uint8Array(n + 1), nv = new Int32Array(m), onde = new Int32Array(m).fill(-1); let falsas = [];
    const poeF = i => { onde[i] = falsas.length; falsas.push(i); }, tiraF = i => { const k = onde[i], u = falsas.pop(); if (u !== i) { falsas[k] = u; onde[u] = k; } onde[i] = -1; };
    const conta = () => { falsas = []; onde.fill(-1); for (let i = 0; i < m; i++) { let k = 0; for (const l of cl[i]) if ((l > 0) === !!a[Math.abs(l)]) k++; nv[i] = k; if (!k) poeF(i); } };
    for (let v = 1; v <= n; v++) a[v] = rnd() < 0.5 ? 1 : 0; conta(); let tocadas = 0, melhor = falsas.length;
    for (let s = 1; s <= passos; s++) {
        if (!falsas.length) return { ok: confereSAT(P, a), a, passos: s - 1, tocadas };
        const c = cl[falsas[Math.floor(rnd() * falsas.length)]], pr = c.map(l => { let q = 0; for (const i of oc[id(-l)]) if (nv[i] === 1) q++; return Math.pow(cb, -q); }); let r = rnd() * pr.reduce((x, y) => x + y, 0), k = 0; while (k < c.length - 1 && (r -= pr[k]) > 0) k++;
        const l = c[k], v = Math.abs(l); a[v] ^= 1;
        if (modo === 'tudo') { conta(); tocadas += m; } else { for (const i of oc[id(l)]) if (nv[i]++ === 0) tiraF(i); for (const i of oc[id(-l)]) if (--nv[i] === 0) poeF(i); tocadas += oc[id(l)].length + oc[id(-l)].length; }
        if (falsas.length < melhor) melhor = falsas.length; if ((s & 4095) === 0) yield { passos: s, faltam: falsas.length, melhor, tocadas };
    }
    return { ok: false, a, passos, tocadas, melhor };
}
