// ============================================================================
// previsao.js — prever um sistema real pelos análogos · v1.2 (2026-12-25)
//
// Método dos análogos (Lorenz, 1969): para saber o que vem depois de agora, procure no passado os trechos mais parecidos
// com o trecho atual e veja o que veio depois deles. É a ideia atemporal aplicada a dados: o que importa é a relação
// "trecho → continuação", não a data. Comparado, no mesmo pedaço final da série, contra:
//   persistência (amanhã = hoje), análogos encadeados passo a passo, e análogos num passado EMBARALHADO (controle: se ganhar
//   igual, a estrutura no tempo não estava ajudando).
// v1.1: mais um rival, o CICLO (para temperatura, o do dia): o valor de agora mais a mudança média que costuma acontecer a esta hora.
// v1.2: cada fonte diz o que pode dar quando a dúvida pede (OFERTAS): mais passado, outras medidas. Números colados com vírgula decimal são lidos certo.
// ============================================================================
import { sorteio } from './atemporal.js';

function vizinhos(z, fim, m, k, h, lib) {
    // trechos z[s-m+1..s] com s+h < fim (o futuro deles já aconteceu antes de agora)
    const q = z.slice(fim - m + 1, fim + 1), cand = [];
    for (let s = m - 1; s + h < fim - m; s++) { let d = 0; for (let i = 0; i < m; i++) { const e = lib[s - m + 1 + i] - q[i]; d += e * e; if (cand.length >= k && d > cand[k - 1][0]) break; } if (cand.length < k || d < cand[k - 1][0]) { cand.push([d, s]); cand.sort((a, b) => a[0] - b[0]); if (cand.length > k) cand.pop(); } }
    return cand;
}
/** Prevê x[fim+h] a partir de x[0..fim]. modo 'direto' | 'encadeado'. Trabalha em diferenças padronizadas (o nível muda; a forma do trecho importa). */
export function prever(x, fim, { m = 8, k = 8, h = 1, modo = 'direto', lib = null } = {}) {
    const d = [0]; for (let i = 1; i < x.length; i++) d.push(x[i] - x[i - 1]); const tr = d.slice(1, fim + 1), mu = tr.reduce((a, b) => a + b, 0) / tr.length, sd = Math.sqrt(tr.reduce((a, b) => a + (b - mu) ** 2, 0) / tr.length) || 1, z = d.map(v => (v - mu) / sd), L = lib ? lib.map(v => (v - mu) / sd) : z;
    if (modo === 'direto') { const c = vizinhos(z, fim, m, k, h, L); if (!c.length) return x[fim]; let soma = 0; for (const [, s] of c) { let s2 = 0; for (let i = 1; i <= h; i++) s2 += L[s + i]; soma += s2; } return x[fim] + (soma / c.length) * sd + mu * h * 0; }
    const zz = z.slice(0, fim + 1); let v = x[fim]; for (let i = 0; i < h; i++) { const c = vizinhos(zz, zz.length - 1, m, k, 1, L.length > zz.length ? L : zz); const p = c.length ? c.reduce((a, [, s]) => a + (L[s + 1] ?? 0), 0) / c.length : 0; zz.push(p); v += p * sd; } return v;
}
/** O valor de agora mais a mudança média de h passos vista a esta mesma altura do ciclo, nos ciclos anteriores (só o que já aconteceu até fim). null sem nenhum. */
export function peloCiclo(x, fim, h, ciclo) { let s = 0, n = 0; for (let q = fim - ciclo; q >= 0; q -= ciclo) if (q + h <= fim) { s += x[q + h] - x[q]; n++; } return n ? x[fim] + s / n : null; }
/** Avaliação no último `teste` da série, sempre com o que se sabia até cada instante. */
/** Uma hora sem medida repete a anterior. Tirá-la da lista colaria as vizinhas e poria o dia fora do compasso. As pontas vazias saem. */
export function semBuracos(a) { const o = []; for (const v of a) { if (v != null && Number.isFinite(+v)) o.push(+v); else if (o.length) o.push(NaN); } while (o.length && Number.isNaN(o[o.length - 1])) o.pop(); for (let i = 1; i < o.length; i++) if (Number.isNaN(o[i])) o[i] = o[i - 1]; return o; }
export function* avaliar(x, { h = 1, m = 8, k = 8, teste = 0.3, semente = 1, maxPontos = 200, ciclo = 0 } = {}) {
    const n = x.length, ini = Math.max(m * 4, Math.floor(n * (1 - teste))), pontos = []; if (!(ciclo > 1) || ini < 2 * ciclo + h) ciclo = 0;   // sem dois ciclos inteiros no passado não há o que comparar
     for (let t = ini; t + h < n; t++) pontos.push(t);
    const passo = Math.max(1, Math.ceil(pontos.length / maxPontos)), usados = pontos.filter((_, i) => i % passo === 0);
    const r = sorteio(semente), dif = [0]; for (let i = 1; i < n; i++) dif.push(x[i] - x[i - 1]); const emb = dif.slice(); for (let i = emb.length - 1; i > 1; i--) { const j = 1 + Math.floor(r() * i); [emb[i], emb[j]] = [emb[j], emb[i]]; }
    const E = { persistencia: [], ...(ciclo ? { ciclo: [] } : {}), direto: [], encadeado: [], embaralhado: [] }, dir = { direto: 0, embaralhado: 0, n: 0 }; const serie = [];
    for (let i = 0; i < usados.length; i++) {
        const t = usados[i], real = x[t + h], p = { persistencia: x[t], direto: prever(x, t, { m, k, h }), encadeado: prever(x, t, { m, k, h, modo: 'encadeado' }), embaralhado: prever(x, t, { m, k, h, lib: emb }) }; if (ciclo) p.ciclo = peloCiclo(x, t, h, ciclo);
        for (const c in E) E[c].push(Math.abs(p[c] - real)); serie.push([t + h, real, p.direto, p.persistencia, p.ciclo ?? null]); if (real !== x[t]) { dir.n++; if (Math.sign(p.direto - x[t]) === Math.sign(real - x[t])) dir.direto++; if (Math.sign(p.embaralhado - x[t]) === Math.sign(real - x[t])) dir.embaralhado++; }
        if (i % 10 === 9) yield { feito: i + 1, de: usados.length };
    }
    const media = v => v.reduce((a, b) => a + b, 0) / v.length, R = {}; for (const c in E) R[c] = media(E[c]);
    // t pareado, ponto a ponto: quanto o erro dos análogos é menor que o do rival (> 0: os análogos ganham)
    const tPar = rival => { const dd = E.direto.map((v, i) => E[rival][i] - v), md = media(dd), sdd = Math.sqrt(dd.reduce((a, b) => a + (b - md) ** 2, 0) / Math.max(1, dd.length - 1)); return md / (sdd / Math.sqrt(dd.length) || 1); };
    return { serie, erros: R, habilidade: 1 - R.direto / R.persistencia, t: tPar('persistencia'), ciclo, tCiclo: ciclo ? tPar('ciclo') : null, pontos: usados.length, direcao: dir.n ? { direto: dir.direto / dir.n, embaralhado: dir.embaralhado / dir.n, n: dir.n } : null, h, m, k };
}

