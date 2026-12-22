// ============================================================================
// viratempo.js — problemas difíceis "com Vira-Tempo" · v1.0 (2026-12-22)
//
// HPMOR cap. 17: Harry quer receber do futuro os fatores de 181.429. O plano: se o papel que chegar tiver os fatores certos,
// ele manda o mesmo papel de volta; se não, manda outro. Só a história em que o papel confere se fecha sobre si mesma.
// O papel que chegou dizia "NÃO BRINQUE COM O TEMPO": também se fecha, e é mais barato para o universo.
// Aqui não há Vira-Tempo. Para achar os laços que se fecham, é preciso conferir candidato por candidato, e cada conferência
// é contada. O que a máquina faz de verdade: conferir rápido o que um palpite propõe (fatoração, SAT, colorir mapa).
// ============================================================================
import { gerarSAT, resolverSAT, confereSAT, sorteio } from './atemporal.js';

export const AVISO = 'NÃO BRINQUE COM O TEMPO';
/** Os pontos fixos da política do Harry: papéis que, recebidos, fazem ele mandar o mesmo papel. */
export function lacoDoHarry(N, { medo = true, max = 2e7 } = {}) {
    N = BigInt(N); const fixos = []; let conferencias = 0;
    // papel = um número p; a política: se p divide N (e 1 < p < N), devolve p; senão devolve p+1. O aviso, recebido, é devolvido (se ele tem medo).
    const raiz = (() => { let x = BigInt(Math.floor(Math.sqrt(Number(N)))) + 1n; while (x * x > N) x--; return x; })();
    for (let p = 2n; p <= raiz && conferencias < max; p++) { conferencias++; if (N % p === 0n) fixos.push(`${p} × ${N / p}`); }
    if (medo) fixos.push(AVISO);
    return { N: String(N), fixos, conferencias, completo: conferencias < max, primo: !fixos.some(f => f !== AVISO) };
}
/** Pollard rho (Brent): a matemática que dispensa a força bruta. */
export function rho(N) {
    N = BigInt(N); if (N % 2n === 0n) return { fator: 2n, passos: 1 }; const g = (a, b) => { while (b) [a, b] = [b, a % b]; return a < 0n ? -a : a; };
    for (let c = 1n; c < 50n; c++) { let x = 2n, y = 2n, d = 1n, passos = 0, q = 1n; const f = v => (v * v + c) % N; while (d === 1n) { x = f(x); y = f(f(y)); q = (q * (x > y ? x - y : y - x)) % N; passos++; if (passos % 32 === 0 || q === 0n) { d = g(q || (x > y ? x - y : y - x), N); if (q === 0n && d === N) break; } if (passos > 3e6) return { fator: null, passos }; } if (d !== N && d !== 1n) return { fator: d, passos }; }
    return { fator: null, passos: 0 };
}
export function ehPrimo(N) { N = BigInt(N); if (N < 2n) return false; for (const p of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) { if (N === p) return true; if (N % p === 0n) return false; } let d = N - 1n, s = 0; while (!(d & 1n)) { d >>= 1n; s++; } const pw = (b, e) => { let r = 1n; b %= N; while (e) { if (e & 1n) r = r * b % N; b = b * b % N; e >>= 1n; } return r; }; for (const a of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) { let x = pw(a, d); if (x === 1n || x === N - 1n) continue; let ok = false; for (let i = 1; i < s; i++) { x = x * x % N; if (x === N - 1n) { ok = true; break; } } if (!ok) return false; } return true; }
export function fatorar(N) { N = BigInt(N); const f = []; let passos = 0; const vai = n => { if (n === 1n) return; if (ehPrimo(n)) { f.push(n); return; } const r = rho(n); passos += r.passos; if (!r.fator) { f.push(n); return; } vai(r.fator); vai(n / r.fator); }; vai(N); return { fatores: f.sort((a, b) => (a < b ? -1 : 1)).map(String), passos }; }

// ---------------------------------------------------------------- colorir mapas como SAT
/** Grafo aleatório com k cores plantadas (a resposta existe; a página não a vê). */
export function gerarGrafo(n, m, k, rnd) { const cor = Array.from({ length: n }, () => Math.floor(rnd() * k)), E = new Set(), A = []; while (A.length < m) { const a = Math.floor(rnd() * n), b = Math.floor(rnd() * n); if (a === b || cor[a] === cor[b]) continue; const ch = a < b ? a + ',' + b : b + ',' + a; if (E.has(ch)) continue; E.add(ch); A.push([a, b]); } return { n, k, A }; }
export function grafoParaSAT({ n, k, A }) { const v = (i, c) => i * k + c + 1, cl = []; for (let i = 0; i < n; i++) { cl.push([...Array(k)].map((_, c) => v(i, c))); for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) cl.push([-v(i, a), -v(i, b)]); } for (const [a, b] of A) for (let c = 0; c < k; c++) cl.push([-v(a, c), -v(b, c)]); return { n: n * k, cl }; }
export const coresDe = (G, a) => [...Array(G.n)].map((_, i) => [...Array(G.k)].findIndex((_, c) => a[i * G.k + c + 1]));
export const confereCores = (G, cores) => cores.every(c => c >= 0) && G.A.every(([a, b]) => cores[a] !== cores[b]);

/** Corrida justa: mesma instância, mesma semente; só muda o que se reconta a cada passo. */
export function* corridaSAT(P, { semente = 1, passos = 3e6 } = {}) {
    const R = {};
    for (const modo of ['muda', 'tudo']) { const g = resolverSAT(P, { rnd: sorteio(semente), passos, modo }), t0 = performance.now(); let r; while (!(r = g.next()).done) yield { modo, ...r.value, ms: performance.now() - t0 }; R[modo] = { ...r.value, ms: performance.now() - t0, a: undefined, confere: r.value.ok ? confereSAT(P, r.value.a) : false, resposta: r.value.a }; if (modo === 'muda' && !r.value.ok) break; }
    return R;
}
export { gerarSAT };
