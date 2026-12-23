// ============================================================================
// previsao.js — prever um sistema real pelos análogos · v1.1 (2026-12-23)
//
// Método dos análogos (Lorenz, 1969): para saber o que vem depois de agora, procure no passado os trechos mais parecidos
// com o trecho atual e veja o que veio depois deles. É a ideia atemporal aplicada a dados: o que importa é a relação
// "trecho → continuação", não a data. Comparado, no mesmo pedaço final da série, contra:
//   persistência (amanhã = hoje), análogos encadeados passo a passo, e análogos num passado EMBARALHADO (controle: se ganhar
//   igual, a estrutura no tempo não estava ajudando).
// v1.1: mais um rival, o CICLO (para temperatura, o do dia): o valor de agora mais a mudança média que costuma acontecer a esta hora.
// ============================================================================
import { sorteio } from './atemporal.js';

function vizinhos(z, fim, m, k, h, lib) {
    // trechos z[s-m+1..s] com s+h < fim (o futuro deles já aconteceu antes de agora)
    const q = z.slice(fim - m + 1, fim + 1), cand = [];
    for (let s = m - 1; s + h < fim - m; s++) { let d = 0; for (let i = 0; i < m; i++) { const e = lib[s - m + 1 + i] - q[i]; d += e * e; if (cand.length >= k && d > cand[k - 1][0]) break; } if (cand.length < k || d < cand[k - 1][0]) { cand.push([d, s]); cand.sort((a, b) => a[0] - b[0]); if (cand.length > k) cand.pop(); } }
    return cand;
}
/** Prevê x[fim+h] a partir de x[0..fim]. modo 'direto' | 'encadeado'. Trabalha em diferenças padronizadas (o nível muda; a forma do trecho importa). */
export function prever(x, fim, { m = 8, k = 8, h = 1, modo = 'direto', lib = null } = {}) {
    const d = [0]; for (let i = 1; i < x.length; i++) d.push(x[i] - x[i - 1]); const tr = d.slice(1, fim + 1), mu = tr.reduce((a, b) => a + b, 0) / tr.length, sd = Math.sqrt(tr.reduce((a, b) => a + (b - mu) ** 2, 0) / tr.length) || 1, z = d.map(v => (v - mu) / sd), L = lib ? lib.map(v => (v - mu) / sd) : z;
    if (modo === 'direto') { const c = vizinhos(z, fim, m, k, h, L); if (!c.length) return x[fim]; let soma = 0; for (const [, s] of c) { let s2 = 0; for (let i = 1; i <= h; i++) s2 += L[s + i]; soma += s2; } return x[fim] + (soma / c.length) * sd + mu * h * 0; }
    const zz = z.slice(0, fim + 1); let v = x[fim]; for (let i = 0; i < h; i++) { const c = vizinhos(zz, zz.length - 1, m, k, 1, L.length > zz.length ? L : zz); const p = c.length ? c.reduce((a, [, s]) => a + (L[s + 1] ?? 0), 0) / c.length : 0; zz.push(p); v += p * sd; } return v;
}
/** O valor de agora mais a mudança média de h passos vista a esta mesma altura do ciclo, nos ciclos anteriores (só o que já aconteceu até fim). null sem nenhum. */
export function peloCiclo(x, fim, h, ciclo) { let s = 0, n = 0; for (let q = fim - ciclo; q >= 0; q -= ciclo) if (q + h <= fim) { s += x[q + h] - x[q]; n++; } return n ? x[fim] + s / n : null; }
/** Avaliação no último `teste` da série, sempre com o que se sabia até cada instante. */
/** Uma hora sem medida repete a anterior. Tirá-la da lista colaria as vizinhas e poria o dia fora do compasso. As pontas vazias saem. */
export function semBuracos(a) { const o = []; for (const v of a) { if (v != null && Number.isFinite(+v)) o.push(+v); else if (o.length) o.push(NaN); } while (o.length && Number.isNaN(o[o.length - 1])) o.pop(); for (let i = 1; i < o.length; i++) if (Number.isNaN(o[i])) o[i] = o[i - 1]; return o; }
export function* avaliar(x, { h = 1, m = 8, k = 8, teste = 0.3, semente = 1, maxPontos = 200, ciclo = 0 } = {}) {
    const n = x.length, ini = Math.max(m * 4, Math.floor(n * (1 - teste))), pontos = []; if (!(ciclo > 1) || ini < 2 * ciclo + h) ciclo = 0;   // sem dois ciclos inteiros no passado não há o que comparar
     for (let t = ini; t + h < n; t++) pontos.push(t);
    const passo = Math.max(1, Math.ceil(pontos.length / maxPontos)), usados = pontos.filter((_, i) => i % passo === 0);
    const r = sorteio(semente), dif = [0]; for (let i = 1; i < n; i++) dif.push(x[i] - x[i - 1]); const emb = dif.slice(); for (let i = emb.length - 1; i > 1; i--) { const j = 1 + Math.floor(r() * i); [emb[i], emb[j]] = [emb[j], emb[i]]; }
    const E = { persistencia: [], ...(ciclo ? { ciclo: [] } : {}), direto: [], encadeado: [], embaralhado: [] }, dir = { direto: 0, embaralhado: 0, n: 0 }; const serie = [];
    for (let i = 0; i < usados.length; i++) {
        const t = usados[i], real = x[t + h], p = { persistencia: x[t], direto: prever(x, t, { m, k, h }), encadeado: prever(x, t, { m, k, h, modo: 'encadeado' }), embaralhado: prever(x, t, { m, k, h, lib: emb }) }; if (ciclo) p.ciclo = peloCiclo(x, t, h, ciclo);
        for (const c in E) E[c].push(Math.abs(p[c] - real)); serie.push([t + h, real, p.direto, p.persistencia, p.ciclo ?? null]); if (real !== x[t]) { dir.n++; if (Math.sign(p.direto - x[t]) === Math.sign(real - x[t])) dir.direto++; if (Math.sign(p.embaralhado - x[t]) === Math.sign(real - x[t])) dir.embaralhado++; }
        if (i % 10 === 9) yield { feito: i + 1, de: usados.length };
    }
    const media = v => v.reduce((a, b) => a + b, 0) / v.length, R = {}; for (const c in E) R[c] = media(E[c]);
    // t pareado, ponto a ponto: quanto o erro dos análogos é menor que o do rival (> 0: os análogos ganham)
    const tPar = rival => { const dd = E.direto.map((v, i) => E[rival][i] - v), md = media(dd), sdd = Math.sqrt(dd.reduce((a, b) => a + (b - md) ** 2, 0) / Math.max(1, dd.length - 1)); return md / (sdd / Math.sqrt(dd.length) || 1); };
    return { serie, erros: R, habilidade: 1 - R.direto / R.persistencia, t: tPar('persistencia'), ciclo, tCiclo: ciclo ? tPar('ciclo') : null, pontos: usados.length, direcao: dir.n ? { direto: dir.direto / dir.n, embaralhado: dir.embaralhado / dir.n, n: dir.n } : null, h, m, k };
}