// ---------------------------------------------------------------- séries de exemplo (sintéticas, marcadas como tal)
/** As três coordenadas do Lorenz. A série é o x; o y e o z são o que quem só vê o x não vê. */
export function lorenz3(n = 1500, dt = 0.01, cada = 4) { let x = 1, y = 1, z = 1; const o = { x: [], y: [], z: [] }; for (let i = 0; i < n * cada + 500; i++) { const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - 8 / 3 * z; x += dx * dt; y += dy * dt; z += dz * dt; if (i >= 500 && i % cada === 0) { o.x.push(+x.toFixed(4)); o.y.push(+y.toFixed(4)); o.z.push(+z.toFixed(4)); } } return o; }
export const lorenz = (n, dt, cada) => lorenz3(n, dt, cada).x;
export function passeio(n = 1500, semente = 2) { const r = sorteio(semente); let v = 100; const o = []; for (let i = 0; i < n; i++) { v += (r() - 0.5) + (r() - 0.5); o.push(+v.toFixed(3)); } return o; }
/** Um buraco repete o valor de antes; os do começo, o primeiro que houver. O tamanho não muda (as medidas têm de andar juntas). */
export function preencher(v) { const o = v.map(a => a != null && a !== '' && Number.isFinite(+a) ? +a : NaN); let i = o.findIndex(a => a === a); if (i < 0) return o.fill(0); o.fill(o[i], 0, i); for (i++; i < o.length; i++) if (o[i] !== o[i]) o[i] = o[i - 1]; return o; }
/** Números colados: um por linha, ou uma tabela. A série é a última coluna de números; as outras são medidas que a dúvida pode pedir. */
export function lerTabela(txt) {
    const L = String(txt).split(/\r?\n/).map(l => l.trim()).filter(Boolean), tem = c => L.some(l => l.includes(c));
    // a vírgula é a decimal quando há ; ou tabulação entre as colunas, ou quando cada linha é só de números com uma vírgula cada ("23,5"), a não ser que o que vem antes dela seja só a contagem das linhas ("1,20" "2,21")
    const soNumeros = L.length > 0 && !/[a-z]/i.test(L[0]) && L.filter(l => l.split(/\s+/).every(c => /^[-+]?\d+(,\d+)?$/.test(c))).length > 0.9 * L.length && L.filter(l => l.includes(',')).length > 0.5 * L.length, conta = L.length > 2 && L.every((l, i) => !i || parseInt(l) === parseInt(L[i - 1]) + 1), decimal = tem(';') || tem('\t') || (soNumeros && !conta), sep = tem(';') ? ';' : tem('\t') ? '\t' : decimal || !tem(',') ? /\s+/ : ',';
    const T = L.map(l => l.split(sep).map(c => c.trim().replace(/^"|"$/g, ''))), num = c => !c ? NaN : Number(decimal ? c.replace(',', '.') : c), larg = Math.max(0, ...T.map(l => l.length)), boas = [];
    for (let j = 0; j < larg; j++) if (T.filter(l => Number.isFinite(num(l[j]))).length >= 0.4 * T.length) boas.push(j);
    if (!boas.length) return { x: [], cols: [] }; const alvo = boas.pop(), D = T.filter(l => Number.isFinite(num(l[alvo]))), cab = T[0] !== D[0] ? T[0] : [];
    return { x: D.map(l => num(l[alvo])), cols: boas.map(j => ({ nome: cab[j] || `coluna ${j + 1}`, v: preencher(D.map(l => num(l[j]))) })) };
}
export const lerNumeros = txt => lerTabela(txt).x;

