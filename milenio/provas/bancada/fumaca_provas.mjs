// a fumaça do módulo: sem janela, com relógio simulado; mede fatias e o que sobe em N eras
import fs from 'node:fs'; import path from 'node:path';
const dir = process.argv[2], ERAS = +process.argv[3] || 40;
const { PROVAS } = await import(path.join(dir, 'provas.js'));
const M = new PROVAS({ semJanela: true, semRelogio: true, descansoMs: 0, ler: n => fs.readFileSync(path.join(dir, n), 'utf8') });
const t0 = Date.now(); let ticks = 0, prontaEm = null;
while (M.mem.eras < ERAS && ticks < 2e6) { M._passo(); ticks++; if (!prontaEm && M.estado === 'subindo') prontaEm = { s: (Date.now() - t0) / 1000, ticks }; await null; }
const s = M.getStats();
console.log(JSON.stringify({ prontaEm, tempo: (Date.now() - t0) / 1000, ticks, biblioteca: s.biblioteca, cume: s.cume.map(c => c.rot + ':' + c.bemFormada + ':' + c.prova), eras: s.eras, treino: s.treino, degraus: s.degraus, vitorias: s.vitorias.map(v => v.rot + ' ' + v.letras + '/' + v.humana), custo: s.custo, eventos: s.eventos.slice(-4) }, null, 0));
fs.writeFileSync("vitorias_modulo.json", JSON.stringify(s.vitorias.map(v => ({ rot: v.rot, prova: v.prova.split(" ") })))); console.log(JSON.stringify(M.juiz('idi', 'wph idi')), JSON.stringify(M.juiz('pm2.43', 'wph wps ax-1')));
