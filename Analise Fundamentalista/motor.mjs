// OS ANALISTAS, motor: A.C.E.R.V.O. (balanços com data) · P.E.R.I.T.O. (contas viram sentidos) · A.N.A.L.I.S.T.A. (quem aprende) · P.R.O.V.A. (o juiz).
// Sem dependências; roda igual no celular, num Worker e no Node.

export const VERSAO = 'ANALISTAS-R1', ANOS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025], CASAS = 5, POR_CASA = 8, VOLTAS = 8, LOTE = 32;
export const dia = (a, m = 1, d = 1) => Math.round(Date.UTC(a, m - 1, d) / 864e5), diaDe = s => Math.round(Date.parse(s + 'T00:00Z') / 864e5), data = n => new Date(n * 864e5).toISOString().slice(0, 10);

// [chave, nome para gente ler]. A ordem é a do estudo. Os quatro mudos não têm dado na CVM.
export const SENTIDOS = [['roa', 'lucro sobre os ativos'], ['droa', 'mudança do lucro sobre os ativos'], ['desvio', 'lucro comparado com a própria média'], ['margem', 'margem de lucro'], ['dmargem', 'mudança da margem'],
    ['giro', 'vendas sobre os ativos'], ['dgiro', 'mudança do giro'], ['alav', 'parte dos ativos que é dos donos'], ['liquidez', 'fôlego para pagar o que vence no ano'], ['acumulo', 'lucro que não virou dinheiro'], ['caixaop', 'dinheiro gerado pela operação'],
    ['capex', 'investimento em obras e máquinas'], ['cresc_ativo', 'crescimento dos ativos'], ['cresc_receita', 'crescimento das vendas'], ['mbruta', 'margem bruta'], ['dmbruta', 'mudança da margem bruta'], ['mop', 'margem da operação'], ['dmop', 'mudança da margem da operação'],
    ['deprec', 'desgaste dos bens (depreciação)'], ['caixa', 'dinheiro em caixa'], ['dreceb', 'aumento do que tem a receber'], ['destoque', 'aumento do estoque'], ['divid', 'dividendos'], ['recompra', '', 1], ['emissao', '', 1], ['retido', '', 1],
    ['tamanho', 'tamanho da empresa'], ['juros', 'resultado das despesas financeiras'], ['naoop', 'resultado fora da operação'], ['goodwill', 'marcas e outros bens intangíveis'], ['imposto', 'imposto sobre o lucro'], ['dacoes', '', 1]].map(([k, nome, mudo]) => ({ k, nome, mudo: !!mudo }));
export const P = SENTIDOS.length, PESOS = 3 * P + 1;
const NS = Object.fromEntries(SENTIDOS.map((s, i) => [s.k, i]));

