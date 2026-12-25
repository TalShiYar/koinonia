// ============================================================================
// trabalhador.js — o que pesa roda aqui, fora da tela (Web Worker). Só entra no Worker: a página nunca executa este arquivo.
// Protocolo: { id, tipo, args } → { id, progresso } … { id, fim } | { id, erro }.  { tipo: 'parar', args: { alvo } } interrompe.
// ============================================================================
const W = { mundo: null, mundoGrande: null, colonia: null, caca: null, parar: new Set(), lado: 64 };
const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s); };
const deb64 = s => Uint32Array.from(new Uint32Array(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer));
const linhas64 = (rnd, dens = 0.3) => { const a = new Uint32Array(128); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (rnd() < dens) a[y * 2 + (x >> 5)] |= 1 << (x & 31); return a; };

/** O universo grande (64×64), da mesma lei escondida, que a página desenha como bloco. `magro`: salta com pouca memória (o resultado é o mesmo, bit a bit). */
function blocoDoUniverso(m, k, n, magro) {
    // cada lei tem a densidade em que ela vive: tenta algumas e fica com a primeira que ainda está acesa no fim do bloco
    const b = m.tipo === 'ordem' && k > 0 ? new Bloco(m.regra, { maxMs: 8000 }) : null;   // uma memória só para as até 5 tentativas (antes, cada uma pedia a sua: até 23 MB por vez dentro do hub)
    let r = null; for (const dens of [0.3, 0.5, 0.18, 0.65, 0.4]) { r = tentarBloco(m, k, n, dens, b, magro); const fim = r.quadros[r.quadros.length - 1]; let pop = 0; for (const v of fim) pop += pop32(v); if (pop > 80 && pop < 3500) break; } return r;
}
function tentarBloco(m, k, n, dens, b, magro) {
    const rnd = sorteio(m.semente ^ 0x5bd1e995 ^ Math.round(dens * 1000)), { B, S } = m.regra, quadros = []; let ms = 0, pulou = 0, pedacos = 0;
    if (m.tipo === 'controle') { for (let i = 0; i < n; i++) { let a = linhas64(rnd, dens); for (let t = 0; t < 4; t++) a = passoToro(a, new Uint32Array(128), 2, 64, B, S); quadros.push(a); } return { quadros, ms, pulou }; }
    let a = linhas64(rnd, m.tipo === 'maodupla' ? dens * 0.4 : dens), p = new Uint32Array(128);
    const t0 = performance.now();
    if (b) { b.limpar(); a = magro ? b.saltarMagro(a, 2, 6, 2 ** k) : b.paraLinhas(b.saltarToro(b.deLinhas(a, 2, 6), 2 ** k), 2); pulou = 2 ** k; pedacos = b.n; }
    else if (m.tipo === 'maodupla' && k > 0) { const T = 2 ** Math.min(k, 16); for (let t = 0; t < T; t++) { const nx = passoToro(a, new Uint32Array(128), 2, 64, B, S); for (let i = 0; i < 128; i++) nx[i] ^= p[i]; p = a; a = nx; } pulou = T; }
    ms = performance.now() - t0;
    for (let i = 0; i < n; i++) { quadros.push(a); const nx = passoToro(a, new Uint32Array(128), 2, 64, B, S); if (m.tipo === 'maodupla') for (let j = 0; j < 128; j++) nx[j] ^= p[j]; p = a; a = nx; }
    return { quadros, ms, pulou, pedacos };
}
/** Futuro compartilhado: estados em T·i/k para i = 0..k. Quem pede confere trechos sorteados. */
function futuro({ regra, estado, e, k = 8, trapaca = 0, semente = 1 }) {
    const R = lerRegra(regra), b = new Bloco(R, { maxMs: 20000 }), T = 2 ** e, d = T / k; let tel = b.deLinhas(deb64(estado), 2, 6); const est = [estado], rnd = sorteio(semente), ruins = new Set();
    while (ruins.size < trapaca) ruins.add(1 + Math.floor(rnd() * k));
    for (let i = 1; i <= k; i++) { tel = b.saltarToro(tel, d); let lin = b.paraLinhas(tel, 2); if (ruins.has(i)) { lin = Uint32Array.from(lin); lin[Math.floor(rnd() * 128)] ^= 1 << Math.floor(rnd() * 32); tel = b.deLinhas(lin, 2, 6); } est.push(b64(new Uint8Array(lin.buffer))); }
    return { regra, e, k, estados: est };
}
function conferirFuturo({ regra, e, k, estados }, s = 3, semente = Date.now() & 0xffff) {
    const R = lerRegra(regra), b = new Bloco(R, { maxMs: 20000 }), d = 2 ** e / k, rnd = sorteio(semente), idx = []; while (idx.length < Math.min(s, k)) { const i = Math.floor(rnd() * k); if (!idx.includes(i)) idx.push(i); }
    const ruins = idx.filter(i => { const a = b.paraLinhas(b.saltarToro(b.deLinhas(deb64(estados[i]), 2, 6), d), 2); return b64(new Uint8Array(a.buffer)) !== estados[i + 1]; });
    return { conferidos: idx, ruins, certo: ruins.length === 0 };
}

