// N.U.N.C. com cópias fora do mundo: quantas mortes ele conta? (Node 18+, sem dependências)   node platonia/testes/nunc.mjs [arquivo]
import fs from 'node:fs'; import vm from 'node:vm';
const src = fs.readFileSync(process.argv[2] || new URL('../pytronicos/nunc.js', import.meta.url), 'utf8');
function mundo(guardado, sem = 1) {
  let a = sem * 7919 >>> 0; const rnd = () => { a = a + 0x6D2B79F5 >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const M = Object.create(Math); M.random = rnd; const loja = new Map(Object.entries(guardado || {}));
  const w = { frameCount: 0, localStorage: { getItem: k => loja.has(k) ? loja.get(k) : null, setItem: (k, v) => { if (w.cheio) throw new Error('QuotaExceededError'); loja.set(k, String(v)); }, removeItem: k => loja.delete(k), key: i => [...loja.keys()][i], get length() { return loja.size; } }, console: { log() {} }, performance, setInterval: () => 0, clearInterval() {}, setTimeout: () => 0, Math: M, Date, JSON, Map, Set, FinalizationRegistry, ArrayBuffer, nuncQuemOff: true };
  w.window = w; let id = 1; const cria = () => ({ id: id++, energy: 100, maxEnergy: 200, worldX: rnd() * 900, worldY: rnd() * 900, currentUniverse: 'A' });
  w.world = { allEntities: new Map(), getAllActiveEntities() { return [...this.allEntities.values()]; } };
  const nasce = () => { const e = cria(); w.world.allEntities.set(e.id, e); return e; }; for (let i = 0; i < 20; i++) nasce();
  vm.runInNewContext(src, w); w.loja = loja; w.rnd = rnd; return { w, nasce, cria };
}
const soma = l => l.on.fomeCOM + l.on.fomeSEM;
function roda(nome, extra, ticks = 1200) {
  const { w, nasce, cria } = mundo(); let reais = 0; const mortas = [], tamanhos = [], bracos = new Map(); let trocas = 0;
  for (let t = 1; t <= ticks; t++) {
    w.frameCount = t;
    for (const e of w.world.getAllActiveEntities()) { w.nunc.senseNunc(e); const [x, y] = w.nunc.mover(e, w.rnd() - .5, w.rnd() - .5); e.worldX += x; e.worldY += y; e.energy += w.rnd() * 4 - 2; const b = w.nunc.bracoDe(e); if (bracos.has(e.id) && bracos.get(e.id) !== b) trocas++; bracos.set(e.id, b); }
    if (t % 100 === 50) { const e = w.world.getAllActiveEntities()[0]; e.energy = 0; w.nunc.senseNunc(e); w.world.allEntities.delete(e.id); mortas.push(e); reais++; nasce(); }
    extra({ w, t, mortas, cria }); tamanhos.push(+(/· (\d+) criaturas/.exec(w.nunc.leitura().txt)[1]));
  }
  w.frameCount++; w.nunc.senseNunc(w.world.getAllActiveEntities()[0]); const l = w.nunc.leitura();
  console.log(`${nome.padEnd(62)} mortes de verdade ${String(reais).padStart(3)} · N.U.N.C. contou ${String(soma(l)).padStart(6)} · maior tamanho ${Math.max(...tamanhos)} (são 20 vivas) · trocas de braço ${trocas}${l.sombras ? ` · cópias ignoradas ${l.sombras.n}` : ''}`);
  return { ok: soma(l) === reais && Math.max(...tamanhos) === 20 && trocas === 0, w, l };
}
const R = [];
R.push(roda('nada de fora', () => {}));
R.push(roda('alguém ainda consulta as criaturas mortas', ({ w, mortas }) => { for (const e of mortas.slice(-3)) w.nunc.senseNunc(e); }));
R.push(roda('simulação à parte: 8 cópias com número próprio, esgotadas', ({ w, t, cria }) => { if (t % 20 < 8) { for (let i = 0; i < 8; i++) { const e = cria(); e.energy = 0; w.nunc.senseNunc(e); w.nunc.mover(e, 1, 0); } } }));
R.push(roda('simulação à parte: cópias com o MESMO número da viva', ({ w, t }) => { if (t % 20 < 8) for (const e of w.world.getAllActiveEntities()) { const c = { ...e, energy: 0 }; w.nunc.senseNunc(c); w.nunc.mover(c, 1, 0); } }));
console.log(R.every(x => x.ok) ? 'TUDO CERTO' : 'CONTA ERRADO em ' + R.filter(x => !x.ok).length + ' de ' + R.length);
if (!R.every(x => x.ok)) process.exitCode = 1;