// ---------------------------------------------------------------- P.E.R.I.T.O.
// Lê só a linha i e as até três anteriores da mesma empresa. Como cada uma foi entregue antes da i, nada aqui vem do futuro.
export function perito(D) {
    const n = D.fim.length, C = Object.fromEntries(D.contas.map((k, j) => [k, Float64Array.from(D.valores[j], v => v === null ? NaN : v)])), X = SENTIDOS.map(() => new Float64Array(n).fill(NaN)), z = v => Number.isNaN(v) ? 0 : v, roa = new Float64Array(n);
    for (let i = 0; i < n; i++) roa[i] = C.lucro[i] / C.ativo[i];
    for (let i = 0; i < n; i++) {
        const A = C.ativo[i], R = C.receita[i], p = i > 0 && D.empresa[i - 1] === D.empresa[i] && D.fim[i] - D.fim[i - 1] >= 330 && D.fim[i] - D.fim[i - 1] <= 400 ? i - 1 : -1, a = k => p < 0 ? NaN : C[k][p], x = (k, v) => { X[NS[k]][i] = Number.isFinite(v) ? v : NaN; };
        let s = 0, m = 0; for (let k = 1; k <= 3; k++) if (i - k >= 0 && D.empresa[i - k] === D.empresa[i]) { s += roa[i - k]; m++; }
        x('roa', roa[i]); x('droa', p < 0 ? NaN : roa[i] - roa[p]); x('desvio', roa[i] - s / m); x('margem', C.lucro[i] / R); x('dmargem', C.lucro[i] / R - a('lucro') / a('receita')); x('giro', R / A); x('dgiro', R / A - a('receita') / a('ativo'));
        x('alav', C.patrimonio[i] / A); x('liquidez', C.ativo_circ[i] / C.passivo_circ[i]); x('acumulo', (C.lucro[i] - C.caixa_oper[i]) / A); x('caixaop', C.caixa_oper[i] / A); x('capex', C.investiu[i] / A); x('cresc_ativo', A / a('ativo') - 1); x('cresc_receita', R / a('receita') - 1);
        x('mbruta', C.lucro_bruto[i] / R); x('dmbruta', C.lucro_bruto[i] / R - a('lucro_bruto') / a('receita')); x('mop', C.lucro_oper[i] / R); x('dmop', C.lucro_oper[i] / R - a('lucro_oper') / a('receita')); x('deprec', C.depreciacao[i] / A); x('caixa', C.caixa[i] / A);
        x('dreceb', (C.a_receber[i] - a('a_receber')) / A); x('destoque', (C.estoque[i] - a('estoque')) / A); x('divid', Math.abs(z(C.proventos[i])) / A); x('recompra', 0); x('emissao', 0); x('tamanho', Math.log(A)); x('juros', C.desp_fin[i] / A);
        x('naoop', (C.lucro_antes_ir[i] - C.lucro_oper[i]) / A); x('goodwill', z(C.intangivel[i]) / A); x('imposto', (C.lucro_antes_ir[i] - C.lucro[i]) / A);
    }
    return { X, roa };
}

// ---------------------------------------------------------------- A.C.E.R.V.O.
// Regra de ferro: tudo o que sai daqui leva uma data, e o que ainda não tinha sido entregue nessa data não sai.
export function acervo(D) {
    const { X, roa } = perito(D), n = D.fim.length, E = D.entrega, prox = new Int32Array(n).fill(-1);
    for (let i = 0; i + 1 < n; i++) if (D.empresa[i + 1] === D.empresa[i] && D.fim[i + 1] - D.fim[i] >= 330 && D.fim[i + 1] - D.fim[i] <= 400) prox[i] = i + 1;
    const serve = (q, i) => !Number.isNaN(X[NS.droa][i]) && (q === 'A' || roa[i] > 0), todos = Array.from({ length: n }, (_, i) => i);
    const resposta = (q, i, hoje) => { const j = prox[i]; return j < 0 || E[j] >= hoje ? null : q === 'A' ? +(roa[j] > roa[i]) : +(roa[j] < 0); };
    return { D, X, roa, n, serve, resposta,
        entregues: (q, de, ate) => todos.filter(i => E[i] >= de && E[i] < ate && serve(q, i)),
        // lições: balanços cuja resposta foi publicada em [de, ate), na ordem em que as respostas saíram
        licoes: (q, de, ate) => todos.filter(i => prox[i] >= 0 && E[prox[i]] >= de && E[prox[i]] < ate && serve(q, i)).sort((a, b) => E[prox[a]] - E[prox[b]] || a - b),
        ultimos: (q, de, ate) => todos.filter(i => E[i] >= de && E[i] < ate && serve(q, i) && !(i + 1 < n && D.empresa[i + 1] === D.empresa[i] && E[i + 1] < ate)) };
}

// posto de −1 a 1: onde a empresa cai na régua feita com os balanços já conhecidos. Faltou o número = 0.
export function regua(X, ref) {
    return X.map(col => { const v = Float64Array.from(ref.map(i => col[i]).filter(x => !Number.isNaN(x))).sort(), q = new Float64Array(101).fill(NaN); if (v.length) for (let k = 0; k <= 100; k++) { const h = (k / 100) * (v.length - 1), a = Math.floor(h), g = h - a, x = v[a], y = v[Math.min(a + 1, v.length - 1)]; q[k] = g >= .5 ? y - (y - x) * (1 - g) : x + (y - x) * g; } return q; });
}
export function postos(X, r, linhas) {
    const R = new Float64Array(linhas.length * P);
    linhas.forEach((i, a) => { for (let j = 0; j < P; j++) { const v = X[j][i], q = r[j]; if (Number.isNaN(v) || Number.isNaN(q[0])) continue; let lo = 0, hi = 101; while (lo < hi) { const m = (lo + hi) >> 1; if (q[m] < v) lo = m + 1; else hi = m; } R[a * P + j] = Math.max(-1, Math.min(1, lo / 50 - 1)); } });
    return R;
}

