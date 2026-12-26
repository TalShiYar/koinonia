// OS ANALISTAS nos Estados Unidos. O motor.mjs está citado no lacre do Brasil e não muda: aqui se usa uma cópia separada dele ("?eua") e só se dá voz aos quatro sentidos que no Brasil são mudos.
import * as M from './motor.mjs?eua';
export * from './motor.mjs?eua';
const FALA = { recompra: 'dinheiro gasto recomprando as próprias ações', emissao: 'dinheiro levantado vendendo ações novas', retido: 'lucros guardados desde a fundação', dacoes: 'mudança do número de ações', juros: 'juros pagos', goodwill: 'ágio de empresas compradas', imposto: 'imposto sobre o lucro' }, NS = Object.fromEntries(M.SENTIDOS.map((s, i) => [s.k, i]));
for (const k in FALA) Object.assign(M.SENTIDOS[NS[k]], { nome: FALA[k], mudo: false });
export function acervo(D) { // as mesmas contas do estudo: dinheiro que faltou conta como zero; número de ações, só com o balanço do ano anterior
    const A = M.acervo(D), c = k => D.valores[D.contas.indexOf(k)], at = c('ativo'), rec = c('recomprou'), emi = c('emitiu'), ret = c('retidos'), ac = c('acoes'), X = A.X, põe = (k, i, v) => { X[NS[k]][i] = Number.isFinite(v) ? v : NaN; };
    for (let i = 0; i < A.n; i++) { const d = i > 0 && D.empresa[i - 1] === D.empresa[i] ? D.fim[i] - D.fim[i - 1] : 0; põe('recompra', i, Math.abs(rec[i] ?? 0) / at[i]); põe('emissao', i, Math.abs(emi[i] ?? 0) / at[i]); põe('retido', i, ret[i] === null ? NaN : ret[i] / at[i]); põe('dacoes', i, d >= 330 && d <= 400 && ac[i] !== null && ac[i - 1] !== null ? ac[i] / ac[i - 1] - 1 : NaN); }
    return A;
}
