// OS ANALISTAS, motor dos trimestres. O motor.mjs está citado no primeiro lacre e não muda; aqui ficam só os 16 sentidos novos e a prova feita em 26 de dezembro.
import * as M from './motor.mjs';
export const VERSAO = 'ANALISTAS-TRI-R1', NOVOS = [['t_roa12', 'lucro dos últimos 12 meses sobre os ativos'], ['t_droa12', 'lucro de 12 meses comparado com o do último balanço'], ['t_ult', 'lucro do último trimestre'], ['t_dult', 'último trimestre contra o mesmo do ano anterior'],
    ['t_dmargem', 'mudança da margem neste ano'], ['t_cresc', 'crescimento das vendas neste ano'], ['t_dmop', 'mudança da margem da operação neste ano'], ['t_djuros', 'mudança das despesas financeiras neste ano'], ['t_dcaixaop', 'mudança do dinheiro da operação neste ano'], ['t_acumulo', 'lucro deste ano que não virou dinheiro'],
    ['t_dalav', 'mudança da parte dos donos desde o balanço'], ['t_dliq', 'mudança do fôlego de curto prazo desde o balanço'], ['t_dcaixa', 'mudança do caixa desde o balanço'], ['t_dativo', 'crescimento dos ativos desde o balanço'], ['t_dreceb', 'mudança do que tem a receber desde o balanço'], ['t_destoque', 'mudança do estoque desde o balanço']].map(([k, nome]) => ({ k, nome, mudo: false }));
export const SENTIDOS = [...M.SENTIDOS, ...NOVOS], P0 = M.P, P = SENTIDOS.length, NS = Object.fromEntries(SENTIDOS.map((s, i) => [s.k, i]));
export const FOTO = ano => M.dia(ano, 12, 27); // "hoje" da prova de cada ano: vale o que foi entregue até 26/12, inclusive
const anoDe = d => +M.data(d).slice(0, 4);

// A.C.E.R.V.O. com trimestres: cada balanço i ganha o último trimestre do ano seguinte que já estava entregue em 26/12 do ano em que i saiu.
export function acervo(D, T) {
    const A = M.acervo(D), n = A.n, X = [...A.X, ...NOVOS.map(() => new Float64Array(n).fill(NaN))], usa = new Int32Array(n).fill(-1), por = new Map(), C = Object.fromEntries(D.contas.map((k, j) => [k, D.valores[j]])), t = Object.fromEntries(T.contas.map((k, j) => [k, T.valores[j]]));
    for (let j = 0; j < T.fim.length; j++) { if (!por.has(T.empresa[j])) por.set(T.empresa[j], []); por.get(T.empresa[j]).push(j); }
    const v = (c, i) => c[i] === null || c[i] === undefined ? NaN : c[i];
    for (let i = 0; i < n; i++) {
        const lim = FOTO(anoDe(D.entrega[i])); let j = -1; for (const c of por.get(D.empresa[i]) || []) if (T.fim[c] > D.fim[i] && T.fim[c] < D.fim[i] + 330 && T.entrega[c] < lim && Math.abs(T.desde[c] - D.fim[i] - 1) <= 10 && (j < 0 || T.fim[c] > T.fim[j])) j = c;
        if (j < 0) continue; usa[i] = j;
        const a = k => v(C[k], i), b = k => v(t[k], j), At = b('ativo'), A0 = a('ativo'), x = (k, z) => { X[NS[k]][i] = Number.isFinite(z) ? z : NaN; }, r12 = (a('lucro') - b('lucro_a') + b('lucro')) / At;
        x('t_roa12', r12); x('t_droa12', r12 - A.roa[i]); x('t_ult', b('lucro_t') / At); x('t_dult', (b('lucro_t') - b('lucro_ta')) / At); x('t_dmargem', b('lucro') / b('receita') - b('lucro_a') / b('receita_a')); x('t_cresc', b('receita') / b('receita_a') - 1);
        x('t_dmop', b('lucro_oper') / b('receita') - b('lucro_oper_a') / b('receita_a')); x('t_djuros', (b('desp_fin') - b('desp_fin_a')) / At); x('t_dcaixaop', (b('caixa_oper') - b('caixa_oper_a')) / At); x('t_acumulo', (b('lucro') - b('caixa_oper')) / At);
        x('t_dalav', b('patrimonio') / At - a('patrimonio') / A0); x('t_dliq', b('ativo_circ') / b('passivo_circ') - a('ativo_circ') / a('passivo_circ')); x('t_dcaixa', b('caixa') / At - a('caixa') / A0); x('t_dativo', At / A0 - 1); x('t_dreceb', (b('a_receber') - a('a_receber')) / At); x('t_destoque', (b('estoque') - a('estoque')) / At);
    }
    return { ...A, X, T, usa };
}

