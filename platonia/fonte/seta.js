// ============================================================================
// seta.js — pergunta 6: de onde vem a seta do tempo? · v1.0 (2026-12-23)
//
// Na mão dupla (depois = lei(agora) XOR antes) a lei não tem sentido preferido: o Nunc monta a fila e não sabe para que lado
// ela corre. Barbour, Koslowski e Mercati (2014, arXiv:1409.0917): se em algum ponto o mundo esteve arrumado, ele se
// desarruma para os DOIS lados, e quem mora em cada lado chama aquele ponto de passado. Um passado, dois futuros.
//
// O teste: um saco de 30 fotos embaralhadas → o Nunc acha a lei e monta a fila → o peso de cada foto (quantos pedaços
// diferentes são precisos para montá-la) → o ponto mais leve e as duas setas. Três mundos: quase vazio num momento, cheio
// e arrumado num momento, e o controle, que nunca foi simples. Critérios no PREREGISTRO (P-SETA-1), escritos antes.
// ============================================================================
import { sorteio, pop32, nomeRegra } from './atemporal.js';
import { LADO, umPasso, embaralhar, pensarTudo, relogioDe, concordancia } from './nuncs.js';

export const MUNDOS6 = { vazio: 'quase vazio num momento', arrumado: 'cheio e arrumado num momento', controle: 'nunca foi simples (controle)' };
const PASSOS6 = 14, REMENDO = 6, LADRILHO = 8;

/** Peso: quantos pedaços diferentes montam a foto. A foto é cortada em 4, cada quarto em 4… e pedaço repetido conta uma vez só (a conta do Bloco). */
export function pesoFoto(a) {
    const M = new Map(); let n = 0;
    const f = (l, x, y) => { if (!l) return (a[y] >>> x) & 1; const h = 1 << (l - 1), k = `${l}:${f(l - 1, x, y)},${f(l - 1, x + h, y)},${f(l - 1, x, y + h)},${f(l - 1, x + h, y + h)}`; let i = M.get(k); if (i === undefined) M.set(k, i = 2 + n++); return i; };
    f(5, 0, 0); return n;
}
export const acesas = a => { let s = 0; for (const v of a) s += pop32(v); return s; };

function fotoInicial(tipo, rnd) {
    const a = new Uint32Array(LADO), o = (LADO - REMENDO) >> 1;
    if (tipo === 'controle') { for (let y = 0; y < LADO; y++) for (let x = 0; x < LADO; x++) if (rnd() < 0.35) a[y] |= 1 << x; return a; }
    if (tipo === 'arrumado') { const t = Array.from({ length: LADRILHO * LADRILHO }, () => rnd() < 0.4); for (let y = 0; y < LADO; y++) for (let x = 0; x < LADO; x++) if (t[(y % LADRILHO) * LADRILHO + x % LADRILHO]) a[y] |= 1 << x; }
    for (let y = o; y < o + REMENDO; y++) for (let x = o; x < o + REMENDO; x++) { a[y] &= ~(1 << x); if (rnd() < 0.35) a[y] |= 1 << x; }
    return a;
}
/** 30 fotos seguidas de um mundo de mão dupla, com as duas do momento simples no meio. A mesma lei leva para a frente e para trás. */
export function fazerMundo6(tipo, rnd) {
    for (let k = 0; k < 60; k++) {
        let B, S; do { B = Math.floor(rnd() * 512) & ~1; S = Math.floor(rnd() * 512); } while (!B);
        const passo = (a, p) => { const n = umPasso(a, B, S); for (let y = 0; y < LADO; y++) n[y] ^= p[y]; return n; }, F = [fotoInicial(tipo, rnd), fotoInicial(tipo, rnd)];
        for (let t = 0; t < PASSOS6; t++) F.push(passo(F[F.length - 1], F[F.length - 2])); for (let t = 0; t < PASSOS6; t++) F.unshift(passo(F[0], F[1]));
        if (new Set(F.map(f => f.join())).size === F.length) return { tipo, regra: nomeRegra(B, S), fotos: F };   // fotos repetidas: o mundo não se mexeu; sorteia outra lei
    }
    return null;
}
function correl(v, x) { const n = v.length, ma = v.reduce((a, b) => a + b, 0) / n, mb = x.reduce((a, b) => a + b, 0) / n; let s = 0, p = 0, q = 0; for (let i = 0; i < n; i++) { s += (v[i] - ma) * (x[i] - mb); p += (v[i] - ma) ** 2; q += (x[i] - mb) ** 2; } return p && q ? s / Math.sqrt(p * q) : 0; }
/** Duas setas saindo do ponto mais leve da fila? */
export function duasSetas(c) {
    const s = c.map((_, i) => (c[Math.max(0, i - 1)] + c[i] + c[Math.min(c.length - 1, i + 1)]) / 3); let k = 0; s.forEach((v, i) => { if (v < s[k]) k = i; });
    const e = c.slice(0, k + 1), d = c.slice(k), esq = correl(e, e.map((_, i) => k - i)), dir = correl(d, d.map((_, i) => i)); return { k, esq, dir, ok: k > 3 && k < c.length - 4 && esq > 0.8 && dir > 0.8 };
}
/** Só fotos soltas, sem lei e sem fila: das duas fotos do mesmo lado, a mais pesada é a mais distante do momento simples? Empate vale meio. */
function soltas(F, medida) { const c = F.map(medida), m = F.length / 2; let certo = 0, n = 0; for (const [ini, d] of [[m, 1], [m - 1, -1]]) for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) { const a = c[ini + d * i], b = c[ini + d * j]; certo += b > a ? 1 : b === a ? 0.5 : 0; n++; } return certo / n; }

