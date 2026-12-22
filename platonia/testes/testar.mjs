// Testes da Platônia, em Node 18+ (sem dependências). Partes independentes, para rodar em paralelo:
//   node platonia/testes/testar.mjs lib | nuncs | caca | resto      (sem argumento: todas, uma depois da outra)
import * as A from '../fonte/atemporal.js';
import * as N from '../fonte/nuncs.js';
import * as C from '../fonte/caca.js';
import * as AT from '../fonte/atlas.js';
import * as V from '../fonte/viratempo.js';
import * as P from '../fonte/previsao.js';
import * as Q from '../fonte/capacidades.js';
import { DADOS5 } from '../fonte/dados_reais.js';
let ok = 0, n = 0; const t = (nome, c, x = '') => { n++; if (c) ok++; console.log((c ? 'ok    ' : 'FALHA ') + nome, x); };
const roda = g => { let r; while (!(r = g.next()).done); return r.value; };
const partes = {
    lib() {
        for (const r of ['B3/S23', 'B36/S23', 'B3678/S34678', 'B2/S', 'B36/S125', 'B1357/S1357']) { const reg = A.lerRegra(r); let bom = true; for (let s = 1; s <= 4; s++) for (const T of [1, 2, 3, 7, 64, 100, 777]) { const lin = A.sopa(2, 64, .35, A.sorteio(s)), b = new A.Bloco(reg); if (String(b.paraLinhas(b.saltarToro(b.deLinhas(lin, 2, 6), T), 2)) !== String(A.andarToro(lin, 2, 64, reg, T))) bom = false; } t('salto no toro = passo a passo, ' + r, bom); }
        { const ing = (c, T) => { let s = new Map(c.map(p => [p.join(), p])); for (let i = 0; i < T; i++) { const k = new Map(); for (const [x, y] of s.values()) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (a || b) { const q = (x + a) + ',' + (y + b), o = k.get(q); o ? o[2]++ : k.set(q, [x + a, y + b, 1]); } const m = new Map(); for (const [q, o] of k) if (o[2] === 3 || (o[2] === 2 && s.has(q))) m.set(q, [o[0], o[1]]); s = m; } return [...s.keys()].sort().join(' '); };
          let bom = true; for (let s = 1; s < 4; s++) for (const j of [0, 1, 3, 5, 8]) { const rnd = A.sorteio(s), c = []; for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) if (rnd() < .4) c.push([x - 6, y - 6]); const b = new A.Bloco(A.lerRegra('B3/S23')); if (b.paraCelulas(b.saltarPlano(b.deCelulas(c), j)).map(p => p.join()).sort().join(' ') !== ing(c, 2 ** j)) bom = false; } t('salto no plano = conta ingênua (15 saltos)', bom); }
        { const lin = A.sopa(2, 64, .35, A.sorteio(9)), b = new A.Bloco(A.lerRegra('B3/S23')), t0 = performance.now(); b.saltarToro(b.deLinhas(lin, 2, 6), 2 ** 40 + 12345); const ms = performance.now() - t0; t('toro 64×64 a 2^40 em menos de 2 s', ms < 2000, ms.toFixed(0) + ' ms'); }
        { const b = new A.Bloco('B2/S', { maxNos: 1 << 18 }); let e = null; try { const c = [], r = A.sorteio(7); for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) if (r() < .4) c.push([x - 16, y - 16]); b.saltarPlano(b.deCelulas(c), 10); } catch (x) { e = x; } t('mundo caótico: estouro avisado', e instanceof A.Estouro); }
        { const s = new A.SoOndeMuda(); s.fonte('a', 2).fonte('b', 5).regra('par', ['a'], a => a % 2 === 0).regra('d', ['b'], b => b * 2).regra('z', ['par', 'd'], (p, d) => p ? d : -d); t('só onde muda: valor', s.ler('z') === 10); const c = s.calculos; s.por('a', 4); t('só onde muda: corte (z não recalcula)', s.ler('z') === 10 && s.calculos === c + 1 && s.poupados === 1); s.por('b', 1); t('só onde muda: z muda', s.ler('z') === 2);
          const p = new A.SoOndeMuda(); p.fonte('c0', 1); for (let i = 1; i < 3000; i++) p.regra('c' + i, ['c' + (i - 1)], v => v + 1); t('só onde muda: corrente de 3000 sem estourar a pilha', p.ler('c2999') === 3000); }
        { const g = new A.Agenda(), log = []; g.marcar(5, x => log.push(x)); g.marcar(1, x => { log.push(x); g.marcar(x + 1, u => log.push(u)); }); g.marcar(3, () => log.push('x')).cancelar(); g.ate(1e9); t('agenda', String(log) === '1,2,5'); const r = new A.Reta(100, -2); t('reta', r.em(10) === 80 && r.quando(0) === 50); }
        { t('salto de conta: fib(90)', A.saltarAfim([[1, 1], [1, 0]], [1, 0], 90, null, 10n ** 30n)[1] === 2880067194370816120n); const f = x => (x * x + 1) % 10007; let x = 3; for (let i = 0; i < 100000; i++) x = f(x); t('salto de ciclo', A.saltarCiclo(f, 3, 100000).x === x); }
        { const P3 = A.gerarSAT(200, 800, A.sorteio(3)); for (const modo of ['muda', 'tudo']) { const r = roda(A.resolverSAT(P3, { rnd: A.sorteio(5), modo })); t('SAT ' + modo + ' acha e confere', r.ok && A.confereSAT(P3, r.a), r.passos + ' passos'); } }
        { const b = new A.Bloco('B3/S23'), r = b.paraCelulas(b.saltarPlano(b.deCelulas([[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]), 30)); t('planador a 2^30 no lugar certo', r.length === 5 && Math.min(...r.map(c => c[0])) === 2 ** 28); }
    },
    nuncs() {
        { const r = A.sorteio(5); let bom = true; for (let q = 0; q < 3; q++) { const a = new Uint32Array(32); for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) if (r() < .4) a[y] |= 1 << x; const M = N.classes(a), g = (x, y) => (a[y & 31] >>> (x & 31)) & 1; for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { let c = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (i || j) c += g(x + i, y + j); const k = c + 9 * g(x, y); for (let z = 0; z < 18; z++) if (((M[z * 32 + y] >>> x) & 1) !== (z === k ? 1 : 0)) bom = false; } } t('classes de vizinhança = contagem ingênua', bom); }
        const R = roda(N.pergunta1({ lugares: 12, semente: 3 })), o = R.ordem, m = R.maodupla, c = R.controle, tau = r => r.taus.reduce((a, b) => a + Math.abs(b), 0) / Math.max(1, r.taus.length);
        t('P1 com ordem: lei certa em ≥ 11 de 12', o.certas >= 11, o.certas); t('P1 com ordem: relógio com |τ| ≥ 0,95 e com seta', tau(o) >= 0.95 && o.comSeta >= 11, tau(o).toFixed(2));
        t('P1 mão dupla: lei certa, relógio sem seta', m.certas >= 11 && m.comSeta === 0 && tau(m) >= 0.95, `${m.certas} certas, τ ${tau(m).toFixed(2)}`); t('P1 controle: nenhuma lei provada', c.provadas === 0, c.provadas);
        const G = roda(N.pergunta4({ repeticoes: 16, semente: 4 })), g = (q, b) => G.find(x => x.quebrado === q && x.braco === b);
        t('P4 relógio certo: sequência acerta igual e gasta menos', g(0, 'sequencia').certas >= g(0, 'relacoes').certas - 2 && g(0, 'sequencia').conferencias < g(0, 'relacoes').conferencias);
        t('P4 relógio embaralhado: relações vence', g(100, 'relacoes').certas >= g(100, 'sequencia').certas + 8, `${g(100, 'relacoes').certas} × ${g(100, 'sequencia').certas}`);
        for (const tipo of ['ordem', 'controle']) { const mu = N.criarMundo(tipo, 11), col = new N.Colonia(mu), ev = []; for (let i = 0; i < 40; i++) ev.push(...col.batida()); const pr = ev.filter(e => e.tipo === 'provada').length; t('colônia ' + tipo + (tipo === 'controle' ? ': não prova nada' : ': prova a lei'), tipo === 'controle' ? pr === 0 : pr > 0, pr);
          const l = col.nuncs.find(x => x.lei); if (l && tipo === 'ordem') for (const T of [1, 1000, 2 ** 20]) t('lê o futuro a ' + T, N.lerFuturo(l.lei, mu, 99, T).erradas === 0); }
    },
    caca() {
        const de = s => { const c = []; s.split('\n').forEach((l, y) => [...l].forEach((ch, x) => { if (ch === 'o') c.push([x, y]); })); return c; };
        const casos = { xs4_33: 'oo\noo', xp2_7: 'ooo', xq4_153: '.o.\n..o\nooo', xs6_696: '.oo.\no..o\n.oo.', xs7_2596: '.oo.\no..o\n.o.o\n..o.', xs4_252: '.o.\no.o\n.o.' };
        for (const [cod, s] of Object.entries(casos)) { const r = C.periodo(de(s), 8, 12); t('apgcode ' + cod, r && C.apgcode(r) === cod, r && C.apgcode(r)); }
        t('RLE do planador', C.rle(de('.o.\n..o\nooo'), 8, 12).trim().endsWith('bo$2bo$3o!'));
        const k = new C.Caca({ semente: 3 }); for (let i = 0; i < 60; i++) k.passo(); t('a caça acha objetos', k.descobertas().length > 5, k.descobertas().length);
    },
    capacidades() {
        const j = (id, op = {}) => Q.julgar(id, roda(Q.pergunta5({ degrau: id, semente: 21, dados: DADOS5, ...op }))), v = j('ruido');
        t('P5 ruído: o de hoje só com fotos perfeitas, o que perdoa aguenta, controle limpo', !v.hoje && v.novo, v.resumo);
        t('P5 leis: uma lei que só rende um lugar é trocada por outra (parava a escada em 13% dos sorteios, D-2026-12-22-06)', roda(Q.pergunta5({ degrau: 'leis', semente: 965643505, dados: DADOS5 })).every(g => g.n === 12));
        const l = j('leis'); t('P5 leis nunca vistas: os dois acertam leis sorteadas', l.hoje && l.parcial, l.resumo); const i = j('intruso'); t('P5 intruso: só o que perdoa', !i.hoje && i.novo, i.resumo); const r = j('restaurar'); t('P5 restaurar: só o que perdoa, com 1% de erro (com 5% fica na fronteira do critério)', !r.hoje && r.parcial, r.resumo);
        // dados reais: contas fixas, têm de repetir o resultado registrado
        const o = j('ordenar'), p = Object.fromEntries(o.partes.map(x => [x[0], x[2].toFixed(2)])); t('P5 dados reais: repete o resultado registrado', JSON.stringify(Object.values(p)) === '["0.65","0.76","1.00","0.92","0.19"]', JSON.stringify(p));
        const c = roda(Q.pergunta5({ degrau: 'causa', dados: DADOS5 })); t('P5 causa: repete o resultado registrado (reprova)', c.acerto.toFixed(3) === '0.566' && !Q.julgar('causa', c).novo, c.acerto.toFixed(3) + ', z ' + c.z.toFixed(2));
        { const rn = A.sorteio(3), g = () => rn() + rn() + rn() - 1.5; let ok = 0; for (let q = 0; q < 12; q++) { const a = 1 + rn(), x = Array.from({ length: 150 }, () => 2 * g()), y = x.map(z => Math.sin(a * z) + z * z / 3 + 0.4 * g()); if (Q.seta(x, y).v > 0 && Q.seta(y, x).v < 0) ok++; } t('P5 causa: acha a seta em dados inventados', ok >= 10, ok + ' de 12'); }
    },
    resto() {
        const life = AT.medirLei('B3/S23', { maxMs: 1500 }), b2 = AT.medirLei('B2/S', { maxMs: 1500 });
        t('atlas: Life pula', life.veredito === 'pula', 'alcance 2^' + Math.log2(life.alcance + 1).toFixed(0)); t('atlas: B2/S não pula', b2.veredito === 'não pula');
        const h = V.lacoDoHarry(181429); t('Vira-Tempo: 181429 fecha em 397 × 457 e no aviso', h.fixos.includes('397 × 457') && h.fixos.includes(V.AVISO));
        t('rho de Pollard', V.fatorar('1000000016000000063').fatores.join('×') === '1000000007×1000000009');
        const G = V.gerarGrafo(120, 270, 3, A.sorteio(4)), r = roda(V.corridaSAT(V.grafoParaSAT(G), { semente: 2 })); t('três cores sem vizinho igual', r.muda.ok && V.confereCores(G, V.coresDe(G, r.muda.resposta)));
        const lz = roda(P.avaliar(P.lorenz(1200), { h: 1 })), ps = roda(P.avaliar(P.passeio(1200), { h: 1 }));
        t('previsão: Lorenz tem padrão (habilidade > 0,5, t > 3)', lz.habilidade > 0.5 && lz.t > 3, lz.habilidade.toFixed(2)); t('previsão: passeio aleatório não tem (não ganha da persistência)', ps.habilidade < 0.05, ps.habilidade.toFixed(2) + ', t ' + ps.t.toFixed(1));   // no passeio, repetir o último valor é o melhor possível
    }
};
const quais = process.argv[2] ? [process.argv[2]] : Object.keys(partes);
for (const q of quais) { if (!partes[q]) { console.log('parte desconhecida:', q); process.exit(2); } console.log('— ' + q); partes[q](); }
console.log(`${ok}/${n}`); process.exit(ok === n ? 0 : 1);
