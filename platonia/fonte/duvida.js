// ============================================================================
// duvida.js — a dúvida: o que falta para eu prever melhor? · v1.0 (2026-12-25)
//
// Prever e medir o erro já existia (previsao.js). Faltava a pergunta seguinte: ONDE está o que me falta? Cada coisa que pode
// faltar vira uma dúvida, e cada dúvida muda UMA coisa no jeito de prever: quantos exemplos ouvir, o tamanho do trecho, a hora do
// ciclo, outra medida, esquecer o passado velho, o eco do último erro, quanto confiar em si.
//
// Duvidar é apostar. Uma ficha é dividida entre todas as dúvidas. A cada previsão, cada uma aposta que o jeito dela erra menos;
// quando o futuro chega, ganha ou perde. Só vira certeza (e muda o jeito de prever dali em diante) quem multiplica a ficha inteira
// por 20. Se nada falta, a chance de alguém chegar lá por sorte é de no máximo 1 em 20 por rodada, e pode-se olhar a toda hora.
// (Isso é exato prevendo a 1 passo. A mais passos as previsões se sobrepõem, e o 1 em 20 foi conferido em simulação: PREREGISTRO.md.)
//
// Ela se alimenta do que ela mesma descobre, em três voltas: (1) o resultado de cada aposta decide o tamanho da seguinte; (2) cada
// certeza muda o que ainda falta, e as dúvidas recomeçam a partir dela (se a certeza deixar de pagar, é desfeita); (3) o que cada
// tipo de dúvida prometeu e entregou numa série vira crédito, e reparte a ficha na série seguinte.
//
// Teste por apostas: Shafer (2021). Comparar previsões em sequência: Henzi & Ziegel (2022), Choe & Ramdas (2024).
// ============================================================================
const CORAGEM = [0.1, 0.2, 0.4, 0.7], K_MAX = 64, FAIXA = 0.8;
export const PRECO_CERTEZA = 20, MIN_APOSTAS = 100, PRECO_DESFAZER = 8;
export const TIPOS_DUVIDA = { confianca: 'quanto confiar em si', exemplos: 'quantos exemplos ouvir', memoria: 'o tamanho do trecho', relogio: 'a hora do ciclo', esquecer: 'esquecer o passado velho', eco: 'o eco do último erro', medida: 'outra medida' };

