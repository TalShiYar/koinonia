#!/usr/bin/env node
// ============================================================================
// S.I.O.N.A. · a parte do computador (Node ≥ 20, sem instalar mais nada) · v1.0.0 [2026-12-24]
//
// Analogia: um intérprete sentado ao lado do computador. O que é da sua cidade ele responde de cabeça (o mapa foi aberto aqui, com a sua
//   senha); o que é do mundo lá fora ele pergunta por telefone cifrado e repassa sem mexer.
//
// COMANDOS   node siona_pc.mjs             liga (pede a senha; ela não vai para o disco nem para a linha de comando)
//            node siona_pc.mjs fundar      primeira vez: mostra o que colar no painel da Cloudflare
// OPÇÕES     --casa <endereço do Worker>   --porta 53   --http 80   --saida <DNS sobre HTTPS>   --acordar (ignora o sono no celular)
//
// DORMENTE NO CELULAR: em Android/Termux ele sai na hora, sem abrir porta nem gastar memória. No computador, acorda.
// Só escuta em 127.0.0.1 e ::1: ninguém da rede consegue usar. Nomes *.siona.internal nunca são enviados à internet.
// Memória: mapa ≤ 32 KB · respostas guardadas ≤ 2 000 · hosts observados ≤ 256 (12 horários cada). Nada é gravado em disco.
// ============================================================================
import dgram from 'node:dgram'; import net from 'node:net'; import http from 'node:http'; import readline from 'node:readline'; import { pathToFileURL } from 'node:url';
import { VERSAO, ZONA, abrirMundo, lerSlot, falar, selar, b64, acharEm, fatos, ttlDe, bloqueado, ancoraConfere, novaAncora, Ouvido } from './siona_nucleo.js';
import { lerPergunta, responder, ttls, envelhecer, dadosA, dadosTXT, daZona, TIPO, RC } from './siona_dns.js';

export const CASA = 'siona.caio-marciahelena.workers.dev';
const SAIDAS = ['https://1.1.1.1/dns-query', 'https://8.8.8.8/dns-query'];      // por número, não por nome: o DNS do computador é este programa
const ORIGENS = /^(https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?|https:\/\/talshiyar\.github\.io|null)$/;
export const noCelular = (plataforma = process.platform, amb = process.env) => plataforma === 'android' || !!amb.TERMUX_VERSION || /com\.termux/.test(amb.PREFIX || '');

export class Interprete {
    constructor({ mundo, base = null, saidas = SAIDAS, ancora = '', diz = console.log, agora = Date.now } = {}) {
        Object.assign(this, { mundo, base, saidas, ancora, diz, agora }); this.mapa = null; this.versao = 0; this.usos = new Map(); this.ouvido = new Ouvido(); this.guardadas = new Map(); this.sock = []; this.tempos = [];
        this.conta = { perguntas: 0, daCidade: 0, bloqueadas: 0, guardadas: 0, fora: 0, falhas: 0 }; this.versaoRastro = 0;
    }
    async atualizar() {
        const r = await lerSlot(this.mundo, 'mapa', this.versao, undefined, this.base); if (!r.obj) return !!this.mapa;
        if (r.versao < this.versao) throw new Error('o servidor devolveu um mapa mais velho do que o último: recusado');
        if (this.ancora && !await ancoraConfere(r.obj, this.ancora, this.mundo.id, r.versao)) throw new Error('a âncora não confere: este mapa não foi escrito por um aparelho seu. Recusado.');
        this.mapa = r.obj; this.versao = r.versao; this.bloq = new Map(r.obj.bloqueios.filter(b => !b.x).map(b => [b.h, b])); return true;
    }
    async mandarRastro() {
        if (!this.usos.size && !this.ouvido.H.size) return false; const usos = Object.fromEntries([...this.usos].slice(0, 100));
        if (!this.versaoRastro) { const j = await falar(this.mundo, 'ler', { slot: 'rastro' }, undefined, this.base); this.versaoRastro = j.versao || 0; }
        const env = await selar(this.mundo.pubC, this.mundo.id, 'rastro', this.versaoRastro + 1, { usos, sinais: this.ouvido.sinais() });
        const j = await falar(this.mundo, 'gravar', { slot: 'rastro', base: this.versaoRastro, dados: b64(env) }, undefined, this.base);
        if (j.conflito) { this.versaoRastro = j.versao; return false; } this.versaoRastro = j.versao; this.usos.clear(); return true;
    }