const tarefas = {
    mundo({ tipo, semente, quebrado = 40, n = 12 }) { W.mundo = criarMundo(tipo, semente); W.colonia = new Colonia(W.mundo, { n, semente: semente ^ 99, quebrado }); return { tipo, semente }; },
    revelar() { return W.mundo ? { regra: W.mundo.regra.nome, tipo: W.mundo.tipo } : null; },
    bloco({ n = 96 }) { const r = blocoDoUniverso(W.mundo, 0, n); return { quadros: r.quadros.map(q => q.buffer), ms: 0, pulou: 0 }; },
    // o salto roda num trabalhador descartável: refaz o mesmo mundo pela semente e devolve toda a memória ao terminar, dando certo ou não
    salto({ mundo, k, n = 96, magro }) { const m = criarMundo(mundo.tipo, mundo.semente), r = blocoDoUniverso(m, k, n, magro); return { quadros: r.quadros.map(q => q.buffer), ms: r.ms, pulou: r.pulou, pedacos: r.pedacos, magro: !!magro }; },
    batida({ orcamento = 6000, quebrado }) { if (!W.colonia) return null; if (quebrado != null) W.colonia.quebrado = quebrado; const t = performance.now(), ev = W.colonia.batida(orcamento); return { eventos: ev, nuncs: W.colonia.resumo(), ms: performance.now() - t, batida: W.colonia.batidas }; },
    futuroDoNunc({ id, k }) { const n = W.colonia?.nuncs.find(x => x.id === id); if (!n || !n.lei) return null; const T = n.lei.ordem === 1 ? 2 ** k : Math.min(2 ** k, 4096), t = performance.now(), r = lerFuturo(n.lei, W.mundo, (Math.random() * 2 ** 31) | 0, T); return { ...r, ms: performance.now() - t, dele: Array.from(r.dele), real: Array.from(r.real), agora: Array.from(r.agora), nome: n.nome }; },
    /** estado: as leis das exploradoras na última vez. conhecidos: o que já está na coleção (não vale como novidade). Só contam ao começar. */
    *caca({ sopas = 20, semente, estado, conhecidos }) { if (!W.caca) W.caca = new Caca({ semente: semente || 3, estado, conhecidos }); const C = W.caca, novos = []; for (let i = 0; i < sopas; i++) { novos.push(...C.passo()); if (i % 4 === 3) yield { sopas: C.sopas }; } const revistos = [...C.revistos]; C.revistos.clear(); return { novos, revistos, sopas: C.sopas, sopasAoTodo: C.sopas + C.sopasAntes, estado: C.exportar(), exploradoras: C.expl.map(e => ({ regra: e.regra, pontos: e.pontos, sopas: e.sopas, explosoes: e.explosoes, achou: e.achou, pai: e.pai })) }; },
    cacaNova() { W.caca = null; return true; },
    limpo({ livro, textos }) { return passarALimpo(livro, textos); },
    harry({ N, medo }) { const t = performance.now(), l = lacoDoHarry(N, { medo }), m1 = performance.now() - t, t2 = performance.now(), f = fatorar(N); return { ...l, ms: m1, rho: { ...f, ms: performance.now() - t2 } }; },
    *sat({ n, m, dimacs, semente = 1 }) { const P = dimacs ? lerDIMACS(dimacs) : gerarSAT(n, m, sorteio(semente)); const r = yield* corridaSAT(P, { semente }); for (const k in r) delete r[k].resposta; return { n: P.n, m: P.cl.length, ...r }; },
    *cores({ n, m, k = 3, semente = 1 }) { const G = gerarGrafo(n, m, k, sorteio(semente)), P = grafoParaSAT(G), r = yield* corridaSAT(P, { semente }), c = r.muda.ok ? coresDe(G, r.muda.resposta) : null; for (const x in r) delete r[x].resposta; return { G, cores: c, confere: c ? confereCores(G, c) : false, ...r }; },
    *prever({ serie, h, m, k, ciclo }) { return yield* avaliar(serie, { h, m, k, ciclo }); },
    /** A dúvida: percorre a série apostando no que falta e examina o que sobrou. velho: o jeito de antes de o passado crescer, para conferir a promessa nas mesmas previsões. */
    *duvidar({ serie, cols, h, m, k, ciclo, credito, velho }) {
        const op = { h, ciclo, cols }, passo = function* (g, fase) { let r; while (!(r = g.next()).done) yield { ...r.value, fase }; return r.value; }, r = yield* passo(duvidar(serie, { ...op, m, k, credito }), 'apostando'), exame = yield* passo(examinar(serie, r, op), 'examinando');
        return { ...r, exame, velhoAgora: velho ? (yield* passo(examinar(serie, { jeito: velho.jeito, t0: velho.t0, desde: velho.desde + serie.length - velho.tamanho }, op), 'conferindo')).passado.um : null };
    },
    *bancada() { return yield* bancada(); },
    futuro(a) { const t = performance.now(), r = futuro(a); return { ...r, ms: performance.now() - t }; },
    conferir({ resposta, s }) { const t = performance.now(), r = conferirFuturo(resposta, s); return { ...r, ms: performance.now() - t }; },
    config({ teto }) { if (teto > 0) Bloco.teto = teto; return { teto: Bloco.teto }; },
    estadoInicial({ semente }) { const a = linhas64(sorteio(semente)); return b64(new Uint8Array(a.buffer)); }
};
onmessage = async e => {
    const { id, tipo, args } = e.data;
    if (tipo === 'parar') { W.parar.add(args.alvo); return; }
    try {
        const f = tarefas[tipo]; if (!f) throw new Error('tarefa desconhecida: ' + tipo);
        const r = f(args || {});
        if (r && typeof r.next === 'function') {
            let fim, ult = 0; const transf = [];
            for (;;) { const t0 = performance.now(); let s; do { s = r.next(); } while (!s.done && performance.now() - t0 < 40); if (s.done) { fim = s.value; break; } if (performance.now() - ult > 250) { ult = performance.now(); postMessage({ id, progresso: s.value }); } await new Promise(ok => setTimeout(ok, 0)); if (W.parar.has(id)) { W.parar.delete(id); fim = { parado: true, parcial: s.value }; break; } }
            postMessage({ id, fim });
        } else postMessage({ id, fim: r }, r && r.quadros ? r.quadros : []);
    } catch (err) { postMessage({ id, erro: String(err && err.message || err), estouro: err && err.name === 'Estouro', semMemoria: !!err && (err.name === 'SemMemoria' || (err instanceof RangeError && /alloc|memory|length/i.test(err.message))) }); }
};
