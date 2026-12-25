// ============================================================================
// S.I.O.N.A. · o módulo do hub · js/modules/OMEGA/siona.js (com siona_nucleo.js NA MESMA PASTA) · v1.0.2 [2026-12-25]
//
// O que faz:
//   • batiza as criaturas (a filha herda a última sílaba da mãe) e as leis provadas; as juízas da T.H.E.M.I.S. votam em qual lei responde por
//     cada assunto (rede.verdade, fisica.verdade…); nome que ninguém chama esmaece e some. Tudo com motivo escrito.
//   • algumas criaturas SUGEREM bloquear sites que chamam feito relógio ou só falham, com o motivo medido. Nada vale sem o seu "aprovar". Só com o
//     computador ligado: o que esta página chama é fonte do próprio hub (NOAA, Wikipédia, NASA…), entra na lista "da casa" e nunca é sugerido (1.0.2).
//   • lei que é verdadeira em qualquer mundo ("E > 0", "9 > 0") não ganha nome nem cadeira: cada lei é testada também em mundos misturados (1.0.2).
//   • com a senha, junta este mundo ao que está guardado (cifrado) no servidor e publica a cada ~10 min.
//
// Quem pode o quê: nível 0 na T.H.E.M.I.S. → chama o nome da mãe · nível 1 → testa leis e pode sugerir · nível 2+ no assunto → vota na cadeira.
//   Nenhuma criatura vê a senha, muda um LUGAR ou alcança a internet normal. Não mexe em energia, reprodução nem recompensa.
//
// Custo: roda no laço do hub, no máximo uma tarefa curta a cada 2 s; a cara (sondaPura, 1 contexto) fica em 1 criatura × ≤ 2 leis a cada 10 s.
// Não atrapalha o hub: a sonda roda com o caderno de "sentidos sem fonte" e a tipagem do E.R.G.O. guardados à parte, e a N.A.V.A.L.H.A. é só consultada (1.0.1).
// Memória: ≤ 96 nomes de criatura + 48 leis + 80 leis refutadas. Sem entrar, os nomes vivem só na memória da página.
// Instala window.siona sozinho. Botão no Painel Avançado do Administrador. Ablação: window.sionaOff = true (para de observar, votar e sugerir).
// ============================================================================
import { VERSAO, ZONA, Colonia, Conselho, abrirMundo, falar, lerSlot, selar, ancorar, ancoraConfere, figurino, hashPorta, hashBloqueio, novaAncora, dominioDe, fatos, b64 } from './siona_nucleo.js';