    /** Uma pergunta em bytes → uma resposta em bytes. limite = quanto cabe (UDP sem EDNS: 512). */
    async resolver(u, limite) {
        const p = lerPergunta(u); if (!p) return null; this.conta.perguntas++; const cabe = limite === 'udp' ? Math.min(1232, p.edns ? p.edns.tam : 512) : 65535;
        if (p.op !== 0) return responder(p, RC.NAO_SEI_FAZER); if (p.classe !== 1) return responder(p, RC.RECUSADO);
        if (daZona(p.nome, ZONA)) return this.daCidade(p, cabe);
        const h = this.bloq && this.bloq.size ? bloqueado(x => this.bloq.has(x), p.nome) : null;
        if (h) { const b = this.bloq.get(h); this.conta.bloqueadas++; return responder(p, RC.NAO_EXISTE, [], { motivo: `S.I.O.N.A.: ${b.a} sugeriu: ${b.por}`, limite: cabe }); }
        return this.deFora(p, u, cabe);
    }
    daCidade(p, cabe) {
        this.conta.daCidade++; const op = { aa: true, limite: cabe }; if (!this.mapa) return responder(p, RC.FALHA); if (p.nome === ZONA) return responder(p, RC.OK, [], op);
        const x = acharEm(this.mapa, p.nome); if (!x) return responder(p, RC.NAO_EXISTE, [], op);
        const n = p.nome.slice(0, -ZONA.length - 1); if (this.usos.size < 100 || this.usos.has(n)) this.usos.set(n, (this.usos.get(n) || 0) + 1); const ttl = ttlDe(x);
        if (p.tipo === TIPO.TXT || p.tipo === TIPO.ANY) return responder(p, RC.OK, fatos(x).map(l => ({ tipo: TIPO.TXT, ttl, dados: dadosTXT(l) })), op);
        if (p.tipo === TIPO.A && x.tipo === 'lugar') return responder(p, RC.OK, [{ tipo: TIPO.A, ttl, dados: dadosA('127.0.0.1') }], op);   // o navegador bate aqui e o porteiro o leva ao endereço
        return responder(p, RC.OK, [], op);
    }
    async deFora(p, u, cabe) {
        const k = p.nome + '|' + p.tipo + '|' + (p.edns?.DO ? 1 : 0), t = this.agora(), g = this.guardadas.get(k);
        if (g && t < g.ate) { this.conta.guardadas++; return this.caber(p, envelhecer(g.u, g.pos, Math.floor((t - g.em) / 1000), p.id), cabe); }
        for (const s of this.saidas) try {
            const c = u.slice(); c[0] = c[1] = 0; const r = await fetch(s, { method: 'POST', body: c, headers: { 'content-type': 'application/dns-message', accept: 'application/dns-message' }, signal: AbortSignal.timeout(4000) }); if (!r.ok) continue;
            const v = new Uint8Array(await r.arrayBuffer()); v[0] = p.id >> 8; v[1] = p.id & 255; const T = ttls(v); if (!T) continue; this.conta.fora++; this.ouvido.chamou(p.nome, t, T.rcode === 3 || T.rcode === 2);
            if (T.min > 0 && (T.rcode === 0 || T.rcode === 3)) { if (this.guardadas.size >= 2000) this.guardadas.delete(this.guardadas.keys().next().value); this.guardadas.delete(k); this.guardadas.set(k, { u: v, pos: T.pos, em: t, ate: t + Math.min(T.min, 3600) * 1000 }); } return this.caber(p, v, cabe);
        } catch (_) {}
        this.conta.falhas++; this.ouvido.chamou(p.nome, t, true); return responder(p, RC.FALHA);
    }
    caber(p, v, cabe) { if (v.length <= cabe) return v; const r = responder(p, RC.OK, [], { limite: cabe }); r[2] |= 0x02; return r; }   // grande demais para UDP: "pergunte de novo por TCP"

