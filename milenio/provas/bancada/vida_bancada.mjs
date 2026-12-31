// bancada da comida trancada: um mundo de brinquedo (metabolismo, comida ao acaso, parto como no hub) + provas.js 1.1.0
// uso: node vida_bancada.mjs <pasta dos módulos> <eras> <semente> [semVida]
import fs from 'fs';
const [pasta, nEras = '300', sem = '1', semVida] = process.argv.slice(2);
globalThis.localStorage = { _m: new Map(), getItem(k) { return this._m.get(k) ?? null; }, setItem(k, v) { this._m.set(k, String(v)); } };
let a = +sem | 0; const rnd = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const _r = Math.random; Math.random = rnd;   // o módulo tira a semente de Math.random
const { PROVAS } = await import(pasta + '/provas.js');
const W = { allEntities: new Map() }; let prox = 1;
const nasce = (mae) => { const e = { id: prox++, energy: mae ? 70 : 120, maxEnergy: 200, parentId: mae ? mae.id : null, lineageId: mae ? mae.lineageId : 'L-' + prox, age: 0 }; W.allEntities.set(e.id, e); return e; };
for (let i = 0; i < 12; i++) nasce(null);
const M = new PROVAS({ semJanela: true, semRelogio: true, descansoMs: 0, mundo: () => (semVida ? null : W), marmita: process.env.MARMITA !== '0', herancaFracao: process.env.HERANCA ? +process.env.HERANCA : undefined, povo: process.env.POVO === '1' ? true : process.env.POVO === '0' ? false : undefined, ler: n => fs.readFileSync(pasta + '/' + n, 'utf8') });
// vigia: depois de cada fatia, nenhuma criatura tocada pelo módulo pode ficar abaixo de 50 por causa dele
const mexer0 = M._mexer.bind(M); let violacoes = 0, mexidas = 0; M._mexer = (e, x, f) => { const d = mexer0(e, x, f); mexidas++; if (d < 0 && e.energy < 50 - 1e-9) violacoes++; if (e.energy > e.maxEnergy + 1e-9) violacoes++; return d; };
let semVisto = 0, mortes = 0, nasc = 0, eraVista = 0, popSoma = 0, enSoma = 0, ticks = 0; const t0 = Date.now();
const GASTO = +(process.env.GASTO || 6);   // GASTO=4: mundo farto, criaturas quase cheias como no celular
const mundoTique = () => {   if (!semVida) for (let i = 0; i < 6; i++) M._lanchar();   // um "tempo de mundo" entre eras
  for (const e of [...W.allEntities.values()]) {
    e.age++; e.energy -= GASTO; if (rnd() < 0.5) e.energy = Math.min(e.maxEnergy, e.energy + 10);
    if (e.energy <= 0 || e.age > 60) { W.allEntities.delete(e.id); mortes++; continue; }
    if (e.energy > 0.45 * e.maxEnergy && e.age > 3 && W.allEntities.size < 40 && rnd() < Math.min(1, Math.sqrt(1.75 * e.energy / e.maxEnergy * Math.E)) * 0.3) { e.energy -= 70; nasce(e); nasc++; }
  }
  if (!W.allEntities.size) for (let i = 0; i < 6; i++) nasce(null);
  ticks++; popSoma += W.allEntities.size; enSoma += [...W.allEntities.values()].reduce((s, e) => s + e.energy, 0) / W.allEntities.size;
};
const metade = [];
let _k = 0;
while (true) {
  M._passo(); if (++_k % 50 === 0 || M.estado.startsWith('baixando')) await new Promise(r => setImmediate(r));
  if (M.mem.vida.semNinguem !== semVisto) { semVisto = M.mem.vida.semNinguem; mundoTique(); }
  const eras = M.mem.eras; if (eras !== eraVista) { eraVista = eras; mundoTique(); if (eras === Math.floor(+nEras / 2)) metade.push(JSON.parse(JSON.stringify(M.mem.vida.grupos))); if (eras >= +nEras) break; }
  if (M.estado.startsWith('sem') || M.estado.startsWith('parado')) { console.error(M.estado, M._eventos.slice(-3)); break; }
}
const S = M.getStats(), V = S.vida;
const g2 = V.grupos, g1 = metade[0] || {}; const seg = k => { const a = g1[k] || [0, 0], b = g2[k] || { feitas: 0, acertos: 0 }; return { feitas: b.feitas - a[0], acertos: b.acertos - a[1] }; };
const z = (x, y) => { const p1 = x.acertos / x.feitas, p2 = y.acertos / y.feitas, p = (x.acertos + y.acertos) / (x.feitas + y.feitas); return +((p1 - p2) / Math.sqrt(p * (1 - p) * (1 / x.feitas + 1 / y.feitas))).toFixed(2); };
const H = seg('herdou'), C = seg('controle');
console.log(JSON.stringify({ semente: +sem, semVida: !!semVida, eras: S.eras, segundos: (Date.now() - t0) / 1000, populacaoMedia: +(popSoma / ticks).toFixed(1), energiaMedia: +(enSoma / ticks).toFixed(1), mortes, nascimentos: nasc,
  vida: { ganho: V.ganho, gasto: V.gasto, marmita: [V.marmitas, V.marmitaComida, V.marmitaHerdada, V.marmitaPerdida], comidas: V.comidas, banquetes: V.banquetes, fichas: V.criaturas, grupos: V.grupos }, segundaMetade: { herdou: H, controle: C, z: H.feitas && C.feitas ? z(H, C) : null },
  memBytes: JSON.stringify(M.mem).length, degraus: S.degraus, vitorias: S.vitorias.map(v => v.rot + ' ' + v.letras + '/' + v.humana), violacoes, mexidas, custo: S.custo }));