// ---------------------------------------------------------------- A.N.A.L.I.S.T.A.
export const sorteio = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const sig = z => 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, z))));
export function nasce(semente) { const z = sorteio(semente), corte = .3 + .6 * z(); return { ve: Array.from({ length: P }, () => +(z() < corte)), lr: 10 ** (-3 + 1.7 * z()), dobra: z() < .5 }; }
export class Analista {
    constructor(g, w) { this.g = g; this.olhos = g.ve.flatMap((v, j) => v ? [j] : []); this.w = w ? Float64Array.from(w) : new Float64Array(PESOS); }
    soma(R, a) { const w = this.w, o = a * P, r0 = R[o]; let s = w[3 * P]; for (const j of this.olhos) { const v = R[o + j]; s += v * w[j]; if (this.g.dobra) s += (v * v - .33) * w[P + j] + v * r0 * w[2 * P + j]; } return s; }
    diz(R, a) { return sig(this.soma(R, a)); }
    aprende(R, y, voltas = VOLTAS) { // palpita um lote, vê as respostas, corrige os pesos pelo erro
        const w = this.w, g = new Float64Array(PESOS), n = y.length, db = this.g.dobra, ol = this.olhos;
        for (let r = 0; r < voltas; r++) for (let i = 0; i < n; i += LOTE) {
            const f = Math.min(n, i + LOTE); g.fill(0);
            for (let a = i; a < f; a++) { const e = this.diz(R, a) - y[a], o = a * P, r0 = R[o]; for (const j of ol) { const v = R[o + j]; g[j] += e * v; if (db) { g[P + j] += e * (v * v - .33); g[2 * P + j] += e * v * r0; } } g[3 * P] += e; }
            const c = this.g.lr * 4 / (f - i); for (const j of ol) { w[j] -= c * g[j]; if (db) { w[P + j] -= c * g[P + j]; w[2 * P + j] -= c * g[2 * P + j]; } } w[3 * P] -= c * g[3 * P];
        }
    }
    porque(R, a, soma) { const w = this.w, o = a * P, r0 = R[o]; for (const j of this.olhos) { const v = R[o + j]; soma[j] += v * w[j] + (this.g.dobra ? (v * v - .33) * w[P + j] + v * r0 * w[2 * P + j] : 0); } }
}