export function* pergunta6({ mundos = 80, semente = 6 } = {}) {
    const rnd = sorteio(semente), R = {};
    for (const tipo of Object.keys(MUNDOS6)) {
        const r = R[tipo] = { tipo, n: 0, filas: 0, tau: 0, duas: 0, duasAcesas: 0, lugar: 0, soltas: 0, soltasAcesas: 0, curva: [], exemplo: null };
        for (let q = 0; q < mundos; q++) {
            const m = fazerMundo6(tipo, rnd); r.n++; if (!m) continue; const s = embaralhar(m.fotos, rnd), p = pensarTudo(s.fotos, { rnd }); r.soltas += soltas(m.fotos, pesoFoto); r.soltasAcesas += soltas(m.fotos, acesas);
            const rl = p.lei ? relogioDe(p.lei, s.fotos) : null;
            if (rl && rl.maior >= 0.8 * m.fotos.length) {
                r.filas++; r.tau += Math.abs(concordancia(rl.filas, s.de, rl.anel).tau); const fila = rl.filas[0], c = fila.map(i => pesoFoto(s.fotos[i])), d = duasSetas(c);
                if (d.ok) r.duas++; if (duasSetas(fila.map(i => acesas(s.fotos[i]))).ok) r.duasAcesas++; if (Math.abs(s.de[fila[d.k]] - (PASSOS6 + 0.5)) <= 1.5) r.lugar++;
                if (fila.length === m.fotos.length) r.curva.push(c);
                if (!r.exemplo && (d.ok || tipo === 'controle')) r.exemplo = { regra: m.regra, k: d.k, pesos: c, fotos: [0, 0.25, 0.5, 0.75, 1].map(f => { const i = Math.round(f < 0.5 ? f * 2 * d.k : d.k + (f - 0.5) * 2 * (fila.length - 1 - d.k)); return { i, peso: c[i], a: Array.from(s.fotos[fila[i]]) }; }) };
            }
            yield { feito: r.n, de: mundos, tipo };
        }
        // o meio de todas as curvas, foto a foto (a ponta de onde cada Nunc começou é sorteio; aqui não importa: as duas pontas são futuro)
        r.curvas = r.curva.length; r.curva = r.curva.length ? r.curva[0].map((_, i) => { const v = r.curva.map(c => c[i]).sort((a, b) => a - b); return v[v.length >> 1]; }) : [];
        r.tau = r.filas ? r.tau / r.filas : 0; r.soltas /= r.n; r.soltasAcesas /= r.n;
    }
    return R;
}
/** O veredito, pelas regras gravadas antes (PREREGISTRO, P-SETA-1). */
export function julgar6(R) {
    const f = (r, k) => r[k] / r.n, v = { vazio: f(R.vazio, 'duas') >= 0.8, arrumado: f(R.arrumado, 'duas') >= 0.8, controle: f(R.controle, 'duas') <= 0.1, quantidade: f(R.arrumado, 'duasAcesas') <= 0.1 };
    return { ...v, tudo: v.vazio && v.arrumado && v.controle && v.quantidade };
}