export function postos(X, r, linhas) { // o mesmo posto do motor.mjs, para qualquer número de sentidos
    const p = X.length, R = new Float64Array(linhas.length * p);
    linhas.forEach((i, a) => { for (let j = 0; j < p; j++) { const v = X[j][i], q = r[j]; if (Number.isNaN(v) || Number.isNaN(q[0])) continue; let lo = 0, hi = 101; while (lo < hi) { const m = (lo + hi) >> 1; if (q[m] < v) lo = m + 1; else hi = m; } R[a * p + j] = Math.max(-1, Math.min(1, lo / 50 - 1)); } }); return R;
}
const sig = z => 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, z))));
export function nasce(semente, p) { const g = M.nasce(semente); if (p === P0) return g; const corte = .3 + .6 * M.sorteio(semente)(), z = M.sorteio(semente + 7e5); return { ...g, ve: [...g.ve, ...Array.from({ length: p - P0 }, () => +(z() < corte))] }; } // o mesmo bicho, com olhos a mais
export class Analista { // o mesmo aprendiz do motor.mjs, com p sentidos
    constructor(g, p, w) { this.g = g; this.p = p; this.olhos = g.ve.flatMap((v, j) => v ? [j] : []); this.w = w ? Float64Array.from(w) : new Float64Array(3 * p + 1); }
    parte(R, o, j) { const w = this.w, p = this.p, v = R[o + j]; return v * w[j] + (this.g.dobra ? (v * v - .33) * w[p + j] + v * R[o] * w[2 * p + j] : 0); }
    diz(R, a) { const w = this.w, p = this.p, o = a * p, r0 = R[o]; let s = w[3 * p]; for (const j of this.olhos) { const v = R[o + j]; s += v * w[j]; if (this.g.dobra) s += (v * v - .33) * w[p + j] + v * r0 * w[2 * p + j]; } return sig(s); }
    aprende(R, y) {
        const w = this.w, p = this.p, g = new Float64Array(3 * p + 1), n = y.length, db = this.g.dobra, ol = this.olhos;
        for (let r = 0; r < M.VOLTAS; r++) for (let i = 0; i < n; i += M.LOTE) {
            const f = Math.min(n, i + M.LOTE); g.fill(0);
            for (let a = i; a < f; a++) { const e = this.diz(R, a) - y[a], o = a * p, r0 = R[o]; for (const j of ol) { const v = R[o + j]; g[j] += e * v; if (db) { g[p + j] += e * (v * v - .33); g[2 * p + j] += e * v * r0; } } g[3 * p] += e; }
            const c = this.g.lr * 4 / (f - i); for (const j of ol) { w[j] -= c * g[j]; if (db) { w[p + j] -= c * g[p + j]; w[2 * p + j] -= c * g[2 * p + j]; } } w[3 * p] -= c * g[3 * p];
        }
    }
}
export function logistica(X, y) { // o contador: regressão logística com pena 1 (menos no termo solto), por Newton
    const m = X[0].length + 1, L = X.map(x => [1, ...x]); let b = Array(m).fill(0);
    for (let r = 0; r < 60; r++) {
        const g = b.map((v, i) => i ? v : 0), H = b.map((_, i) => b.map((_, j) => i === j ? (i ? 1 : 1e-12) : 0)); L.forEach((x, a) => { const p = sig(x.reduce((s, v, k) => s + v * b[k], 0)); for (let i = 0; i < m; i++) { g[i] += (p - y[a]) * x[i]; for (let j = 0; j < m; j++) H[i][j] += p * (1 - p) * x[i] * x[j]; } });
        for (let i = 0; i < m; i++) for (let k = i + 1; k < m; k++) { const f = H[k][i] / H[i][i]; for (let j = i; j < m; j++) H[k][j] -= f * H[i][j]; g[k] -= f * g[i]; } const d = Array(m).fill(0); for (let i = m - 1; i >= 0; i--) { let s = g[i]; for (let j = i + 1; j < m; j++) s -= H[i][j] * d[j]; d[i] = s / H[i][i]; }
        b = b.map((v, i) => v - d[i]); if (Math.max(...d.map(Math.abs)) < 1e-10) break;
    }
    return x => [1, ...x].reduce((s, v, k) => s + v * b[k], 0);
}
const TRES = ['roa', 'droa', 'desvio'], SEIS = [...TRES, 't_roa12', 't_droa12', 't_ult'];
const ingenuo = (A, q, i) => { const v = A.X[NS[q === 'A' ? 't_droa12' : 't_roa12']][i]; return q === 'A' ? (Number.isNaN(v) ? 0 : v) : -(Number.isNaN(v) ? A.roa[i] : v); };
function embaralha(A, q) { const z = M.sorteio(q === 'A' ? 911 : 912), troca = new Map(), por = {}; for (const i of A.licoes(q, -1e9, 1e9)) (por[anoDe(A.D.entrega[i])] ||= []).push(i); for (const v of Object.values(por)) { const w = v.slice(); for (let k = w.length - 1; k > 0; k--) { const r = Math.floor(z() * (k + 1)); [w[k], w[r]] = [w[r], w[k]]; } v.forEach((i, k) => troca.set(i, w[k])); } return troca; }