// ---------------------------------------------------------------- P.R.O.V.A.
export function nota(y, s) { // 0 a 100: em quantos de 100 pares (um "sim" e um "não") o "sim" recebeu palpite maior
    const o = y.map((_, i) => i).sort((a, b) => s[a] - s[b]); let soma = 0, sim = 0; for (let i = 0; i < o.length;) { let j = i; while (j < o.length && s[o[j]] === s[o[i]]) j++; const posto = (i + 1 + j) / 2; for (let k = i; k < j; k++) if (y[o[k]]) { soma += posto; sim++; } i = j; }
    const nao = y.length - sim; return sim && nao ? 100 * (soma - sim * (sim + 1) / 2) / (sim * nao) : NaN;
}
export const media = v => v.reduce((a, b) => a + b, 0) / v.length;
export const valorT = v => { const m = media(v), d = Math.sqrt(v.reduce((a, x) => a + (x - m) ** 2, 0) / (v.length - 1)); return m / d * Math.sqrt(v.length); };
export const compara = (a, b) => { const e = a.map((x, i) => x - b[i]); return { dif: media(e), t: valorT(e), ganhou: e.filter(x => x > 0).length, de: e.length }; };
const ingenuo = (A, q, i) => { const v = A.X[q === 'A' ? NS.desvio : NS.roa][i]; return -v; };
export function contador(R, y) { // regressão logística com lucro, mudança e distância da média (pena 1, como no scikit-learn), por Newton
    const c = [NS.roa, NS.droa, NS.desvio], n = y.length, f = (R, a) => [1, ...c.map(j => R[a * P + j])]; let b = [0, 0, 0, 0];
    for (let r = 0; r < 50; r++) {
        const g = [0, b[1], b[2], b[3]], H = [[1e-12, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]; for (let a = 0; a < n; a++) { const x = f(R, a), p = sig(x.reduce((s, v, k) => s + v * b[k], 0)); for (let i = 0; i < 4; i++) { g[i] += (p - y[a]) * x[i]; for (let j = 0; j < 4; j++) H[i][j] += p * (1 - p) * x[i] * x[j]; } }
        for (let i = 0; i < 4; i++) for (let k = i + 1; k < 4; k++) { const m = H[k][i] / H[i][i]; for (let j = i; j < 4; j++) H[k][j] -= m * H[i][j]; g[k] -= m * g[i]; } const d = [0, 0, 0, 0]; for (let i = 3; i >= 0; i--) { let s = g[i]; for (let j = i + 1; j < 4; j++) s -= H[i][j] * d[j]; d[i] = s / H[i][i]; }
        b = b.map((v, i) => v - d[i]); if (Math.max(...d.map(Math.abs)) < 1e-10) break;
    }
    return (R, a) => f(R, a).reduce((s, v, k) => s + v * b[k], 0);
}
function embaralha(A, q, linhas) { // teste do embaralhado: troca as respostas entre balanços entregues no mesmo ano
    const z = sorteio(q === 'A' ? 901 : 902), troca = new Map(), por = {}; for (const i of linhas) (por[data(A.D.entrega[i]).slice(0, 4)] ||= []).push(i); for (const v of Object.values(por)) { const w = v.slice(); for (let k = w.length - 1; k > 0; k--) { const r = Math.floor(z() * (k + 1)); [w[k], w[r]] = [w[r], w[k]]; } v.forEach((i, k) => troca.set(i, w[k])); } return i => troca.get(i);
}

// Os passos, na ordem. Cada um é curto e depois de cada um o estado pode ser guardado: se a página cair, perde-se no máximo um.
export const PASSOS = [...['A', 'B'].flatMap(q => [...ANOS.map(ano => ({ q, ano })), { q, ano: 'agora' }]), ...['A', 'B'].flatMap(q => ANOS.map(ano => ({ q, ano, mexido: true })))];
export const semente = (q, c, k) => (q === 'A' ? 1e4 : 2e4) + 100 * c + k;
export const inicio = D => ({ versao: VERSAO, dados: D.coletado + '/' + D.fim.length, passo: 0, tempo: 0, quedas: 0, pesos: null, anos: { A: [], B: [] }, mexido: { A: [], B: [] }, agora: {} });
export const genesPadrao = q => Array.from({ length: CASAS }, (_, c) => Array.from({ length: POR_CASA }, (_, k) => nasce(semente(q, c, k))));

export function passo(A, est, genes = genesPadrao) { // faz o passo est.passo e devolve o estado novo
    const { q, ano, mexido } = PASSOS[est.passo], agora = ano === 'agora', hoje = agora ? diaDe(A.D.coletado) + 1 : dia(ano), G = genes(q), feito = mexido ? est.mexido[q].at(-1)?.ano : est.anos[q].at(-1)?.ano, novo = feito === undefined; // feito: último ano que elas já estudaram
    const casas = G.map((c, a) => c.map((g, k) => new Analista(g, novo ? null : est.pesos[a][k]))), ultimo = novo ? -1e9 : dia(feito);
    const r = regua(A.X, A.entregues(q, -1e9, hoje)), li = A.licoes(q, ultimo, hoje), troca = mexido ? embaralha(A, q, A.licoes(q, -1e9, 1e9)) : null, resp = (i, d) => !mexido ? A.resposta(q, i, d) : troca(i) === undefined ? null : A.resposta(q, troca(i), 1e9);
    const R = postos(A.X, r, li), y = li.map(i => resp(i, hoje)); for (const c of casas) for (const v of c) v.aprende(R, y);
    const alvo = agora ? A.ultimos(q, dia(+A.D.coletado.slice(0, 4)), hoje) : A.entregues(q, hoje, dia(ano + 1)), Ra = postos(A.X, r, alvo), voto = casas.map(c => alvo.map((_, a) => media(c.map(v => v.diz(Ra, a))))), todos = alvo.map((_, a) => media(voto.map(v => v[a])));
    const tudo = agora || !mexido ? A.licoes(q, -1e9, hoje) : [], con = tudo.length ? contador(postos(A.X, r, tudo), tudo.map(i => A.resposta(q, i, hoje))) : null, s = { ...est, passo: est.passo + 1, pesos: casas.map(c => c.map(v => v.w)) };
    if (agora) { // palpites sobre o próximo balanço, com o porquê
        const pq = alvo.map((_, a) => { const z = new Float64Array(P); for (const c of casas) for (const v of c) v.porque(Ra, a, z); return Array.from(z, (v, j) => [j, v / (CASAS * POR_CASA), Ra[a * P + j]]).filter(([j]) => !SENTIDOS[j].mudo).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, 4); });
        s.agora = { ...est.agora, [q]: { linhas: alvo, palpite: todos, ingenuo: alvo.map(i => ingenuo(A, q, i)), contador: alvo.map((_, a) => con(Ra, a)), porque: pq, licoes: tudo.length, sabe: casas.map(c => c.map(v => Array.from(v.w.subarray(0, P)))) } };
    } else { // só agora o juiz abre o gabarito
        const ok = alvo.map((_, a) => a).filter(a => resp(alvo[a], 1e9) !== null), gab = ok.map(a => resp(alvo[a], 1e9)), pega = v => ok.map(a => v[a]), l = { ano, n: ok.length, sim: 100 * media(gab), casas: voto.map(v => nota(gab, pega(v))) };
        if (!mexido) Object.assign(l, { ingenuo: nota(gab, ok.map(a => ingenuo(A, q, alvo[a]))), contador: nota(gab, ok.map(a => con(Ra, a))), juntas: nota(gab, pega(todos)), cada: casas.flatMap(c => c.map(v => nota(gab, ok.map(a => v.diz(Ra, a))))), linhas: ok.map(a => alvo[a]), palpite: Float32Array.from(pega(todos)), gabarito: Uint8Array.from(gab), semResposta: alvo.length - ok.length });
        const onde = mexido ? 'mexido' : 'anos'; s[onde] = { ...est[onde], [q]: [...est[onde][q], l] };
    }
    return s;
}
export function placar(est) { // resumo do que já foi feito
    const R = {}; for (const q of ['A', 'B']) { const L = est.anos[q], M = est.mexido[q]; if (!L.length) continue; const cri = L.map(l => media(l.casas)), ing = L.map(l => l.ingenuo), con = L.map(l => l.contador);
        const po = L.flatMap(l => { const o = l.linhas.map((_, a) => a).sort((a, b) => l.palpite[b] - l.palpite[a]); return o.map((a, k) => [Math.min(9, Math.floor(10 * k / o.length)), l.gabarito[a]]); }), dez = Array.from({ length: 10 }, (_, d) => { const v = po.filter(x => x[0] === d); return v.length ? 100 * media(v.map(x => x[1])) : NaN; });
        R[q] = { anos: L.length, criaturas: media(cri), juntas: media(L.map(l => l.juntas)), ingenuo: media(ing), contador: media(con), sim: media(L.map(l => l.sim)), ...(L.length > 1 ? { xIngenuo: compara(cri, ing), xContador: compara(cri, con) } : {}), dez, cada: L[0].cada.map((_, k) => media(L.map(l => l.cada[k]))), ...(M.length ? { mexido: media(M.map(l => media(l.casas))) } : {}) }; }
    return R;
}

