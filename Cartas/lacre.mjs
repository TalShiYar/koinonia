// node lacre.mjs lacra PASTA        lacra os palpites de 1 mês (PASTA/agora_1.json, do "node cartas.mjs PASTA anuncio,1mes,japao,agora"). Nunca escreve por cima.
// node lacre.mjs corrige PASTA      depois de 25/01/2027: precisa de PASTA/p/2026-12-25.json e PASTA/p/2027-01-25.json (e os mesmos em PASTA/jp/p)
// node lacre.mjs ensaio PASTA       corrige um lacre de mentira, para testar a conta
// Os preços não ficam aqui: o lacre guarda o produto e o palpite. Conta: pagar o maior entre mercado e menor anúncio; valer, no fim, o menor dos dois. "Sim" = rendeu mais que o do meio da fila do seu mercado.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { nota } from '../Analise Fundamentalista/motor.mjs';
const [, , modo, pasta] = process.argv, sha = b => crypto.createHash('sha256').update(b).digest('hex'), aqui = f => new URL(f, import.meta.url), le = f => JSON.parse(fs.readFileSync(path.join(pasta, f))), RAIZ = { ingles: '', japones: 'jp/' };
export function corrige(l, precos) { // precos(mercado, data) → [[coleção, produto, acabamento, mercado, menor]]
    const out = {}; for (const m of ['ingles', 'japones']) { const P = d => new Map(precos(m, d).map(([, id, sub, a, b]) => [id + '|' + sub, [a, b]])), a = P(l.foto), b = P(l.corrige_em), v = []; for (const [k, s] of l.palpites[m]) { const x = a.get(k), y = b.get(k); if (x && y) v.push([s, Math.min(y[0], y[1] || y[0]) / Math.max(x[0], x[1] || 0) - 1, x[1] ? x[1] / x[0] : 0, x[1] && y[1] ? y[1] / x[1] : NaN]); }
        const w = v.filter(x => Number.isFinite(x[3])), mb = w.map(x => x[3]).sort((p, q) => p - q)[w.length >> 1], meio = v.map(x => x[1]).sort((p, q) => p - q)[v.length >> 1], g = v.map(x => +(x[1] > meio)); out[m] = { palpites: l.palpites[m].length, responderam: v.length, nota: nota(g, v.map(x => x[0])), anuncio_perto_do_mercado: nota(g, v.map(x => x[2])), so_informa_pelo_menor_anuncio: nota(w.map(x => +(x[3] > mb)), w.map(x => x[0])) }; }
    out.veredito = out.ingles.nota <= 50 ? 'CAI' : out.ingles.nota >= l.regua ? 'PASSA' : 'INDEFINIDA'; return out;
}
if (modo === 'lacra') {
    const g = le('agora_1.json'), alvo = aqui('./palpites/2026-12-26.json'); if (fs.existsSync(alvo)) { console.log('já há um lacre; não mexo nele.'); process.exit(0); } fs.mkdirSync(aqui('./palpites/'), { recursive: true }); const c4 = v => v.map(([k, s]) => [k, Math.round(s * 1e4) / 1e4]);
    const txt = JSON.stringify({ lacrado_em: new Date().toISOString().slice(0, 10), foto: g.foto, corrige_em: '2027-01-25', regua: 75, precos_sha256: Object.fromEntries(Object.entries(RAIZ).map(([m, r]) => [m, sha(fs.readFileSync(path.join(pasta, r + 'p/' + g.foto + '.json')))])), fonte: 'TCGplayer, pela cópia do TCGCSV; chave = produto|acabamento', palpites: { ingles: c4(g.ingles), japones: c4(g.japones) } }).replace(/\],\[/g, '],\n[') + '\n'; fs.writeFileSync(alvo, txt); fs.writeFileSync(aqui('./palpites/2026-12-26.sha256'), sha(txt) + '  2026-12-26.json\n'); console.log(g.ingles.length, 'em inglês,', g.japones.length, 'japonesas', Math.round(txt.length / 1024), 'KB sha256', sha(txt));
}
if (modo === 'corrige' || modo === 'ensaio') {
    const b = fs.readFileSync(aqui('./palpites/2026-12-26.json')), l = JSON.parse(b); if (sha(b) !== fs.readFileSync(aqui('./palpites/2026-12-26.sha256'), 'utf8').split(' ')[0]) { console.log('LACRE ROMPIDO'); process.exit(1); } console.log('lacre inteiro', sha(b)); if (modo === 'ensaio') Object.assign(l, { foto: '2026-11-01', corrige_em: '2026-12-01' });
    if (!fs.existsSync(path.join(pasta, 'p', l.corrige_em + '.json'))) console.log('ainda sem os preços de', l.corrige_em); else console.log(JSON.stringify(corrige(l, (m, d) => le(RAIZ[m] + 'p/' + d + '.json')), (k, v) => typeof v === 'number' ? Math.round(v * 10) / 10 : v));
}