// Uma pergunta, um grupo (p = 48: COM trimestres; p = 32: SEM), todos os anos e, no fim, os palpites de agora. As lições se somam de um ano para o outro, como no motor.mjs.
export function prova(A, q, p = P, { mexido = false, anos = [...M.ANOS, 'agora'] } = {}) {
    const X = A.X.slice(0, p), casas = Array.from({ length: M.CASAS }, (_, c) => Array.from({ length: M.POR_CASA }, (_, k) => new Analista(nasce(M.semente(q, c, k), p), p))), troca = mexido ? embaralha(A, q) : null, resp = (i, d) => !mexido ? A.resposta(q, i, d) : troca.has(i) ? A.resposta(q, troca.get(i), 1e9) : null, saida = []; let ultimo = -1e9;
    for (const ano of anos) {
        const agora = ano === 'agora', hoje = agora ? M.diaDe(A.D.coletado) + 1 : FOTO(ano), r = M.regua(X, A.entregues(q, -1e9, hoje)), li = A.licoes(q, ultimo, hoje), R = postos(X, r, li), y = li.map(i => resp(i, hoje)); for (const c of casas) for (const v of c) v.aprende(R, y); ultimo = hoje;
        const alvo = A.ultimos(q, M.dia(agora ? +A.D.coletado.slice(0, 4) : ano), hoje), Ra = postos(X, r, alvo), voto = casas.map(c => alvo.map((_, a) => M.media(c.map(v => v.diz(Ra, a))))), palpite = alvo.map((_, a) => M.media(voto.map(v => v[a]))), s = { ano, linhas: alvo, palpite, comTrimestre: alvo.filter(i => A.usa[i] >= 0).length };
        if (p === P && !mexido) { const tudo = A.licoes(q, -1e9, hoje), Rt = postos(X, r, tudo), col = SEIS.map(k => NS[k]), f = (R, a) => col.map(j => R[a * p + j]), con = logistica(tudo.map((_, a) => f(Rt, a)), tudo.map(i => A.resposta(q, i, hoje))); s.licoes = tudo.length; s.sIngenuo = alvo.map(i => ingenuo(A, q, i)); s.sContador = alvo.map((_, a) => con(f(Ra, a))); }
        if (agora) { if (p === P) s.porque = alvo.map((_, a) => { const z = new Float64Array(p); for (const c of casas) for (const v of c) for (const j of v.olhos) z[j] += v.parte(Ra, a * p, j); return Array.from(z, (v, j) => [j, v / 40, Ra[a * p + j]]).filter(([j]) => !SENTIDOS[j].mudo).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, 4); }); }
        else { const ok = alvo.map((_, a) => a).filter(a => resp(alvo[a], 1e9) !== null), gab = ok.map(a => resp(alvo[a], 1e9)), nt = v => M.nota(gab, ok.map(a => v[a])); Object.assign(s, { n: ok.length, sim: 100 * M.media(gab), nota: M.media(voto.map(nt)), juntas: nt(palpite), gabarito: gab, ok }); if (s.sIngenuo) { s.ingenuo = nt(s.sIngenuo); s.contador = nt(s.sContador); } }
        saida.push(s);
    }
    return saida;
}
export const REGRA = d => d.dif > 0 && d.t >= 2 && d.ganhou >= 7; // TRI-1
export function corrige(l2, l1, D) { // corrige o segundo lacre com a régua escrita nele; ao lado, a nota do primeiro lacre nas mesmas empresas
    const R = M.corrige(l2, D), qs = ['A', 'B'].filter(q => l2.regua[q] !== undefined); for (const q of qs) if (R[q].nota !== undefined) { const quem = new Set(l2.palpites.filter(p => p[q] !== null).map(p => p.cnpj)); R[q].primeiro_lacre = M.corrige({ ...l1, palpites: l1.palpites.filter(p => quem.has(p.cnpj)) }, D)[q].nota; R[q].regua = l2.regua[q]; }
    R.veredito = qs.some(q => R[q].nota === undefined) ? 'AINDA SEM RESPOSTAS' : qs.some(q => R[q].nota <= 50) ? 'CAI' : qs.every(q => R[q].nota >= l2.regua[q] && R[q].margem[0] > 50) ? 'PASSA' : 'INDEFINIDA'; return R;
}
export function lacra(A, com, regua, extra = {}) { // o que vai para o arquivo lacrado; com = { A: prova(A, 'A'), B: prova(A, 'B') }, regua só com as perguntas que passaram
    const { D, T } = A, qs = Object.keys(regua), m = new Map(), r6 = v => Number.isFinite(v) ? Math.round(v * 1e6) / 1e6 : null, dt = (v, j) => j < 0 ? null : M.data(v[j]);
    for (const q of qs) { const g = com[q].at(-1); g.linhas.forEach((i, a) => { const j = A.usa[i]; if (!m.has(i)) m.set(i, { cnpj: D.empresas[D.empresa[i]][0], nome: D.empresas[D.empresa[i]][1], balanco: M.data(D.fim[i]), entregue: M.data(D.entrega[i]), trimestre: dt(T.fim, j), trimestre_entregue: dt(T.entrega, j), lucro_sobre_ativos: r6(A.roa[i]), lucro_12m_sobre_ativos: r6(A.X[NS.t_roa12][i]), A: null, B: null }); Object.assign(m.get(i), { [q]: r6(g.palpite[a]), ['ingenuo_' + q]: r6(g.sIngenuo[a]), ['contador_' + q]: r6(g.sContador[a]) }); }); }
    return { lacrado_em: D.coletado, versao: VERSAO, ...extra, perguntas: { A: 'o lucro sobre os ativos do próximo balanço será maior que o deste?', B: 'a empresa, que lucrou, vai dar prejuízo no próximo balanço?' }, regua, licoes: Object.fromEntries(qs.map(q => [q, com[q].at(-1).licoes])), palpites: [...m.keys()].sort((a, b) => a - b).map(i => m.get(i)) };
}
export const recorta = (T, hoje) => { const f = T.entrega.map((e, i) => e < hoje ? i : -1).filter(i => i >= 0), v = a => f.map(i => a[i]); return { ...T, empresa: v(T.empresa), fim: v(T.fim), entrega: v(T.entrega), desde: v(T.desde), valores: T.valores.map(v) }; };