/** Tudo o que se sabe até o instante t: a distância de t a cada momento do passado, o costume da hora, as escalas. Nada daqui olha depois de t. */
class Olho {
    constructor(x, { h = 1, ciclo = 0, cols = [], comeco = x.length }) {
        const n = this.n = x.length; this.x = x; this.h = h; this.P = ciclo > 1 && n > 4 * ciclo ? ciclo : 0; this.d = this.passos(x, 1); this.y = s => x[s + h] - x[s];
        // duas medidas que a própria série dá: a que distância está da média recente e quão agitada anda
        const L = this.P || 24, dist = new Float64Array(n), agit = new Float64Array(n); let a = 0, b = 0;
        for (let i = 0; i < n; i++) { a += x[i] - (i >= L ? x[i - L] : 0); b += Math.abs(this.d[i]) - (i >= L ? Math.abs(this.d[i - L]) : 0); const q = Math.min(i + 1, L); dist[i] = x[i] - a / q; agit[i] = b / q; }
        this.cols = [{ nome: `distância da média de ${L} passos`, v: dist, propria: true }, { nome: `agitação dos últimos ${L} passos`, v: agit, propria: true }, ...cols].map(c => {
            const v = Float64Array.from(c.v), o = v.slice(0, comeco).sort(), piso = o[0]; if (piso > 0 && o[Math.floor(o.length * 0.98)] > 4 * o[o.length >> 1]) for (let i = 0; i < n; i++) v[i] = Math.log(Math.max(v[i], piso / 10));   // medida de cauda longa (volume, por exemplo): em logaritmo. Decide olhando só o começo
            return { nome: c.nome, propria: !!c.propria, nivel: v, muda: this.passos(v, h) };
        });
        this.esc_ = new Map(); this.guarda = new Map(); this.livres = []; this.fs = new Float64Array(this.P); this.fn = new Int32Array(this.P); this.ate = -1; this.bd = new Float64Array(K_MAX); this.bs = new Int32Array(K_MAX);
    }
    passos(v, L) { const u = new Float64Array(v.length); for (let i = L; i < v.length; i++) u[i] = v[i] - v[i - L]; return u; }
    vetor() { return this.livres.pop() || new Float64Array(this.n); }   // reaproveita: criar um vetor por conta encheria a memória do celular de lixo
    ir(t) { this.t = t; for (const o of this.guarda.values()) this.livres.push(o); this.guarda.clear(); if (this.P) while (this.ate + 1 + this.h <= t) { const q = ++this.ate; this.fs[q % this.P] += this.y(q); this.fn[q % this.P]++; } }
    /** média e variância de um vetor até t (somas correntes) */
    escala(nome, v) { let e = this.esc_.get(nome); if (!e) this.esc_.set(nome, e = { t: 0, n: 0, m: 0, q: 0 }); while (e.t < this.t) { e.t++; const a = v[e.t] - e.m; e.n++; e.m += a / e.n; e.q += a * (v[e.t] - e.m); } return { m: e.m, v: Math.max(1e-12, e.q / Math.max(1, e.n - 1)) }; }
    costume(s) { const p = s % this.P; return this.fn[p] ? this.fs[p] / this.fn[p] : 0; }
    padrao(j, tipo) { const v = this.cols[j][tipo], e = this.escala(tipo + j, v); return Math.max(-4, Math.min(4, (v[this.t] - e.m) / Math.sqrt(e.v))); }
    trecho(m) { let o = this.guarda.get(m); if (o) return o; const { d, t } = this, fim = t - this.h, v = this.escala('d', d).v * m; o = this.vetor(); for (let s = m; s <= fim; s++) { let a = 0; for (let i = 0; i < m; i++) { const e = d[s - i] - d[t - i]; a += e * e; } o[s] = a / v; } this.guarda.set(m, o); return o; }
    extra(j, tipo) { const c = tipo + j; let o = this.guarda.get(c); if (o) return o; const v = this.cols[j][tipo], va = this.escala(c, v).v, vt = v[this.t], fim = this.t - this.h; o = this.vetor(); for (let s = 0; s <= fim; s++) { const e = v[s] - vt; o[s] = e * e / va; } this.guarda.set(c, o); return o; }
    /** O que os exemplos mais parecidos dizem. base: o costume da hora (0 sem relógio) · an: o resto · disc: a discórdia entre os exemplos */
    ouvir(c) {
        const { t, h, P, bd, bs } = this, k = c.k, D = this.trecho(c.m), E = c.cols.filter(q => q.modo === 'viz').map(q => this.extra(q.j, q.tipo)), nE = E.length, fase = c.fase && P, ft = P ? t % P : 0, ini = Math.max(c.m, c.janela ? t - h - c.janela : 0), lim = t - h - c.m; let nb = 0, pior = Infinity;   // o trecho de agora não serve de exemplo dele mesmo
        for (let s = ini; s <= lim; s++) {
            if (c.parte && (Math.imul(s + c.sal * 7919, 0x9E3779B1) >>> 30) >= c.parte) continue;
            let a = D[s]; if (a >= pior) continue; for (let i = 0; i < nE; i++) a += E[i][s]; if (fase) { let q = Math.abs(s % P - ft); if (q > P / 2) q = P - q; a += 64 * (q / P) * (q / P); } if (a >= pior) continue;
            let i = nb < k ? nb++ : k - 1; while (i > 0 && bd[i - 1] > a) { bd[i] = bd[i - 1]; bs[i] = bs[i - 1]; i--; } bd[i] = a; bs[i] = s; if (nb === k) pior = bd[k - 1];
        }
        this.nb = nb; if (!nb) return { base: 0, an: 0, disc: 0 }; const dsc = c.desconto && P; let a = 0, b = 0; for (let i = 0; i < nb; i++) { const y = this.y(bs[i]) - (dsc ? this.costume(bs[i]) : 0); a += y; b += y * y; } a /= nb;
        return { base: dsc ? this.costume(t) : 0, an: a, disc: Math.sqrt(Math.max(0, b / nb - a * a)) };
    }
}
/** Um jeito de prever e o que ele aprendeu dos próprios erros. */
class Jeito {
    constructor(c, olho, pai = null) {
        this.c = c; this.o = olho; const p = pai && pai.c.confianca ? pai : null; this.sy = p ? p.sy : 0; this.sp = p ? p.sp : 0; this.np = p ? p.np : 0; this.rr = 0; this.r2 = 0; this.ult = new Map();
        this.retas = c.cols.filter(q => q.modo === 'reta').map(q => { const v = pai && pai.retas.find(z => z.q.j === q.j && z.q.tipo === q.tipo); return { q, a: v ? v.a : 0, b: v ? v.b : 0 }; });
    }
    prever(e) {
        const o = this.o, I = { an: e.an, l: 1 }; if (this.c.confianca) { const v = this.np ? this.sp / this.np : 0; I.l = v ? Math.max(0, Math.min(1.5, (this.sy + 20 * v) / (this.sp + 20 * v))) : 1; }
        let p = e.base + I.l * e.an; I.base = e.base; I.z = this.retas.map(r => o.padrao(r.q.j, r.q.tipo)); this.retas.forEach((r, i) => { p += r.a / (r.b + 20) * I.z[i]; }); I.semEco = p;
        if (this.c.eco) { const u = this.ult.get(o.t - o.h); if (u !== undefined && this.r2) p += Math.max(-1, Math.min(1, this.rr / (this.r2 * 1.05))) * u; } I.p = p; return I;
    }
    aprender(s, I, y) {
        if (this.c.confianca) { this.sy += I.an * (y - I.base); this.sp += I.an * I.an; this.np++; } const r = y - I.base - I.l * I.an; this.retas.forEach((l, i) => { l.a += r * I.z[i]; l.b += I.z[i] * I.z[i]; });
        if (this.c.eco) { const e = y - I.semEco, u = this.ult.get(s - this.o.h); if (u !== undefined) { this.rr += e * u; this.r2 += u * u; } this.ult.set(s, e); this.ult.delete(s - 4 * this.o.h - 4); }
    }
}
/**
 * A ficha de uma dúvida. Metade entra na mesa já; a outra metade entra aos poucos, um pedacinho por previsão, porque uma ajuda pode só começar no meio da série (a lei muda, a medida acorda).
 * Quatro coragens (a fração apostada) × h filas (previsões a h passos se sobrepõem). A riqueza é a média delas.
 */
