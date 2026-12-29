// node prova_vida.mjs <pasta> '{"mente":{"forma":"fervura"},"tipo":"caos","mundo":"real|surdo"}': uma vida (ou várias) do começo ao fim da pasta
import { carrega } from './regua.mjs'; import { Azathoth, CONSELHO } from './vida.mjs'; import { sorteador, DEGRAUS } from './motor.mjs';
const D = carrega(process.argv[2]), o = JSON.parse(process.argv[3] || '{}');
if (o.mundo === 'surdo') D.series = D.series.map((s, k) => { const r = sorteador(500 + k + 97 * (o.semente ?? 1)); let x = 0; if (/sorteio/.test(D.nomes[k])) return s; return s.map(z => { x += (r() + r() + r() - 1.5) * 0.05; return z === null ? null : x; }); });   // controle: passeio ao acaso, nada a prever
const Z = new Azathoth(D.series.length, o), porGrupo = {}, curva = []; let seco = 0, maxSeco = 0;
Z.ao = (a, g, f) => { const k = D.nomes[a.s].replace(/^\w\w |\s\d$/g, '') + ' ' + a.h + 'h', z = porGrupo[k] ??= { n: 0, g: 0, f: 0 }; z.n++; z.g += g * f; z.f += f; };
for (let t = 0; t < D.T; t++) { Z.hora(D.series.map(s => s[t]), D.h0 + t); if (t % 336 === 335) curva.push(Math.round(Z.energia)); }
const nS = {}; D.nomes.forEach(n => { const k = n.replace(/^\w\w |\s\d$/g, ''); nS[k] = (nS[k] || 0) + 1; });
console.log(JSON.stringify({ o, mortes: Z.tumulos.map(t => t.horas), idadeFinal: Z.idade, energia: curva, voz: Object.fromEntries(CONSELHO.map((c, i) => [c, +Z.voz[i].toFixed(2)])), dose: +Z.mente.dose().toFixed(2), sonhos: Z.sonhos, apostas: Object.fromEntries(Object.entries(porGrupo).map(([k, z]) => [k, [`${(100 * z.n / (D.T * nS[k.replace(/ \d+h$/, '')])).toFixed(1)}% do tempo`, +(z.g / z.f).toFixed(3)]])) }));
