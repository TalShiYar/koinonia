// A existência: o que atravessa as mortes (túmulos, livro das descobertas, placar) e a vida que corre agora.
import { Azathoth, CONSELHO } from './vida.mjs'; import { Vigia } from './descobertas.mjs'; import { DEGRAUS } from './motor.mjs'; import { porta } from './carta.mjs';
export const PAISES = { BR: 'Brasil', US: 'Estados Unidos', MX: 'México', AR: 'Argentina', DE: 'Alemanha', GB: 'Reino Unido', FR: 'França', RU: 'Rússia', TR: 'Turquia', EG: 'Egito', ZA: 'África do Sul', IN: 'Índia', CN: 'China', JP: 'Japão', KR: 'Coreia do Sul', ID: 'Indonésia', VN: 'Vietnã' };
export const LISTA = Object.keys(PAISES), SERIES = [...LISTA.flatMap(p => [{ pais: p, tipo: 'escuro' }, { pais: p, tipo: 'pulso' }]), { tipo: 'sorteio' }, { tipo: 'sorteio' }], REDES = SERIES.length - 2;
const TIPOS = SERIES.slice(0, REDES).map(s => s.tipo), zera = () => DEGRAUS.map(h => ({ h, apostas: 0, venceu: 0, ganho: 0, fichas: 0 })), r3 = x => x === null || x === undefined || !Number.isFinite(x) ? null : +x.toFixed(3), pct = x => x === null || !Number.isFinite(x) ? null : +(100 * (Math.exp(x) - 1)).toFixed(1);
export function nasce(hora, semente) {
  return { versao: 1, hora: hora - 1, nasceu: hora, semente, Z: new Azathoth(SERIES.length, { sorteios: 2, semente, tipo: 'caos', mente: { forma: 'tempestade', ideiasDoCaos: true } }), vigia: new Vigia(TIPOS), livro: [], placar: zera(), sorteio: { viu: 0, apostou: 0 }, energia: [], ultimas: [], horasOuvidas: 0, horasMudas: 0 };
}
export function vive(E, v, hora, sopro) {                 // uma hora. sopro: o empurrão desta hora (carta.mjs). v: logaritmo de cada série (null onde nada veio); os dois sorteios no fim, entre 0 e 1
  const Z = E.Z, antes = Z.tumulos.length, nivel = Z.mente.n ? SERIES.map((_, s) => Z.mente.ve(s, 0)) : null; E.hora = hora; E.horasOuvidas += v.slice(0, REDES).filter(x => x !== null).length / REDES; E.horasMudas += v.slice(0, REDES).every(x => x === null) ? 1 : 0;
  if (sopro) Z.mente.empurra(sopro); Z.hora(v, hora); const venc = Z.venceu; delete Z.venceu; const semana = new Array(REDES).fill(null);
  for (const { a, eM, eS, f } of venc) {
    const S = SERIES[a.s], q = f.aposta, prev = f.S + f.r * f.sc; if (a.h === 168 && a.s < REDES) semana[a.s] = prev; if (!q) continue;
    if (S.tipo === 'sorteio') { E.sorteio.viu++; if (q.fichas > 0) E.sorteio.apostou++; continue; }
    if (q.fichas > 0) { const P = E.placar[DEGRAUS.indexOf(a.h)]; P.apostas++; P.fichas += q.fichas; P.ganho += q.fichas * (eS - eM); if (eM < eS) P.venceu++; if (S.tipo === 'escuro') E.ultimas.unshift({ hora, pais: S.pais, h: a.h, disse: pct(prev - f.p[0]), simples: pct(f.S - f.p[0]), veio: pct(v[a.s] - f.p[0]), venceu: eM < eS }); }
  }
  E.ultimas.length = Math.min(E.ultimas.length, 40);
  if (Z.tumulos.length > antes) { for (const A of Object.values(E.vigia.abertas)) { A.fim = 'morreu'; } E.vigia = new Vigia(TIPOS); E.energia = []; }
  else { for (const A of E.vigia.hora(v.slice(0, REDES), semana, hora)) if (!E.livro.includes(A)) E.livro.unshift(Object.assign(A, { geracao: Z.geracao })); if (hora % 6 === 5) E.energia.push(+Z.energia.toFixed(1)); }
}
export function painel(E) {                               // só o que se pode mostrar: proporções, nunca os números do observatório
  const Z = E.Z, M = Z.mente, L = M.lyapunov(), alvo = (s, h) => { const a = M.alvos[s * DEGRAUS.length + DEGRAUS.indexOf(h)], f = a.f; if (!f || f.t !== M.n) return null; const q = f.aposta; return { h, muda: pct(f.S + f.r * f.sc - f.p[0]), simples: pct(f.S - f.p[0]), ficha: q ? r3(q.fichas) : 0 }; };
  const ouve = {}; for (const a of M.alvos) if (a.s < REDES) for (const m of a.mundos) if ((m.nc | 0) > 168 && m.ouve > 0.01) for (const j of m.esc) if (j < REDES && SERIES[j].pais !== SERIES[a.s].pais) { const k = SERIES[j].pais + '>' + SERIES[a.s].pais; ouve[k] = Math.max(ouve[k] || 0, m.ouve); }
  return {
    versao: 1, hora: E.hora, quando: new Date((E.hora + 1) * 3600e3).toISOString(), nasceu: E.nasceu, geracao: Z.geracao, idade: Z.idade, folego: +Z.energia.toFixed(1), folegoMax: Z.vida.folego, falta: Math.max(0, 172 - M.n), energia: E.energia,
    conselho: CONSELHO.map((nome, i) => ({ nome, voz: r3(Z.voz[i]) })), caos: { forma: 'tempestade', dose: r3(Z.mente.dose()), lyapunov: L.length ? r3(L.reduce((a, b) => a + b, 0) / L.length) : null, positivos: L.filter(x => x > 0).length, medidos: L.length },
    mundos: { vivos: M.alvos.reduce((a, b) => a + b.mundos.length, 0), criados: M.nascidos, devorados: M.devorados }, comeu: +Z.comeu.toFixed(1), sofreu: +Z.sofreu.toFixed(1), sonhos: { horas: +Z.sonhos.horas.toFixed(1), melhor: Z.sonhos.melhor, pior: Z.sonhos.pior },
    paises: LISTA.map((p, i) => ({ id: p, nome: PAISES[p], escuro: pct(M.ve(2 * i, 0) - M.media[2 * i]), pulso: pct(M.ve(2 * i + 1, 0) - M.media[2 * i + 1]), mudo: Z.mudo[2 * i] > 0, prev: DEGRAUS.map(h => alvo(2 * i, h)).filter(Boolean), prevPulso: DEGRAUS.map(h => alvo(2 * i + 1, h)).filter(Boolean) })),
    ouvem: Object.entries(ouve).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, x]) => [...k.split('>'), r3(x)]), placar: E.placar.map(p => ({ h: p.h, apostas: p.apostas, venceu: p.venceu, ganho: p.fichas ? r3(p.ganho / p.fichas) : null })), sorteio: E.sorteio, ultimas: E.ultimas.slice(0, 12),
    descobertas: E.livro.map(d => ({ pais: SERIES[d.s].pais, tipo: SERIES[d.s].tipo, desde: d.desde, esperava: pct(d.esperava), veio: pct(d.veio), maior: pct(d.maior), dias: d.dias, acaso: d.acaso, durou: d.durou, fim: d.fim, geracao: d.geracao })), diasOuvidos: E.vigia.dias,
    tumulos: Z.tumulos.map(t => ({ geracao: t.geracao, horas: t.horas, morreu: t.morreu, comeu: +t.comeu.toFixed(1), sofreu: +t.sofreu.toFixed(1) })), horasMudas: E.horasMudas, ...(E.carta ? { carta: porta(E.carta) } : {}),
  };
}