class Ficha {
    constructor(h, resta) { this.h = h; this.A = new Float64Array(4 * h).fill(0.5); this.R = new Float64Array(h).fill(0.5); this.pinga = 0.5 * h / Math.max(h, resta); this.n = this.na = 0; this.a = this.g = this.eb = 0; }
    /** o tamanho do lance se decide antes de o futuro chegar: a diferença de erro nunca passa da diferença entre os dois palpites */
    lance(pb, pc) { const a = Math.abs(pc - pb); this.na++; this.a += (a - this.a) / Math.min(this.na, 100); return Math.max(a, 2 * this.a) || 1; }
    fecha(t, L, eb, ec) { const z = Math.max(-1, Math.min(1, (eb - ec) / L)), f = t % this.h, w = Math.min(this.R[f], this.pinga); this.R[f] -= w; for (let c = 0; c < 4; c++) this.A[4 * f + c] = (this.A[4 * f + c] + w) * (1 + CORAGEM[c] * z); this.n++; this.g += eb - ec; this.eb += eb; }
    get valor() { let s = 0; for (let f = 0; f < this.h; f++) s += this.R[f] + (this.A[4 * f] + this.A[4 * f + 1] + this.A[4 * f + 2] + this.A[4 * f + 3]) / 4; return s / this.h; }
    get promete() { return this.eb ? this.g / this.eb : 0; }
}
const chaveJeito = c => [c.m, c.k, c.janela | 0, c.fase ? 1 : 0, c.desconto ? 1 : 0, c.parte | 0, c.sal | 0, ...c.cols.filter(q => q.modo === 'viz').map(q => q.j + q.tipo)].join();
/** As dúvidas que cabem no jeito atual. Cada uma muda uma coisa só (partir da hora do ciclo já vem com quanto confiar no resto). */
function duvidasDe(c, o) {
    const D = [], n = o.n, por = (tipo, nome, muda) => D.push({ tipo, nome, muda });
    if (!c.confianca) por('confianca', 'medir quanto confiar no próprio palpite', { confianca: true });
    for (const k of [c.k >> 1, c.k * 2, c.k * 4]) if (k >= 2 && k <= K_MAX) por('exemplos', `ouvir ${k} exemplos em vez de ${c.k}`, { k });
    for (const m of [c.m >> 1, c.m * 2, c.m * 4]) if (m >= 1 && m <= 64 && m * 8 < n) por('memoria', `comparar trechos de ${m} em vez de ${c.m}`, { m });
    if (o.P && !c.desconto) por('relogio', 'partir do que costuma acontecer a esta hora', { desconto: true, confianca: true });
    if (o.P && !c.fase) por('relogio', 'preferir exemplos da mesma hora', { fase: true });
    for (const W of [Math.round(n / 3), Math.round(n / 6)]) if (W >= 80 && (!c.janela || W < c.janela)) por('esquecer', `usar só os últimos ${W}`, { janela: W });
    if (!c.eco) por('eco', 'somar parte do último erro', { eco: true });
    o.cols.forEach((q, j) => { for (const [tipo, modo] of [['nivel', 'reta'], ['muda', 'reta'], ['nivel', 'viz']]) if (!c.cols.some(z => z.j === j && z.tipo === tipo && z.modo === modo)) D.push({ tipo: 'medida', nome: q.nome + (tipo === 'muda' ? ` (quanto mudou${o.h > 1 ? ` em ${o.h} passos` : ''})` : modo === 'viz' ? ' (para escolher os exemplos)' : ''), medida: q.nome, propria: q.propria, col: { j, tipo, modo } }); });
    return D;
}
const jeitoCom = (c, d) => d.col ? { ...c, cols: [...c.cols, d.col] } : { ...c, ...d.muda };
const jeitoSem = (c, d) => { if (d.col) return { ...c, cols: c.cols.filter(q => q !== d.col) }; const o = { ...c }; for (const p in d.muda) o[p] = d.antes[p]; return o; };
/** Divide a ficha: primeiro por tipo (mais para o tipo que já pagou o que prometeu em outras séries), depois por igual dentro do tipo. A soma é sempre 1: o crédito muda quem descobre antes, não a chance de se enganar. */
export function dividirFicha(D, credito = {}) { const T = [...new Set(D.map(d => d.tipo))], w = T.map(t => Math.max(0.1, credito[t] ?? 0.5)), s = w.reduce((a, b) => a + b, 0); for (const d of D) d.parte = w[T.indexOf(d.tipo)] / s / D.filter(e => e.tipo === d.tipo).length; return D; }