(() => {
    if (typeof window === 'undefined' || window.siona) return;
    const MODULO = '1.0.2', CASA = 'siona.caio-marciahelena.workers.dev', PUBLICA_MS = 600e3, CEGA_MS = 600e3, CELULAR = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    const LS = { get: k => { try { return localStorage.getItem('siona.' + k); } catch (_) { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem('siona.' + k) : localStorage.setItem('siona.' + k, v); } catch (_) {} } };
    const col = new Colonia(), cons = new Conselho(), idChave = new Map(), votos = new Map(), ref = new Map();
    let mundo = null, versao = 0, confirmado = false, lido = null, pc = CELULAR ? 'dormindo' : 'procurando', sinaisPC = [], vRastro = 0, visitas = [], recado = '', vestido = '', timer = null, ocupado = false, ultimoTick = -1, giro = 0, vezSugere = 0, ultPasso = 0;
    const conta = { passos: 0, msSoma: 0, msMax: 0, entrarMs: 0, seloPasso: 0, testes: 0, misturados: 0, cegas: 0, votos: 0, eleicoes: 0, leis: 0, vazias: 0, sugestoes: 0, publicou: 0, erros: 0, ultimoErro: '' };
    const erro = e => { conta.erros++; conta.ultimoErro = String((e && e.message) || e).slice(0, 140); };
    for (const [n, u] of [['relay', 'wss://koinonia.caio-marciahelena.workers.dev/pytronicos'], ['parazeta', 'https://parazeta-gateway.caio-marciahelena.workers.dev/'], ['platonia', 'https://talshiyar.github.io/koinonia/platonia/'], ['demo', 'https://talshiyar.github.io/koinonia/demo.html']]) col.lugar(n, u, true, Date.UTC(2026, 11, 24));

    // ------------------------------------------------------------------ o que as criaturas fazem
    const T = () => window.themis, vivas = () => { const m = window.world?.allEntities; return m && typeof m.values === 'function' ? [...m.values()].filter(e => e && e.health > 0) : []; };
    const chaveDe = e => (typeof e.linhagem === 'string' ? e.linhagem : 's') + '#' + e.id, nivel = (e, d) => { try { return T()?.nivel?.(e.id, d) ?? 0; } catch (_) { return 0; } }, provada = e => { try { return T() ? !T().calibrando(e.id) : false; } catch (_) { return false; } };
    // Da casa: todo endereço que esta página chama. Fica guardado (só o nome do site) para valer também antes da primeira chamada da próxima sessão.
    const casa = new Set((() => { try { const v = JSON.parse(LS.get('dacasa') || '[]'); return Array.isArray(v) ? v.filter(h => typeof h === 'string').slice(0, 128) : []; } catch (_) { return []; } })());
    const daCasa = h => casa.has(h) || [...casa].some(c => c.endsWith('.' + h));                   // bloquear wikipedia.org também derruba en.wikipedia.org
    const texto = k => { const D = window.fullSymbolDictionary; return k.map(x => (D && typeof D[x] === 'string' ? D[x] : x)).join(' ').slice(0, 160); };
    function olhar(t) {
        const visto = new Set(); for (const e of vivas()) idChave.set(e.id, chaveDe(e));
        for (const e of vivas()) { const k = chaveDe(e); visto.add(k); let esp = ''; try { esp = T()?.especialidade?.(e.id)?.dominio || ''; } catch (_) {} col.viu(k, { mae: Number.isFinite(e.parentId) ? idChave.get(e.parentId) : null, g: Number.isFinite(e.generation) ? e.generation : 1, e: (e.energy || 0) / (e.maxEnergy || 100), esp }, t); }
        for (const [k, c] of col.porChave) if (c.viva && !visto.has(k)) col.morreu(k, t);
        if (idChave.size > 600) { for (const [i, k] of idChave) if (!col.porChave.has(k)) idChave.delete(i); }
    }
    // LEI VAZIA: a mesma régua da N.A.V.A.L.H.A. (verdadeira em 80% ou mais dos mundos sorteados não diz nada), com mundos MISTURADOS: cada sentido vem de
    // uma criatura e de um momento diferentes. "E > 0" continua verdadeira na mistura; T × T = A × A × A deixa de ser, porque nela T e A não se conhecem.
    const MISTURAS = 16, PROVA_MIN = 32, VAZIA = 0.8, sentidos = new Map(), vazias = new Set(); let volta = null;
    const simbolo = k => { const D = window.fullSymbolDictionary; return D && typeof D[k] === 'string' ? D[k] : k; }, ehSentido = k => k.includes('_') && !/^(num|const|op|rel|func|paren)_/.test(k);
    const obvia = k => !k.some(ehSentido) && !(k.includes('rel_eq') && k.some(x => x.startsWith('op_')));   // só números: "9 > 0" não diz nada; "3 + 4 = 7" é uma conta
    function larga(v, l) {
        if (!vazias.has(l)) { conta.vazias++; vazias.add(l); if (vazias.size > 200) vazias.delete(vazias.values().next().value); } if (!v) return;
        col.V.delete(v.n); for (const m of votos.values()) for (const [q, x] of m) if (x.lei === v.n) m.delete(q); if (v.c) urna(v.d, Date.now());   // a cadeira não fica vazia até a próxima eleição
    }
    // O servidor guarda só o texto da lei. Para testá-la de novo, as chaves são refeitas pelos símbolos; só valem se derem o mesmo texto.
    function refazer(l) { const D = window.fullSymbolDictionary; if (!D) return null; const q = Object.keys(D).length; if (!volta || volta.q !== q) { volta = { q, m: new Map() }; for (const k in D) if (typeof D[k] === 'string' && !volta.m.has(D[k])) volta.m.set(D[k], k); } const k = l.split(' ').map(x => volta.m.get(x) ?? x); return texto(k) === l ? k : null; }
    // Um passeio por vez, a criatura empresta o que está sentindo: até 24 momentos de cada sentido que aparece em alguma lei da cidade.
    function aprender(e) {
        const c = typeof e.buildEvaluationContext === 'function' ? e.buildEvaluationContext() : null; if (!c) return; const nomes = new Set(); for (const v of col.V.values()) for (const k of v.chaves || []) if (ehSentido(k)) nomes.add(simbolo(k));
        for (const n of nomes) { const v = c[n]; if (typeof v !== 'number' && typeof v !== 'boolean') continue; let a = sentidos.get(n); if (!a) sentidos.set(n, a = []); a.push(v); if (a.length > 24) a.shift(); } for (const n of sentidos.keys()) if (!nomes.has(n)) sentidos.delete(n);
    }
    const pouco = a => !a || a.length < 8 || (a.length < 24 && new Set(a).size < 3);                    // sentido que ainda não variou: pode ser parado ou só lento; espera os 24 momentos
    function misturar(chaves) { const n = [...new Set(chaves.filter(ehSentido).map(simbolo))]; if (!n.length || n.some(x => pouco(sentidos.get(x)))) return []; return Array.from({ length: MISTURAS }, () => { const o = {}; for (const x of n) { const a = sentidos.get(x); o[x] = a[Math.floor(Math.random() * a.length)]; } return o; }); }
    const diz = v => v.nu ? 1 - v.vu / v.nu : 0.5, nota = v => (v.nt ? v.ok / v.nt : 0) * diz(v);        // quanto a lei acerta × quanto ela proíbe

    // As leis já provadas moram em window.provenAssertionsOrdered (chave na ordem certa). Só interessam as que mudaram desde a última passada.
    function leis(t) {
        const M = window.provenAssertionsOrdered, P = window.provenAssertions; if (!M || typeof M.forEach !== 'function') return; if ((window.frameCount | 0) < ultimoTick) ultimoTick = -1;                          // a simulação recomeçou
        const novas = []; for (const x of M) if (x[1].timestamp > ultimoTick) novas.push(x); novas.sort((a, b) => a[1].timestamp - b[1].timestamp);
        for (const [ok, r] of novas.slice(-48).slice(0, 24)) {                                      // fila grande (save com milhares de leis): só as 48 mais novas, que é o que a cidade comporta
            ultimoTick = Math.max(ultimoTick, r.timestamp); const k = ok.split('|'), tr = P?.get?.([...k].sort().join('|')), h = tr?.globalHits || 0, x = tr?.globalMisses || 0, d = dominioDe(k), l = texto(k);
            if (r.result !== true || x >= Math.max(1, h)) { ref.set(l, { d, l }); if (ref.size > 80) ref.delete(ref.keys().next().value); continue; }
            if (vazias.has(l)) continue; let oca = obvia(k); try { oca = oca || !!window.navalha?.vazia?.(k); } catch (_) {}   // sem passar a criatura: com ela, a navalha MEDIRIA a frase nova e mudaria as próprias contas
            if (oca) { larga(null, l); continue; }
            ref.delete(l); const c = col.porChave.get(idChave.get(r.entityId)), antes = col.V.size; col.lei(l, d, c ? c.p : 'desconhecida', Math.max(1, h), t, k); if (col.V.size > antes) conta.leis++;
        }
    }
    // A sondaPura do hub não é pura quando falta um sentido no contexto dela: anota-o em __semFonte (com 3 anotações o gerador cala esse sentido) e
    // revoga o tipo dele no E.R.G.O. Aqui os dois ficam guardados enquanto a sonda roda. O primeiro mundo é o real; os outros, misturados.
    // Devolve { r: true | false | null (a sonda não alcança a lei), n, v: em quantos mundos misturados ela respondeu e foi verdadeira }.
    function sondar(e, chaves) {
        const S = window.__semFonte, g = window.ergoTypeProbe;
        try {
            window.__semFonte = new Map(); window.ergoTypeProbe = undefined; const x = e.sondaPura(chaves, [{}, ...misturar(chaves)]) || [], r = x[0], u = x.slice(1).filter(q => q !== null && q !== undefined); return { r: r === null || r === undefined ? null : r !== 0, n: u.length, v: u.filter(q => q !== 0).length };
        } finally { window.__semFonte = S || new Map(); window.ergoTypeProbe = g; }
    }
    // Uma criatura por vez vai à cidade: chama a mãe, testa até 2 leis de um assunto na própria pele (sondaPura) e, se for juíza ali, deixa o voto. Cada uma tem o seu rodízio de assuntos.
    function passear(t) {
        const V = vivas(); if (!V.length) return; const e = V[giro++ % V.length], c = col.porChave.get(chaveDe(e)); if (!c) return;
        const mae = c.n.split('.').slice(1).join('.'); if (mae) col.usar(mae + '.criatura', 0.3, t);
        for (const v of [...col.V.values()]) if (!v.chaves && !v.cru) { const k = refazer(v.l); if (k && (obvia(k) || vazias.has(v.l))) larga(v, v.l); else if (k) v.chaves = k; else v.cru = 1; }   // leis que vieram do servidor
        try { aprender(e); } catch (x) { erro(x); }
        if (T() && !provada(e)) return; const livre = v => v.chaves && !(v.cega > t), ass = [...new Set([...col.V.values()].filter(livre).map(v => v.d))]; if (!ass.length || typeof e.sondaPura !== 'function') return;
        const d = ass[(c.vez = (c.vez | 0) + 1) % ass.length], cand = [...col.V.values()].filter(v => v.d === d && livre(v)).sort((a, b) => b.c - a.c || a.nt - b.nt).slice(0, 2); let melhor = null;
        for (const v of cand) {
            const { r, n, v: ver } = sondar(e, v.chaves); if (r === null) { v.cega = t + CEGA_MS; conta.cegas++; continue; } col.testou(v.n, r); conta.testes++; if (n) { v.nu = (v.nu || 0) + n; v.vu = (v.vu || 0) + ver; conta.misturados += n; }
            if (v.nu >= PROVA_MIN && v.vu / v.nu >= VAZIA) { larga(v, v.l); continue; } col.usar(v.n + '.verdade', 0.1, t); if (r && (!melhor || nota(v) > nota(melhor))) melhor = v;
        }
        if (melhor && nivel(e, d) >= 2) { const p = T().peso(e.id, d, true); if (p > 0) { if (!votos.has(d)) votos.set(d, new Map()); votos.get(d).set(c.p, { quem: c.p, lei: melhor.n, peso: p }); conta.votos++; } }
    }
    // Só senta lei testada pelo menos 4 vezes e certa em 60% ou mais: sem nenhuma assim no assunto, a cadeira fica vazia.
    const serve = v => v.nt >= 4 && v.ok / v.nt >= 0.6;
    function urna(d, t) { const L = [...col.V.values()].filter(v => v.d === d); if (L.some(serve)) { col.eleger(d, [...(votos.get(d)?.values() || [])].filter(x => { const v = col.V.get(x.lei); return v && serve(v); }), t); conta.eleicoes++; } for (const v of L) if (v.c && !serve(v)) { v.c = 0; v.por = 'sem cadeira: verdadeira em ' + v.ok + ' de ' + v.nt + ' testes'; } }
    function eleger(t) { for (const d of new Set([...col.V.values()].map(v => v.d))) urna(d, t); votos.clear(); col.esmaecer(t); }
    function sugerir(t) {
        for (const h of cons.pend.keys()) if (daCasa(h)) cons.pend.delete(h);
        if (!sinaisPC.length) return; const V = vivas().filter(e => !T() || provada(e)); if (!V.length) return; const e = V[vezSugere++ % V.length], k = chaveDe(e), c = col.porChave.get(k); if (!c) return;
        const s = cons.ouvir(c.p, k, cons.olharDe(k, Number.isFinite(e.parentId) ? idChave.get(e.parentId) : null), sinaisPC.filter(x => !daCasa(x.h)), col, t); if (s) { s.id = e.id; conta.sugestoes++; pinta(); }
    }
    const AGENDA = [[olhar, 10e3, 0], [leis, 20e3, 0], [passear, 10e3, 0], [sugerir, 30e3, 0], [eleger, 300e3, Date.now()]];
    function passo() {                                                                          // chamado a cada tique; quase sempre só compara dois números
        const t = Date.now(); if (t - ultPasso < 2000 || window.sionaOff === true) return; const a = AGENDA.find(x => t - x[2] >= x[1]); if (!a) return; ultPasso = a[2] = t;
        const p = performance.now(); try { a[0](t); } catch (e) { erro(e); } const ms = performance.now() - p; conta.passos++; conta.msSoma += ms; conta.msMax = Math.max(conta.msMax, ms);
    }
    try { new PerformanceObserver(L => { for (const x of L.getEntries()) try { const u = new URL(x.name); if (/^http/.test(u.protocol) && u.host !== location.host && !casa.has(u.hostname) && casa.size < 128) { casa.add(u.hostname); LS.set('dacasa', JSON.stringify([...casa])); } } catch (_) {} }).observe({ type: 'resource', buffered: true }); } catch (_) {}

    // ------------------------------------------------------------------ guardar a chave neste aparelho (só se você marcar): não exportável, 24 h
    const banco = () => new Promise((ok, no) => { const r = indexedDB.open('siona', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
    const guarda = async (op, v) => { const db = await banco(); try { return await new Promise((ok, no) => { const s = db.transaction('k', op === 'get' ? 'readonly' : 'readwrite').objectStore('k'), r = op === 'get' ? s.get('m') : op === 'put' ? s.put(v, 'm') : s.delete('m'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); } finally { db.close(); } };

    // ------------------------------------------------------------------ LINK START
    async function entrar(senha, casa = LS.get('casa') || CASA, lembrar = false) {
        recado = 'abrindo… (a demora é proposital: é o que atrapalha quem tenta adivinhar)'; pinta(); const t0 = performance.now(); mundo = await abrirMundo(senha, casa); LS.set('casa', mundo.casa); confirmado = false; versao = 0; lido = null; mundo.lembrar = lembrar; await ler(); conta.entrarMs = Math.round(performance.now() - t0); pinta(); return mundo.selo;
    }
    async function ler() {
        try {
            const r = await lerSlot(mundo, 'mapa', versao); if (r.vazio) { lido = null; versao = 0; recado = 'servidor pronto e vazio: confirme o selo para publicar o primeiro mapa'; }
            else if (r.obj) { const a = LS.get('ancora'); if (a && !await ancoraConfere(r.obj, a, mundo.id, r.versao)) { recado = '⚠ a âncora não confere: este mapa não foi escrito por um aparelho seu. Nada foi importado.'; lido = null; confirmado = false; return false; } if (+(LS.get('v.' + mundo.id.slice(0, 6)) || 0) > r.versao) { recado = '⚠ o servidor devolveu um mapa mais velho do que o último que você viu. Nada foi importado. (Recriou o servidor do zero? Então é esperado: toque sair e entre de novo.)'; ui.velho = true; return false; } lido = r.obj; versao = r.versao; recado = `mapa ${versao} aberto`; }
            return true;
        } catch (e) { erro(e); recado = e.message === 'sem-dono' ? 'o servidor ainda não tem dono: faça a fundação (abaixo)' : e.message === 'relogio' ? 'o relógio deste aparelho está errado em mais de 10 min: acerte e tente de novo' : 'sem resposta do servidor: ' + e.message; return false; } finally { pinta(); }
    }
    // Relê antes de importar: na troca de senha, o que foi lido ao entrar ainda era um espelho (o servidor só depois conheceu o dono novo).
    async function confirmar(acabouDeLer = false) { if (!mundo) return; if (!acabouDeLer) { versao = 0; lido = null; if (!await ler()) return; } confirmado = true; conta.seloPasso = conta.passos; if (lido) col.importar(lido, Date.now()); if (mundo.lembrar) await guarda('put', { mundo, ate: Date.now() + 86400e3 }).catch(erro); await publicar(); clearInterval(timer); timer = setInterval(publicar, PUBLICA_MS + Math.random() * 30e3); }
    async function publicar() {
        if (!mundo || !confirmado || ocupado) return false; ocupado = true;
        try {
            for (let i = 0; i < 3; i++) {
                const t = Date.now(); col.esmaecer(t); const m = col.exportar(t); let env = null; await ancorar(m, LS.get('ancora'), mundo.id, versao + 1);
                while (!env) try { env = await selar(mundo.pubC, mundo.id, 'mapa', versao + 1, m); } catch (e) { if (!(e instanceof RangeError) || m.criaturas.length + m.verdades.length < 8) throw e; m.criaturas.length = Math.floor(m.criaturas.length * 0.8); m.verdades.length = Math.floor(m.verdades.length * 0.8); await ancorar(m, LS.get('ancora'), mundo.id, versao + 1); }
                const r = await falar(mundo, 'gravar', { slot: 'mapa', base: versao, dados: b64(env) }); if (r.conflito) { versao = 0; if (!await ler()) return false; if (lido) col.importar(lido, Date.now()); else versao = r.versao; continue; }
                versao = r.versao; LS.set('v.' + mundo.id.slice(0, 6), versao); conta.publicou++; await vestir(m, t); await colher(t); recado = `publicado às ${new Date(t).toLocaleTimeString('pt-BR')} (mapa ${versao})`; return true;
            }
            return false;
        } catch (e) { erro(e); recado = 'não publiquei: ' + e.message + ' (tento de novo em 10 min)'; return false; } finally { ocupado = false; pinta(); }
    }
    async function vestir(m, t) { const h = await hashPorta(mundo.porta), bloq = await Promise.all(m.bloqueios.filter(b => !b.x).map(b => hashBloqueio(h, b.h))), fig = figurino(m, [...ref.values()], t), a = JSON.stringify([h, bloq, Math.floor(t / 3600e3)]); if (a !== vestido) { await falar(mundo, 'vestir', { porta: h, bloq, fig }); vestido = a; } }
    async function colher(t) {                                                                  // o que o computador consultou e quem andou pelo espelho
        const r = await lerSlot(mundo, 'rastro', vRastro); if (r.obj) { if (vRastro) for (const [n, q] of Object.entries(r.obj.usos || {})) for (let i = 0; i < Math.min(5, q); i++) col.usar(n, 1, t); vRastro = r.versao; sinaisPC = (r.obj.sinais || []).slice(0, 40); }
        const a = await lerSlot(mundo, 'avisos'); visitas = a.obj?.visitas || []; const soma = visitas.reduce((s, v) => s + v.n, 0), antes = +(LS.get('visitas') || 0);
        if (soma > antes) { try { window.addGlobalLog?.('SIONA', `Alguém entrou no mundo-espelho (${soma - antes} vez(es)). Se foi você digitando errado, ignore.`); if (typeof Notification !== 'undefined' && Notification.permission === 'granted') new Notification('S.I.O.N.A.', { body: 'Alguém entrou no mundo-espelho.', tag: 'siona' }); } catch (_) {} } LS.set('visitas', soma);
    }
    async function sair() { clearInterval(timer); if (mundo && ui.velho) LS.set('v.' + mundo.id.slice(0, 6), null); ui.velho = false; mundo = lido = null; confirmado = false; versao = vRastro = 0; visitas = []; vestido = ''; recado = 'saiu. Os nomes continuam vivos só nesta página.'; await guarda('delete').catch(() => {}); pinta(); }
    async function decidir(h, sim) { const s = cons.decidir(h, sim, col, Date.now()); if (!s) return; try { if (window.world?.allEntities?.has?.(s.id)) T()?.registrar?.(s.id, 'externo', sim, 1); } catch (_) {} pinta(); if (sim) await publicar(); }
    async function procurarPC() { if (CELULAR) return; try { const r = await fetch('http://127.0.0.1:5380/saude', { signal: AbortSignal.timeout(1500) }); pc = (await r.json()).siona ? 'acordado' : 'ausente'; } catch (_) { pc = 'ausente'; } }

    // ------------------------------------------------------------------ painel (só textContent: nada que venha do mapa vira código)
    const ui = {}, el = (tag, css, txt, clique) => { const x = document.createElement(tag); if (css) x.style.cssText = css; if (txt !== undefined) x.textContent = txt; if (clique) { x.type = 'button'; x.onclick = clique; } return x; };
    const BT = 'background:#171204;border:1px solid #d9a441;color:#ffd88a;padding:7px 11px;margin:3px 6px 3px 0;border-radius:4px;font:600 13px system-ui;cursor:pointer;', IN = 'width:100%;box-sizing:border-box;background:#0c0a05;border:1px solid #6b5526;color:#ffe9bd;padding:8px;margin:3px 0;border-radius:4px;font:14px system-ui;', LI = 'padding:6px 0;border-bottom:1px solid #2c2412;line-height:1.4;overflow-wrap:anywhere;', H3 = 'margin:16px 0 4px;font:700 14px system-ui;color:#d9a441;';
    function abrirPainel() {
        if (ui.cx) { ui.cx.style.display = 'block'; crescer(); return pinta(); }
        const cx = ui.cx = el('div', 'position:fixed;inset:0;z-index:100000;background:#0b0904;color:#f1e3c4;overflow:auto;font:14px system-ui;'), d = el('div', 'max-width:640px;margin:0 auto;padding:12px 14px 60px;'); cx.id = 'sionaPainel'; ui.d = d; cx.append(d); document.body.append(cx); crescer(); window.addEventListener('resize', crescer); pinta();
    }
    const proibe = n => { const v = col.V.get(n); return v && v.nu >= PROVA_MIN ? ` · falsa em ${Math.round(100 * diz(v))}% dos mundos misturados` : ''; };
    const fechar = () => { if (ui.cx) ui.cx.style.display = 'none'; };
    // O hub usa viewport de 1000 px: num celular de 360 px, letra de 14 vira 5. O painel cresce na mesma proporção.
    const crescer = () => { const z = Math.max(1, Math.min(3, document.documentElement.clientWidth / (window.screen?.width || document.documentElement.clientWidth))); ui.d.style.zoom = z > 1.15 ? z.toFixed(2) : ''; };
    async function copiar(txt, b) { let ok = false; try { await navigator.clipboard.writeText(txt); ok = true; } catch (_) { try { const a = el('textarea', 'position:fixed;opacity:0;'); a.value = txt; ui.cx.append(a); a.select(); ok = document.execCommand('copy'); a.remove(); } catch (_) {} } b.textContent = ok ? 'copiado' : 'segure o texto e copie'; }
    // Segredo só aparece com um toque e some em 20 s: assim uma foto da tela não leva a chave junto. "copiar" funciona sem mostrar.
    const linhaCopia = (rotulo, txt) => { const x = el('div', LI, rotulo), v = el('div', 'user-select:all;-webkit-user-select:all;color:#ffe9bd;font:13px monospace;margin:3px 0;', '••••••••••'), b = el('button', BT + 'padding:3px 10px;', 'copiar', () => copiar(txt, b)), m = el('button', BT + 'padding:3px 10px;', 'mostrar', () => { v.textContent = txt; setTimeout(() => { v.textContent = '••••••••••'; }, 20e3); }); x.append(v, b, m); return x; };
    function pinta() {
        if (!ui.cx || ui.cx.style.display === 'none') return; const foco = ui.d.contains(document.activeElement) && /INPUT/.test(document.activeElement.tagName); if (foco) return; const d = ui.d, t = Date.now(); d.replaceChildren();
        const topo = el('div', 'display:flex;justify-content:space-between;align-items:center;'); topo.append(el('b', 'font-size:17px;color:#ffd88a;', 'S.I.O.N.A.'), el('button', BT, 'fechar', fechar)); d.append(topo);
        if (recado) d.append(el('div', 'padding:7px 9px;margin:8px 0;background:#1a1508;border-left:3px solid #d9a441;', recado));
        if (!mundo) porta(d); else {
            d.append(el('div', 'font-size:34px;text-align:center;margin:10px 0 2px;letter-spacing:6px;', mundo.selo));
            if (!confirmado) { d.append(el('div', 'text-align:center;margin-bottom:8px;', 'Este é o selo da senha que você digitou. É o seu? Na primeira vez, anote-o no papel.')); const l = el('div', 'text-align:center;'); l.append(el('button', BT, 'É o meu selo: publicar', () => confirmar()), el('button', BT, 'Não é: sair', () => sair())); d.append(l); }
            else { const l = el('div', 'text-align:center;'); l.append(el('button', BT, 'publicar agora', () => publicar()), el('button', BT, 'sair', () => sair())); d.append(l); }
            const f = el('details'), s = el('summary', 'cursor:pointer;margin-top:8px;', 'Fundação, Chrome e âncora'); f.open = !!ui.aberto; f.ontoggle = () => { ui.aberto = f.open; };
            f.append(s, linhaCopia('SIONA_DONO (cole como Secret na Cloudflare):', mundo.id), versao > 0 ? el('div', LI, 'SIONA_SEMENTE: já está na Cloudflare. Não troque: o seu mundo não se perderia, mas os mundos falsos mudariam de cara, e quem já entrou num deles perceberia.') : ui.semente ? linhaCopia('SIONA_SEMENTE (cole como Secret; só na fundação, uma vez):', ui.semente) : el('button', BT, 'sortear SIONA_SEMENTE (só na fundação)', () => { ui.semente = b64(crypto.getRandomValues(new Uint8Array(33))); pinta(); }), linhaCopia('DNS para o Chrome (vale como senha, não publique):', 'https://' + mundo.casa + '/p/' + mundo.porta + '/dns-query'));
            const an = el('input', IN); an.placeholder = 'âncora (opcional; igual em todos os seus aparelhos)'; an.value = LS.get('ancora') || ''; f.append(an, el('button', BT, 'guardar âncora', () => { LS.set('ancora', an.value.trim() || null); recado = an.value.trim() ? 'âncora guardada neste aparelho: publique uma vez a partir dele, e só depois ligue-a nos outros' : 'âncora desligada'; an.blur(); pinta(); }), el('button', BT, 'sortear uma', () => { an.value = novaAncora(); })); d.append(f);
        }
        const m = mundo && !confirmado && lido ? lido : col.exportar(t), alvo = { ...m };
        d.append(el('div', H3, 'Perguntar um nome')); const q = el('input', IN); q.placeholder = 'platonia.lugar · rede.verdade · nome.criatura'; const res = el('div'); q.onkeydown = e => { if (e.key === 'Enter') consultar(q.value, alvo, res); }; d.append(q, el('button', BT, 'perguntar', () => consultar(q.value, alvo, res)), res);
        if (cons.pend.size && (confirmado || !mundo)) { d.append(el('div', H3, `As criaturas sugerem (${cons.pend.size})`)); for (const s of cons.pend.values()) { const l = el('div', LI, `${s.quem} quer bloquear ${s.h}. Motivo: ${s.por}.`), b = el('div'); b.append(el('button', BT, 'aprovar', () => decidir(s.h, true)), el('button', BT, 'recusar', () => decidir(s.h, false))); l.append(b); d.append(l); } }
        if (visitas.length) { d.append(el('div', H3, 'Quem entrou no mundo-espelho')); for (const v of visitas.slice(-6).reverse()) d.append(el('div', LI, `mundo ${v.q} · ${v.n}× · ${v.pais || 'país desconhecido'} · última ${new Date(v.ult).toLocaleString('pt-BR')}`)); }
        const lista = (tit, v, f, n = 12) => { d.append(el('div', H3, `${tit} (${v.length})`)); for (const x of v.slice(0, n)) d.append(f(x)); if (v.length > n) d.append(el('div', 'opacity:.7;', `e mais ${v.length - n}`)); if (!v.length) d.append(el('div', 'opacity:.7;', 'ainda nenhum')); };
        lista('Lugares', m.lugares.filter(l => !l.x), l => { const x = el('div', LI, `${l.n}.lugar → ${l.u}${l.p ? '' : ' (privado)'}`); if (confirmado || !mundo) x.append(el('button', BT + 'padding:2px 8px;margin-left:8px;', 'tirar', () => { col.lugar(l.n, '', false, Date.now()); pinta(); if (confirmado) publicar(); })); return x; });
        const nn = el('input', IN), nu = el('input', IN), pb = el('input'), lb = el('label', 'display:block;margin:4px 0;'); nn.placeholder = 'nome (ex.: notebook)'; nu.placeholder = 'endereço (ex.: http://192.168.0.12:7700/)'; pb.type = 'checkbox'; lb.append(pb, ' este endereço já é público (pode aparecer no mundo-espelho)');
        const ad = el('details'); ad.append(el('summary', 'cursor:pointer;margin:6px 0;', 'novo lugar'), nn, nu, lb, el('button', BT, 'guardar', () => { try { col.lugar(nn.value.trim().toLowerCase(), nu.value.trim(), pb.checked, Date.now()); recado = 'lugar guardado'; if (confirmado) publicar(); } catch (e) { recado = e.message; } document.activeElement?.blur?.(); pinta(); })); if (confirmado || !mundo) d.append(ad);
        lista('Verdades', m.verdades, v => el('div', LI, `${v.c ? '♛ ' + v.d + '.verdade = ' : ''}${v.n}: ${v.l} · por ${v.a} · ${v.por}${proibe(v.n)}`));
        lista('Criaturas', m.criaturas, c => el('div', LI, `${c.viva ? '●' : '○'} ${c.n} · ${c.viva ? 'energia ' + c.e + '%' : 'lembrada'}${c.esp ? ' · sabe de ' + c.esp : ''} · ${c.por}`));
        const bl = m.bloqueios.filter(b => !b.x); lista('Bloqueios aprovados', bl, b => { const x = el('div', LI, `${daCasa(b.h) ? '⚠ o hub usa este site: libere · ' : ''}${b.h} · ${b.a}: ${b.por}`); if (confirmado || !mundo) x.append(el('button', BT + 'padding:2px 8px;margin-left:8px;', 'liberar', () => { col.bloquear(b.h, b.a, b.por, Date.now(), false); pinta(); if (confirmado) publicar(); })); return x; });
        d.append(el('div', H3, 'Por dentro'), el('div', 'opacity:.75;line-height:1.5;overflow-wrap:anywhere;', `versão ${MODULO} · erros ${conta.erros}${conta.ultimoErro ? ' (' + conta.ultimoErro + ')' : ''} · publicações ${conta.publicou} · selo em ${(conta.entrarMs / 1000).toFixed(1)} s · computador: ${pc}${pc === 'dormindo' ? ' (sem ele não há o que vigiar: o celular não mostra os sites dos outros aplicativos)' : ''} · passos ${conta.passos} (média ${(conta.msSoma / Math.max(1, conta.passos)).toFixed(1)} ms, o mais lento ${conta.msMax.toFixed(1)} ms) · leis batizadas ${conta.leis}, vazias recusadas ${conta.vazias} · testes ${conta.testes} (e ${conta.misturados} em mundos misturados), fora do alcance ${conta.cegas} · votos ${conta.votos} · sugestões ${conta.sugestoes}`));
    }
    function porta(d) {
        const s = el('input', IN), c = el('input', IN), k = el('input'), l = el('label', 'display:block;margin:6px 0;'); s.type = 'password'; s.placeholder = 'senha'; s.autocomplete = 'off'; c.value = LS.get('casa') || CASA; c.placeholder = 'endereço do servidor'; k.type = 'checkbox'; l.append(k, ' lembrar neste aparelho por 24 h');
        const vai = async () => { const v = s.value; s.value = ''; s.blur(); c.blur(); if (!v) return; b.disabled = true; await entrar(v, c.value, k.checked).catch(e => { erro(e); mundo = null; recado = e.message; pinta(); }); }, b = el('button', BT + 'width:100%;padding:12px;font-size:16px;letter-spacing:2px;', 'LINK START', vai); s.onkeydown = e => { if (e.key === 'Enter') vai(); }; d.append(s, c, l, b);
    }
    function consultar(nome, m, onde) {
        onde.replaceChildren(); const x = achar(nome, m); if (!x) return onde.append(el('div', LI, 'este nome não existe')); col.usar(nome.replace(new RegExp('\\.?' + ZONA + '$'), ''), 1, Date.now()); for (const f of fatos(x)) onde.append(el('div', LI, f));
        if (x.tipo === 'lugar' && /^https?:\/\//i.test(x.r.u)) onde.append(el('button', BT, 'abrir', () => window.open(x.r.u, '_blank', 'noopener,noreferrer')));
    }
    const achar = (n, m = null) => { if (!m) return col.achar(n); const c = new Colonia(); for (const k of ['lugares', 'bloqueios']) c[k] = new Map(m[k].map(x => [x.n ?? x.h, x])); c.C = new Map(m.criaturas.map(x => [x.n, x])); c.V = new Map(m.verdades.map(x => [x.n, x])); return c.achar(n); };

    // ------------------------------------------------------------------ instalação
    window.siona = Object.freeze({ versao: MODULO, nucleo: VERSAO, abrir: abrirPainel, fechar, perguntar: n => { const x = achar(n); if (x) col.usar(n, 1, Date.now()); return x ? fatos(x) : null; }, publicar, leitura: () => ({ ...conta, computador: pc, dentro: !!mundo, confirmado, mapa: versao, criaturas: col.C.size, verdades: col.V.size, daCasa: casa.size, cadeiras: [...col.V.values()].filter(v => v.c).map(v => `${v.d}.verdade = ${v.n} (${v.por})`), sugestoes: [...cons.pend.values()].map(s => `${s.quem}: ${s.h}, ${s.por}`), refutadas: ref.size, eventos: col.eventos.slice(-12).map(e => e.txt) }) });
    if (typeof window.registerSimulationLoop === 'function') window.registerSimulationLoop(passo); else setInterval(passo, 2000);
    let n = 0; const iv = setInterval(() => {
        const a = document.getElementById('nuncPlatoniaBotao') || document.getElementById('devBacklogBadge'); if (!a && ++n < 60) return; clearInterval(iv); const b = el('button', 'display:block;width:100%;margin-bottom:10px;background:#171204;border:1px solid #d9a441;color:#ffd88a;padding:8px 12px;border-radius:4px;font:bold 13px monospace;cursor:pointer;', '♛ Abrir S.I.O.N.A. (nomes vivos)', abrirPainel); b.id = 'sionaBotao';
        if (a) a.parentNode.insertBefore(b, a.nextSibling); else { b.style.cssText += 'position:fixed;left:8px;bottom:8px;width:auto;z-index:99997;'; document.body.append(b); }
    }, 1000);
    guarda('get').then(async g => { if (g && g.ate > Date.now() && !mundo) { mundo = g.mundo; mundo.lembrar = false; if (await ler()) await confirmar(true); } else if (g) await guarda('delete'); }).catch(() => {});
    procurarPC(); if (!CELULAR) setInterval(procurarPC, 60e3);
    console.log(`%c♛ S.I.O.N.A. ${MODULO} instalada: os nomes estão vivos (siona.abrir())`, 'color:#d9a441;font-weight:bold');
})();
