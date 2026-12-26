// O lacre da renda: quem vai pagar pelo menos 10 % menos dividendos no próximo balanço. Usado por bolsa_eua.mjs, corrigir.mjs e construir.mjs.
import * as M from './motor_eua.mjs';
export const COL = ['cik', 'balanco', 'reit', 'dividendos', 'palpite', 'contador', 'dividendos_sobre_caixa_da_operacao'], REGUA = { reits: 70, todas: 75, minimo_de_reits: 100 }, PERGUNTA = 'o próximo balanço vai mostrar pelo menos 10 % menos dividendos pagos do que este?';
export const texto = l => JSON.stringify(l).replace('"palpites":[[', '"palpites":[\n[').replace(/\],\[(?=")/g, '],\n[') + '\n';
export function corrige(l, D) { // D: balanços mais novos
    const num = new Map(D.empresas.map((e, i) => [e[0], i])), pv = D.valores[D.contas.indexOf('proventos')], por = new Map(), hoje = M.diaDe(l.lacrado_em); D.fim.forEach((_, i) => { const e = D.empresa[i]; if (!por.has(e)) por.set(e, []); por.get(e).push(i); });
    const r = []; let cedo = 0; for (const p of l.palpites) { const f = M.diaDe(p[1]), j = (por.get(num.get(p[0])) || []).find(i => D.fim[i] - f >= 330 && D.fim[i] - f <= 400); if (j === undefined || pv[j] === null) continue; if (D.entrega[j] <= hoje) { cedo++; continue; } r.push([p[2], +(Math.abs(pv[j]) < .9 * Math.abs(p[3])), p[4], p[5], p[6] ?? 1e9]); }
    const mede = v => { const y = v.map(x => x[1]); return y.some(x => x) && y.some(x => !x) ? { n: v.length, cortaram: y.filter(x => x).length, nota: M.nota(y, v.map(x => x[2])), contador: M.nota(y, v.map(x => x[3])), regra: M.nota(y, v.map(x => x[4])) } : { n: v.length }; }, a = mede(r.filter(x => x[0])), b = mede(r);
    return { corrigido_com: D.coletado, reits: a, todas: b, publicadas_antes_do_lacre: cedo, veredito: a.nota === undefined || a.n < l.regua.minimo_de_reits ? 'AINDA SEM RESPOSTAS SUFICIENTES' : a.nota <= 50 || b.nota <= 50 ? 'CAI' : a.nota >= l.regua.reits && b.nota >= l.regua.todas ? 'PASSA' : 'INDEFINIDA' };
}
