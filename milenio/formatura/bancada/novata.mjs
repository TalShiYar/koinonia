// a pergunta direta: quem já estudou nas outras salas se forma mais depressa numa sala NOVA? (pareado: a mesma biblioteca, a mesma sala)
import { montar, julgar } from './bench.mjs';
const seed = +process.argv[2] || 1, alvo = process.argv[3] || 'zeta', NA = +process.argv[4] || 250, REP = +process.argv[5] || 6, CAP = +process.argv[6] || 60; const X = await montar(seed), { A, W, U } = X; A._sala = 'bitcoin'; delete window.laureaSemTransferencia;
const ids = ['bitcoin', 'zeta', 'mandelbrot', 'automatos', 'collatz', 'pulso', 'prever', 'decifra', 'teto'].filter(x => x !== alvo), S0 = A._salas.get(alvo);
let jul = 0, t = 0; while (jul < NA && t < NA * 4) { t++; const S = A._salas.get(ids[Math.floor(Math.random() * ids.length)]), e = { id: 1 + Math.floor(Math.random() * 4000) }; A.salaDe = () => S; const k = A.conjectura(e); if (k && julgar(A, W, U, S, k, e.id)) jul++; }
const snap = JSON.stringify(U._m), J0 = { ...window.ramanujan._m.juizos }, out = { seed, alvo, moldes: Object.keys(U._m.moldes).length, com: [], sem: [], regra: [] };
const braco0 = U.braco; for (let rep = 0; rep < REP; rep++) for (const m of ['com', 'sem']) {
  U._m = JSON.parse(snap); window.ramanujan._m.juizos = { ...J0 }; U._reg.clear(); U._prop.clear(); U.braco = () => (m === 'com' ? 'aluna' : 'auto'); let n = 0, forma = CAP + 1, gas = 0; A.salaDe = () => S0;
  while (n < CAP && gas < CAP * 5) { gas++; const e = { id: 1 + Math.floor(Math.random() * 1e6) }, k = A.conjectura(e); if (!k) continue; const pr = U._prop.get(alvo + '#' + k.join('|')), nv = (U._m.salas[alvo] || {}).nivel | 0; const r = julgar(A, W, U, S0, k, e.id); if (!r) continue; n++; { const kk = m + ' n' + nv + ' ' + (pr ? pr.rota + (pr.remendo ? ':' + pr.remendo : '') : 'museu'), q = (out.fun ||= {})[kk] ||= [0, 0, 0]; q[0]++; if (r.formou) q[1]++; if (r.status === 'SALA_COMPROVADA') q[2]++; } if (r.formou) { forma = n; if (m === 'com') out.regra.push(U._m.arvore[0] && U._m.arvore[0].para === alvo ? 'molde de ' + U._m.arvore[0].de : 'outro'); break; } }
  out[m].push(forma); }
out.custo = U.getStats().custo; console.log(JSON.stringify(out));
