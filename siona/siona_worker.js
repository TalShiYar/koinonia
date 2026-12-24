// ============================================================================
// S.I.O.N.A. · o servidor cego (Cloudflare Workers, plano grátis, 1 Durable Object SQLite) · v1.0.0 [2026-12-24]
//
// Analogia: um guarda-volumes sem luz. Ele recebe malas do mesmo tamanho, todas trancadas, e devolve a mala do número que você deu.
//   Se o número não existe, ele não diz "não existe": costura ali na hora uma mala igual, com roupas de alguém que nunca viveu.
//
// ROTAS
//   POST /m                    todas as operações do mundo (ler, gravar, vestir), assinadas, num formato só
//   GET|POST /p/<porta>/dns-query   DNS sobre HTTPS para o Chrome (internet normal + bloqueios aprovados). <porta> sai da senha.
//   GET /saude                 200 'ok' se o miolo responde (para o vigia externo, como no relay)
//   qualquer outra coisa       404, igual para porta errada e para página que não existe
//
// SEGREDOS (painel da Cloudflare → Settings → Variables and Secrets → tipo "Secret"; nunca no repositório)
//   SIONA_DONO     o id do SEU mundo (22 letras, a tela de entrada mostra). Não é a senha, mas quem o tiver pode testar palpites em casa.
//   SIONA_SEMENTE  32+ letras sorteadas. É o que torna cada espelho único e impossível de reconhecer pelo código aberto.
//   Sem os dois, tudo responde 503: aberto por engano não existe.
//
// O QUE ELE SABE: que o mundo do dono existe, quando mudou, e o figurino (contagens e leis falsas). No DNS do Chrome, ele vê os sites
//   pedidos, como qualquer DNS veria, mas não guarda nenhum. NÃO SABE: a senha, os nomes, os destinos, os motivos, nem qual nome foi lido.
// Custo por leitura do mundo: 1 pedido ao Worker + 1 ao Durable Object. O dono e o intruso percorrem o mesmo código.
// ============================================================================
import { TAM, SOBRA, b64, unb64, sha, junta, conferirPedido, espelhar, selar, bloqueado, hashBloqueio, hashPorta, ZONA } from './siona_nucleo.js';
import { lerPergunta, responder, daZona, RC } from './siona_dns.js';

const CORS = { 'access-control-allow-origin': '*', 'cache-control': 'no-store' };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', ...CORS } });
const nada = () => new Response('nada aqui', { status: 404, headers: { 'cache-control': 'no-store' } });
const pronto = env => typeof env.SIONA_DONO === 'string' && env.SIONA_DONO.length === 22 && typeof env.SIONA_SEMENTE === 'string' && env.SIONA_SEMENTE.length >= 32;
const MAX_VISITAS = 64, MAX_ESPELHOS = 16, VALE_ESPELHO = 48 * 3600e3, TETO_ESPELHO_DNS = 300, MAX_CORPO = 200000;

