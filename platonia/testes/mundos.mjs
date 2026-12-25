// mundos.mjs — mundos plantados para a prova da dúvida: eu sei o que falta em cada um, ela não. Todos levam medidas falsas (as iscas).
import { sorteio } from '../fonte/atemporal.js';
export const normal = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
const ar = (n, r, f) => { const v = new Float64Array(n); let a = 0; for (let i = 0; i < n; i++) v[i] = a = f * a + Math.sqrt(1 - f * f) * normal(r); return v; };
const soma = (n, f) => { const x = new Float64Array(n); let v = 100; for (let i = 0; i < n; i++) { x[i] = v; v += f(i, x); } return x; };
const falsas = (n, r, q) => Array.from({ length: q }, (_, i) => ({ nome: 'isca ' + (i + 1), v: ar(n, r, [0, 0.8, 0.98][i % 3]) }));
export const MUNDOS = {
    // o passo depende da hora do dia, mais ruído
    relogio(s, n = 1000) { const r = sorteio(s), f = Array.from({ length: 24 }, () => normal(r)); return { x: soma(n, i => 0.8 * f[i % 24] + normal(r)), ciclo: 24, cols: falsas(n, r, 4), falta: 'relogio' }; },
    // o passo depende de uma medida que está entre as colunas
    medida(s, n = 1000) { const r = sorteio(s), u = ar(n, r, 0.8), c = falsas(n, r, 4); c.splice(Math.floor(r() * 5), 0, { nome: 'a certa', v: u }); return { x: soma(n, i => 0.6 * u[i] + normal(r)), ciclo: 24, cols: c, falta: 'medida', j: c.findIndex(q => q.nome === 'a certa') }; },
    // o passo depende de um estado escondido que persiste e que ninguém mede
    escondida(s, n = 1000) { const r = sorteio(s), u = ar(n, r, 0.95); return { x: soma(n, i => 0.8 * u[i] + normal(r)), ciclo: 24, cols: falsas(n, r, 5), falta: 'eco' }; },
    // o passo depende do passo de 12 atrás: 8 não alcança
    memoria(s, n = 1000) { const r = sorteio(s); return { x: soma(n, (i, x) => i > 13 ? 0.8 * (x[i - 11] - x[i - 12]) + 0.6 * normal(r) : normal(r)), ciclo: 24, cols: falsas(n, r, 5), falta: 'memoria' }; },
    // a lei troca de sinal no meio
    esquecer(s, n = 1000) { const r = sorteio(s), T = Math.floor(n * 0.45); return { x: soma(n, (i, x) => (i < T ? 0.85 : -0.85) * (i ? x[i] - x[i - 1] : 0) * 0.9 + 0.6 * normal(r)), ciclo: 24, cols: falsas(n, r, 5), falta: 'esquecer' }; },
    // sorte pura: nada falta, só não dá
    nada(s, n = 1000) { const r = sorteio(s); return { x: soma(n, () => normal(r)), ciclo: 24, cols: falsas(n, r, 5), falta: null }; },
    // sorte pura com caudas gordas e agitação que vem em ondas, como preço
    preco(s, n = 1000) { const r = sorteio(s), v = ar(n, r, 0.97); return { x: soma(n, i => Math.exp(0.7 * v[i]) * normal(r)), ciclo: 24, cols: [{ nome: 'agitação', v: v.map(Math.exp) }, ...falsas(n, r, 4)], falta: null }; }
};
