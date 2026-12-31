// a bancada da escada de provas (desde a 1.1.0 do núcleo, vence quem tem a prova COMPRIMIDA menor): node bancada_provas.mjs <set.mm> <de> <ate> <orcamento> <saida.json> [orcamentoTeste]
// · confere a base inteira com o núcleo
// · trecho [de, ate): todo teorema não desencorajado é uma meta; 60% vistas, 40% guardadas (pelo mesmo hash do museu)
// · prova cada meta com genes neutros (orçamento cheio) e registra provadas, vitórias estritas sobre a prova humana
//   e recusas do juiz
// · aprendizado: os pesos são a contagem das peças nas provas que ELAS acharam nas vistas; nas guardadas, com o orçamento
//   de teste, compara genes aprendidos contra neutros
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const aqui = path.dirname(fileURLToPath(import.meta.url));
const { BaseMM, GramaticaMM } = await import(path.join(aqui, 'metamath.js'));
const { Provador } = await import(path.join(aqui, 'provador.js'));
const [, , arq, de, ate, orcS, saida, orcTS] = process.argv;
const ORC = +orcS || 300000, ORC_T = +orcTS || 30000;
const h32 = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; };
let t0 = Date.now(); const b = new BaseMM(); b.ler(fs.readFileSync(arq, 'utf8'));
const tudo = b.verificarTudo(); const conf = { teoremas: tudo.teoremas, ok: tudo.ok, falhas: tudo.falhas.length, s: (Date.now() - t0) / 1000 };
const g = new GramaticaMM(b), P = new Provador(b, g);
const i0 = b.rot.get(de), i1 = b.rot.get(ate); P.preparar(i1);
const metas = b.st.filter(s => s.tipo === 'p' && s.n >= i0 && s.n < i1 && !s.desencorajado);
const vista = s => h32('provas#' + s.rot) % 5 < 3;
const usados = new Map(), tent = new Map(); const linhas = []; let recusas = 0; const vencem = [];
t0 = Date.now();
for (const s of metas) {
  const r = P.provarJa(s.n, { orcamento: ORC, ateBase: i1, proibidas: new Set([s.rot]), registro: vista(s) ? tent : null });
  let j = null; if (r.prova) { j = b.checarProva(s.n, r.prova); if (!j.ok) recusas++; }
  const ok = !!(j && j.ok); linhas.push({ rot: s.rot, vista: vista(s), ok, enc: r.encaixes });
  if (ok && vista(s)) for (const t of new Set(r.prova)) { const k = b.rot.get(t), x = b.st[k]; if (x.tipo === 'a' || x.tipo === 'p') usados.set(t, (usados.get(t) || 0) + 1); }
  if (ok && j.venceHumano) vencem.push({ rot: s.rot, prova: r.prova, passos: j.passos, humanoPassos: j.humanoPassos, tam: j.tamanho, hum: j.humano, letras: j.comprimida, humana: j.humanaComprimida });
}
const tProva = (Date.now() - t0) / 1000;
// o peso aprendido: a chance de a peça entrar na prova quando a ponta encaixa (Laplace), nas metas VISTAS
const peso = new Map(); for (const [t, k] of tent) peso.set(t, ((usados.get(t) || 0) + 1) / (k + 2));
// o duelo do aprendizado, nas guardadas, com orçamento curto
const guard = metas.filter(s => !vista(s)); let neutro = 0, aprend = 0, soN = 0, soA = 0;
for (const s of guard) {
  const a = P.provarJa(s.n, { orcamento: ORC_T, ateBase: i1, proibidas: new Set([s.rot]) });
  const c = P.provarJa(s.n, { orcamento: ORC_T, ateBase: i1, proibidas: new Set([s.rot]), peso });
  const okA = !!(a.prova && b.checarProva(s.n, a.prova).ok), okC = !!(c.prova && b.checarProva(s.n, c.prova).ok);
  neutro += okA; aprend += okC; if (okA && !okC) soN++; if (okC && !okA) soA++;
}
const n = linhas.length, prov = linhas.filter(x => x.ok).length;
const res = { conf, trecho: [de, ate], metas: n, provadas: prov, taxa: +(prov / n).toFixed(4), recusasDoJuiz: recusas, vencemHumano: vencem.length,
  vistas: linhas.filter(x => x.vista).length, guardadas: guard.length, pecasAprendidas: usados.size,
  duelo: { orcamento: ORC_T, neutro, aprendido: aprend, soNeutro: soN, soAprendido: soA, z: (soA + soN) ? +((soA - soN) / Math.sqrt(soA + soN)).toFixed(2) : 0 },
  segundos: tProva, vencedoras: vencem };
fs.writeFileSync(saida, JSON.stringify(res, null, 1));
console.log(JSON.stringify({ ...res, vencedoras: vencem.map(v => v.rot + ' ' + v.letras + '/' + v.humana) }));
