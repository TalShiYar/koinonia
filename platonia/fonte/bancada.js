// ============================================================================
// bancada.js — cada truque da biblioteca medido NO APARELHO, sempre contra o jeito ingênuo e conferindo que dá igual
// ============================================================================
import { Bloco, SoOndeMuda, Agenda, saltarAfim, gerarSAT, resolverSAT, sorteio, sopa, andarToro, lerRegra } from './atemporal.js';

const agora = () => performance.now();
export function* bancada() {
    const R = [], rnd = sorteio(12);
    // 1. salto × passo: Life num toro 64×64
    { const reg = lerRegra('B3/S23'), lin = sopa(2, 64, 0.35, rnd); let t = agora(); const a = andarToro(lin, 2, 64, reg, 512); const ms = (agora() - t) / 512; const b = new Bloco(reg); t = agora(); const s = b.paraLinhas(b.saltarToro(b.deLinhas(lin, 2, 6), 512), 2); const igual = String(s) === String(a); t = agora(); b.saltarToro(b.deLinhas(lin, 2, 6), 2 ** 40); const msS = agora() - t;
      R.push({ nome: 'filme no rolo', o: 'Life num toro 64×64 levado 2^40 passos à frente', ingenuo: ms * 2 ** 40, truque: msS, unidade: 'ms', confere: igual ? 'o salto de 512 passos deu igual ao passo a passo' : 'DIFERENTE: não use', nota: 'o ingênuo é estimado: ' + (ms * 1000).toFixed(1) + ' µs por passo × 2^40' }); yield { R }; }
    // 2. SAT: só recontar o que mudou
    { const P = gerarSAT(400, 1680, rnd), med = modo => { const g = resolverSAT(P, { rnd: sorteio(5), modo, passos: 4000 }), t = agora(); let r; while (!(r = g.next()).done); return { ms: agora() - t, ...r.value }; }, m = med('muda'), d = med('tudo');
      R.push({ nome: 'só onde muda (busca)', o: '3-SAT, 400 variáveis, 1680 cláusulas', ingenuo: d.ms / d.passos * 1000, truque: m.ms / m.passos * 1000, unidade: 'µs por passo', confere: m.ok ? 'achou resposta e ela confere' : 'parou sem resposta em ' + m.passos + ' passos', nota: `${(d.tocadas / d.passos).toFixed(0)} contra ${(m.tocadas / m.passos).toFixed(1)} cláusulas tocadas por passo` }); yield { R }; }
    // 3. agenda × tique: 20 000 seres cuja energia escorre em linha reta; acontecimento = morrer e renascer. Raro e frequente: o truque só ganha no raro.
    for (const [rotulo, ini, renasce] of [['raros', 200, 30000], ['frequentes', 50, 300]]) {
      const N = 20000, H = 200, X = 50, e0 = Int32Array.from({ length: N }, () => ini + Math.floor(rnd() * ini * 4)), tx = Int32Array.from({ length: N }, () => 1 + Math.floor(rnd() * 5));
      let t = agora(); const e = Int32Array.from(e0); let mortesT = 0; for (let h = 1; h <= H; h++) for (let i = 0; i < N; i++) { e[i] -= tx[i]; if (e[i] <= 0) { mortesT++; e[i] += renasce; } } const msT = agora() - t;
      const roda = horiz => { const g = new Agenda(); let m = 0; const ag = (i, en, t0) => g.marcar(t0 + Math.ceil(en / tx[i]), tt => { m++; ag(i, en - (tt - t0) * tx[i] + renasce, tt); }); for (let i = 0; i < N; i++) ag(i, e0[i], 0); const t1 = agora(); g.ate(horiz); return { m, ms: agora() - t1 }; };
      const curto = roda(H), longo = roda(H * X);
      R.push({ nome: 'tempo só nos acontecimentos (' + rotulo + ')', o: `20 000 seres por ${H * X} instantes`, ingenuo: msT * X, truque: longo.ms, unidade: 'ms', confere: mortesT === curto.m ? `nos primeiros ${H} instantes as duas contas dão ${curto.m} mortes` : `DIFERENTE: ${mortesT} × ${curto.m}`, nota: `o tique a tique foi medido em ${H} instantes e multiplicado por ${X}; a agenda foi medida inteira: ${longo.m} acontecimentos. Custo da agenda ~ acontecimentos × log N; do tique ~ N × instantes` }); yield { R }; }
    // 4. planilha de relações: 3000 células em cadeia
    { const n = 3000, s = new SoOndeMuda(); for (let i = 0; i < n; i++) s.fonte('f' + i, i % 7); s.regra('c0', ['f0'], v => v); for (let i = 1; i < n; i++) s.regra('c' + i, ['c' + (i - 1), 'f' + i], (a, b) => (a * 31 + b) % 1000003); s.ler('c' + (n - 1));
      let t = agora(); let calc0 = s.calculos; for (let k = 0; k < 200; k++) { s.por('f' + (n - 5), k); s.ler('c' + (n - 1)); } const msM = agora() - t, porMuda = (s.calculos - calc0) / 200;
      t = agora(); let ref = 0; for (let k = 0; k < 200; k++) { let v = 0; for (let i = 0; i < n; i++) v = i ? (v * 31 + (i === n - 5 ? k : i % 7)) % 1000003 : 0; ref = v; } const msI = agora() - t; s.por('f' + (n - 5), 199);
      R.push({ nome: 'só onde muda (planilha)', o: '3000 células encadeadas; muda 1 fonte perto do fim', ingenuo: msI / 200 * 1000, truque: msM / 200 * 1000, unidade: 'µs por mudança', confere: s.ler('c' + (n - 1)) === ref ? 'mesmo resultado final' : 'DIFERENTE', nota: `recalcula ${porMuda.toFixed(0)} de ${n} células por mudança` }); yield { R }; }
    // 5. conta afim: Fibonacci módulo 1 000 000 007
    { const M = 1000000007n, T = 10n ** 15n; let t = agora(); const f = saltarAfim([[1, 1], [1, 0]], [1, 0], T, null, M)[1]; const msS = agora() - t; t = agora(); let a = 1, b = 0; const P = 2e6; for (let i = 0; i < P; i++) { const c = (a + b) % 1000000007; b = a; a = c; } const msL = agora() - t, conf = saltarAfim([[1, 1], [1, 0]], [1, 0], P, null, M)[1];
      R.push({ nome: 'salto de conta', o: 'Fibonacci de 10^15 módulo 10^9+7', ingenuo: msL / P * 1e15, truque: msS, unidade: 'ms', confere: Number(conf) === b ? 'o salto de 2 milhões deu igual ao laço' : 'DIFERENTE', nota: 'resultado ' + f + '; ingênuo estimado pelo laço de 2 milhões' }); yield { R }; }
    return R;
}
