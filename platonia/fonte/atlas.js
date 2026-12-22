// ============================================================================
// atlas.js — pergunta 2: em que leis dá para pular o meio? · v1.0 (2026-12-22)
//
// Para cada lei: uma sopa num toro 64×64 salta 2^1, 2^2, … passos com o Bloco. Conta quantos pedaços de espaço-tempo
// DIFERENTES foram preciso para cada dobra. Se a conta para de crescer ou cresce somando uma quantidade fixa, o meio foi
// pulado (custo ~ log T). Se dobra junto com T, o mundo não se repete e pular custa o mesmo que andar.
// ============================================================================
import { Bloco, Estouro, sopa, sorteio, andarToro, lerRegra } from './atemporal.js';

export const LEIS_ATLAS = ['B3/S23', 'B36/S23', 'B3678/S34678', 'B368/S245', 'B34/S34', 'B36/S125', 'B35678/S5678', 'B2/S', 'B1357/S1357', 'B3/S12345', 'B3/S012345678', 'B25/S4', 'B234/S', 'B345/S5', 'B37/S23', 'B3/S238'];

/** Mede uma lei. Devolve { regra, dobras: [{ j, pedacos, ms }], passoMs, veredito, alcance }. */
export function medirLei(txt, { semente = 1, jMax = 40, maxNos = 1 << 20, maxMs = 2500, dens = 0.35 } = {}) {
    const regra = lerRegra(txt), rnd = sorteio(semente), lin = sopa(2, 64, dens, rnd);
    let t0 = performance.now(); andarToro(lin, 2, 64, regra, 64); const passoMs = (performance.now() - t0) / 64;
    const b = new Bloco(regra, { maxNos, maxMs }); let tel = b.deLinhas(lin, 2, 6), T = 0; const dobras = []; let parou = null; t0 = performance.now();
    for (let j = 0; j <= jMax; j++) { const passo = j === 0 ? 1 : 2 ** (j - 1); try { tel = b.saltarToro(tel, passo); } catch (e) { if (e instanceof Estouro) { parou = e.message; break; } throw e; } T += passo; dobras.push({ j, T, pedacos: b.n, ms: performance.now() - t0, vivas: b.pop[tel] }); }
    const ult = dobras.slice(-6), cresc = ult.length > 2 ? ult.slice(1).map((d, i) => d.pedacos - ult[i].pedacos) : [], razao = ult.length > 2 ? ult[ult.length - 1].pedacos / Math.max(1, ult[ult.length - 2].pedacos) : 2;
    const final = dobras[dobras.length - 1] || { T: 0, ms: 0 }, alcance = final.T, comoAndar = final.ms / Math.max(1e-6, passoMs);
    const veredito = parou ? 'não pula' : razao < 1.15 ? 'pula' : 'pula com custo';
    return { regra: regra.nome, dobras, passoMs, veredito, parou, alcance, vantagem: alcance / Math.max(1, comoAndar), cresc };
}
export function* atlas(leis = LEIS_ATLAS, op = {}) { const R = []; for (const l of leis) { R.push(medirLei(l, op)); yield { feito: R.length, de: leis.length, R }; } return R; }