// ---------------------------------------------------------------- a correção da prova ao vivo (usada pelo corrigir.mjs e pela página)
export function corrige(lacre, D) { // lacre: o arquivo lacrado · D: balanços mais novos
    const A = acervo(D), pos = new Map(), num = new Map(D.empresas.map((e, i) => [e[0], i])); for (let i = 0; i < A.n; i++) { const k = D.empresa[i]; if (!pos.has(k)) pos.set(k, []); pos.get(k).push(i); }
    const base = diaDe(lacre.lacrado_em), acha = p => (pos.get(num.get(p.cnpj)) || []).find(i => D.fim[i] - diaDe(p.balanco) >= 330 && D.fim[i] - diaDe(p.balanco) <= 400 && D.entrega[i] >= base), R = { corrigido_com: D.coletado };
    for (const q of ['A', 'B']) {
        const v = lacre.palpites.filter(p => p[q] !== null), com = v.map(p => [p, acha(p)]).filter(x => x[1] !== undefined), y = com.map(([p, i]) => q === 'A' ? +(A.roa[i] > p.lucro_sobre_ativos) : +(A.roa[i] < 0)), s = k => com.map(([p]) => p[k]); if (com.length < 30 || !y.includes(1) || !y.includes(0)) { R[q] = { palpites: v.length, responderam: com.length }; continue; }
        const z = sorteio(2027), g = s(q), bs = []; for (let r = 0; r < 2000; r++) { const o = y.map(() => Math.floor(z() * y.length)), n = nota(o.map(i => y[i]), o.map(i => g[i])); if (!Number.isNaN(n)) bs.push(n); } bs.sort((a, b) => a - b);
        const o = g.map((_, i) => i).sort((a, b) => g[b] - g[a]), k = Math.max(1, Math.floor(o.length / 10)); R[q] = { palpites: v.length, responderam: com.length, sumiram: v.length - com.length, sim: 100 * media(y), nota: nota(y, g), margem: [bs[Math.floor(bs.length * .025)], bs[Math.floor(bs.length * .975)]], ingenuo: nota(y, s('ingenuo_' + q)), contador: nota(y, s('contador_' + q)), sim_nos_mais_apontados: 100 * media(o.slice(0, k).map(i => y[i])), sim_nos_menos_apontados: 100 * media(o.slice(-k).map(i => y[i])) };
    }
    const a = R.A?.nota, b = R.B?.nota; R.veredito = a === undefined || b === undefined ? 'AINDA SEM RESPOSTAS' : a <= 50 || b <= 50 ? 'CAI' : a >= 55 && b >= 70 && R.A.margem[0] > 50 && R.B.margem[0] > 50 ? 'PASSA' : 'INDEFINIDA'; return R;
}
export function lacra(A, est, extra = {}) { // o que vai para o arquivo lacrado
    const m = new Map(), D = A.D, c = v => Math.round(v * 1e6) / 1e6; for (const q of ['A', 'B']) est.agora[q].linhas.forEach((i, a) => { if (!m.has(i)) m.set(i, { cnpj: D.empresas[D.empresa[i]][0], nome: D.empresas[D.empresa[i]][1], balanco: data(D.fim[i]), entregue: data(D.entrega[i]), lucro_sobre_ativos: Math.round(A.roa[i] * 1e6) / 1e6, A: null, B: null }); const g = est.agora[q]; Object.assign(m.get(i), { [q]: c(g.palpite[a]), ['ingenuo_' + q]: c(g.ingenuo[a]), ['contador_' + q]: c(g.contador[a]) }); });
    return { lacrado_em: D.coletado, versao: VERSAO, ...extra, perguntas: { A: 'o lucro sobre os ativos do próximo balanço será maior que o deste?', B: 'a empresa, que lucrou, vai dar prejuízo no próximo balanço?' }, licoes: { A: est.agora.A.licoes, B: est.agora.B.licoes }, palpites: [...m.keys()].sort((a, b) => a - b).map(i => m.get(i)) };
}
export const recorta = (D, hoje) => { const f = D.entrega.map((e, i) => e < hoje ? i : -1).filter(i => i >= 0), v = a => f.map(i => a[i]); return { ...D, coletado: data(hoje - 1), empresa: v(D.empresa), fim: v(D.fim), entrega: v(D.entrega), valores: D.valores.map(v) }; };