export class Siona {
    constructor(state, env) { this.g = state.storage; this.env = env; this._gasto = { dia: '', n: 0 }; }
    async semente(...p) { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(this.env.SIONA_SEMENTE), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); return new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(p.join('|')))); }

    async fetch(req) {
        const u = new URL(req.url);
        if (u.pathname === '/__saude') return new Response('ok');
        if (u.pathname === '/__porta') { await this.sucessao(); return this.porta(u.searchParams.get('h')); }
        const txt = await req.text(); if (txt.length > MAX_CORPO) return json({ erro: 'grande' }, 413);
        let p, c; try { p = JSON.parse(txt); c = JSON.parse(p.c); } catch { return json({ erro: 'formato' }, 400); }
        const agora = Date.now(), ruim = await conferirPedido(p, agora).catch(() => 'formato'); if (ruim) return json({ erro: ruim, agora }, 400);
        await this.sucessao(); const dono = p.id === this.env.SIONA_DONO;
        if (p.op === 'ler' && TAM[p.slot]) return this.ler(p, c, dono, agora, req.headers.get('x-pais') || '');
        if (p.op === 'gravar' && (p.slot === 'mapa' || p.slot === 'rastro')) return this.gravar(p, c, dono, agora);
        if (p.op === 'vestir') return this.vestir(p, c, dono, agora);
        return json({ erro: 'formato' }, 400);
    }

    // Trocou a senha (SIONA_DONO mudou no painel)? O mundo e a porta da senha antiga são apagados no primeiro pedido, antes de qualquer resposta.
    async sucessao() {
        const D = this.env.SIONA_DONO; if (this._dono === D) return; const antes = await this.g.get('dono');
        if (antes !== D) { if (antes) { await this.g.delete([`m:${antes}:mapa`, `m:${antes}:rastro`]); await this.g.put('portas', ((await this.g.get('portas')) || []).filter(x => !x.dono)); } await this.g.put('dono', D); }
        this._dono = D;
    }
    // As duas contas são SEMPRE feitas (a verdadeira e a do espelho); só no fim se escolhe qual sai. Assim o tempo de resposta não conta quem é quem.
    async ler(p, c, dono, agora, pais) {
        const D = this.env.SIONA_DONO, real = await this.g.get(`m:${D}:${p.slot}`), refMapa = p.slot === 'mapa' ? real : await this.g.get(`m:${D}:mapa`);
        const proprio = await this.g.get(`m:${p.id}:${p.slot}`), fig = await this.g.get('figurino');
        const base = refMapa || { versao: 7, em: agora - 40 * 60e3 }, falso = await this.costurar(p, base, real, fig, agora);
        if (p.slot === 'mapa') await (dono ? this.pulso(agora) : this.visita(p.id, agora, pais));
        let r;
        if (p.slot === 'avisos') {
            const lista = dono ? (await this.g.get('visitas')) || [] : [], versao = dono ? lista.reduce((s, v) => s + v.n, 1) : 1;
            r = { versao, em: agora, dados: await selar(p.pc, p.id, 'avisos', versao, { visitas: lista }, junta(await this.semente('av1', p.id, versao), await this.semente('av2', p.id, versao)).slice(0, 48)) };
        } else r = dono ? real : proprio && agora - proprio.em < VALE_ESPELHO ? proprio : falso;
        if (!r) return json({ ok: 1, vazio: 1, agora });
        if (c.tenho === r.versao) return json({ ok: 1, igual: 1, versao: r.versao, agora });
        return json({ ok: 1, versao: r.versao, em: r.em, dados: b64(new Uint8Array(r.dados)), agora });
    }
    // O espelho respira com o verdadeiro: muda de versão quando ele muda, então "este mundo nunca se mexe" não serve de pista.
    async costurar(p, base, real, fig, agora) {
        const s1 = await this.semente('mundo', p.id), ef = async (v, s) => junta(await this.semente('ef1', p.id, s, v), await this.semente('ef2', p.id, s, v)).slice(0, 48);
        const desvio = 1 + (s1[0] % 23), versao = base.versao + desvio, em = base.em - (s1[1] % 50) * 1000, a1 = await this.semente('atraso', p.id, versao), viagem = 60 + ((a1[0] << 8 | a1[1]) % 1400);   // um mapa de verdade chega ao servidor um instante depois de escrito
        const mundo = await espelhar(await sha(junta(s1, new Uint8Array([1]))), versao, em - viagem, fig);
        if (p.slot === 'mapa') return { versao, em, dados: await selar(p.pc, p.id, 'mapa', versao, mundo, await ef(versao, 'mapa')) };
        if (p.slot !== 'rastro' || !real) return null;
        const usos = {}; for (const c of mundo.criaturas.slice(0, 1 + s1[2] % 5)) usos[c.n + '.criatura'] = 1 + s1[3] % 4;
        return { versao: real.versao + desvio, em, dados: await selar(p.pc, p.id, 'rastro', real.versao + desvio, { usos, sinais: [] }, await ef(real.versao, 'rastro')) };
    }
    async gravar(p, c, dono, agora) {
        const k = `m:${p.id}:${p.slot}`, D = this.env.SIONA_DONO; let u8; try { u8 = unb64(c.dados); } catch { return json({ erro: 'formato' }, 400); }
        if (u8.length !== TAM[p.slot] + SOBRA || !Number.isInteger(c.base) || c.base < 0) return json({ erro: 'formato' }, 400);
        // Como em ler(): as duas contas sempre, e uma escrita extra para os dois, para que a primeira gravação do intruso não demore mais que a do dono.
        const real = await this.g.get(`m:${D}:${p.slot}`), ref = p.slot === 'mapa' ? real : await this.g.get(`m:${D}:mapa`), fig = await this.g.get('figurino'), falso = await this.costurar(p, ref || { versao: 7, em: agora - 40 * 60e3 }, real, fig, agora);
        const atual = (await this.g.get(k)) || (dono ? null : falso);
        await (dono ? this.g.get('espelhos').then(() => this.g.put('pulso2', agora)) : this.podar(p.id, agora));
        const v = atual ? atual.versao : 0; if (c.base !== v) return json({ conflito: 1, versao: v, agora });
        await this.g.put(k, { versao: v + 1, em: agora, dados: u8.buffer }); return json({ ok: 1, versao: v + 1, agora });
    }
    async podar(id, agora) { const E = ((await this.g.get('espelhos')) || []).filter(e => e.id !== id); E.push({ id, em: agora }); while (E.length && (E.length > MAX_ESPELHOS || agora - E[0].em > VALE_ESPELHO)) { const x = E.shift(); await this.g.delete([`m:${x.id}:mapa`, `m:${x.id}:rastro`]); } await this.g.put('espelhos', E); }
    // O dono também escreve uma vez a cada 10 min, à toa: escrever atrasa a resposta, e esse atraso denunciaria o espelho.
    async pulso(agora) { const x = await this.g.get('pulso'); if (!x || agora - x > 600e3) await this.g.put('pulso', agora); }
    async visita(id, agora, pais) {
        const V = (await this.g.get('visitas')) || [], q = id.slice(0, 6), x = V.find(v => v.q === q);
        if (x) { if (agora - x.ult < 600e3) return; x.ult = agora; x.n++; } else { V.push({ q, prim: agora, ult: agora, n: 1, pais: typeof pais === 'string' ? pais.slice(0, 2) : '' }); if (V.length > MAX_VISITAS) V.shift(); }
        await this.g.put('visitas', V);
    }
    // "vestir": registra a porta do Chrome, os bloqueios (só como hash com sal) e o figurino dos espelhos. O intruso também "consegue".
    async vestir(p, c, dono, agora) {
        if (typeof c.porta !== 'string' || c.porta.length !== 43 || !Array.isArray(c.bloq) || c.bloq.length > 256 || c.bloq.some(h => typeof h !== 'string' || h.length !== 16)) return json({ erro: 'formato' }, 400);
        const P = (await this.g.get('portas')) || []; const N = P.filter(x => x.h !== c.porta && (x.dono ? !dono : agora - x.em < VALE_ESPELHO)); N.push({ h: c.porta, dono: dono ? 1 : 0, em: agora, bloq: c.bloq }); while (N.length > MAX_ESPELHOS) { const i = N.findIndex(x => !x.dono); if (i < 0) break; N.splice(i, 1); }
        await this.g.put('portas', N); if (dono && c.fig && typeof c.fig === 'object' && p.c.length < 60000) await this.g.put('figurino', c.fig);
        return json({ ok: 1, agora });
    }
    async porta(h) {
        const x = ((await this.g.get('portas')) || []).find(x => x.h === h); if (!x) return json({ existe: 0 });
        if (!x.dono) { const dia = new Date().toISOString().slice(0, 10); if (this._gasto.dia !== dia) this._gasto = { dia, n: 0 }; if (Date.now() - x.em > VALE_ESPELHO || ++this._gasto.n > TETO_ESPELHO_DNS) return json({ existe: 1, cansada: 1, guardar: 0, bloq: [] }); }
        return json({ existe: 1, guardar: x.dono, bloq: x.bloq });
    }
}