// ---------------------------------------------------------------- fontes de fora (GET público, sem chave)
export const fontes = {
    binance: (par = 'BTCUSDT', int = '1h') => ({ url: `https://api.binance.com/api/v3/klines?symbol=${encodeURIComponent(par)}&interval=${encodeURIComponent(int)}&limit=1000`, reserva: `https://data-api.binance.vision/api/v3/klines?symbol=${encodeURIComponent(par)}&interval=${encodeURIComponent(int)}&limit=1000`, ler: j => j.map(k => +k[4]) }),   // reserva: o endereço só de cotações públicas da própria Binance, sem bloqueio por país
    openMeteo: (lat, lon) => ({ url: `https://api.open-meteo.com/v1/forecast?latitude=${+lat}&longitude=${+lon}&hourly=temperature_2m&past_days=60&forecast_days=1`, ler: j => semBuracos(j.hourly.temperature_2m) })
};

// ---------------------------------------------------------------- o que cada fonte pode dar quando a dúvida pede (duvida.js)
/**
 * chave: a série, para o livro das dúvidas (treino: sintética, fica fora dele) · pedidos: o que ela pode pedir (passado = quantos pontos a mais) · montar(tem, buscar): a série com tudo o que já foi dado, { t?, x, cols }, do mais antigo para o mais novo.
 * tem: os pedidos já atendidos, na ordem. buscar([endereço, reserva]) devolve o JSON; só é chamado depois de um toque.
 */
