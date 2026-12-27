// A prova surpresa: 12 leis de física moderna que não foram usadas para ajustar nenhum dos dois motores. Medições simuladas, com 0,1% de erro.
import { rng } from './motor.mjs';
const { exp, sqrt } = Math;
const L = [ // nome, variáveis, lei, faixa das medições, faixa da banca (maior)
  ['somavel', 'Soma de velocidades de Einstein', ['u', 'v'], ([u, v]) => (u + v) / (1 + u * v), [[.05, .9], [.05, .9]], [[.02, .98], [.02, .98]]],
  ['doppler', 'Luz de quem se aproxima', ['v'], ([v]) => sqrt((1 + v) / (1 - v)), [[.02, .85]], [[.01, .95]]],
  ['compton', 'Raio X batendo em elétron', ['E', 'c'], ([E, c]) => E / (1 + E * (1 - c) / .511), [[.05, 2], [-.95, .95]], [[.02, 4], [-1, 1]]],
  ['bose', 'Quantas partículas de luz por nível', ['w', 'T'], ([w, T]) => 1 / (exp(w / T) - 1), [[.2, 4], [.5, 3]], [[.1, 6], [.4, 5]]],
  ['fermi', 'Elétrons num metal', ['E', 'm', 'T'], ([E, m, T]) => 1 / (exp((E - m) / T) + 1), [[.2, 4], [.5, 3], [.4, 2]], [[.1, 5], [.4, 4], [.35, 3]]],
  ['maxwell', 'Velocidade das moléculas de um gás', ['v', 'T'], ([v, T]) => v * v * T ** -1.5 * exp(-v * v / T), [[.2, 3], [.5, 3]], [[.1, 4], [.4, 5]]],
  ['ressonancia', 'Partícula que nasce e some', ['E', 'g'], ([E, g]) => 1 / ((E - 3) ** 2 + g * g / 4), [[1, 5], [.4, 2]], [[.5, 6], [.3, 3]]],
  ['relogio', 'Relógio perto de um buraco negro', ['M', 'r'], ([M, r]) => sqrt(1 - 2 * M / r), [[.1, 1], [2.3, 8]], [[.05, 1.1], [2.25, 15]]],
  ['yukawa', 'Força dentro do núcleo', ['m', 'r'], ([m, r]) => exp(-m * r) / r, [[.2, 2], [.3, 3]], [[.1, 2.5], [.2, 4]]],
  ['broglie', 'Onda de um elétron rápido', ['E'], ([E]) => 1 / sqrt(E * E + 1.022 * E), [[.01, 3]], [[.005, 8]]],
  ['saha', 'Átomos que perdem elétron numa estrela', ['T', 'B'], ([T, B]) => T ** 1.5 * exp(-B / T), [[.4, 3], [.5, 3]], [[.35, 5], [.3, 4]]],
  ['calor', 'Calor de um cristal no frio', ['T'], ([T]) => exp(1 / T) / (T * T * (exp(1 / T) - 1) ** 2), [[.08, 1.5]], [[.06, 3]]]];
export function ciencias() { return L.map(([id, nome, vars, f, faixa, larga], k) => { const z = rng(90001 + k), em = F => F.map(([a, b]) => a + (b - a) * z()), gauss = () => sqrt(-2 * Math.log(1 - z())) * Math.cos(2 * Math.PI * z()); const mede = () => { const x = em(faixa); return { x, y: f(x) * (1 + .001 * gauss()), s: 0 }; };
  return { id, nome, vars, piso: 1e-3, compra: 24, contas: 4e6, tol: .02, treino: Array.from({ length: 40 }, mede), cega: Array.from({ length: 30 }, mede), verdade: f, grade: Array.from({ length: 80 }, () => em(larga)) }; }); }
