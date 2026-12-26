// O lacre dos Estados Unidos: um arquivo só, em colunas, com os palpites pelo balanço anual e pelos trimestres. Usado pelo selar_eua.mjs, pelo corrigir.mjs, pelos testes e pelo construir.mjs.
import * as M from './motor_eua.mjs';
export const VERSAO = 'ANALISTAS-EUA-R1', FECHA = M.diaDe('2026-12-20'), REGUA_ANUAL = { A: 55, B: 70 };
const COL = ['cik', 'balanco', 'entregue', 'lucro_sobre_ativos', 'trimestre', ...['anual', 'tri'].flatMap(t => ['A', 'B'].flatMap(q => ['', 'ingenuo_', 'contador_'].map(k => `${t}_${k}${q}`)))];
export const esperado = fim => fim + 365; // fim do próximo ano da empresa
// partes = { anual: {A,B}, tri: {A,B} }, cada uma com .agora = { linhas, palpite, ingenuo, contador, licoes }; fecha: só entra quem fecha o próximo ano nessa data ou depois
export function lacra(D, T, partes, regua, { lacrado_em, fecha = FECHA, ...extra }) {
    const m = new Map(), c = v => Number.isFinite(v) ? Math.round(v * 1e5) / 1e5 : null, C = k => D.valores[D.contas.indexOf(k)], lucro = C('lucro'), ativo = C('ativo'); let fora = 0;
    for (const t of ['anual', 'tri']) for (const q of Object.keys(regua[t])) { const g = partes[t][q].agora; g.linhas.forEach((i, a) => { if (esperado(D.fim[i]) < fecha) { fora++; return; } if (!m.has(i)) m.set(i, { cik: D.empresas[D.empresa[i]][0], balanco: M.data(D.fim[i]), entregue: M.data(D.entrega[i]), lucro_sobre_ativos: Math.round(lucro[i] / ativo[i] * 1e6) / 1e6 }); const l = m.get(i); if (t === 'tri' && g.usa[a] >= 0) l.trimestre = M.data(T.fim[g.usa[a]]); l[`${t}_${q}`] = c(g.palpite[a]); l[`${t}_ingenuo_${q}`] = c(g.ingenuo[a]); l[`${t}_contador_${q}`] = c(g.contador[a]); }); }
    return { lacrado_em, dados_ate: D.coletado, versao: VERSAO, ...extra, perguntas: { A: 'o lucro sobre os ativos do próximo balanço será maior que o deste?', B: 'a empresa, que lucrou, vai dar prejuízo no próximo balanço?' }, regua, licoes: Object.fromEntries(['anual', 'tri'].map(t => [t, Object.fromEntries(Object.keys(regua[t]).map(q => [q, partes[t][q].agora.licoes]))])), colunas: COL, palpites: [...m.keys()].sort((a, b) => a - b).map(i => COL.map(k => m.get(i)[k] ?? null)) };
}
export const texto = l => JSON.stringify(l).replace('"palpites":[[', '"palpites":[\n[').replace(/\],\[(?=")/g, '],\n[') + '\n';
export function abre(l, t) { // devolve o lacre no formato que o corrige() do motor lê
    const p = Object.fromEntries(l.colunas.map((k, j) => [k, j])); return { lacrado_em: l.lacrado_em, regua: l.regua[t], palpites: l.palpites.map(v => ({ cnpj: v[p.cik], balanco: v[p.balanco], entregue: v[p.entregue], trimestre: v[p.trimestre], lucro_sobre_ativos: v[p.lucro_sobre_ativos], ...Object.fromEntries(['A', 'B'].flatMap(q => ['', 'ingenuo_', 'contador_'].map(k => [k + q, v[p[`${t}_${k}${q}`]]]))) })) };
}
export function corrige(l, D) { const R = { corrigido_com: D.coletado }; for (const t of ['anual', 'tri']) { const a = abre(l, t), r = M.corrige(a, D), qs = Object.keys(a.regua); r.veredito = qs.some(q => r[q].nota === undefined) ? 'AINDA SEM RESPOSTAS' : qs.some(q => r[q].nota <= 50) ? 'CAI' : qs.every(q => r[q].nota >= a.regua[q] && r[q].margem[0] > 50) ? 'PASSA' : 'INDEFINIDA'; r.regua = a.regua; R[t] = r; } return R; }
