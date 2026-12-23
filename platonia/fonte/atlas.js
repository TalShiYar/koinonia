// ============================================================================
// atlas.js — pergunta 2: em que leis dá para pular o meio? · v1.1 (2026-12-23)
//
// Para cada lei: uma sopa num toro 64×64 salta 2^1, 2^2, … passos com o Bloco. Conta quantos pedaços de espaço-tempo
// DIFERENTES foram preciso para cada dobra. Se a conta para de crescer ou cresce somando uma quantidade fixa, o meio foi
// pulado (custo ~ log T). Se dobra junto com T, o mundo não se repete e pular custa o mesmo que andar.
// v1.1: cada lei é medida em várias partidas (uma só podia trocar a resposta), todas na mesma memória; e o aviso de perto do teto.
// ============================================================================
import { Bloco, Estouro, SemMemoria, sopa, sorteio, andarToro, lerRegra } from './atemporal.js';

export const LEIS_ATLAS = ['B3/S23', 'B36/S23', 'B3678/S34678', 'B368/S245', 'B34/S34', 'B36/S125', 'B35678/S5678', 'B2/S', 'B1357/S1357', 'B3/S12345', 'B3/S012345678', 'B25/S4', 'B234/S', 'B345/S5', 'B37/S23', 'B3/S238'];

/** Mede uma lei numa partida. Devolve { regra, dobras: [{ j, pedacos, ms }], passoMs, veredito, alcance }. `bloco`: a memória de outra medida, para reaproveitar. */
export function medirLei(txt, { semente = 1, jMax = 40, maxNos = 1 << 20, maxMs = 2500, dens = 0.35, bloco = null } = {}) {
    const regra = lerRegra(txt), rnd = sorteio(semente), lin = sopa(2, 64, dens, rnd);
    let t0 = performance.now(); andarToro(lin, 2, 64, regra, 64); const passoMs = (performance.now() - t0) / 64;
    const b = bloco ? bloco.limpar(regra) : new Bloco(regra, { maxNos, maxMs }); b.maxMs = maxMs; let tel = b.deLinhas(lin, 2, 6), T = 0; const dobras = []; let parou = null, faltou = false; t0 = performance.now();
    for (let j = 0; j <= jMax; j++) { const passo = j === 0 ? 1 : 2 ** (j - 1); try { tel = b.saltarToro(tel, passo); } catch (e) { if (e instanceof Estouro || e instanceof SemMemoria) { parou = e.message; faltou = e instanceof SemMemoria; break; } throw e; } T += passo; dobras.push({ j, T, pedacos: b.n, ms: performance.now() - t0, vivas: b.pop[tel] }); }
    const ult = dobras.slice(-6), cresc = ult.length > 2 ? ult.slice(1).map((d, i) => d.pedacos - ult[i].pedacos) : [], razao = ult.length > 2 ? ult[ult.length - 1].pedacos / Math.max(1, ult[ult.length - 2].pedacos) : 2;
    const final = dobras[dobras.length - 1] || { T: 0, ms: 0, pedacos: b.n }, alcance = final.T, comoAndar = final.ms / Math.max(1e-6, passoMs);
    const veredito = faltou ? 'faltou memória' : parou ? 'não pula' : razao < 1.15 ? 'pula' : 'pula com custo';
    return { regra: regra.nome, dobras, passoMs, veredito, parou, alcance, vantagem: alcance / Math.max(1, comoAndar), cresc, teto: b.maxNos };
}
/** Várias partidas da mesma lei. A que fica na tabela é a de alcance do meio; o veredito olha todas. */
export function medirVarias(txt, { partidas = 3, semente = 1, ...op } = {}) {
    const V = []; for (let i = 0; i < partidas; i++) { const r = medirLei(txt, { ...op, semente: semente + i }); V.push(r); if (r.veredito === 'faltou memória') break; }
    const pulou = V.filter(r => /^pula/.test(r.veredito)).length, usou = r => r.dobras[r.dobras.length - 1]?.pedacos || 0, meio = [...V].sort((a, b) => a.alcance - b.alcance || usou(b) - usou(a))[V.length >> 1], ped = V.filter(r => /^pula/.test(r.veredito)).map(usou);
    const falta = V.some(r => r.veredito === 'faltou memória'), veredito = falta ? 'faltou memória' : pulou === V.length ? (V.some(r => r.veredito === 'pula com custo') ? 'pula com custo' : 'pula') : pulou ? 'às vezes' : 'não pula';
    return { ...meio, veredito, partidas: V.length, pulou, pedMin: ped.length ? Math.min(...ped) : null, pedMax: ped.length ? Math.max(...ped) : null, perto: !falta && (pulou > 0 && pulou < V.length || (ped.length > 0 && Math.max(...ped) > meio.teto / 2)) };
}
export function* atlas(leis = LEIS_ATLAS, op = {}) { const R = [], bloco = new Bloco(leis[0], { maxNos: op.maxNos || 1 << 20 }); for (const l of leis) { R.push(medirVarias(l, { ...op, bloco })); yield { feito: R.length, de: leis.length, R }; } return R; }
