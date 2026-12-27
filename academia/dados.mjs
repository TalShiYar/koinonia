// As ciências da Academia. Cada uma: medições que elas podem comprar (treino) e a prova cega, que o motor nunca recebe.
import fs from 'fs';
const ler = f => fs.readFileSync(new URL('./dados/' + f, import.meta.url), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.trim().split(/\s+/));
const vacuo = w => { const s2 = (1e4 / w) ** 2; return w * (1 + 0.0000834254 + 0.02406147 / (130 - s2) + 0.00015998 / (38.9 - s2)); };   // ar → vácuo, Edlén/Birch-Downs
export function ciencias() {
  const H = ler('fonte_hidrogenio.txt').map(([a, b, w, t]) => ({ x: [+a, +b], y: 1e4 / (t === 'a' ? vacuo(+w) : +w), s: 0 }));   // y em 1/µm... 10⁴/Å
  const F = ler('fonte_firas.txt').map(([f, i, s]) => ({ x: [+f], y: +i, s: +s / 1000 / +i }));
  const T = ler('fonte_pulsares.txt').filter(r => +r[4] / +r[3] < .3).map(r => ({ nome: r[0], par: r[5], x: [+r[1], +r[2]], y: +r[3], s: +r[4] / +r[3] }));
  const P = T.filter(r => /^NS/.test(r.par));   // o peso das estrelas não é dado; por isso só entram pares do mesmo tipo: duas estrelas de nêutrons
  const L = ler('fonte_luas.txt').map(([p, a, t]) => ({ p, x: [+a], y: +t, s: 0 }));
  const grade = (a, b, n) => Array.from({ length: n }, (_, i) => a * (b / a) ** (i / (n - 1)));
  return [
    { id: 'kepler', contas: 2e5, nome: 'Luas de Júpiter (escola)', vars: ['a'], piso: 2e-3, compra: 8, tol: .02, treino: L.filter(r => r.x[0] < 10), cega: L.filter(r => r.x[0] >= 10),
      verdade: x => x[0] ** 1.5, grade: grade(.05, 100, 40).map(a => [a]) },
    { id: 'hidrogenio', contas: 1.5e6, nome: 'A luz do hidrogênio (faculdade)', vars: ['p', 'q'], piso: 2e-5, compra: 12, tol: 1e-3, treino: H.filter(r => r.x[0] <= 3), cega: H.filter(r => r.x[0] > 3),
      verdade: x => 1 / x[0] ** 2 - 1 / x[1] ** 2, grade: [1, 2, 3, 4, 5, 6, 7, 8].flatMap(a => [1, 2, 3, 5, 9, 20].map(d => [a, a + d])) },
    { id: 'planck', contas: 4e6, nome: 'A luz mais antiga do universo (mestrado)', vars: ['f'], piso: 1e-4, compra: 14, tol: .02, treino: F.filter(r => r.x[0] < 14), cega: F.filter(r => r.x[0] >= 14),
      verdade: x => x[0] ** 3 / (Math.exp(x[0] * 1.438777 / 2.725) - 1), grade: grade(.3, 30, 40).map(f => [f]) },
    { id: 'einstein', contas: 1e7, nome: 'Pulsares em dupla (doutorado)', vars: ['P', 'e'], piso: .04, compra: 12, tol: .1, treino: P.filter(r => r.x[0] > .5), cega: P.filter(r => r.x[0] <= .5), outras: T.filter(r => !/^(NS|MS)/.test(r.par)),
      verdade: x => x[0] ** (-5 / 3) / (1 - x[1] ** 2), grade: grade(.05, 100, 12).flatMap(p => [0.01, .2, .4, .6, .8, .9].map(e => [p, e])) }];
}