/**
 * Percorre a série uma vez, do começo ao fim, sempre prevendo antes de ver. Devolve o erro do jeito fixo e o de quem duvida, nas
 * mesmas previsões, o que virou certeza, o que foi desfeito, o que continua aberto e a próxima previsão com a faixa de dúvida.
 * cols: [{ nome, v }] outras medidas, do mesmo tamanho de x. credito: { tipo: 0..1 }, aprendido em OUTRAS séries.
 */
export function* duvidar(x, { h = 1, ciclo = 0, cols = [], m = 8, k = 8, inicio = 0.1, desde = null, credito = {}, maxCertezas = 6 } = {}) {
    const n = x.length, P = ciclo > 1 && n > 4 * ciclo ? ciclo : 0, t0 = Math.max(4 * m + h, desde ?? Math.floor(n * inicio), P ? 2 * P + h : 0), o = new Olho(x, { h, ciclo, cols, comeco: t0 }), c0 = { m, k, cols: [] }, fixo = new Jeito(c0, o), certezas = [], desfeitas = [], fila = [], serie = [], S = { n: 0, fixo: 0, duvida: 0, parado: 0, ciclo: 0 }, F = { r: [], e: 0, dentro: 0, n: 0 };
    let atual = new Jeito(c0, o), D;
    const abrir = t => { const resta = n - h - t; D = dividirFicha(duvidasDe(atual.c, o), credito); for (const d of D) { d.jeito = new Jeito(jeitoCom(atual.c, d), o, atual); d.ficha = new Ficha(h, resta); } for (const c of certezas) { c.jeitoSem = new Jeito(jeitoSem(atual.c, c), o, atual); c.volta = new Ficha(h, resta); } }; abrir(t0);
    // a faixa: o erro que cobriu 80% das últimas previsões, maior quando os exemplos discordam entre si
    const faixa = disc => { if (F.r.length < 40) return null; const v = F.r.slice(-300).sort((a, b) => a - b); return v[Math.min(v.length - 1, Math.ceil(FAIXA * (v.length + 1)) - 1)] * (F.e / F.n + disc); };
    for (let t = t0; t < n; t++) {
        const f = fila.length && fila[0].t + h <= t ? fila.shift() : null;
        if (f) {   // o que foi previsto h passos atrás acabou de acontecer: conferir, pagar, aprender
            const y = o.y(f.t), e = I => Math.abs(y - I.p), ea = e(f.a); S.n++; S.fixo += e(f.f); S.duvida += ea; S.parado += Math.abs(y); if (o.P) S.ciclo += Math.abs(y - f.costume); serie.push([f.t + h, x[f.t + h], x[f.t] + f.a.p, x[f.t] + f.f.p, x[f.t], f.disc, o.P ? x[f.t] + f.costume : null, f.faixa]);
            if (f.faixa != null) { F.v = (F.v | 0) + 1; if (ea <= f.faixa) F.dentro++; } F.n++; F.e += ea; F.r.push(ea / (F.e / F.n + f.disc || 1)); fixo.aprender(f.t, f.f, y);
            if (f.de === atual) {
                atual.aprender(f.t, f.a, y); D.forEach((d, i) => { d.ficha.fecha(f.t, f.L[i], ea, e(f.p[i])); d.jeito.aprender(f.t, f.p[i], y); });
                certezas.forEach((c, i) => { const es = e(f.s[i]); c.volta.fecha(f.t, f.V[i], ea, es); c.jeitoSem.aprender(f.t, f.s[i], y); c.ganho += es - ea; c.base += es; c.n++; });
                let q = null; if (certezas.length < maxCertezas) for (const d of D) if (d.ficha.n >= MIN_APOSTAS && d.parte * d.ficha.valor >= PRECO_CERTEZA && (!q || d.parte * d.ficha.valor > q.parte * q.ficha.valor)) q = d;
                const z = certezas.find(c => c.volta.n >= MIN_APOSTAS / 2 && c.volta.valor >= PRECO_DESFAZER);
                if (q) { const c = { tipo: q.tipo, nome: q.nome, medida: q.medida, propria: q.propria, em: t, conferidas: q.ficha.n, prometeu: q.ficha.promete, col: q.col, muda: q.muda, antes: {}, ganho: 0, base: 0, n: 0 }; for (const p in q.muda || {}) c.antes[p] = atual.c[p]; certezas.push(c); atual = q.jeito; abrir(t); }
                else if (z) { certezas.splice(certezas.indexOf(z), 1); desfeitas.push({ tipo: z.tipo, nome: z.nome, em: z.em, desfeita: t, prometeu: z.prometeu, entregou: z.ganho / z.base }); atual = z.jeitoSem; abrir(t); }
            }
        }
        if (t + h < n) {   // prever daqui, com o que se sabe até t
            o.ir(t); const G = new Map(), ouve = c => { const q = chaveJeito(c); let v = G.get(q); if (!v) G.set(q, v = o.ouvir(c)); return v; }, a = ouve(atual.c), g = { t, de: atual, a: atual.prever(a), f: fixo.prever(ouve(c0)), disc: a.disc, faixa: faixa(a.disc), costume: o.P ? o.costume(t) : 0 };
            g.p = D.map(d => d.jeito.prever(ouve(d.jeito.c))); g.L = D.map((d, i) => d.ficha.lance(g.a.p, g.p[i].p)); g.s = certezas.map(c => c.jeitoSem.prever(ouve(c.jeitoSem.c))); g.V = certezas.map((c, i) => c.volta.lance(g.a.p, g.s[i].p)); fila.push(g);
        }
        if ((t - t0) % 8 === 7) yield { feito: t - t0 + 1, de: n - t0 };
    }
    o.ir(n - 1); const ag = o.ouvir(atual.c), E = {}; for (const c of ['fixo', 'duvida', 'parado', 'ciclo']) E[c] = c === 'ciclo' && !o.P ? null : S[c] / S.n;
    return { n, t0, h, ciclo: o.P, pontos: S.n, erros: E, serie, jeito: atual.c, proximo: { valor: x[n - 1] + atual.prever(ag).p, faixa: faixa(ag.disc), agora: x[n - 1] }, cobriu: F.v ? F.dentro / F.v : null,
        certezas: certezas.map(({ tipo, nome, medida, propria, em, conferidas, prometeu, ganho, base, n }) => ({ tipo, nome, medida, propria, em, conferidas, prometeu, entregou: base ? ganho / base : null, n })), desfeitas,
        abertas: D.map(d => { const v = d.parte * d.ficha.valor, cresce = d.ficha.n ? Math.log(d.ficha.valor) / d.ficha.n : 0; return { tipo: d.tipo, nome: d.nome, medida: d.medida, propria: d.propria, parte: d.parte, fichas: v, provado: Math.max(0, Math.min(1, Math.log(d.ficha.valor) / Math.log(PRECO_CERTEZA / d.parte))), promete: d.ficha.promete, conferidas: d.ficha.n, faltam: cresce > 1e-4 ? Math.ceil(Math.log(PRECO_CERTEZA / v) / cresce) : null }; }).sort((a, b) => b.fichas - a.fichas) };
}
/**
 * O crédito de cada tipo de dúvida, aprendido em outras séries: em quantas valeu, e quanto entregou do que prometeu. Sem história, 0,5.
 * livro: { chave: { tipos: { tipo: null | { prometeu, entregou } } } } · menos: a série de agora fica de fora (senão ela contaria a mesma prova duas vezes).
 */