// ---------------------------------------------------------------- séries de exemplo (sintéticas, marcadas como tal)
export function lorenz(n = 1500, dt = 0.01, cada = 4) { let x = 1, y = 1, z = 1; const o = []; for (let i = 0; i < n * cada + 500; i++) { const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - 8 / 3 * z; x += dx * dt; y += dy * dt; z += dz * dt; if (i >= 500 && i % cada === 0) o.push(+x.toFixed(4)); } return o; }
export function passeio(n = 1500, semente = 2) { const r = sorteio(semente); let v = 100; const o = []; for (let i = 0; i < n; i++) { v += (r() - 0.5) + (r() - 0.5); o.push(+v.toFixed(3)); } return o; }
export function lerNumeros(txt) { const v = []; for (const l of String(txt).split(/\r?\n/)) { const c = l.split(/[;,\t ]+/).map(s => s.trim()).filter(Boolean), nums = c.map(s => Number(s.replace(/^"|"$/g, ''))).filter(Number.isFinite); if (nums.length) v.push(nums[nums.length - 1]); } return v; }

// ---------------------------------------------------------------- fontes de fora (GET público, sem chave)
export const fontes = {
    binance: (par = 'BTCUSDT', int = '1h') => ({ url: `https://api.binance.com/api/v3/klines?symbol=${encodeURIComponent(par)}&interval=${encodeURIComponent(int)}&limit=1000`, reserva: `https://data-api.binance.vision/api/v3/klines?symbol=${encodeURIComponent(par)}&interval=${encodeURIComponent(int)}&limit=1000`, ler: j => j.map(k => +k[4]) }),   // reserva: o endereço só de cotações públicas da própria Binance, sem bloqueio por país
    openMeteo: (lat, lon) => ({ url: `https://api.open-meteo.com/v1/forecast?latitude=${+lat}&longitude=${+lon}&hourly=temperature_2m&past_days=60&forecast_days=1`, ler: j => semBuracos(j.hourly.temperature_2m) })
};
