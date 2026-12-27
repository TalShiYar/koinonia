// ============================================================================
// L.U.P.A. — os balanços na língua das entidades do hub                 LUPA-R1 — [2026-12-27] — D-2026-12-27-04
//
// O que é: a ponte da etapa 3. As criaturas que vivem aqui recebem balanços de empresas brasileiras (CVM) nas palavras genéricas que elas já têm, oA a oH ("o que se vê").
//   A FORMA da frase é delas: sai do gerador e da mutação de cada uma. A L.U.P.A. só troca as palavras do mundo pelas do balanço, mostra os exemplos e guarda o caderno.
//   Metade, sorteada, recebe o balanço certo (COM). A outra recebe o balanço de OUTRA empresa entregue no mesmo ano (SEM): mesma quantidade, mesmo jeito, sem relação com a resposta.
//
// O exame: cada criatura sorteia uma pergunta (A: o lucro sobre os ativos vai subir? B: quem lucrou vai dar prejuízo?) e um ano, de 2016 a 2025. Estuda só o que já tinha resposta publicada
//   antes daquele ano, e faz a prova com as empresas daquele ano, que ela nunca viu. Nota: em quantos de 100 pares ela aponta a certa (50 = cara ou coroa).
//
// Não mexe na vida delas: não gasta energia, não grava lei, não entra na memória; os dados que toca são devolvidos no mesmo instante, e o sorteio é próprio. Nada roda dentro do tique.
// Pré-registro: Analise Fundamentalista/PREREGISTRO.md, etapa 3. Desligar: window.lupaOff = true.
// ============================================================================
(function () {
    'use strict'; if (typeof window === 'undefined') return;
    const VERSAO = 'LUPA-R1', PALAVRAS = ['var_obs_a', 'var_obs_b', 'var_obs_c', 'var_obs_d', 'var_obs_e', 'var_obs_f', 'var_obs_g', 'var_obs_h'], CTX = ['oA', 'oB', 'oC', 'oD', 'oE', 'oF', 'oG', 'oH'], NP = new Map(PALAVRAS.map((k, i) => [k, i]));
    const REGRA = { frases: 240, primeira: 120, segunda: 600, corte1: .1, corte2: .04, caderno: 20, fundo: 2 }, ANOS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
    const sorteio = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const mistura = (...v) => { let h = 2166136261; for (const x of v) { h = Math.imul(h ^ (x | 0), 16777619); h ^= h >>> 13; } return h >>> 0; };
    let D = null;
    function abrir(txt) { const o = typeof txt === 'string' ? JSON.parse(txt) : txt, s = atob(o.b64), b = new Int8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); D = { ...o, b64: null, b, C: 3 + o.nomes.length, S: o.nomes.length, n: o.linhas }; return D; }
    // questão A: bit 0; questão B: só quem lucrou (bit 1), resposta no bit 2
    const resposta = (q, i) => { const f = D.b[i * D.C + 2]; return q === 'A' ? f & 1 : f & 2 ? f >> 2 & 1 : null; };
    function materia(q, ano) { const li = [], pr = []; for (let i = 0; i < D.n; i++) { if (resposta(q, i) === null) continue; const ent = D.b[i * D.C] + 2000, res = D.b[i * D.C + 1] + 2000; if (res < ano) li.push(i); if (ent === ano) pr.push(i); } return { li, pr }; }
    function trocar(z) { // SEM: cada balanço recebe os números de outra empresa entregue no mesmo ano
        const g = new Map(), de = new Int32Array(D.n); for (let i = 0; i < D.n; i++) { const a = D.b[i * D.C]; if (!g.has(a)) g.set(a, []); g.get(a).push(i); } for (const v of g.values()) { const o = v.slice(); for (let k = o.length - 1; k > 0; k--) { const r = Math.floor(z() * k); [o[k], o[r]] = [o[r], o[k]]; } v.forEach((i, k) => { de[i] = o[k]; }); } return de; }
    // ------------------------------------------------------------ a criatura pensa, e volta exatamente como estava
    const F = ['energy', 'health', 'reputation', 'quantumResonance', 'isLastEvaluationCorrect', '_tseitinHardness', 'isValidExpressionLastTick', 'hasSemanticErrorLastTick', 'hasEvaluationErrorLastTick', 'lastParseTree', 'lastValidatedExpressionKeys', 'processedInjectedExpressionLastTick', 'injectedExpressionSymbols', 'validatedAssertionLastTick', 'usedInternalVarLastTick', 'usedWormholeVarLastTick', 'usedPhenomenaVarLastTick', 'usedBettiFuncLastTick', 'usedModuloLastTick', 'usedIntDivLastTick', 'usedIsEvenOddLastTick', 'usedCountLenLastTick', 'usedDeltaVarLastTick', 'usedBooleanOpLastTick', 'usedRiftVarLastTick', 'isInChiralityField', '_covG', '_semanticProbe', 'consecutiveEvalErrors', '_ctxExameC', '_ctxExameF', '_ctxExameTrava'];
    // o que o hub anota de fora enquanto uma criatura escreve ou confere uma frase (filtro de lixo, contradições, provadores, medidores). Fica invisível durante a conta: frase de balanço não é frase do mundo delas.
    const FORA = ['lingMetrics', 'SemanticGarbageFilter', 'negativeSpeedForce', 'lambdaZeroFilter', 'AegisSystem', 'sistemaRejeicoes', 'registerGrammarRejection', 'tarski', 'tseitin', 'ergoMDL', 'ergoWitness', 'ergoTypeProbe', 'gazitel', 'crispr', 'addGlobalLog', 'topologiaManager', 'manivela', 'lithos', 'animaManager', 'grahamLensManager', 'zenoManager', 'expressionFirewall', 'scenarioGreenhouseManager', 'substrateCompiler', '__semFonte', '__redefMalTipada', 'apex', 'apexPatcher', 'osiris', 'sekhmet'];
    const por = (k, v) => { try { window[k] = v; } catch (_) { } };
    const CONTAS = ['__covStats', '__zenoGram'], G = ['examesLegado', 'ZENO_GRAM_P', '__ergoProbeN', 'SemanticASTCache', 'SemanticASTCacheStats', '_bbMark', ...FORA];
    const cache = new Map();   // as frases da L.U.P.A. não ocupam o cache de frases do hub
    function com(e, z, f) {
        const tinha = F.map(k => Object.prototype.hasOwnProperty.call(e, k)), v = F.map((k, i) => tinha[i] ? e[k] : undefined), R = Math.random, mente = [e.mindPalace, e.mindPalace?.metaParameters, e.internalCognitiveState].map(o => o && [o, Object.entries(o).filter(([, x]) => typeof x !== 'object' && typeof x !== 'function')]), c = CONTAS.map(k => window[k] && typeof window[k] === 'object' ? { ...window[k] } : null), g = G.map(k => [k in window, window[k]]);
        Math.random = z; e._semanticProbe = true; e.isInChiralityField = false; window.examesLegado = true; window.ZENO_GRAM_P = 0; for (const k of FORA) if (window[k] !== undefined) por(k, undefined); if (window._bbMark) window._bbMark = () => { }; if (window.SemanticASTCache) { if (cache.size > 300) cache.clear(); window.SemanticASTCache = cache; window.SemanticASTCacheStats = null; }
        try { return f(); } finally { Math.random = R; F.forEach((k, i) => { if (tinha[i]) e[k] = v[i]; else delete e[k]; }); for (const m of mente) if (m) for (const [k, x] of m[1]) if (m[0][k] !== x) m[0][k] = x; CONTAS.forEach((k, i) => { if (c[i]) Object.assign(window[k], c[i]); }); G.forEach((k, i) => { if (g[i][0]) { if (window[k] !== g[i][1]) por(k, g[i][1]); } else delete window[k]; }); }
    }
    const ehPalavra = k => /^(var_|env_|phen_)/.test(k);
    // a forma é dela; as palavras viram as do balanço. A mesma palavra do mundo vira a mesma palavra do balanço.
    function traduzir(keys, lente, z) { const m = new Map(), usa = new Set(keys.filter(k => NP.has(k))), L = lente.slice(), out = []; for (const k of keys) { if (!ehPalavra(k) || NP.has(k)) { out.push(k); continue; } if (!m.has(k)) { const livres = PALAVRAS.filter(p => !usa.has(p)); if (!livres.length) return null; const p = livres[0]; usa.add(p); L[NP.get(p)] = Math.floor(z() * D.S); m.set(k, p); } out.push(m.get(k)); } return usa.size ? { keys: out, lente: L } : null; }
    function propor(e, cad, z, dado) {
        if (dado) { const p = PALAVRAS, L = Array.from({ length: 8 }, () => Math.floor(z() * D.S)); return { keys: z() < .5 ? [p[0], z() < .5 ? 'rel_gt' : 'rel_lt', p[1]] : [p[0], z() < .5 ? 'rel_gt' : 'rel_lt', 'num_' + Math.floor(z() * 10)], lente: L }; }
        const mae = cad.length && z() < .5 ? cad[Math.floor(z() * cad.length)] : null, k = mae ? e.mutateSingleExpression(mae.keys.slice()) : e.generateTypedSequence('BOOLEAN', 0, REGRA.fundo); return Array.isArray(k) && k.length >= 3 && k.length <= 32 && k.every(x => typeof x === 'string') ? traduzir(k, mae ? mae.lente : new Array(8).fill(0), z) : null;
    }
    const conta = { frases: 0, lidas: 0, recusadas: 0, erros: 0 };
    function verdade(e, ast, lente, linha, ctx) { for (let k = 0; k < 8; k++) ctx[CTX[k]] = D.b[linha * D.C + 3 + lente[k]] / 10; let r; try { r = e.evaluateExpression(ast, ctx, true, false); } catch (_) { conta.erros++; return 0; } if (!r || r.error) { conta.erros++; return 0; } return r.value === true ? 1 : 0; }
    // estuda e faz a prova. É um gerador: para a cada frase, para caber em fatias. dado = true troca a mente dela por um sorteio (rival de mesmo esforço).
    function* exame(e, { q, ano, sem, semente, dado = false }) {
        const z = sorteio(semente), { li, pr } = materia(q, ano), de = sem ? trocar(z) : null, ver = i => de ? de[i] : i, sim = li.filter(i => resposta(q, i) === 1), nao = li.filter(i => resposta(q, i) === 0), cad = [], vistas = new Set(), amostra = (v, n) => Array.from({ length: n }, () => v[Math.floor(z() * v.length)]), ctx = {};
        for (let f = 0; f < REGRA.frases; f++) {
            com(e, z, () => {
                conta.frases++; const p = propor(e, cad, z, dado); if (!p) { conta.recusadas++; return; } const usadas = PALAVRAS.map((k, i) => p.keys.includes(k) ? i : -1).filter(i => i >= 0), id = p.keys.join('|') + '/' + usadas.map(i => p.lente[i]).join(); if (vistas.has(id)) return; vistas.add(id);
                let r = null; try { r = e.validateAndParseExpression(p.keys, 'lupa', true); } catch (_) { } if (!r || !r.ast || r.hasSemanticError || r.parseError) { conta.recusadas++; return; } conta.lidas++; const ast = r.ast, J = n => { let a = 0, b = 0; for (const i of amostra(sim, n)) a += verdade(e, ast, p.lente, ver(i), ctx); for (const i of amostra(nao, n)) b += verdade(e, ast, p.lente, ver(i), ctx); return [(a - b) / n, (a + b) / 2 / n]; };
                const [j1] = J(REGRA.primeira / 2); if (Math.abs(j1) < REGRA.corte1) return; const [j2, base] = J(REGRA.segunda / 2); if (j1 * j2 <= 0 || Math.abs(j2) < REGRA.corte2) return;
                cad.push({ keys: p.keys, lente: p.lente, ast, j: j2, base }); cad.sort((a, b) => Math.abs(b.j) - Math.abs(a.j)); if (cad.length > REGRA.caderno) cad.length = REGRA.caderno;
            }); yield null;
        }
        const s = new Float64Array(pr.length); for (const c of cad) { com(e, z, () => { pr.forEach((i, a) => { s[a] += c.j * verdade(e, c.ast, c.lente, ver(i), ctx); }); }); yield null; }
        const y = pr.map(i => resposta(q, i)); return { q, ano, sem: !!sem, dado, n: pr.length, nota: nota(y, s), votos: Array.from(s), caderno: cad.map(c => ({ frase: dizer(c), j: +c.j.toFixed(3) })) };
    }
    function nota(y, s) { const o = [...s.keys()].sort((a, b) => s[a] - s[b]); let i = 0, S = 0, n1 = 0; while (i < o.length) { let k = i; while (k + 1 < o.length && s[o[k + 1]] === s[o[i]]) k++; for (let a = i; a <= k; a++) if (y[o[a]]) { S += (i + k) / 2 + 1; n1++; } i = k + 1; } const n0 = o.length - n1; return n1 && n0 ? 100 * (S - n1 * (n1 + 1) / 2) / (n1 * n0) : 50; }
    const SINAL = { rel_gt: 'é maior que', rel_lt: 'é menor que', rel_eq: 'é igual a', rel_neq: 'é diferente de', op_plus: 'mais', op_minus: 'menos', op_times: 'vezes', op_and: 'e', op_or: 'ou', op_not: 'não é verdade que', op_xor: 'ou só uma:', op_nand: 'nunca junto com', op_nor: 'nem', op_implies: 'então', paren_l: '(', paren_r: ')', const_true: 'sempre', const_false: 'nunca' };
    function dizer(c) { return c.keys.map(k => NP.has(k) ? '«' + D.nomes[c.lente[NP.get(k)]] + '»' : SINAL[k] || (k.startsWith('num_') ? k.slice(4) : k)).join(' ').replace(/\( («[^»]*»|\d) \)/g, '$1').replace(/\( /g, '(').replace(/ \)/g, ')'); }
    window.lupa = { versao: VERSAO, REGRA, ANOS, abrir, materia, exame, nota, sorteio, mistura, conta, com, get dados() { return D; } };
})();