export const OFERTAS = {
    lorenz: () => ({ chave: 'lorenz', nome: 'Lorenz', treino: true, pedidos: [{ id: 'medida', nome: 'as outras duas coordenadas, y e z', medidas: ['y', 'z'] }, { id: 'passado', nome: '1.200 pontos a mais de passado', passado: 1200 }],
        async montar(tem) { const L = lorenz3(4800), fim = v => v.slice(tem.includes('passado') ? -2400 : -1200); return { x: fim(L.x), cols: tem.includes('medida') ? [{ nome: 'y', v: fim(L.y) }, { nome: 'z', v: fim(L.z) }] : [] }; } }),
    passeio: semente => ({ chave: 'passeio ' + semente, nome: 'passeio aleatório', treino: true, pedidos: [{ id: 'passado', nome: '1.200 pontos a mais de passado', passado: 1200 }], async montar(tem) { return { x: passeio(4800, semente).slice(tem.includes('passado') ? -2400 : -1200), cols: [] }; } }),
    colar(txt) { const T = lerTabela(txt), x = T.x.slice(-2400), nomes = T.cols.map(c => c.nome); let soma = 0; for (const v of x) soma = (Math.imul(soma, 31) + Math.round(v * 1000)) | 0;
        return { chave: 'colado ' + (soma >>> 0).toString(36), nome: 'os números colados', pedidos: nomes.length ? [{ id: 'colunas', nome: nomes.length > 1 ? `as outras ${nomes.length} colunas que você colou (${nomes.join(', ')})` : `a outra coluna que você colou (${nomes[0]})`, medidas: nomes }] : [], dica: nomes.length ? '' : 'Se você tiver outra medida dos mesmos momentos, cole de novo com uma coluna a mais: a série fica na última.', async montar(tem) { return { x, cols: tem.includes('colunas') ? T.cols.map(c => ({ nome: c.nome, v: c.v.slice(-x.length) })) : [] }; } }; },
    binance(par = 'BTCUSDT', int = '1h') {
        const outra = par === 'BTCUSDT' ? 'ETHUSDT' : 'BTCUSDT', url = (p, fim) => ['https://api.binance.com', 'https://data-api.binance.vision'].map(b => `${b}/api/v3/klines?symbol=${encodeURIComponent(p)}&interval=${encodeURIComponent(int)}&limit=1000${fim ? '&endTime=' + fim : ''}`);
        const velas = async (buscar, p, mais) => { let V = await buscar(url(p)); if (mais && V.length) V = (await buscar(url(p, +V[0][0] - 1))).concat(V); return V.filter(k => +k[6] < Date.now()); };   // a vela de agora ainda está aberta: fica de fora
        return { chave: `binance ${par} ${int}`, nome: `${par} (${int})`, aoVivo: true, pedidos: [{ id: 'fluxo', nome: 'volume, número de negócios, força de quem compra e tamanho da vela', medidas: ['volume', 'número de negócios', 'força de quem compra', 'tamanho da vela'] }, { id: 'outra', nome: 'o preço de ' + outra, medidas: ['preço de ' + outra] }, { id: 'passado', nome: '1.000 velas a mais de passado', passado: 1000 }],
            async montar(tem, buscar) { const mais = tem.includes('passado'), V = await velas(buscar, par, mais), cols = [];
                for (const p of tem) if (p === 'fluxo') cols.push({ nome: 'volume', v: V.map(k => +k[5]) }, { nome: 'número de negócios', v: V.map(k => +k[8]) }, { nome: 'força de quem compra', v: V.map(k => +k[5] > 0 ? k[9] / k[5] : 0.5) }, { nome: 'tamanho da vela', v: V.map(k => (k[2] - k[3]) / k[4]) }); else if (p === 'outra') { const M = new Map((await velas(buscar, outra, mais)).map(k => [+k[0], +k[4]])); cols.push({ nome: 'preço de ' + outra, v: preencher(V.map(k => M.get(+k[0]))) }); }
                return { t: V.map(k => +k[6] + 1), x: V.map(k => +k[4]), cols }; } };
    },
    openmeteo(lat, lon) {
        const AR = [['relative_humidity_2m', 'umidade'], ['surface_pressure', 'pressão'], ['cloud_cover', 'nuvens'], ['wind_speed_10m', 'vento'], ['shortwave_radiation', 'sol']];
        return { chave: `openmeteo ${+lat} ${+lon}`, nome: `temperatura em ${+lat}, ${+lon}`, aoVivo: true, pedidos: [{ id: 'ar', nome: 'umidade, pressão, nuvens, vento e sol', medidas: AR.map(a => a[1]) }, { id: 'passado', nome: '32 dias a mais de passado', passado: 768 }],
            async montar(tem, buscar) { const ar = tem.includes('ar') ? AR : [], j = (await buscar([`https://api.open-meteo.com/v1/forecast?latitude=${+lat}&longitude=${+lon}&hourly=${['temperature_2m', ...ar.map(a => a[0])].join(',')}&past_days=${tem.includes('passado') ? 92 : 60}&forecast_days=1`])).hourly, t = j.time.map(s => Date.parse(s + 'Z')), agora = Date.now(), T = j.temperature_2m; let n = T.length; while (n && (t[n - 1] > agora || T[n - 1] == null)) n--;   // o resto de hoje é previsão do modelo deles, ainda não aconteceu
                return { t: t.slice(0, n), x: preencher(T.slice(0, n)), cols: ar.map(([c, nome]) => ({ nome, v: preencher((j[c] || []).slice(0, n)) })) }; } };
    }
};