// ------------------------------------------------------------------ DNS sobre HTTPS (RFC 8484) para o Chrome
const portas = new Map();                              // por instância do Worker: porta → {ate, r}; evita gastar um pedido ao Durable Object por consulta
async function quemE(porta, env, miolo) {
    const h = await hashPorta(porta), g = portas.get(h); if (g && g.ate > Date.now()) return { h, ...g.r };
    const r = await (await miolo.fetch('https://x/__porta?h=' + encodeURIComponent(h))).json(); if (portas.size > 200) portas.clear();
    if (!r.existe || r.guardar) portas.set(h, { ate: Date.now() + (r.existe ? 300e3 : 60e3), r: { ...r, tem: new Set(r.bloq || []) } }); return { h, ...r, tem: new Set(r.bloq || []) };
}
async function dns(req, u, porta, env, miolo) {
    const q = await quemE(porta, env, miolo); if (!q.existe) return nada();
    let fio; try { fio = req.method === 'POST' ? new Uint8Array(await req.arrayBuffer()) : unb64(u.searchParams.get('dns') || ''); } catch { return new Response('dns?', { status: 400 }); }
    const p = fio.length <= 4096 && lerPergunta(fio); if (!p) return new Response('dns?', { status: 400 });
    const sai = (b, idade = 0) => new Response(b, { headers: { 'content-type': 'application/dns-message', 'cache-control': 'max-age=' + idade } });
    if (q.cansada) return sai(responder(p, RC.FALHA));
    if (daZona(p.nome, ZONA)) return sai(responder(p, RC.NAO_EXISTE));           // nome secreto digitado no Chrome: morre aqui, nunca vai para a internet
    if (q.tem.size) { const partes = p.nome.split('.'), H = new Map(); for (let i = 0; i < partes.length - 1; i++) { const h = partes.slice(i).join('.'); H.set(h, await hashBloqueio(q.h, h)); } if (bloqueado(h => q.tem.has(H.get(h)), p.nome)) return sai(responder(p, RC.NAO_EXISTE, [], { motivo: 'S.I.O.N.A.: bloqueio aprovado pelo operador', ttlNeg: 300 }), 300); }
    try {
        const r = await fetch(env.SIONA_SAIDA || 'https://cloudflare-dns.com/dns-query', { method: 'POST', headers: { 'content-type': 'application/dns-message', accept: 'application/dns-message' }, body: fio });
        if (!r.ok) throw 0; return new Response(r.body, { headers: { 'content-type': 'application/dns-message', 'cache-control': r.headers.get('cache-control') || 'no-store' } });
    } catch { return sai(responder(p, RC.FALHA)); }
}

export default {
    async fetch(req, env) {
        const u = new URL(req.url);
        if (!pronto(env)) return json({ erro: 'sem-dono' }, 503);
        const miolo = env.SIONA.get(env.SIONA.idFromName('siona'));
        try {
            if (u.pathname === '/m' && req.method === 'POST') {                    // o país (só a sigla) entra para o aviso; o IP não é lido nem guardado
                const t = await req.text(); if (t.length > MAX_CORPO) return json({ erro: 'grande' }, 413);
                return await miolo.fetch('https://x/m', { method: 'POST', body: t, headers: { 'x-pais': (req.cf && req.cf.country) || '' } });
            }
            const m = /^\/p\/([\w-]{24})\/dns-query$/.exec(u.pathname); if (m && (req.method === 'GET' || req.method === 'POST')) return await dns(req, u, m[1], env, miolo);
            if (u.pathname === '/saude') { const r = await miolo.fetch('https://x/__saude'); return new Response(r.ok ? 'ok' : 'degradado', { status: r.ok ? 200 : 503, headers: { 'cache-control': 'no-store' } }); }
        } catch (_) { return json({ erro: 'interno' }, 500); }
        return nada();
    }
};