export function creditoDe(livro, menos = null) {
    const C = {}; for (const c in livro) if (c !== menos) for (const [t, r] of Object.entries(livro[c].tipos || {})) { const q = C[t] ||= { n: 0, a: 0 }; q.n++; if (r && r.prometeu > 0) q.a += Math.max(0, Math.min(1, r.entregou / r.prometeu)); }
    for (const t in C) C[t] = (C[t].a + 1) / (C[t].n + 2); return C;
}
/** Um gerador até o fim, sem ver o meio. */
export const ateOFim = g => { let r; while (!(r = g.next()).done); return r.value; };

/**
 * Do que é feito o erro que sobrou. Refaz o fim da série com o jeito final, com metade e com um quarto dos exemplos (sorteados, não os mais novos), e olha os vizinhos mais próximos:
 *  - se quem tem metade dos exemplos erra bem mais, faltam exemplos (e `ganhoDoPassado` diz quanto se espera de mais passado);
 *  - se até os vizinhos quase iguais têm futuros diferentes, o que os separa não está em nada do que eu vejo (teste gama: Stefánsson, Končar e Jones, 1997). Pode ser uma medida que falta, pode ser sorte: por dentro, não dá para saber qual.
 */
export function* examinar(x, { jeito: c, t0, desde = null }, { h = 1, ciclo = 0, cols = [], maxPontos = 500 } = {}) {
    const n = x.length, o = new Olho(x, { h, ciclo, cols, comeco: t0 }), ini = desde ?? Math.max(t0, Math.floor(0.6 * n), n - h - 3 * maxPontos), passo = Math.max(1, Math.floor((n - h - ini) / maxPontos));
    const J = [[4, 0], [2, 0], [2, 1], [1, 0], [1, 1], [1, 2], [1, 3]].map(([parte, sal]) => ({ parte, j: new Jeito(parte === 4 ? c : { ...c, parte, sal }, o), fila: [], e: 0, e2: 0, n: 0 })), P = 10, dl = new Float64Array(P), gm = new Float64Array(P); let ng = 0, y2 = 0, ny = 0;
    for (let t = ini; t + h < n; t++) {
        o.ir(t); for (const a of J) { while (a.fila.length && a.fila[0][0] + h <= t) { const [s, I] = a.fila.shift(); a.j.aprender(s, I, o.y(s)); } if (a.parte < 4 && t % passo) continue; const I = a.j.prever(o.ouvir(a.j.c)), e = Math.abs(o.y(t) - I.p); a.fila.push([t, I]); if (t % passo === 0) { a.e += e; a.e2 += e * e; a.n++; } }
        if (t % passo === 0) { const y = o.y(t); y2 += y * y; ny++; o.ouvir({ ...c, k: P }); if (o.nb === P) { const cb = c.desconto && o.P ? s => o.costume(s) : () => 0, yt = y - cb(t); let sd = 0, sg = 0; for (let p = 0; p < P; p++) { const g = o.y(o.bs[p]) - cb(o.bs[p]) - yt; sd += o.bd[p]; sg += g * g / 2; dl[p] += sd / (p + 1); gm[p] += sg / (p + 1); } ng++; } }
        if ((t - ini) % 8 === 7) yield { feito: t - ini + 1, de: n - h - ini };
    }
    const med = (q, k) => { const v = J.filter(a => a.parte === q); return v.reduce((s, a) => s + a[k] / a.n, 0) / v.length; };
    let mx = 0, my = 0; for (let p = 0; p < P; p++) { mx += dl[p] / P; my += gm[p] / P; } let sxy = 0, sxx = 0; for (let p = 0; p < P; p++) { sxy += (dl[p] - mx) * (gm[p] - my); sxx += (dl[p] - mx) ** 2; }
    const gama = ng ? Math.max(0, (my - (sxx ? Math.max(0, sxy / sxx) : 0) * mx) / ng) : null, tot = y2 / ny, q2 = med(4, 'e2'), naoVejo = gama == null ? null : Math.min(1, Math.min(q2, gama) / tot), jaSei = Math.max(0, 1 - q2 / tot);
    return { passado: { um: med(4, 'e'), meio: med(2, 'e'), quarto: med(1, 'e') }, partes: { jaSei, exemplos: naoVejo == null ? null : Math.max(0, 1 - jaSei - naoVejo), naoVejo }, pontos: ny, desde: ini, tamanho: n };
}
/** Quanto o erro deve cair se o passado ficar `vezes` maior, pela curva de quem ouviu um quarto, metade e tudo. Se a curva já vem perdendo força, conta que vai perder mais; se parece ganhar força, desconfia e fica com a média. */
export function ganhoDoPassado({ um, meio, quarto }, vezes = 2) {
    const r1 = meio / quarto, r2 = um / meio; if (!(r2 < 1) || !(vezes > 1)) return 0;
    return 1 - Math.min(1, r2 > r1 ? r2 * r2 / r1 : Math.sqrt(Math.min(1, r1) * r2)) ** Math.log2(vezes);
}
