// Campo de treino do motor 2: leis de química, biologia e engenharia, em unidades de verdade, sem erro de medida, mais as provas da primeira rodada (já vistas).
// Nenhuma questão do exame público SRSD-Feynman foi consultada para montar esta lista.
import { rng } from './motor2.mjs'; import * as escada from './dados.mjs'; import * as surpresa from './surpresa.mjs';
const { exp, log, sqrt, sin, cos, PI } = Math;
export const LEIS = [ // id, variáveis, lei, faixas (sorteio em escala de multiplicação; faixa com negativo ou 'u' = sorteio comum)
  ['michaelis', 'V S K', ([V, S, K]) => V * S / (K + S), [[1e-7, 1e-5], [1e-5, 1e-3], [1e-5, 1e-3]]],
  ['arrhenius', 'A E T', ([A, E, T]) => A * exp(-E / (8.314462618 * T)), [[1e10, 1e13], [2e4, 9e4], [250, 500, 'u']]],
  ['vanderwaals', 'T V a b', ([T, V, a, b]) => 8.314462618 * T / (V - b) - a / (V * V), [[200, 500, 'u'], [2e-4, 2e-2], [.1, 1], [2e-5, 1e-4]]],
  ['hill', 'V x k', ([V, x, k]) => V * x ** 3 / (k ** 3 + x ** 3), [[1, 100], [.1, 10], [.1, 10]]],
  ['nernst', 'E T Q', ([E, T, Q]) => E - 8.314462618 * T / 96485.33212 * log(Q), [[.1, 2], [280, 380, 'u'], [1e-3, 1e3]]],
  ['goldman', 'T a b c', ([T, a, b, c]) => T * log((a + .05 * b) / (c + .05 * b)), [[280, 380, 'u'], [1, 100], [10, 400], [1, 100]]],
  ['foguete', 'v m n', ([v, m, n]) => v * log((m + n) / n), [[1e3, 5e3], [1e3, 1e6], [1e3, 1e5]]],
  ['alcance', 'v t', ([v, t]) => v * v * sin(2 * t) / 9.80665, [[1, 100], [.05, 1.5, 'u']]],
  ['amortecido', 'A b w t', ([A, b, w, t]) => A * exp(-b * t) * cos(w * t), [[.1, 10], [.1, 1], [.5, 5], [.1, 3, 'u']]],
  ['resistencias', 'a b c', ([a, b, c]) => 1 / (1 / a + 1 / b + 1 / c), [[10, 1e3], [10, 1e3], [10, 1e3]]],
  ['radiador', 'A T U', ([A, T, U]) => 5.670374419e-8 * A * (T ** 4 - U ** 4), [[.1, 10], [250, 900, 'u'], [250, 900, 'u']]],
  ['trocador', 'a b', ([a, b]) => (a - b) / log(a / b), [[5, 100, 'u'], [5, 100, 'u']]],
  ['bernoulli', 'p r v h', ([p, r, v, h]) => p + .5 * r * v * v + r * 9.80665 * h, [[1e3, 1e5], [500, 2000], [.5, 20], [.1, 20]]],
  ['poiseuille', 'r p u L', ([r, p, u, L]) => PI * r ** 4 * p / (8 * u * L), [[1e-4, 1e-2], [1e2, 1e5], [1e-4, 1e-1], [.1, 10]]],
  ['manning', 'n R S', ([n, R, S]) => R ** (2 / 3) * sqrt(S) / n, [[.01, .1], [.1, 10], [1e-4, 1e-2]]],
  ['haldane', 'V S K I', ([V, S, K, I]) => V * S / (K + S + S * S / I), [[.1, 10], [.1, 100], [.5, 20], [5, 200]]],
  ['logistica', 'K N r t', ([K, N, r, t]) => K / (1 + (K / N - 1) * exp(-r * t)), [[1e3, 1e5], [10, 500], [.1, 1], [.5, 10]]],
  ['cinetica', 'm v', ([m, v]) => m * 299792458 ** 2 * (1 / sqrt(1 - (v / 299792458) ** 2) - 1), [[1e-30, 1e-27], [3e7, 2.8e8, 'u']]],
  ['mancha', 'x y a b s', ([x, y, a, b, s]) => exp(-((x - a) ** 2 + (y - b) ** 2) / (s * s)), [[-2, 2], [-2, 2], [-2, 2], [-2, 2], [1, 4]]],
  ['lente', 'n a b', ([n, a, b]) => 1 / ((n - 1) * (1 / a - 1 / b)), [[1.3, 1.9, 'u'], [.05, .2], [.3, 2]]],
  ['batimento', 'a b t', ([a, b, t]) => cos(a * t) + cos(b * t), [[1, 5, 'u'], [1, 5, 'u'], [.1, 3, 'u']]],
  ['vapor', 'p L T U', ([p, L, T, U]) => p * exp(L / 8.314462618 * (1 / T - 1 / U)), [[1e3, 1e5], [2e4, 5e4], [280, 400, 'u'], [280, 400, 'u']]]];
export function campo(ruido = 0, piso = 1e-12, compra = 100, contas = 3e6) { return LEIS.map(([id, V, f, F], q) => { const z = rng(4000 + q), em = folga => F.map(([a, b, u]) => u || a < 0 ? (a < 0 ? a * folga : a / folga) + (b * folga - (a < 0 ? a * folga : a / folga)) * z() : a / folga * (b / a * folga * folga) ** z()), gauss = () => sqrt(-2 * log(1 - z())) * cos(2 * PI * z());
  const mede = r => { for (;;) { const x = em(1), y = f(x); if (Number.isFinite(y) && y) return { x, y: y * (1 + r * gauss()), s: 0 }; } }; return { id, vars: V.split(' '), piso: ruido || piso, compra, contas, treino: Array.from({ length: 600 }, () => mede(ruido)), verdade: f, largo: Array.from({ length: 300 }, () => em(id === 'mancha' ? 1.5 : 4)) }; }); }
export function velhas() { return [...escada.ciencias(), ...surpresa.ciencias()].map(C => ({ ...C, largo: C.grade, contas: 3e6, velha: true })); }
/** acertou = a lei bate com a verdadeira numa faixa bem maior que a das medições, a menos da unidade de medida nas provas velhas */
export function confere(C, p) { const v = C.largo.map(C.verdade), q = []; v.forEach((y, i) => { if (!Number.isFinite(y) || abs(y) < 1e-250) return; q.push(C.velha ? log(abs(p[i] / y)) : p[i] / y - 1); }); const s = q.map(a => Number.isFinite(a) ? a : 99).sort((a, b) => a - b), m = C.velha ? s[s.length >> 1] : 0, e = s.map(a => abs(a - m)).sort((a, b) => a - b); const pior = e[floor(e.length * (C.velha ? 1 : .97)) - (C.velha ? 1 : 0)]; return { pior, achou: pior < (C.velha ? C.tol : 1e-9) }; }
const { abs, floor } = Math;