    async ligar({ porta = 53, portaHttp = 80, portaSaude = 5380 } = {}) {
        const um = (faz, nome, obrigatorio) => new Promise((ok, no) => { const s = faz(e => { if (obrigatorio) no(e); else { this.diz(`  (sem ${nome}: ${e.code})`); ok(false); } }, () => { this.sock.push(s); ok(true); }); });
        const udp = (ip, ob) => um((erro, foi) => { const s = dgram.createSocket(ip.includes(':') ? 'udp6' : 'udp4'); s.once('error', erro); s.on('message', async (m, r) => { try { const v = await this.resolver(new Uint8Array(m), 'udp'); if (v) s.send(v, r.port, r.address); } catch (_) {} }); s.bind(porta, ip, () => { s.off('error', erro); s.on('error', () => {}); foi(); }); return s; }, `UDP ${ip}`, ob);
        const tcp = (ip, ob) => um((erro, foi) => { const s = net.createServer(c => { let b = Buffer.alloc(0); c.setTimeout(10000, () => c.destroy()); c.on('error', () => {}); c.on('data', async d => { b = Buffer.concat([b, d]); if (b.length > 70000) return c.destroy(); while (b.length >= 2 && b.length >= 2 + b.readUInt16BE(0)) { const n = b.readUInt16BE(0), m = new Uint8Array(b.subarray(2, 2 + n)); b = b.subarray(2 + n); const v = await this.resolver(m, 'tcp').catch(() => null); if (!v || c.destroyed) return c.destroy(); const h = Buffer.alloc(2); h.writeUInt16BE(v.length); c.write(Buffer.concat([h, v])); } }); }); s.once('error', erro); s.listen(porta, ip, () => { s.off('error', erro); foi(); }); return s; }, `TCP ${ip}`, ob);
        await udp('127.0.0.1', true); await tcp('127.0.0.1', true); await udp('::1'); await tcp('::1');
        const web = (pt, nome) => um((erro, foi) => { const s = http.createServer((q, r) => this.porteiro(q, r)); s.once('error', erro); s.listen(pt, '127.0.0.1', () => { s.off('error', erro); foi(); }); return s; }, nome);
        this.temPorteiro = portaHttp ? await web(portaHttp, `porteiro HTTP na porta ${portaHttp}`) : false; await web(portaSaude, `aviso ao hub na porta ${portaSaude}`);
    }
    // http://platonia.lugar.siona.internal/ → leva ao endereço verdadeiro. E /saude: o hub bate aqui para saber que há um computador acordado.
    porteiro(q, r) {
        const host = String(q.headers.host || '').toLowerCase().replace(/:\d+$/, ''), o = q.headers.origin, H = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer' };
        if (o && ORIGENS.test(o)) Object.assign(H, { 'access-control-allow-origin': o, 'access-control-allow-private-network': 'true', vary: 'origin' });
        if (daZona(host, ZONA)) { const x = this.mapa && acharEm(this.mapa, host); if (x && x.tipo === 'lugar' && /^https?:\/\//i.test(x.r.u)) { r.writeHead(302, { ...H, location: x.r.u }); return r.end(); } r.writeHead(404, { ...H, 'content-type': 'text/plain; charset=utf-8' }); return r.end(x ? fatos(x).join('\n') : 'este nome não existe'); }
        if ((host === '127.0.0.1' || host === 'localhost') && q.url === '/saude') { r.writeHead(200, { ...H, 'content-type': 'application/json' }); return r.end(JSON.stringify({ siona: VERSAO, acordado: true })); }
        r.writeHead(404, H); r.end();
    }
    ritmo() { const cada = (ms, f) => { const i = setInterval(() => f().catch(e => this.diz('  ' + e.message)), ms); this.tempos.push(i); }; cada(300e3, () => this.atualizar()); cada(900e3, () => this.mandarRastro()); }
    desligar() { this.tempos.forEach(clearInterval); for (const s of this.sock) try { s.closeAllConnections?.(); s.close(); } catch (_) {} this.sock = []; }
}

// ------------------------------------------------------------------ terminal
function perguntar(txt, escondido) {
    return new Promise(ok => { const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: !!process.stdin.isTTY }); let mudo = false; if (escondido && process.stdin.isTTY) { const e = rl._writeToOutput?.bind(rl); rl._writeToOutput = s => { if (!mudo) e(s); }; } rl.question(txt, r => { rl.close(); if (escondido) process.stdout.write('\n'); ok(r); }); mudo = true; });
}
async function principal() {
    const a = process.argv.slice(2), op = (n, d) => { const i = a.indexOf('--' + n); return i >= 0 && a[i + 1] ? a[i + 1] : d; };
    if (noCelular() && !a.includes('--acordar')) { console.log('S.I.O.N.A.: isto é um celular. A parte do computador fica dormindo (nenhuma porta aberta, nada na memória).\nNo celular, use o botão da S.I.O.N.A. dentro do Pytronicos.'); return; }
    const base = op('casa', process.env.SIONA_CASA || CASA); console.log(`S.I.O.N.A. ${VERSAO} · ${base}`);
    let mundo; for (;;) { mundo = await abrirMundo(await perguntar('Senha: ', true), base); console.log(`\n  LINK START → ${mundo.selo}\n`); if (/^s/i.test(await perguntar('É o seu selo? (s = sim, n = digitar de novo; na primeira vez, anote-o) '))) break; }
    if (a[0] === 'fundar') {
        console.log(`\nNo painel da Cloudflare: Workers → siona → Settings → Variables and Secrets → Add, tipo Secret:\n\n  SIONA_DONO     ${mundo.id}\n  SIONA_SEMENTE  ${b64(crypto.getRandomValues(new Uint8Array(33)))}\n\nÂncora (opcional, guarde só nos seus aparelhos):  ${novaAncora()}\n\nEndereço do DNS para o Chrome do celular (não publique, vale como senha):\n  https://${mundo.casa}/p/${mundo.porta}/dns-query\n`); return;
    }
    const I = new Interprete({ mundo, base: /^http:/.test(base) ? base.replace(/\/$/, '') : null, saidas: op('saida') ? [op('saida')] : SAIDAS, ancora: process.env.SIONA_ANCORA || await perguntar('Âncora (Enter se não usa): ', true) });
    try { await I.ligar({ porta: +op('porta', 53), portaHttp: +op('http', 80) }); }
    catch (e) { console.log(e.code === 'EACCES' ? 'A porta 53 pede permissão de administrador. Abra o terminal como administrador (Windows) ou use sudo (Linux, Mac).' : e.code === 'EADDRINUSE' ? 'A porta 53 já está ocupada por outro DNS neste computador. Veja o capítulo "Se algo der errado" do relatório.' : e.message); process.exitCode = 1; I.desligar(); return; }
    try { console.log(await I.atualizar() ? `Mapa ${I.versao}: ${I.mapa.lugares.filter(l => !l.x).length} lugares, ${I.mapa.criaturas.length} criaturas, ${I.mapa.verdades.length} verdades, ${I.bloq.size} bloqueios.` : 'O mundo ainda está vazio: entre pelo hub e publique o primeiro mapa.'); } catch (e) { console.log(`Sem mapa por enquanto (${e.message}). A internet normal já funciona; tento de novo a cada 5 min.`); }
    I.ritmo(); console.log('Ligado em 127.0.0.1. Aponte o DNS do computador para 127.0.0.1. Ctrl+C desliga (antes, devolva o DNS para automático).');
    process.on('SIGINT', async () => { console.log('\n' + JSON.stringify(I.conta)); await I.mandarRastro().catch(() => {}); I.desligar(); process.exit(0); });
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) principal();
