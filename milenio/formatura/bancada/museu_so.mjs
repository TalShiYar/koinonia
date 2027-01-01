// quanto vale "aprender com o erro": o museu de antes (só a régua nova) × a LAUREA inteira, na mesma quantidade de leis julgadas
import { correr } from './bench.mjs';
globalThis.window = globalThis; const seed = +process.argv[2], N = +process.argv[3], modo = process.argv[4]; if (modo === 'museu') window.laureaSemMoldes = true; else delete window.laureaSemMoldes;
const X = await correr(seed, N, { salas: ['bitcoin', 'zeta', 'mandelbrot', 'automatos', 'collatz', 'pulso', 'prever', 'decifra', 'placebo', 'regra30', 'teto'] });
const fim = {}; for (const id of ['bitcoin', 'zeta', 'mandelbrot', 'automatos', 'collatz', 'pulso', 'decifra', 'teto']) { const st = X.U._m.salas[id], S = X.A._salas.get(id); fim[id] = [st ? st.nivel : 0, st && st.campea ? st.campea.H : null, X.LM._duelo(S.dados.guardados, X.U._corte(S).f, null).ba]; }
console.log(JSON.stringify({ seed, modo, forma: X.forma, fim, falsas: X.U._m.falsas, ctrl: X.U._m.controles, bytes: JSON.stringify(X.U._m).length, moldes: Object.keys(X.U._m.moldes).length }));
