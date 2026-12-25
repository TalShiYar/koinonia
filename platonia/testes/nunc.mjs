// N.U.N.C. numa bancada: ele conta certo? (Node 18+, sem dependências)   node platonia/testes/nunc.mjs [arquivo]
// 1) cópias fora do mundo (R8) · 2) fuga não é fome (R10) · 3) o placebo leva a mesma dose (R10) · 4) a soma entre sessões, a do R9 e a P-NUNC-4 (R11) · 5) P-CAIXA-VIDA
import fs from 'node:fs'; import vm from 'node:vm';
const src = fs.readFileSync(process.argv[2] || new URL('../pytronicos/nunc.js', import.meta.url), 'utf8');
function mundo(guardado, sem = 1, mais = {}, fonte = src) {
  let a = sem * 7919 >>> 0; const rnd = () => { a = a + 0x6D2B79F5 >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const M = Object.create(Math); M.random = rnd; const loja = new Map(Object.entries(guardado || {}));
  const w = { frameCount: 0, localStorage: { getItem: k => loja.has(k) ? loja.get(k) : null, setItem: (k, v) => { if (w.cheio) throw new Error('QuotaExceededError'); loja.set(k, String(v)); }, removeItem: k => loja.delete(k), key: i => [...loja.keys()][i], get length() { return loja.size; } }, console: { log() {} }, performance, setInterval: () => 0, clearInterval() {}, setTimeout: () => 0, Math: M, Date, JSON, Map, Set, FinalizationRegistry, ArrayBuffer, nuncQuemOff: true, ...mais };   // nuncQuemOff: só serve para rodar aqui os arquivos R7 a R9
  w.window = w; let id = 1; const cria = () => ({ id: id++, energy: 100, maxEnergy: 200, worldX: rnd() * 900, worldY: rnd() * 900, currentUniverse: 'A' });
  w.world = { allEntities: new Map(), getAllActiveEntities() { return [...this.allEntities.values()]; } };
  const nasce = () => { const e = cria(); w.world.allEntities.set(e.id, e); return e; }; for (let i = 0; i < 20; i++) nasce();
  vm.runInNewContext(fonte, w); w.loja = loja; w.rnd = rnd; return { w, nasce, cria };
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

// ---------------------------------------------------------------- R10
const T = (nome, ok, viu) => { R.push({ ok }); console.log(`${ok ? 'ok  ' : 'ERRO'} ${nome}${viu === undefined ? '' : ' → ' + (typeof viu === 'string' ? viu : JSON.stringify(viu))}`); };
// a V.O.N.T.A.D.E. de bancada: mesma forma da do hub (mortes por causa; obito chamado antes de tirar a criatura)
const vontade = () => ({ mortes: { fome: 0, ferimento: 0, exodo: 0, fusao: 0, tecnica: 0 }, obito(e) { this.mortes[e._foge ? 'exodo' : e.health === -1 ? 'fusao' : e.energy <= 0 ? 'fome' : e.health <= 0 ? 'ferimento' : 'tecnica']++; } });
// o laço de morte do hub, na mesma ordem: obituário → V.O.N.T.A.D.E. → fora do mundo
function morre(w, e) { const o = w.__obituario || (w.__obituario = { mortes: 0, fusoes: 0, tecnicas: 0 }); if (e.health === -1) o.fusoes++; else if (e.health <= 0 || e.energy <= 0) o.mortes++; else o.tecnicas++; try { w.vontade?.obito(e); } catch (_) {} w.world.allEntities.delete(e.id); }
function vive(M, n, cada = () => {}) {
  const { w } = M; for (let i = 0; i < n; i++) { const t = ++w.frameCount;
    for (const e of w.world.getAllActiveEntities()) { w.nunc.senseNunc(e); const [x, y] = w.nunc.mover(e, w.rnd() - .5, w.rnd() - .5); e.worldX += x; e.worldY += y; e.energy = Math.min(200, Math.max(5, e.energy + w.rnd() * 4 - 2)); }
    cada(t); }
  w.frameCount++; const e = w.world.getAllActiveEntities()[0]; if (e) w.nunc.senseNunc(e); return w.nunc.leitura();
}
// a cada 25 tiques sai uma: fome, fuga, ferimento, fome, fuga, fusão... (em 1200: 16 de fome, 16 fugas, 8 de ferimento, 8 fusões)
const ROTEIRO = ['fome', 'fuga', 'dano', 'fome', 'fuga', 'fusao'];
const saidas = M => { let n = 0; return t => { if (t % 25 !== 12) return; const e = M.w.world.getAllActiveEntities()[0], c = ROTEIRO[n++ % 6]; e.health = 100; if (c === 'fome') e.energy = 0; if (c === 'fuga') { e.energy = 0; e.health = 0; e._foge = true; } if (c === 'dano') e.health = 0; if (c === 'fusao') { e._fundida = 1; e.health = -1; e.energy = 0; } morre(M.w, e); M.nasce(); }; };
const conta = l => [l.on.fomeCOM + l.on.fomeSEM, l.on.fugaCOM + l.on.fugaSEM, l.on.expoCOM + l.on.expoSEM];
const linha = l => (/(. (?:conferência|CONTA SUSPEITA): [^|]*)/.exec(l.txt) || [])[1];
{ const M = mundo({}, 2, { vontade: vontade() }), l = vive(M, 1200, saidas(M)); T('com a V.O.N.T.A.D.E.: 16 de fome e 16 fugas, separadas', conta(l)[0] === 16 && conta(l)[1] === 16 && /✓/.test(linha(l)), linha(l)); T('  o hub viu as mesmas saídas (fome + fuga ≤ mortes)', M.w.__obituario.mortes === 40 && M.w.vontade.mortes.fome === 16, M.w.__obituario); }
{ const M = mundo({}, 3), l = vive(M, 1200, saidas(M)); T('sem a V.O.N.T.A.D.E.: vale a regra antiga e o painel avisa', conta(l)[0] === 32 && conta(l)[1] === 0 && /sem a V\.O\.N\.T\.A\.D\.E\./.test(linha(l)), linha(l)); }
{ const M = mundo({}, 4), s = saidas(M), l = vive(M, 1200, t => { if (t === 400) M.w.vontade = vontade(); if (t === 800) M.w.vontade = vontade(); s(t); }); T('V.O.N.T.A.D.E. que chega no tique 400 e é trocada no 800: a conferência continua batendo', /✓/.test(linha(l)) && conta(l)[1] >= 10, linha(l)); }
{ const v = vontade(); v.obito = function () { Promise.resolve().then(() => 0); }; const M = mundo({}, 5, { vontade: v }), l = vive(M, 1200, saidas(M)); T('V.O.N.T.A.D.E. calada (não conta nada): regra antiga, e o painel diz quantas vezes', conta(l)[0] === 32 && /calada em 48/.test(linha(l)), linha(l)); }
{ const v = Object.freeze(vontade()), M = mundo({}, 6, { vontade: v }), l = vive(M, 1200, saidas(M)); T('V.O.N.T.A.D.E. que não deixa ouvir: regra antiga e aviso', conta(l)[0] === 32 && /sem a V\.O\.N\.T\.A\.D\.E\./.test(linha(l)), linha(l)); }
{ const v = vontade(); class V { constructor() { this.mortes = v.mortes; } obito(e) { return v.obito.call(this, e); } } const M = mundo({}, 7, { vontade: new V() }), l = vive(M, 600, saidas(M)); let clona = true; try { structuredClone(M.w.vontade); } catch (_) { clona = false; } T('V.O.N.T.A.D.E. em forma de classe: ouvida, e continua podendo ser copiada por inteiro', conta(l)[0] === 8 && conta(l)[1] === 8 && clona, linha(l)); }
{ const M = mundo({}, 8, { vontade: vontade() }); vive(M, 300); for (const e of M.w.world.getAllActiveEntities()) M.w.world.allEntities.delete(e.id); for (let i = 0; i < 20; i++) M.nasce(); const l = vive(M, 300); T('trocar de mundo (20 criaturas somem sem óbito): nenhuma vira morte nem fuga', conta(l)[0] === 0 && conta(l)[1] === 0 && l.conferencia.outras === 20, linha(l)); }
{ const M = mundo({}, 9, { vontade: vontade() }); for (let i = 0; i < 5; i++) M.w.nunc.senseNunc(M.w.world.getAllActiveEntities()[i]); M.w.__obituario = { mortes: 0, fusoes: 0, tecnicas: 0 }; M.w.frameCount = 5; for (const e of M.w.world.getAllActiveEntities().slice(0, 3)) { e.energy = 0; M.w.vontade.obito(e); M.w.world.allEntities.delete(e.id); } M.w.frameCount = 6; M.w.nunc.senseNunc(M.w.world.getAllActiveEntities()[0]); const l = M.w.nunc.leitura(); T('mais fome aqui do que mortes no hub: conta suspeita, não soma', /✗ CONTA SUSPEITA/.test(linha(l)) && l.conferencia.suspeita, linha(l)); }

// 3) dose e ablação, no mundo calibrado com o celular: criaturas que insistem no rumo, 4 px por unidade, 40% do tempo quase paradas.
//    Nele o placebo do R9 empurra ~1,5 vez mais que o grupo de verdade, como no aparelho (1,60): o teste tem de acusar o R9
function firme(sem, off, ticks = 2600) {
  const M = mundo({}, sem, { nuncOff: off }), { w } = M, L = 3200; let mexeu = 0; for (const e of w.world.getAllActiveEntities().slice(10)) w.world.allEntities.delete(e.id); for (const e of w.world.getAllActiveEntities()) { e.worldX = w.rnd() * L; e.worldY = w.rnd() * L; }
  for (let t = 1; t <= ticks; t++) { w.frameCount = t; for (const e of w.world.getAllActiveEntities()) {
      if (!(t < e.ate)) { e.rumo = w.rnd() * 6.283; e.ate = t + 1 - Math.log(1 - w.rnd()) * 60; e.para = w.rnd() < .4; }
      const a = e.rumo + (w.rnd() + w.rnd() + w.rnd() - 1.5) * .3, v = e.para ? .05 : .5 + w.rnd() * .5, px = Math.cos(a) * v, py = Math.sin(a) * v; w.nunc.senseNunc(e); const [x, y] = w.nunc.mover(e, px, py); if (x !== px || y !== py) mexeu++;
      e.worldX = Math.max(0, Math.min(L, e.worldX + 4 * x)); e.worldY = Math.max(0, Math.min(L, e.worldY + 4 * y)); if (e.worldX % L === 0 || e.worldY % L === 0) e.ate = 0;
      e.energy = Math.min(200, e.energy + (w.rnd() < .085 ? 3.2 : 0) - .3 - .02 * (Math.abs(x) + Math.abs(y))); if (e.energy <= 0) { morre(w, e); const n = M.nasce(); n.worldX = w.rnd() * L; n.worldY = w.rnd() * L; } } }
  return { l: w.nunc.leitura(), mexeu };
}
{ const D = [11, 12, 13, 14, 15, 16, 17, 18].map(s => firme(s, false).l), q = (l, b) => l.on['emp' + b] / l.on['expo' + b], N = D.map(l => q(l, 'SEM') / q(l, 'COM')), F = D.map(l => l.dose?.forca), m = v => v.reduce((a, b) => a + b, 0) / v.length;
  T('dose: SEM ÷ COM, média de 8 mundos calibrados, entre 0,85 e 1,15', m(N) > .85 && m(N) < 1.15 && !(m(F) < .85 || m(F) > 1.15), `número ${N.map(x => x.toFixed(2)).join(' ')} (${m(N).toFixed(2)}) · força ${F[0] ? m(F).toFixed(2) : 'não medida'}`); }
{ const x = firme(16, true, 1000); T('ablação (nuncOff): ninguém é empurrado, e tudo conta na condição desligada', x.mexeu === 0 && x.l.on.expoCOM === 0 && x.l.off.expoCOM > 0 && x.l.off.empCOM === 0, `empurrões ${x.mexeu} · criatura·tiques ligado ${x.l.on.expoCOM + x.l.on.expoSEM}, desligado ${x.l.off.expoCOM + x.l.off.expoSEM}`); }
for (const [r, fo, expo, quer] of [[1.02, 1.05, 60000, 'CONFIRMADA'], [1.2, 1, 60000, 'no limite'], [1.6, 1, 60000, 'ERRADA'], [1, .7, 60000, 'ERRADA'], [1.6, 1, 59000, 'aguardando']]) {
  const S = { v: 3, n: 5, passado: { on: { COM: { expo, empurroes: 20000, forca: 6000 }, SEM: { expo, empurroes: 20000 * r, forca: 6000 * r * fo } } }, sessao: null, travas: {} }, d = mundo({ 'nunc.soma3': JSON.stringify(S) }).w.nunc.leitura().dose; T(`dose ${r} em número e ${fo} em força, com ${expo} por metade: ${quer}`, !!d && d.v.startsWith(quer), d && d.v); }

// 4) a soma entre sessões: precisa de "navegador" (a gravação só existe com página)
const pagina = () => { const ouve = {}, rel = []; return { ouve, rel, mais: { document: { body: null, getElementById: () => null, querySelectorAll: () => [] }, addEventListener: (k, f) => (ouve[k] ||= []).push(f), setInterval: (f, ms) => { rel.push([f, ms]); return rel.length; }, innerHeight: 800, innerWidth: 400 } }; };
const guardado = M => Object.fromEntries(M.w.loja);
const sai = p => (p.ouve.pagehide || []).forEach(f => f({}));
{ const r9 = { v: 2, n: 3, passado: { on: { COM: { expo: 15000, fome: 8, empurroes: 6735 }, SEM: { expo: 12600, fome: 6, empurroes: 9034 } } }, sessao: { on: { COM: { expo: 80, fome: 1, empurroes: 36 }, SEM: { expo: 40, fome: 1, empurroes: 29 } } }, travas: {} }, velho = JSON.stringify(r9);
  const loja0 = { 'nunc.soma': velho, 'nunc.quem': JSON.stringify({ v: 1, parado: false, trava: { culpado: 'L' } }) };
  const p1 = pagina(), A = mundo(loja0, 21, { vontade: vontade(), ...p1.mais }), a = vive(A, 1200, saidas(A)); sai(p1); const g1 = guardado(A);
  T('a contagem do R9 vira arquivo e não entra na nova', a.arquivo?.COM === 9 && a.arquivo?.SEM === 7 && Math.abs(a.arquivo.dose - 1.6) < .01 && conta(a)[0] === 16, a.arquivo);
  T('  e fica intacta no aparelho (voltar ao R9 a encontra)', g1['nunc.soma'] === velho && !!g1['nunc.soma3']);
  T('o teste da queda acabou: nada desliga a CAIXA-LOTE nem o C.E.N.S.O., mesmo com o culpado antigo guardado', A.w.caixaLoteOff === undefined && A.w.censoEnsaioCaixaOff === undefined && g1['nunc.quem'] === loja0['nunc.quem']);
  const p2 = pagina(), B = mundo(g1, 22, { vontade: vontade(), ...p2.mais }), b = vive(B, 1200, saidas(B)); sai(p2); const p3 = pagina(), C = mundo(guardado(B), 23, { vontade: vontade(), ...p3.mais }), c = vive(C, 50);
  T('três sessões seguidas somam: 16, 32, 32', conta(b)[0] === 32 && conta(c)[0] === 32 && conta(c)[1] === 32 && conta(c)[2] === conta(b)[2] + 1020, [conta(a), conta(b), conta(c)]);
  // 40 e 40 mortes: o veredito trava uma vez e não muda mais
  let g = guardado(B), n = 0, l; while (n++ < 12) { const p = pagina(), M = mundo(g, 30 + n, { vontade: vontade(), ...p.mais }); vive(M, 1200, saidas(M)); sai(p); g = guardado(M); l = M.w.nunc.leitura(); if (/TRAVADA/.test(l.on.p1)) break; }
  const p4 = pagina(), E = mundo(g, 50, { vontade: vontade(), ...p4.mais }), e = vive(E, 1200, saidas(E)); T('P-NUNC-1 trava na primeira gravação com 40 e 40, com a dose ao lado, e não muda depois', /TRAVADA \d{4}-\d\d-\d\d \(z -?\d+\.\d\d; dose SEM\/COM/.test(l.on.p1) && e.on.p1 === l.on.p1 && l.on.fomeCOM >= 40 && l.on.fomeSEM >= 40, `${l.on.p1} · COM ${l.on.fomeCOM} SEM ${l.on.fomeSEM}`);
  E.w.nunc.reiniciarEstatistica(); const z = vive(E, 30); T('zerar a estatística zera tudo e a conferência continua certa', conta(z)[0] === 0 && z.conferencia.vontade.fome === 0 && !/✗/.test(linha(z)) && !/TRAVADA/.test(z.on.p1), linha(z));
  const cheio = pagina(), F = mundo({}, 60, { vontade: vontade(), ...cheio.mais }); F.w.cheio = true; vive(F, 300, saidas(F)); sai(cheio); T('aparelho sem espaço: conta as recusas e não para', F.w.nunc.leitura().guardou.falhou > 0 && F.w.nunc.leitura().guardou.ok === 0, F.w.nunc.leitura().guardou); }
// "sessão suspeita não é somada": nem a parte que ela gravou antes de a suspeita aparecer (defeito do R8 ao R9), nem o veredito que ela travou
{ const p = pagina(), b = { expo: 70000, fome: 39, empurroes: 1, forca: 1 }, M = mundo({ 'nunc.soma3': JSON.stringify({ v: 3, n: 2, passado: { on: { COM: b, SEM: b } }, sessao: null, travas: {} }) }, 25, { vontade: vontade(), ...p.mais });
  const grava = () => { const f = p.rel.find(x => x[1] === 5000)[0]; for (let i = 0; i < 6; i++) f(); return JSON.parse(M.w.loja.get('nunc.soma3')); }; vive(M, 1200, saidas(M));
  const antes = grava(); M.w.__obituario.mortes = 3; const ruim = grava(); M.w.__obituario.mortes = 1000; const fim = grava(), ve = x => [x.n, x.sessao ? 'com a sessão' : 'sem a sessão', x.passado.on.COM.fome, x.travas.p1 ? 'travado' : 'sem trava'];
  T('sessão que vira suspeita sai INTEIRA da soma, com a trava dela, e não volta', !!antes.sessao && !!antes.travas.p1 && !ruim.sessao && !ruim.travas.p1 && !fim.sessao && !fim.travas.p1 && fim.n === 2 && fim.passado.on.COM.fome === 39, [ve(antes), ve(ruim), ve(fim)]); }
// R11, P-NUNC-4: a mesma conta da P-NUNC-1, do zero a partir do dia em que o R11 chega. Aqui, com o que o celular tinha em 25/12
{ const b = (fome, expo) => ({ fome, expo, empurroes: Math.round(expo * .35), forca: expo * .15 }), S = { v: 3, n: 6, passado: { on: { COM: b(83, 141284), SEM: b(90, 109675) } }, sessao: null, travas: { p1: 'NULA · TRAVADA 2026-12-24 (z 0.97; dose SEM/COM 1.13 e 1.15)' } };
  const p1 = pagina(), A = mundo({ 'nunc.soma3': JSON.stringify(S) }, 71, { vontade: vontade(), ...p1.mais }), q0 = A.w.nunc.comparar('on'); T('P-NUNC-4 começa do zero, e a P-NUNC-1 continua com o que tinha', q0.quarta.COM.fome === 0 && q0.quarta.SEM.expo === 0 && q0.fomeCOM === 83 && q0.fomeSEM === 90 && /^NULA/.test(q0.p1) && q0.p4 === 'aguardando (0/0 de 140 mortes)', q0.p4);
  const a1 = vive(A, 1200, saidas(A)); sai(p1); const p2 = pagina(), B = mundo(guardado(A), 72, { vontade: vontade(), ...p2.mais }), b1 = vive(B, 1200, saidas(B)); sai(p2); const q = x => x.on.quarta.COM.fome + x.on.quarta.SEM.fome;
  T('  soma as sessões a partir do marco: 16, 32 (e a P-NUNC-1 segue em 189 e 205)', q(a1) === 16 && q(b1) === 32 && conta(a1)[0] === 189 && conta(b1)[0] === 205, [q(a1), q(b1), conta(a1)[0], conta(b1)[0]]);
  T('  o painel de texto diz as duas', /P-NUNC-1 NULA/.test(b1.txt) && /P-NUNC-4 aguardando \(\d+\/\d+ de 140 mortes\) \(desde \d{4}-\d\d-\d\d: fome COM/.test(b1.txt)); B.w.nunc.reiniciarEstatistica(); T('  zerar a estatística zera a P-NUNC-4 também', q(vive(B, 20)) === 0); }
{ const b = (fome, expo) => ({ fome, expo, empurroes: Math.round(expo * .35), forca: expo * .15 }), zero = { fome: 0, expo: 0 }, S = (c, s, m) => ({ 'nunc.soma3': JSON.stringify({ v: 3, n: 9, passado: { on: { COM: c, SEM: s } }, sessao: null, travas: { p1: 'x', p2: 'x' }, marco4: m }) });
  const uma = (c, s, m = { desde: '2026-12-25', COM: zero, SEM: zero }, sem = 73) => { const p = pagina(), M = mundo(S(c, s, m), sem, { vontade: vontade(), ...p.mais }); vive(M, 60); sai(p); return [M.w.nunc.comparar('on').p4, guardado(M)]; };
  T('P-NUNC-4 trava com 140 e 140: menos mortes em COM', /^CONFIRMADA · TRAVADA .*\(z 2\.\d\d; dose/.test(uma(b(140, 240000), b(190, 240000))[0]), uma(b(140, 240000), b(190, 240000))[0]); T('  139 de um lado ainda não decide', /^aguardando \(139\/200/.test(uma(b(139, 240000), b(200, 240000))[0]));
  T('  sem diferença: NULA; mais mortes em COM: CONTRÁRIA', /^NULA · TRAVADA/.test(uma(b(150, 240000), b(155, 240000))[0]) && /^CONTRÁRIA · TRAVADA/.test(uma(b(200, 240000), b(140, 240000))[0]));
  const [v1, g] = uma(b(150, 240000), b(155, 240000)), G = JSON.parse(g['nunc.soma3']); G.passado.on.SEM.fome += 200; const p = pagina(), M = mundo({ 'nunc.soma3': JSON.stringify(G) }, 74, { vontade: vontade(), ...p.mais }); vive(M, 60); T('  depois de travada não muda, mesmo com mais mortes', M.w.nunc.comparar('on').p4 === v1, v1);
  for (const [nome, m] of [['texto', 'x'], ['sem um lado', { desde: 'x', COM: zero }], ['com nulo', { desde: 'x', COM: { fome: null, expo: 0 }, SEM: zero }]]) { const [v, h] = uma(b(150, 240000), b(155, 240000), m); T(`  marco estragado (${nome}): recomeça do zero, sem número inválido`, v === 'aguardando (0/0 de 140 mortes)' && JSON.parse(h['nunc.soma3']).marco4.COM.fome === 150, v); } }
{ const p = pagina(), b = { expo: 200000, fome: 139, empurroes: 1, forca: 1 }, M = mundo({ 'nunc.soma3': JSON.stringify({ v: 3, n: 2, passado: { on: { COM: b, SEM: b } }, sessao: null, travas: {}, marco4: { desde: '2026-12-25', COM: { fome: 0, expo: 0 }, SEM: { fome: 0, expo: 0 } } }) }, 25, { vontade: vontade(), ...p.mais });
  const grava = () => { const f = p.rel.find(x => x[1] === 5000)[0]; for (let i = 0; i < 6; i++) f(); return JSON.parse(M.w.loja.get('nunc.soma3')); }; vive(M, 1200, saidas(M)); const antes = grava(); M.w.__obituario.mortes = 3; const ruim = grava(); T('P-NUNC-4: sessão suspeita leva embora a trava que fez, e o marco fica', !!antes.travas.p4 && !ruim.travas.p4 && ruim.marco4.desde === '2026-12-25', [antes.travas.p4, ruim.travas.p4 || 'sem trava']); }
{ const M = mundo({}, 75), n = M.w.nunc; n.soprar(); T('a limpeza de 128 MB só roda a pedido', n.sopro.pedidos === 1 && /if \(aMao !== true && window\.nuncSoproOn !== true\) return;/.test(src), n.sopro); }
{ const M = mundo({}, 41, { vontade: vontade() }), E = M.w.world.getAllActiveEntities(), l = vive(M, 500, t => { if (t > 310) { E[0].energy = Infinity; E[1].energy = 'abc'; E[2].energy = -Infinity; } }), s = E.slice(0, 3).flatMap(e => Object.values(M.w.nunc.senseNunc(e))); T('energia ilegível (infinita, texto): não estraga as contas nem o sentido', !/NaN|Infinity|undefined/.test(l.txt) && s.every(Number.isFinite) && Number.isFinite(l.on.dECOM) && Number.isFinite(l.on.dESEM), [l.on.dECOM, l.on.dESEM].map(x => +x.toFixed(4))); }
{ const M = mundo({}, 24); vive(M, 40); const n = M.w.nunc, l = n.leitura(); T('o que o M.U.S.E. lê daqui continua existindo', n.salto.chamadas > 0 && n.mapa.size > 0 && l.pergunta3.chamadas === n.salto.chamadas && l.on.expoCOM + l.on.expoSEM > 0 && l.on.fomeCOM === 0, { pulso: n.salto.chamadas, lugares: n.mapa.size }); }

// 5) P-CAIXA-VIDA: as linhas escritas na D-2026-12-23-07, cruzadas por um fio de cada lado
function vida(sessoes, agora = 0) {   // [minutos, caiu, versão, fechada por você]
  const H = [], V = {}; let q = 1.7e12; sessoes.forEach(([min, caiu, v = 'NUNC-R10', eu], i) => { const sid = String(1000 + i); H.push({ sid, ini: q, fim: q + min * 60000, f: 500, saiu: !caiu, w: 5, pop: 10 }); q += min * 60000 + 6e4; V[sid] = { v, p: 0, ...(eu ? { eu: 1 } : {}) }; });
  H.push({ sid: '9999', ini: q, fim: q + agora * 60000 + 1, f: 500, saiu: false, w: 5, pop: 10 });
  const M = mundo({ braco_workers3: JSON.stringify(H), 'nunc.vida': JSON.stringify(V) }, 1, { __CAIXA_SID: '9999' }); return M;
}
const V = (s, a) => { const c = vida(s, a).w.nunc.vida().caixaVida; return c.veredito ? `${c.veredito.v} ${c.veredito.min.toFixed(0)}/${c.veredito.quedas}` : `aberta ${c.min.toFixed(0)}/${c.quedas}`; };
const C = [
  ['43 min sem queda', [[43, false]], 0, 'aberta 43/0'], ['44 min sem queda', [[44, false]], 0, 'absolvida 44/0'], ['44 min contando a sessão de agora', [[30, false]], 14, 'absolvida 44/0'],
  ['uma queda: 62 min', [[30, true], [32, false]], 0, 'aberta 62/1'], ['uma queda: 63 min', [[30, true], [33, false]], 0, 'absolvida 63/1'], ['duas: 82', [[20, true], [20, true], [42, false]], 0, 'absolvida 82/2'], ['três: 101', [[20, true], [20, true], [20, true], [41, false]], 0, 'absolvida 101/3'],
  ['3 quedas em 12 min', [[4, true], [4, true], [4, true]], 0, 'suspeita forte 12/3'], ['3 quedas em 13 min', [[4, true], [4, true], [5, true]], 0, 'aberta 13/3'], ['4 em 31', [[5, true], [5, true], [10, true], [11, true]], 0, 'suspeita forte 31/4'], ['4 em 32', [[5, true], [5, true], [10, true], [12, true]], 0, 'aberta 32/4'],
  ['5 em 50', [[10, true], [10, true], [10, true], [10, true], [10, true]], 0, 'suspeita forte 50/5'], ['6 em 69', [[10, true], [10, true], [10, true], [10, true], [14, true], [15, true]], 0, 'suspeita forte 69/6'],
  ['para na primeira linha cruzada (absolvida; depois 6 quedas não mudam)', [[44, false], [1, true], [1, true], [1, true], [1, true], [1, true], [1, true]], 0, 'absolvida 44/0'],
  ['sessões do R9 não entram', [[40, true, 'NUNC-R9'], [40, false, 'NUNC-R9'], [10, false]], 0, 'aberta 10/0'], ['fechada por você não é queda', [[20, true, 'NUNC-R10', true], [24, false]], 0, 'absolvida 44/0'],
];
for (const [nome, s, a, quer] of C) T('P-CAIXA-VIDA: ' + nome, V(s, a) === quer, V(s, a));
{ const M = vida([[4, true], [4, true], [4, true]]); M.w.nunc.vida(); const antes = M.w.nunc.vida().caixaVida.veredito?.v, disse = M.w.nunc.fuiEu(), depois = M.w.nunc.vida().caixaVida; T('"a última fui eu que fechei" refaz a conta', antes === 'suspeita forte' && !depois.veredito && depois.quedas === 2, disse); }

const erros = R.filter(x => !x.ok).length; console.log(erros ? `${erros} ERRO(S) em ${R.length}` : `TUDO CERTO (${R.length})`);
if (erros) process.exitCode = 1;
