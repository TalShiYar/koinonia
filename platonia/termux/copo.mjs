#!/usr/bin/env node
// ============================================================================
//  C.O.P.O. 2.3.1 (2026-12-23) — mede o hub POR FORA, do Termux do próprio celular. Um arquivo, sem instalar nada.
//
//  Por que por fora: quando a página cai, ela morre junto com qualquer medidor que esteja dentro dela, e o navegador não conta
//  à página quanto o processo pesa. O Termux é outro processo: vê o peso, vê a memória livre do celular e sobrevive à queda.
//
//  Uso (o adb já ligado, por exemplo com `source ~/conectar.sh`):
//    node ~/copo.mjs laudo      UMA sessão, a resposta: quem matou, o que encheu, quem guarda, e se as novidades têm culpa.
//                               `laudo 60` muda o minuto em que ele para sozinho se a página não cair (o normal é 45)
//    node ~/copo.mjs            só olha: mostra as últimas quedas segundo o Android e mede todas as sessões até Ctrl+C
//    node ~/copo.mjs mortes     só o laudo do Android sobre as quedas que já aconteceram
//    node ~/copo.mjs vigia      deixa um vigia rodando DENTRO do Android (não no Termux): pode fechar o Termux, ele continua. Grava em Download
//                               o peso da página e a memória livre a cada 5 s, quem o Android matou, e para sozinho em 3 h ou 4 quedas. Só lê
//                               Fechar o app não conta como queda (2.3.1)
//    node ~/copo.mjs porque     a página abortou sozinha (não foi o Android que matou)? Copia para Download o laudo do aborto que o Android
//                               guardou. Rode ANTES de reiniciar o celular: o registro se perde no reinício. Só lê, menos de um minuto
//    node ~/copo.mjs celular    o que mudou no CELULAR desde a última sessão longa (21/12 11:43): navegador interno, apps, memória, disco.
//                               Só lê, leva menos de um minuto e não precisa do hub aberto
//    node ~/copo.mjs resumo     a tabela das sessões já medidas
//
//  O modo comum só lê: 6 números a cada 20 s, e deixa em window.__copo o peso medido (o painel do N.U.N.C. mostra).
//  O modo laudo MEXE na sessão: pede a faxina da memória do JS de tempos em tempos (a página para 1 a 3 s) e desliga e religa as novidades
//  de 22/12 em blocos de 50 s. No fim volta tudo como estava; se a ferramenta sumir no meio, a página religa tudo sozinha. Uma coisa fica:
//  ele encerra o teste da queda do NUNC-R7 (o de 8 a 16 sessões), que ele substitui. Para recomeçar aquele: o botão "parar/recomeçar" no painel do N.U.N.C.
//  Não recarrega a página. Nada sai do celular: ~/copo.jsonl, ~/copo.log, e o laudo em ~/ e na pasta Download.
// ============================================================================
import { execFile, spawn } from 'node:child_process'; import http from 'node:http'; import net from 'node:net'; import fs from 'node:fs'; import os from 'node:os'; import crypto from 'node:crypto';

const CASA = process.env.COPO_CASA || os.homedir(), DADOS = CASA + '/copo.jsonl', DIARIO = CASA + '/copo.log', MODO = process.argv[2] || 'medir', VERSAO = '2.3.1';
const CADA = +(process.env.COPO_CADA || 20) * 1000, BASE_MIN = +(process.env.COPO_BASE || 4), PORTA = +(process.env.COPO_PORTA || 9222), ALVO = new RegExp(process.env.COPO_ALVO || 'pytronicos', 'i');
const espera = ms => new Promise(r => setTimeout(r, ms)), n1 = x => x == null || !Number.isFinite(x) ? '—' : x.toFixed(1).replace('.', ','), n0 = x => x == null || !Number.isFinite(x) ? '—' : String(Math.round(x));
const hora = q => new Date(q).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), dia = q => new Date(q).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' ' + hora(q);
const diz = t => { console.log(t); try { fs.appendFileSync(DIARIO, t + '\n'); } catch (_) {} };
const roda = (cmd, args, ms = 20000) => new Promise(r => execFile(cmd, args, { timeout: ms, maxBuffer: 32 << 20 }, (e, o, x) => r({ ok: !e, txt: String(o || ''), erro: e ? String(x || e.message).trim() : '' })));

// ---------------------------------------------------------------- o shell do Android: pelo adb; se ele não estiver ligado, pelo rish (Shizuku)
let serie = null, via = null;
async function ligar() {
    const d = await roda('adb', ['devices'], 15000), L = d.txt.split('\n').map(l => l.trim().split(/\s+/)).filter(x => x[1] === 'device');
    if (L.length) { serie = (L.find(x => /:\d+$/.test(x[0])) || L[0])[0]; via = 'adb'; return true; }
    if (fs.existsSync(CASA + '/rish')) { const r = await roda('sh', [CASA + '/rish', '-c', 'id -u'], 15000); if (/^(2000|0)\s*$/m.test(r.txt)) { via = 'rish'; return true; } }
    return false;
}
const sh = (c, ms) => via === 'adb' ? roda('adb', ['-s', serie, 'shell', c], ms) : roda('sh', [CASA + '/rish', '-c', c], ms);

// ---------------------------------------------------------------- por que o Android matou (dumpsys activity exit-info, Android 11 ou mais novo)
const MOTIVO = { 0: 'o Android não sabe dizer', 1: 'o processo saiu sozinho', 2: 'morto por um sinal', 3: 'FALTA DE MEMÓRIA', 4: 'erro de programa (Java)', 5: 'erro de programa (nativo)', 6: 'não respondeu (ANR)', 7: 'falha ao iniciar', 8: 'mudança de permissão', 9: 'uso excessivo de recursos', 10: 'você fechou o app', 11: 'usuário parado', 12: 'um processo de que ele dependia morreu', 13: 'outro motivo do Android' };
function lerMortes(txt) {
    const o = [], T = txt.split(/ApplicationExitInfo #\d+:?/); let dono = null; for (let i = 1; i < T.length; i++) {
        const b = T[i], g = [...T[i - 1].matchAll(/^\s*package:\s*(\S+)/gm)].pop(); if (g) dono = g[1];   // o app que hospedava o processo
        const c = (re) => (re.exec(b) || [])[1], q = c(/timestamp=(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d(?:\.\d+)?)/), nome = c(/process=(\S+)/); if (!q || !nome) continue;
        const r = +c(/reason=(\d+)/), st = c(/status=(-?\d+)/);
        o.push({ q: Date.parse(q.replace(' ', 'T')), dono, pid: +c(/\bpid=(\d+)/), nome, r, st: +st, pss: c(/\bpss=(\S+)/), rss: c(/\brss=(\S+)/), desc: c(/description=(.*?)(?: state=| trace=|\n|$)/), hoje: r === 2 && +st === 9 ? 'morto por fora (sinal 9): em celular simples, quase sempre é o Android por falta de memória' : (MOTIVO[r] || 'motivo ' + r) });
    }
    return o.sort((a, b) => a.q - b.q);
}
async function mortes() { const r = await sh('dumpsys activity exit-info', 30000); return { L: lerMortes(r.txt), cru: r.txt, erro: r.erro }; }
const ehPagina = m => /sandboxed|webview|isolated/i.test(m.nome);
async function mostrarMortes() {
    const { L, cru, erro } = await mortes(), P = L.filter(m => ehPagina(m) || /spck/i.test(m.nome + m.dono)).slice(-12);
    diz('\n— as últimas quedas, segundo o Android —');
    if (!P.length) { diz(L.length ? `o Android guardou ${L.length} encerramentos, mas nenhum de página web` : 'o Android não entregou o laudo' + (erro ? ': ' + erro.slice(0, 160) : ' (existe do Android 11 em diante)')); if (cru && !L.length) { fs.writeFileSync(CASA + '/copo_laudo_cru.txt', cru); diz('guardei a resposta em ~/copo_laudo_cru.txt'); } return; }
    for (const m of P) diz(`${dia(m.q)} · ${ehPagina(m) ? 'PÁGINA de' : 'app'} ${(m.dono || m.nome).slice(0, 30)} · ${m.hoje}${m.rss && !/^0(\.0+)?[KMG]?B?$/i.test(m.rss) ? ` · pesava ${m.rss}` : ''}${m.desc && m.desc !== 'null' ? ` · "${m.desc.slice(0, 60)}"` : ''}`);
}

// ---------------------------------------------------------------- medir: peso do processo da página e memória livre do celular
function lerPeso(txt) {   // dumpsys meminfo PID, em KB: a linha TOTAL da tabela já soma o que foi para o swap
    const l = re => { const m = re.exec(txt); return m ? +m[1] / 1024 : null; };
    const tabela = l(/^\s*TOTAL\s+(\d+)/m), app = l(/TOTAL PSS:\s+(\d+)/) ?? l(/^\s*TOTAL:\s+(\d+)/m), sw = l(/TOTAL SWAP(?: PSS)?(?: \(KB\))?:\s+(\d+)/) ?? 0;
    return { mb: tabela ?? (app == null ? null : app), swap: sw, desconhecido: l(/^\s*Unknown\s+(\d+)/m), nativo: l(/^\s*Native Heap\s+(\d+)/m) };
}
const lerLivre = txt => { const k = n => { const m = new RegExp(n + ':\\s+(\\d+)').exec(txt); return m ? +m[1] / 1024 : null; }; return { livre: k('MemAvailable'), swapLivre: k('SwapFree'), total: k('MemTotal') }; };
const lerPs = txt => txt.split('\n').map(l => /^\s*(\d+)\s+(\d+)\s+(\S.*)$/.exec(l)).filter(Boolean).map(m => ({ pid: +m[1], mb: +m[2] / 1024, nome: m[3].trim() })).sort((a, b) => b.mb - a.mb);
async function processos() { const r = await sh('ps -A -o PID,RSS,NAME', 15000); return lerPs(r.txt); }
const RENDER = new RegExp(process.env.COPO_RENDER || 'sandboxed_process|isolated', 'i');

// ---------------------------------------------------------------- a ponte até a página (DevTools). WebSocket mínimo: o fetch do Node 26 falhou no celular
const pega = (porta, cam) => new Promise(r => { const q = http.get({ host: '127.0.0.1', port: porta, path: cam, timeout: 4000 }, x => { let b = ''; x.on('data', d => b += d); x.on('end', () => { try { r(JSON.parse(b)); } catch (_) { r(null); } }); }); q.on('error', () => r(null)); q.on('timeout', () => { q.destroy(); r(null); }); });
async function acharPagina() {
    const olha = async p => { const L = await pega(p, '/json'); const a = Array.isArray(L) && L.find(x => x.type === 'page' && x.webSocketDebuggerUrl && ALVO.test((x.title || '') + ' ' + decodeURIComponent(x.url || ''))); return a ? { porta: p, url: a.webSocketDebuggerUrl } : null; };
    const a = await olha(PORTA); if (a) return a; if (via !== 'adb') return null;
    const S = [...new Set(((await sh("cat /proc/net/unix | grep -o '[a-z]*_devtools_remote[_0-9]*'", 10000)).txt.match(/\S+_devtools_remote\S*/g) || []))];
    for (let i = 0; i < S.length && i < 6; i++) { const p = PORTA + 100 + i; await roda('adb', ['-s', serie, 'forward', 'tcp:' + p, 'localabstract:' + S[i]], 8000); const b = await olha(p); if (b) return b; }
    return null;
}
function ponte(url) {
    return new Promise((res, rej) => {
        const u = new URL(url), s = net.connect(+u.port || 80, '127.0.0.1'), chave = crypto.randomBytes(16).toString('base64'); let ped = [], tem = 0, falta = 1, aberto = false, id = 0, partes = []; const fila = new Map();
        const P = { vivo: true, motivo: '', aoCair: null, aoOuvir: null, falou: Date.now(),
            pede(method, params = {}, ms = 25000, sessionId) { return new Promise((r, j) => { if (!P.vivo) return j(new Error('fechada')); const k = ++id, t = setTimeout(() => { fila.delete(k); j(new Error('demorou')); }, ms); fila.set(k, m => { clearTimeout(t); m.error ? j(new Error(m.error.message)) : r(m.result); }); manda(1, Buffer.from(JSON.stringify(sessionId ? { id: k, method, params, sessionId } : { id: k, method, params }))); }); },
            fecha() { try { s.destroy(); } catch (_) {} } };
        const manda = (op, d) => { const n = d.length, c = n < 126 ? Buffer.from([0x80 | op, 0x80 | n]) : n < 65536 ? Buffer.from([0x80 | op, 0xfe, n >> 8, n & 255]) : (() => { const x = Buffer.alloc(10); x[0] = 0x80 | op; x[1] = 0xff; x.writeBigUInt64BE(BigInt(n), 2); return x; })(), m = crypto.randomBytes(4), o = Buffer.alloc(n); for (let i = 0; i < n; i++) o[i] = d[i] ^ m[i & 3]; try { s.write(Buffer.concat([c, m, o])); } catch (_) {} };
        const cai = m => { if (!P.vivo) return; P.vivo = false; P.motivo = P.motivo || m; for (const f of fila.values()) f({ error: { message: 'caiu' } }); fila.clear(); s.destroy(); if (!aberto) rej(new Error(m)); else P.aoCair?.(P.motivo); };
        const chega = c => { let m; try { m = JSON.parse(c.toString('utf8')); } catch (_) { return; } P.falou = Date.now();
            if (m.id) { const f = fila.get(m.id); if (f) { fila.delete(m.id); f(m); } } else if (m.method === 'Inspector.detached' && !m.sessionId) cai(m.params?.reason || 'desligada'); else if (m.method === 'Inspector.targetCrashed' && !m.sessionId) cai('a página morreu'); else try { P.aoOuvir?.(m); } catch (_) {} };
        s.on('connect', () => s.write(`GET ${u.pathname} HTTP/1.1\r\nHost: 127.0.0.1:${u.port}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ${chave}\r\nSec-WebSocket-Version: 13\r\n\r\n`));
        s.on('error', e => cai(e.message)); s.on('close', () => cai('conexão fechada'));
        s.on('data', d => { ped.push(d); tem += d.length; if (tem < falta) return;   // só junta os pedaços quando a mensagem inteira chegou
            let buf = ped.length === 1 ? ped[0] : Buffer.concat(ped, tem); const resto = q => { ped = buf.length ? [buf] : []; tem = buf.length; falta = q; };
            if (!aberto) { const i = buf.indexOf('\r\n\r\n'); if (i < 0) return resto(buf.length + 1); if (!/^HTTP\/1\.1 101/.test(buf.toString('latin1', 0, 20))) return cai('a página recusou a conexão'); buf = buf.subarray(i + 4); aberto = true; res(P); }
            for (;;) { if (buf.length < 2) return resto(2); let n = buf[1] & 127, o = 2; if (n === 126) { if (buf.length < 4) return resto(4); n = buf.readUInt16BE(2); o = 4; } else if (n === 127) { if (buf.length < 10) return resto(10); n = Number(buf.readBigUInt64BE(2)); o = 10; } if (buf.length < o + n) return resto(o + n);
                const fim = buf[0] & 128, op = buf[0] & 15, c = Buffer.from(buf.subarray(o, o + n)); buf = buf.subarray(o + n);
                if (op === 8) return cai('conexão fechada'); if (op === 9) { manda(10, c); continue; } if (op > 2) continue; partes.push(c); if (!fim) continue;
                const t = partes.length === 1 ? partes[0] : Buffer.concat(partes); partes = []; chega(t); if (!P.vivo) return; } });
        setTimeout(() => { if (!aberto) cai('a página não respondeu'); }, 15000);
    });
}

// ---------------------------------------------------------------- contas de uma sessão
const mediana = v => { const a = v.filter(Number.isFinite).sort((x, y) => x - y), m = a.length >> 1; return !a.length ? null : a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
// subida (por minuto) do PISO: a memória anda em serra (enche e limpa), então conta o menor valor de cada minuto; mediana de todas as retas
function subida(A, campo) { const M = new Map(); for (const a of A) if (a.min >= BASE_MIN && a[campo] != null) { const k = Math.floor(4 * a.min / BASE_MIN); if (!M.has(k) || a[campo] < M.get(k)[1]) M.set(k, [a.min, a[campo]]); } const P = [...M.values()]; if (P.length < 3) return null; const r = []; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) r.push((P[j][1] - P[i][1]) / (P[j][0] - P[i][0])); return mediana(r); }
const base = A => mediana(A.filter(a => a.min >= BASE_MIN && a.min < BASE_MIN + 1.5).map(a => a.mb));
const BRACO = { L: 'sem CAIXA-LOTE', N: 'sem N.U.N.C.' };
const LE = `(()=>{const w=window,o={sid:w.__CAIXA_SID||null,f:w.frameCount|0};try{o.cr=w.world.getAllActiveEntities().length}catch(_){}try{o.v=w.nunc.versao;const q=w.nunc.quem&&w.nunc.quem();o.b=q?q.b:null}catch(_){}try{o.lote=w.caixaLoteOff!==true}catch(_){}try{o.plat=!!document.querySelector('iframe[name=platonia-no-hub]')}catch(_){}return JSON.stringify(o)})()`;

async function medirSessao(alvo) {
    const p = await ponte(alvo.url), le = async e => (await p.pede('Runtime.evaluate', { expression: e, returnByValue: true })).result?.value; let caiu = null; p.aoCair = m => { caiu = m; };
    let e = null; for (let i = 0; i < 40 && !caiu; i++) { try { e = JSON.parse(await le(LE)); if (e.sid) break; } catch (_) {} await espera(3000); }
    if (!e || !e.sid) { p.fecha(); return; }
    const sid = e.sid, ini = parseInt(sid.slice(0, 8), 36) || Date.now(), A = []; let ps = await processos(), alvoPs = ps.find(x => RENDER.test(x.nome)), topo = ps, tPs = Date.now(), avisou = false, fim = null;
    diz(`\n════ sessão das ${hora(ini)} · ${BRACO[e.b] || 'tudo ligado'} · ${e.v || 'sem N.U.N.C.'} · processo ${alvoPs ? alvoPs.pid : '?'} ════`);
    if (!alvoPs) diz('não achei o processo da página: vou medir só a memória livre do celular');
    while (!caiu) {
        const t0 = Date.now(), r = await sh((alvoPs ? `dumpsys meminfo ${alvoPs.pid}; ` : '') + 'echo; echo "##"; cat /proc/meminfo', 25000), [a, b = ''] = r.txt.split('##'), peso = lerPeso(a), liv = lerLivre(b);
        if (alvoPs && peso.mb == null && !avisou && !/No process/i.test(a)) { avisou = true; fs.writeFileSync(CASA + '/copo_peso_cru.txt', r.txt); diz('não entendi o peso que o Android mandou; guardei a resposta em ~/copo_peso_cru.txt'); }
        let js = null; if (!caiu) try { const x = JSON.parse(await le(LE)); if (x.sid !== sid) { fim = 'recarregou'; break; } e = { ...e, ...x }; const h = await p.pede('Runtime.getHeapUsage'); js = { usado: h.usedSize / 1048576, reservado: h.totalSize / 1048576, buffers: h.backingStorageSize != null ? h.backingStorageSize / 1048576 : null }; } catch (_) {}
        const min = (Date.now() - ini) / 60000; if (peso.mb != null || (liv.livre != null && !alvoPs)) {
            const am = { min, mb: peso.mb, swap: peso.swap, livre: liv.livre, sl: liv.swapLivre, js: js?.usado ?? null, jr: js?.reservado ?? null, bu: js?.buffers ?? null, cr: e.cr ?? null, f: e.f }; A.push(am); if (A.length > 1500) A.splice(BASE_MIN * 6, 1);
            const B = base(A), S = subida(A, 'mb'); diz(`${hora(Date.now())} · min ${n1(min)} · página ${n0(am.mb)} MB · celular livre ${n0(am.livre)} MB (+${n0(am.sl)} de swap) · JS ${n0(am.js)}${am.bu != null ? '+' + n0(am.bu) : ''} · ${am.cr ?? '?'} criaturas · quadro ${am.f}${S != null ? ` · sobe ${n1(S)} MB/min` : ''}${e.plat ? ' · Platônia aberta' : ''}`);
            if (!caiu) le(`window.__copo=${JSON.stringify({ q: Date.now(), mb: am.mb == null ? null : Math.round(am.mb), livre: am.livre == null ? null : Math.round(am.livre), base: B == null ? null : Math.round(B), sobe: S == null ? null : +S.toFixed(1) })};1`).catch(() => {});
        }
        if (Date.now() - tPs > 60000 && !caiu) { tPs = Date.now(); const x = await processos(); if (x.length) topo = x; if (alvoPs && x.length && !x.some(y => y.pid === alvoPs.pid)) { caiu = caiu || 'o processo sumiu'; } }
        while (!caiu && Date.now() - t0 < CADA) await espera(250);
    }
    const q = Date.now(); p.fecha(); if (!A.length) return;
    let por = fim; if (!por) { await espera(2500); const vivo = alvoPs && (await processos()).some(x => x.pid === alvoPs.pid); const m = alvoPs && (await mortes()).L.filter(x => x.pid === alvoPs.pid && Math.abs(x.q - q) < 180000).pop(); por = m ? m.hoje : vivo ? 'a página foi fechada, o processo continua' : 'o processo morreu, sem laudo do Android';
        if (alvoPs && !vivo) { const g = await sh(`logcat -d -b all -t 4000 | grep -iE 'lowmemorykiller|lmkd|am_kill|am_proc_died' | grep -w ${alvoPs.pid} | tail -2`, 15000), l = g.txt.trim(); if (l) por += `\nno registro do Android: ${l.slice(0, 400)}`; } }
    const u = A[A.length - 1], B = base(A), S = subida(A, 'mb'), reg = { sid, ini, min: +((q - ini) / 60000).toFixed(1), b: e.b || null, v: e.v || null, base: B, sobe: S, sobeJs: subida(A, 'js'), sobeBuffers: subida(A, 'bu'), ultimo: u.mb, livreFim: u.livre, swapFim: u.sl, livreMin: Math.min(...A.map(a => a.livre ?? Infinity)), por, cr: u.cr, f: u.f, outros: topo.filter(x => x.pid !== alvoPs?.pid).slice(0, 6).map(x => [x.nome.slice(0, 40), Math.round(x.mb)]) };
    try { fs.appendFileSync(DADOS, JSON.stringify(reg) + '\n'); } catch (_) {}
    diz(`\n──── fim da sessão das ${hora(ini)}: viveu ${n1(reg.min)} min · ${BRACO[reg.b] || 'tudo ligado'} ────`);
    diz(`por que acabou: ${por}`);
    diz(`peso da página: ${n0(B)} MB no minuto ${BASE_MIN} → ${n0(u.mb)} MB no fim · subiu ${n1(S)} MB/min (JS ${n1(reg.sobeJs)}${reg.sobeBuffers != null ? `, buffers ${n1(reg.sobeBuffers)}` : ''})`);
    diz(`memória livre do celular no fim: ${n0(u.livre)} MB (+${n0(u.sl)} de swap)`); diz(`os outros maiores: ${reg.outros.map(([a, b]) => `${a} ${b}`).join(' · ')}`);
    diz('para comparar, em novembro: ~611 MB no minuto 4, subida de 5,5 a 8 MB/min, morte entre 558 e 752 MB');
}

function resumo() {
    let L = []; try { L = fs.readFileSync(DADOS, 'utf8').trim().split('\n').map(l => { try { return JSON.parse(l); } catch (_) { return null; } }).filter(Boolean); } catch (_) {}
    if (!L.length) return console.log('nenhuma sessão medida ainda');
    console.log('\n— sessões medidas —'); for (const x of L.slice(-20)) console.log(`${dia(x.ini)} · ${n0(x.min)} min · ${BRACO[x.b] || 'tudo ligado'} · ${n0(x.base)} → ${n0(x.ultimo)} MB · sobe ${n1(x.sobe)}/min · livre no fim ${n0(x.livreFim)} · ${String(x.por).split('\n')[0]}`);
    console.log('\n— por tipo (medianas) —'); for (const b of ['L', 'N', null]) { const g = L.filter(x => (x.b || null) === b && x.por !== 'recarregou'); if (g.length) console.log(`${BRACO[b] || 'tudo ligado'}: ${g.length} sessões · vive ${n0(mediana(g.map(x => x.min)))} min · base ${n0(mediana(g.map(x => x.base)))} MB · sobe ${n1(mediana(g.map(x => x.sobe)))} MB/min · livre no fim ${n0(mediana(g.map(x => x.livreFim)))} MB`); }
}

// ================================================================ LAUDO: uma sessão, a resposta (P-LAUDO-1 no PREREGISTRO)
// Fase 1, até o minuto 4: só olha. Pesa a cada 2 s, lê as gavetas a cada 20 s, e o amostrador do próprio V8 anota quem criou o que continua
//   vivo; por 40 s ele conta também o que já foi recolhido, para dizer quem mais suja.
// Fase 2, 8 blocos de 50 s (e mais 8, se der empate): tudo ligado (A) ou sem as novidades de 22/12 (B), na ordem ABBABAAB ou no espelho dela,
//   sorteada. A cada troca, uma faxina na memória do JS: o que sai era lixo, o que fica está preso por alguém. Compara-se piso com piso.
// Fase 3, só se a fase 2 acusar as novidades: mais 8 blocos, desligando uma por vez.
// Fase 4: tudo ligado e sem faxina até a página cair (ou o minuto 45). Na queda, pergunta ao Android quem matou e escreve o laudo.
// Salva a cada minuto: se o Android matar o Termux antes da página, rodar de novo entrega o que já havia.
const V = process.env, L_QUEM = +(V.LAUDO_QUEM || 3), L_NAT = +(V.LAUDO_NATURAL || 3.8), L_BLOCO = +(V.LAUDO_BLOCO || 50) * 1000, L_OLHO = +(V.LAUDO_OLHO || 20) * 1000, L_PULSO = +(V.LAUDO_PULSO || 2), L_FIM = +(process.argv[3] || V.LAUDO_FIM || 45), L_GRAO = +(V.LAUDO_GRAO || 65536), L_SUJO = +(V.LAUDO_SUJO || 10), L_QUENTE = +(V.LAUDO_QUENTE || 25) * 1000, L_SUJA = +(V.LAUDO_SUJA || 40) * 1000;
const TUDO = 'LNCF', NOVA = { L: 'CAIXA-LOTE', N: 'N.U.N.C.', C: 'crítico-sombra', F: 'ensaio FALA' }, PARCIAL = CASA + '/copo_laudo_parcial.json';
const MB = x => Number.isFinite(x) ? x / 1048576 : null, so = (a, c) => a.map(x => x[c]).filter(Number.isFinite), media = v => v.length ? v.reduce((x, y) => x + y, 0) / v.length : null, r1 = x => Number.isFinite(x) ? Math.round(x * 10) / 10 : null, sinal = x => x == null || !Number.isFinite(x) ? '—' : (x >= 0 ? '+' : '−') + n1(Math.abs(x)), ult = a => a[a.length - 1];
const grava = (arq, D) => { fs.writeFileSync(arq + '.novo', JSON.stringify(D, (k, v) => typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 100) / 100 : v)); fs.renameSync(arq + '.novo', arq); };

// ---------------------------------------------------------------- a balança: um só shell aberto no Android, uma pesagem a cada 2 s
const lerStatus = t => { const k = n => { const m = new RegExp('^' + n + ':\\s+(\\d+)', 'm').exec(t); return m ? +m[1] / 1024 : null; }, an = k('RssAnon'), sw = k('VmSwap') || 0, rss = k('VmRSS'), d = /TOTAL/.test(t) ? lerPeso(t).mb : null;   // mb = só o que é dela (sem o código do navegador, que é dividido com o Spck)
    return { mb: an != null ? an + (k('RssShmem') || 0) + sw : rss != null ? rss + sw : d, sw, vm: k('VmSize'), th: +(/^Threads:\s+(\d+)/m.exec(t) || [])[1] || null, livre: k('MemAvailable'), sl: k('SwapFree') }; };
function balanca(pid, aoSumir) {
    const B = { P: [], vivo: true, f: null, fim: false, lento: false, para() { B.fim = true; try { B.f.kill(); } catch (_) {} } };
    const liga = () => { if (B.fim) return; let r = '';
        const c = pid ? `while [ -d /proc/${pid} ]; do ${B.lento ? `dumpsys meminfo ${pid} | grep TOTAL` : `cat /proc/${pid}/status`}; cat /proc/meminfo; echo @@; sleep ${B.lento ? 8 : L_PULSO}; done; echo @FIM` : `while :; do cat /proc/meminfo; echo @@; sleep ${L_PULSO}; done`;
        const f = B.f = via === 'adb' ? spawn('adb', ['-s', serie, 'shell', c], { stdio: ['ignore', 'pipe', 'ignore'] }) : spawn('sh', [CASA + '/rish', '-c', c], { stdio: ['ignore', 'pipe', 'ignore'] });
        f.stdout.on('data', d => { r += d; for (let i; (i = r.indexOf('@@')) >= 0; r = r.slice(i + 2)) { const a = lerStatus(r.slice(0, i)); if (a.livre != null) { a.q = Date.now(); for (const k in a) if (k !== 'q') a[k] = r1(a[k]); B.P.push(a); } } if (r.includes('@FIM') && B.vivo) { B.vivo = false; aoSumir?.(Date.now()); }
            if (pid && !B.lento && B.P.length === 4 && B.P.every(a => a.mb == null)) { B.lento = true; f.kill(); } });   // o Android não deixou ler o /proc dela: pesa pelo dumpsys, mais devagar
        f.on('error', () => {}); f.on('exit', () => { if (B.vivo && !B.fim) setTimeout(liga, 1500); }); };
    liga(); return B;
}
async function oCelular() { const r = await sh('cat /proc/meminfo; echo "##"; ps -A -o PID,RSS,NAME', 20000), [a, b = ''] = r.txt.split('##'), l = lerLivre(a); return { livre: r1(l.livre), sl: r1(l.swapLivre), total: r1(l.total), ps: lerPs(b) }; }

// ---------------------------------------------------------------- dentro da página: as chaves das novidades. Se o Termux sumir, um relógio religa tudo
const CONTROLE = `(()=>{const w=window;if(w.__laudo)return 1;const Z={env_nunc_visto:0,env_nunc_vizinho:0,env_nunc_ritmo:0,'Ω_nunc_visto':0,'Ω_nunc_vizinho':0,'Ω_nunc_ritmo':0},CH={L:'caixaLoteOff',C:'criticoSombraOff',F:'macrosFalaOff'};
const L=w.__laudo={antes:null,nunc:null,ctx:null,ens:undefined,t:0,q:''};
L.tira=(q,ms)=>{if(!L.antes){try{const x=w.nunc&&w.nunc.quem&&w.nunc.quem();if(x&&!x.estado.parado&&w.nunc.pararTeste){w.nunc.pararTeste();L.parei=x.b||'-'}}catch(_){}L.ens=w.censoEnsaioCaixaOff;w.censoEnsaioCaixaOff=true;L.antes={};for(const k in CH)L.antes[k]=k==='L'?false:w[CH[k]]===true}
for(const k in CH)w[CH[k]]=q.includes(k)?true:L.antes[k];const fora=q.includes('N');
if(fora&&w.nunc&&!L.nunc){L.nunc=w.nunc;w.nunc=Object.create(L.nunc,{senseNunc:{value:()=>Z},mover:{value:(e,x,y)=>[x,y]}})}else if(!fora&&L.nunc){w.nunc=L.nunc;L.nunc=null}
const P=w.Entity&&w.Entity.prototype;if(P){if(fora&&!L.ctx&&P.buildEvaluationContext&&P.buildEvaluationContext.name==='nuncCtx'){const o=L.ctx=P.buildEvaluationContext;P.buildEvaluationContext=function(){return o.call(this,0)}}else if(!fora&&L.ctx){P.buildEvaluationContext=L.ctx;L.ctx=null}}
clearTimeout(L.t);L.q=q;if(q)L.t=setTimeout(()=>L.tira(''),ms||60000);return q};
L.solta=()=>{if(L.antes){L.tira('');w.censoEnsaioCaixaOff=L.ens}const T=w.__torneira;if(T)T.fecha();delete w.__laudo;return 1};return 1})()`;
const AVISO = t => `(()=>{let a=document.getElementById('laudoAviso');if(!${JSON.stringify(t)}){if(a)a.remove();return}if(!a){a=document.createElement('div');a.id='laudoAviso';a.style.cssText='position:fixed;left:50%;top:3px;transform:translateX(-50%);z-index:2147483647;background:rgba(0,0,0,.78);color:#7fffd4;font:11px/1.35 monospace;padding:3px 9px;border-radius:9px;pointer-events:none;max-width:94vw;text-align:center';document.body.appendChild(a)}a.textContent=${JSON.stringify(t)}})()`;
const FICHA = `(()=>{const w=window,o={};const t=(k,f)=>{try{o[k]=f()}catch(e){o[k]='erro: '+e.message}};t('titulo',()=>document.title);t('ua',()=>navigator.userAgent);t('ram',()=>navigator.deviceMemory);t('limite',()=>performance.memory&&performance.memory.jsHeapSizeLimit);t('bolso',()=>w._bolsoAtivo);t('modulos',()=>(w.__manifestoPaths||[]).length);t('nunc',()=>w.nunc&&w.nunc.versao);
t('quem',()=>{const q=w.nunc&&w.nunc.quem&&w.nunc.quem();return q?{b:q.b,parado:q.estado.parado,sessoes:q.sessoes,veredito:q.veredito}:null});t('fusao',()=>{const s=w.fusaoWorkersStats&&w.fusaoWorkersStats();return s?{agora:s.hospedadosAgora,hosp:s.hospedados.map(x=>x.nome+' '+x.kb+' KB'),reais:s.reais.map(x=>x.motivo+' '+x.kb+' KB')}:null});t('chaves',()=>Object.keys(w).filter(k=>/(Off|Legad[oa])$/.test(k)&&w[k]===true));t('vidas',()=>JSON.parse(localStorage.getItem('braco_workers3')||'[]'));t('hub',()=>w._caixaBuild||null);
t('guardado',()=>{let n=0;const M=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),v=localStorage.getItem(k).length;n+=v;M.push([k,v])}return{n,top:M.sort((a,b)=>b[1]-a[1]).slice(0,8)}});return JSON.stringify(o)})()`;
const OLHO = `(()=>{const w=window,o={sid:w.__CAIXA_SID||null,f:w.frameCount|0,vis:document.visibilityState==='hidden'?0:1};try{o.cr=w.world.getAllActiveEntities().length}catch(_){}try{const m=w.tf.memory();o.tt=m.numTensors;o.tf=Math.round(m.numBytes/104857.6)/10;if(m.numBytesInGPU)o.tg=Math.round(m.numBytesInGPU/104857.6)/10}catch(_){}try{const c=w.__frameCusto;o.ms=c.somaMs;o.n=c.n}catch(_){}try{const s=w.__workerStats;o.wn=s.created;o.wv=s.alive}catch(_){}try{o.tira=w.__laudo.q}catch(_){}try{if(document.querySelector('iframe[name=platonia-no-hub]'))o.plat=1}catch(_){}try{o.marca=w._bbTrail[(w._bbIdx-1)&(w._bbTrail.length-1)]}catch(_){}return JSON.stringify(o)})()`;
// cada nó da página vai para a conta do painel (id) mais próximo acima dele
const PAINEIS = `(()=>{const M=new Map(),D=new WeakMap(),W=document.createTreeWalker(document,NodeFilter.SHOW_ALL);let n=0,x=W.currentNode;while(x){n++;const p=x.parentNode;let d=(p&&D.get(p))||'documento';if(x.nodeType===1){if(x.id)d='#'+x.id;else if(p===document.body)d=x.tagName.toLowerCase();D.set(x,d)}M.set(d,(M.get(d)||0)+1);x=W.nextNode()}return JSON.stringify({n,L:[...M].sort((a,b)=>b[1]-a[1]).slice(0,60)})})()`;
// quem cria os blocos de dados (ArrayBuffers): só entra se essa gaveta estiver subindo. Amostra 1 a cada 256 KB criados e desconta o que o V8 recolhe
const TORNEIRA = `(()=>{const w=window;if(w.__torneira)return 1;const G=262144,K=['ArrayBuffer','Float32Array','Float64Array','Int32Array','Uint32Array','Int16Array','Uint16Array','Int8Array','Uint8Array','Uint8ClampedArray'],O={},M=new Map();let falta=G;
const R=new FinalizationRegistry(k=>{const x=M.get(k[0]);if(x)x.v-=k[1]});
const nota=(o,n)=>{falta-=n;if(falta>0)return;falta=G;const p=Math.max(n,G),lim=Error.stackTraceLimit;Error.stackTraceLimit=40;const T=(new Error().stack||'').split('\\n').slice(3).map(s=>s.trim().replace(/^at /,'').replace(/https?:\\/\\/[^/]+\\//,'')).filter(s=>!/^new Proxy|^Reflect|^new \\w+Array \\(<anonymous>\\)/.test(s));Error.stackTraceLimit=lim;const B=/\\.min\\.js/,H=T.filter(s=>!B.test(s)&&!/<anonymous>\\)?$/.test(s)),q=H.length&&B.test(T[0]||'')?H.slice(0,2).join(' ← ')+' (dentro do '+(/([\\w.-]+\\.min\\.js)/.exec(T[0])||[])[1]+')':T.slice(0,3).join(' ← ');let x=M.get(q);if(!x)M.set(q,x={v:0});x.v+=p;R.register(o,[q,p])};
for(const k of K){const T=O[k]=w[k];const P=new Proxy(T,{construct(t,a,nt){const o=Reflect.construct(t,a,nt===P?t:nt);const v=k!=='ArrayBuffer'&&a[0]&&typeof a[0]==='object'&&o.buffer===a[0];if(!v&&o.byteLength)nota(o,o.byteLength);return o}});try{Object.defineProperty(T.prototype,'constructor',{value:P,writable:true,configurable:true})}catch(_){}w[k]=P}
w.__torneira={M,le:()=>JSON.stringify([...M].map(([k,x])=>[k,x.v]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,25)),fecha(){for(const k of K){try{Object.defineProperty(O[k].prototype,'constructor',{value:O[k],writable:true,configurable:true})}catch(_){}w[k]=O[k]}delete w.__torneira}};return 1})()`;

// ---------------------------------------------------------------- as gavetas, segundo o próprio navegador (memory-infra, nível leve)
async function infra(p, pid) {
    const ev = [], antes = p.aoOuvir; let fim; const cabou = new Promise(r => { fim = r; });
    p.aoOuvir = m => { if (m.method === 'Tracing.dataCollected') { for (const e of m.params.value) if (e.ph === 'v' && e.args?.dumps?.allocators) ev.push(e); } else if (m.method === 'Tracing.tracingComplete') fim(); else antes?.(m); };
    try {
        await p.pede('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { recordMode: 'recordUntilFull', includedCategories: ['disabled-by-default-memory-infra'], excludedCategories: ['*'], memoryDumpConfig: { allowedDumpModes: ['background', 'light', 'detailed'], triggers: [] } } }, 20000);
        try { await p.pede('Tracing.requestMemoryDump', { deterministic: false, levelOfDetail: 'light' }, 45000); } finally { await p.pede('Tracing.end', {}, 20000).catch(() => {}); } await Promise.race([cabou, espera(15000)]);
    } finally { p.aoOuvir = antes; }
    const T = new Map(); for (const e of ev) T.set(e.pid, Object.assign(T.get(e.pid) || {}, e.args.dumps.allocators));
    const val = a => { const x = a?.attrs?.effective_size ?? a?.attrs?.size; return x ? parseInt(x.value, 16) / 1048576 : 0; }, quem = T.has(pid) ? pid : [...T.keys()].sort((a, b) => val(T.get(b)['v8/main']) - val(T.get(a)['v8/main']))[0], A = T.get(quem); if (!A || !val(A['v8/main'])) return null;
    const o = { pid: quem }; for (const k in A) if (!k.includes('/') && k !== 'v8' || /^v8\/[^/]+$/.test(k)) { const x = val(A[k]); if (x > 0.05) o[k] = r1(x); } return o;
}
// ---------------------------------------------------------------- quem criou o que continua vivo: soma por função (o que é do motor vai para quem chamou)
const arq = u => { try { return decodeURIComponent(u).replace(/[?#].*$/, '').split('/').pop() || 'página'; } catch (_) { return 'página'; } };
const LIB = /\.min\.js$|^(tf|tfjs|d3|umap)[\w.@-]*\.js$/i;   // o que se passa dentro de uma biblioteca vai para a função do hub que a chamou
function arrumar(head) {
    const F = new Map(), B = new Map(); let tot = 0;
    const anda = (n, cad, hub) => { const c = n.callFrame, a = c.url ? arq(c.url) : '', eu = a ? `${c.functionName || '(sem nome)'} · ${a}:${c.lineNumber + 1}` : c.functionName && !cad.length && !/^\(/.test(c.functionName) ? c.functionName + ' · motor' : null, k = eu && eu !== cad[0] ? [eu, ...cad].slice(0, 4) : cad, lib = a ? LIB.test(a) && a : hub?.lib, h = a && !lib ? { k, lib: '' } : hub ? { k: hub.k, lib: lib || '' } : lib ? { k: null, lib } : null;
        if (n.selfSize) { tot += n.selfSize; const w = h?.lib && h.k ? h.k : k, d = w[0] || '(motor)', x = F.get(d) || { v: 0, lib: 0, de: new Map() }; x.v += n.selfSize; if (h?.lib) { x.lib += n.selfSize; B.set(h.lib, (B.get(h.lib) || 0) + n.selfSize); } const s = w.slice(1).join(' ← '); x.de.set(s, (x.de.get(s) || 0) + n.selfSize); F.set(d, x); } for (const f of n.children || []) anda(f, k, h); };
    anda(head, [], null); const cem = x => Math.round(MB(x) * 100) / 100, L = [...F].map(([k, x]) => [k, cem(x.v), [...x.de].sort((a, b) => b[1] - a[1])[0][0], cem(x.lib)]).sort((a, b) => b[1] - a[1]), A = new Map(); for (const [k, v] of L) { const a = (k.split(' · ')[1] || k).replace(/:\d+$/, ''); A.set(a, (A.get(a) || 0) + v); }
    return { tot: r1(MB(tot)), F: L.filter(x => x[1] >= 0.05).slice(0, 100), A: [...A].map(([a, v]) => [a, Math.round(v * 100) / 100]).sort((a, b) => b[1] - a[1]).slice(0, 60), B: [...B].map(([a, v]) => [a, cem(v)]).sort((a, b) => b[1] - a[1]).slice(0, 6) };
}

async function laudo() {
    const D = { v: VERSAO, quando: Date.now(), notas: [], P: [], E: [], pisos: [], blocos: [], wk: [], O: [] }, nota = t => { if (!D.notas.includes(t)) { D.notas.push(t); diz('  (' + t + ')'); } };
    D.mortesAntes = (await mortes()).L.filter(m => ehPagina(m)).slice(-16).map(m => ({ q: m.q, r: m.r, st: m.st, rss: m.rss, dono: m.dono })); const c0 = await oCelular(); D.antes = { livre: c0.livre, sl: c0.sl, total: c0.total, aberta: c0.ps.some(x => RENDER.test(x.nome) && x.mb > 150), ps: c0.ps.slice(0, 10).map(x => [x.nome.slice(0, 44), Math.round(x.mb)]) };
    diz(`\nLAUDO. Agora abra o hub no Spck e deixe a simulação andar, com a tela ligada, sem trocar de app nem abrir a Platônia.\nEu aviso no alto da página em que pé está. Dura de ${n0(Math.min(15, L_FIM))} a ${n0(L_FIM)} min.`);

    // ---- a ligação com a página; se só o adb cair, religa e continua
    let p = null, caiu = null, ger = 0, B = null, parou = false; const alvos = new Map(), ses = new Map(), acabou = (m, q = Date.now()) => { if (!caiu) { caiu = m; D.fimQ = q; } };
    const le = async (e, ms) => (await p.pede('Runtime.evaluate', { expression: e, returnByValue: true }, ms)).result?.value, avisa = t => { if (p?.vivo) le(AVISO(t)).catch(() => {}); };
    const ouvir = m => { const s = m.params?.sessionId;
        if (m.method === 'Target.attachedToTarget') { const t = m.params.targetInfo; if (t.type && !/worker/i.test(t.type)) return; let w = alvos.get(t.targetId); if (!w) { w = { nome: '', nasceu: Date.now(), js: null, h: [] }; alvos.set(t.targetId, w); D.wk.push(w); } delete w.morreu; ses.set(s, w); if (w.nome) return; const tit = t.title && !/^blob:|^https?:/.test(t.title) ? t.title : '';
            p.pede('Runtime.evaluate', { expression: "(()=>{const T=Function.prototype.toString,K=Object.keys(self).filter(k=>{try{return typeof self[k]==='function'&&!/\\[native code\\]/.test(T.call(self[k]))}catch(_){return false}});return JSON.stringify([self.name||'',K.filter(k=>k!=='onmessage').slice(0,40),typeof self.onmessage==='function'?T.call(self.onmessage).replace(/\\s+/g,' ').slice(0,70):''])})()", returnByValue: true }, 15000, s).then(r => { const [n, k, om] = JSON.parse(r.result.value); w.nome = n || (k.includes('registrarTransicao') ? 'vigia da caixa-preta (C.A.I.X.A.)' : '') || tit || (k.length ? 'Worker com ' + k.slice(0, 3).join(', ') : om ? 'Worker que começa com ' + om : arq(t.url || '')); }).catch(() => { w.nome = w.nome || tit || 'viveu pouco demais para dizer o nome'; }); }
        else if (m.method === 'Target.detachedFromTarget') { const w = ses.get(s); if (w) { w.morreu = Date.now(); ses.delete(s); } } };
    const abrir = async () => { const a = await acharPagina().catch(() => null); if (!a) return false; ses.clear(); p = await ponte(a.url); p.aoOuvir = ouvir; await p.pede('Inspector.enable').catch(() => {}); await p.pede('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: false, flatten: true }).catch(() => nota('este WebView não mostra os Workers')); return true; };
    const amostrar = async () => { try { await p.pede('HeapProfiler.enable'); await p.pede('HeapProfiler.startSampling', { samplingInterval: L_GRAO }, 60000); ger++; } catch (_) { if (p.vivo) nota('o amostrador não ligou'); } };
    const religar = async () => { const q = Date.now(), por = p.motivo; if (/gone|crash|morreu/i.test(por)) return acabou(por, q);
        for (let i = 0; i < 24 && !caiu; i++) { await espera(i ? 2500 : 900); if (caiu) return; const ps = await processos(); if (ps.length && D.pid && !ps.some(x => x.pid === D.pid)) return acabou('o processo morreu', q); if (!ps.length) await ligar();
            try { if (await abrir()) { const e = JSON.parse(await le(OLHO)); if (e.sid !== D.sid) return acabou('recarregou', q); D.religou = (D.religou || 0) + 1; await amostrar(); diz('  (a ligação com a página caiu e voltou)'); return; } } catch (_) {} } acabou('a ligação com a página caiu e não voltou', q); };
    let q0 = 0; while (!await abrir().catch(() => false)) { if (++q0 === 14) diz('ainda não vejo o hub. Se ele já está aberto: feche o Spck nos recentes, abra de novo, e confira se o adb continua ligado'); await espera(2000); if (q0 % 10 === 0) await ligar(); }
    const aoSair = () => { if (parou) process.exit(1); parou = true; console.log('\nparando: escrevo o laudo em alguns segundos (não aperte de novo)…'); acabou('você parou'); }; process.on('SIGINT', aoSair);
    await amostrar(); let e = null; for (let i = 0; i < 120 && !caiu; i++) { try { e = JSON.parse(await le(OLHO)); if (e.sid) break; } catch (_) { if (!p.vivo && !await abrir().catch(() => false)) await espera(1500); } await espera(1500); }
    if (!e?.sid) { diz('achei a página, mas a caixa-preta do hub não respondeu: feche e abra o hub, e rode de novo'); p.fecha(); process.off('SIGINT', aoSair); return null; }
    D.sid = e.sid; D.ini = parseInt(e.sid.slice(0, 8), 36) || Date.now(); const min = () => (Date.now() - D.ini) / 60000, acha = async () => (await processos()).find(x => RENDER.test(x.nome)); let R = await acha(); for (let i = 0; !R && i < 5 && !caiu; i++) { await espera(2000); R = await acha(); }
    const pesar = pid => { B?.para(); D.pid = pid; B = balanca(pid, q => { acabou('o processo morreu', q); p.fecha(); }); D.P = B.P; }; if (!R) nota('não achei o processo da página: sem o peso, só as gavetas'); pesar(R?.pid ?? null);
    diz(`\n════ laudo · sessão das ${hora(D.ini)} · processo ${D.pid ?? '?'} ════`);

    // ---- uma leitura das gavetas (não força nada)
    let torn = false, bu0 = null, infraOff = 0, dito = 0, perfilQ = 0, outrosQ = 0, salvoQ = Date.now(), prox = 0, f0 = -1; const peso = n => mediana(so(B.P.slice(-n), 'mb')), perfil = async () => arrumar((await p.pede('HeapProfiler.getSamplingProfile', {}, 60000)).profile.head);
    const olha = async () => {
        const a = { q: Date.now(), min: r1(min()) };
        try { const x = JSON.parse(await le(OLHO)); if (x.sid !== D.sid) { acabou('recarregou'); return a; } Object.assign(a, x); delete a.sid; const h = await p.pede('Runtime.getHeapUsage'); a.js = r1(MB(h.usedSize)); a.jr = r1(MB(h.totalSize)); a.bu = r1(MB(h.backingStorageSize)); const d = await p.pede('Memory.getDOMCounters'); a.nos = d.nodes; a.ouv = d.jsEventListeners;
            let w = 0, wu = 0, wb = 0; for (const [s, x2] of [...ses]) { try { const g = await p.pede('Runtime.getHeapUsage', {}, 4000, s); x2.js = r1(MB(g.totalSize)); x2.u = r1(MB(g.usedSize)); x2.b = r1(MB(g.backingStorageSize) || 0); } catch (_) {} w += x2.js || 0; wu += x2.u || 0; wb += x2.b || 0; } a.wk = r1(w); a.wu = r1(wu); a.wb = r1(wb); a.nw = ses.size; } catch (_) { a.mudo = Date.now() - p.falou; }
        a.mb = r1(peso(3)); D.E.push(a); if (caiu) return a;
        if (!D.chaves && p.vivo) try { const x = await le('window.nunc?1:0'); if (x || min() >= L_QUEM) { await le(CONTROLE); await le("__laudo.tira('')"); const b = await le("__laudo.parei||''"); D.chaves = { min: a.min, nunc: x, era: b }; if (b) nota(`até o minuto ${n1(a.min)} o teste do N.U.N.C. deixava desligado: ${NOVA[b] || 'nada'}. Encerrei esse teste: este o substitui`); } } catch (_) {}   // assim que o N.U.N.C. carrega: a fase 1 já é com tudo ligado
        if (a.bu != null && D.t3) { bu0 = bu0 ?? a.bu; if (!torn && a.bu - bu0 >= L_SUJO) { torn = true; try { await le(TORNEIRA); D.torneiraQ = Date.now(); } catch (_) {} } }
        if (Date.now() - outrosQ > 2.5 * L_OLHO) { outrosQ = Date.now(); try { const l = (await processos()).filter(x => x.pid !== D.pid).slice(0, 14).map(x => [x.nome.slice(-40), Math.round(x.mb), x.pid]); if (l.length) D.O.push({ min: a.min, l }); } catch (_) {} }
        const u = ult(B.P); if (u) le(`window.__copo=${JSON.stringify({ q: Date.now(), mb: a.mb == null ? null : Math.round(a.mb), livre: Math.round(u.livre), base: D.pisos[0] ? Math.round(D.pisos[0].mb) : null, sobe: null })};1`).catch(() => {});
        if (Date.now() - dito > 1.45 * L_OLHO) { dito = Date.now(); diz(`${hora(Date.now())} · min ${n1(min())} · página ${n0(a.mb)} MB · livre ${n0(u?.livre)}+${n0(u?.sl)} · JS ${n0(a.js)} · dados ${n0(a.bu)} · Workers ${a.nw ?? '?'} (${n0(a.wk)}) · ${a.cr ?? '?'} criaturas · quadro ${a.f ?? '?'} · ${D.fase}`); }
        if (Date.now() - salvoQ > 3 * L_OLHO) { salvoQ = Date.now(); try { grava(PARCIAL, { ...D, fimQ: Date.now(), motivo: 'o Termux foi fechado no meio' }); } catch (_) {} }
        return a;
    };
    const respira = async (ate, vivo) => { while (!caiu && Date.now() < ate) { if (!p.vivo) { await religar(); continue; }
        if (Date.now() >= prox) { prox = Date.now() + L_OLHO; await olha(); if (vivo && !caiu && p.vivo && Date.now() - perfilQ > 3 * L_OLHO) { perfilQ = Date.now(); const x = await perfil().catch(() => null); if (x) D.vivo1 = { min: r1(min()), ger, ...x }; } } await espera(Math.min(250, Math.max(20, ate - Date.now()))); } };
    const faxina = async () => { const t0 = Date.now(); try { await p.pede('HeapProfiler.collectGarbage', {}, 120000); } catch (_) { if (caiu || !p.vivo) return null; nota('uma faxina demorou demais'); } const pausa = Date.now() - t0; await Promise.all([...ses.keys()].map(s => p.pede('HeapProfiler.collectGarbage', {}, 8000, s).catch(() => {}))); return pausa; };   // a página e, depois, cada Worker: cada um guarda o próprio lixo
    const sujeira = async () => { try { await p.pede('HeapProfiler.stopSampling', {}, 60000); await p.pede('HeapProfiler.startSampling', { samplingInterval: L_GRAO * 4, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true }, 60000); const a = Date.now(); await respira(a + L_SUJA); if (caiu || !p.vivo) return; const x = arrumar((await p.pede('HeapProfiler.stopSampling', {}, 60000)).profile.head); D.suja = { min: r1(min()), dt: (Date.now() - a) / 60000, tot: x.tot, F: x.F.slice(0, 40), A: x.A.slice(0, 30), B: x.B }; } catch (_) {} if (!caiu && p.vivo) await amostrar(); };   // tudo o que foi criado nesse minuto, vivo ou não: quem mais cria é quem mais suja
    // faxina → (troca as chaves) → espera assentar → lê tudo. O que se compara é o piso, não o pico
    const piso = async (cheio, tira) => {
        const x = { antes: r1(peso(3)), ger, passa: tira ?? '' }; x.pausa = await faxina(); if (x.pausa == null) return null; x.q = Date.now(); let h = null; try { h = await p.pede('Runtime.getHeapUsage'); } catch (_) {}
        if (tira != null && p.vivo) try { await le(`__laudo.tira(${JSON.stringify(tira)},${L_BLOCO * 3 + 60000})`); } catch (_) {}
        const raj = D.pid && !B.lento ? sh(`for i in 1 2 3 4 5 6 7; do cat /proc/${D.pid}/status; echo @@; sleep 0.4; done`, 12000) : null;   // o piso é o menor peso logo depois da faxina, antes de a sujeira voltar
        prox = Infinity; await respira(x.q + L_PULSO * 3000 + 700); if (caiu) return null; const S = [...so(B.P.filter(a => a.q > x.q + 600), 'mb'), ...(raj ? so((await raj).txt.split('@@').map(lerStatus), 'mb') : [])]; const o = await olha(); o.piso = 1; Object.assign(x, o, { q: x.q, mb: r1(S.length ? Math.min(...S) : peso(1)), min: r1((x.q - D.ini) / 60000) }); if (h) Object.assign(x, { js: r1(MB(h.usedSize)), jr: r1(MB(h.totalSize)), bu: r1(MB(h.backingStorageSize)) }); prox = Date.now() + L_OLHO; if (caiu) return null;
        if (infraOff < 2) try { x.inf = await infra(p, D.pid); if (!x.inf) throw 0; } catch (_) { if (p.vivo && !caiu && ++infraOff === 2) nota('este WebView não entregou as gavetas de fora do JS'); }
        try { x.quem = await perfil(); } catch (_) { if (p.vivo && !caiu) nota('o amostrador não respondeu'); } if (torn) try { x.torn = JSON.parse(await le('window.__torneira?__torneira.le():"[]"')).map(([k, v]) => [k, r1(MB(v))]); } catch (_) {}
        if (cheio) try { x.dom = JSON.parse(await le(PAINEIS, 60000)); x.dom.vivos = (await p.pede('Memory.getDOMCounters')).nodes; } catch (_) {} for (const w of ses.values()) w.h.push([x.min, w.js]); if (x.f == null) return null; D.pisos.push(x); return x;
    }, pisoCerto = async (...a) => { for (let i = 0; i < 3 && !caiu; i++) { const x = await piso(...a); if (x) return x; if (!p.vivo && !caiu) await religar(); } return null; };
    const nome = q => q === '' ? 'tudo ligado' : q === TUDO ? 'novidades desligadas' : 'sem ' + NOVA[q]; let de = null;
    const blocos = async (S, fase, titulo) => { for (let i = 0; i < S.length && de && !caiu && min() < L_FIM; i++) { D.fase = `${titulo}, bloco ${i + 1} de ${S.length}: ${nome(S[i])}`; avisa(`laudo · ${titulo} · bloco ${i + 1} de ${S.length} · não troque de app`); await respira(de.q + L_BLOCO); if (caiu) return; const g = Date.now(), ate = await pisoCerto(i % 4 === 3, S[i + 1] ?? ''); if (!ate) return;
        const N = D.P.filter(a => a.q > de.q + 8000 * Math.min(1, L_BLOCO / 50000) && a.q < g), t = (ate.q - de.q) / 60000; D.blocos.push({ fase, q: S[i], i: D.blocos.length, min: t, f: ate.f - de.f, ms: ate.ms - de.ms, n: ate.n - de.n, mb: ate.mb - de.mb, js: ate.js - de.js, bu: ate.bu - de.bu, wk: ate.wk - de.wk, lixo: ate.antes - ate.mb, nivel: N.length ? media(so(N, 'mb')) : null, agua: N.length ? media(so(N, 'mb')) - (de.mb + ate.mb) / 2 : null, fora: D.E.some(a => a.q > de.q && a.q < ate.q && a.vis === 0) || undefined }); de = ate; } };

    // ---- fase 1: como ela é
    D.fase = 'fase 1, só olhando'; avisa('laudo · fase 1: só olhando · não troque de app'); await respira(D.ini + L_QUEM * 60000); try { D.ficha = JSON.parse(await le(FICHA, 60000)); D.disco = (await p.pede('Runtime.evaluate', { expression: "navigator.storage.estimate().then(e=>Math.round(e.usage/104857.6)/10)", awaitPromise: true, returnByValue: true }, 20000)).result?.value ?? null; } catch (_) { if (p.vivo) nota('não consegui ler a ficha da página'); }
    for (let i = 0; !caiu && ((ult(D.E)?.f ?? 0) < 30 || ult(D.E).f === f0); i++) { f0 = ult(D.E)?.f ?? 0; if (i) { avisa('laudo · a simulação está parada: aperte Iniciar'); D.fase = 'a simulação está parada: aperte Iniciar no hub'; } await respira(Date.now() + 3 * L_OLHO / 4 + 500); }
    if (!caiu) { D.t3 = Date.now(); D.f3 = ult(D.E)?.f; perfilQ = Date.now(); try { D.perfil3 = { min: r1(min()), ger, ...await perfil() }; } catch (_) {} try { D.inf3 = await infra(p, D.pid); if (D.inf3 && D.pid && D.inf3.pid !== D.pid) { nota(`o processo ${D.pid} não era o da página: passei a pesar o ${D.inf3.pid}`); pesar(D.inf3.pid); D.t3 = Date.now(); } } catch (_) { infraOff++; } }
    D.fase = 'fase 1, só olhando'; avisa('laudo · fase 1: só olhando · não troque de app'); const tNat = Math.max(D.ini + L_NAT * 60000, D.t3 + (L_NAT - L_QUEM) * 40000); if (!caiu) await sujeira(); await respira(tNat, true); if (!caiu && D.pid) D.pss = r1(lerPeso((await sh(`dumpsys meminfo ${D.pid}`, 30000)).txt).mb);
    // ---- fases 2 e 3: blocos com e sem as novidades
    if (!caiu) { try { await le(CONTROLE); } catch (_) {} const espelho = Math.random() < 0.5; D.ordem = [...'ABBABAAB'].map(c => (c === 'A') !== espelho ? '' : TUDO); diz(`${hora(Date.now())} · começam os blocos: a cada ${n0(L_BLOCO / 1000)} s uma faxina, e a página para 1 a 3 s`); D.quente = { q: Date.now(), mb: r1(peso(3)) };
        await faxina(); await respira(Date.now() + L_QUENTE); de = await pisoCerto(true, D.ordem[0]); await blocos(D.ordem, 2, 'fase 2');   // a 1ª faxina tira a sobra do carregamento, que demora a voltar para o celular: só a 2ª vale como piso
        const olhaJa = n => !caiu && D.blocos.length === n ? julgar({ ...D, fimQ: Date.now() }) : null; let ja = olhaJa(8);
        if (ja?.novDiz === 'não separou') { diz(`${hora(Date.now())} · empate: ainda não dá para separar do acaso. Prorrogação de 8 blocos`); await blocos([...'ABBABAAB'].map(c => c === 'A' ? '' : TUDO), 2, 'fase 2, prorrogação'); ja = olhaJa(16); }
        if (ja && (ja.novDiz === 'culpadas' || ja.lixoDiz === 'culpadas')) { diz(`${hora(Date.now())} · as novidades pesam: agora desligo uma por vez`); await le(`__laudo.tira('L',${L_BLOCO * 3 + 60000})`).catch(() => {}); await blocos(['L', 'N', 'C', 'F', 'F', 'C', 'N', 'L'], 3, 'fase 3'); } }
    // ---- fase 4: tudo ligado, sem faxina, até cair
    if (!caiu) { try { await le(`__laudo.tira('')`); } catch (_) {} D.q4 = Date.now(); D.mb4 = r1(peso(3)); D.fase = 'fase 4, sem faxina até cair'; diz(`${hora(D.q4)} · os blocos acabaram: já dá para responder. Agora deixo encher sozinha até cair, ou até o minuto ${n0(L_FIM)} (Ctrl+C encerra)`); avisa(`laudo · última fase: deixo encher até cair, ou até o minuto ${n0(L_FIM)}`); await respira(D.ini + L_FIM * 60000, true); }
    acabou('limite'); D.motivo = caiu; if (p.vivo) { try { await p.pede('Runtime.evaluate', { expression: 'window.__laudo&&__laudo.solta()' }, 15000); await p.pede('HeapProfiler.stopSampling', {}, 15000); await le(AVISO('laudo pronto: pode abrir o Termux'), 5000); le("setTimeout(()=>{const a=document.getElementById('laudoAviso');if(a)a.remove()},90000);1").catch(() => {}); } catch (_) {} await espera(200); p.fecha(); }
    B.para(); D.minhas = Math.round(process.memoryUsage().rss / 1048576); try { grava(PARCIAL, D); } catch (_) {} process.off('SIGINT', aoSair); if (caiu === 'recarregou' && D.blocos.length < 4) { diz('a página recarregou antes de dar para comparar: recomeço com a nova'); fs.rmSync(PARCIAL, { force: true }); return laudo(); } return D;
}
async function autopsia(D) {   // quem matou: pode rodar minutos depois, porque o Android guarda
    await espera(2500); const ps = await processos(); D.vivo = !D.pid || !ps.length ? null : ps.some(x => x.pid === D.pid); D.outros = ps.filter(x => x.pid !== D.pid).slice(0, 10).map(x => [x.nome.slice(0, 44), Math.round(x.mb)]); if (D.vivo !== false) return D;
    const m = (await mortes()).L.filter(x => x.pid === D.pid && Math.abs(x.q - D.fimQ) < 600000).pop(); D.morte = m ? { q: m.q, r: m.r, st: m.st, rss: m.rss, desc: m.desc } : null;
    const g = await sh(`logcat -d -b all -t 8000 | grep -iE 'lowmemorykiller|lmkd|am_kill|am_proc_died|crash detected|Fatal signal|out of memory|render process' | tail -60`, 25000), L = g.txt.split('\n').filter(l => l.trim()); D.registro = L.filter(l => new RegExp(`\\b${D.pid}\\b`).test(l) || /crash detected|out of memory/i.test(l)).slice(-8).map(l => l.slice(0, 420)); D.outrasMortes = L.filter(l => /lowmemorykiller.*\bkill/i.test(l) && !new RegExp(`\\b${D.pid}\\b`).test(l)).length; return D;
}

// ---------------------------------------------------------------- do que foi medido à resposta. Só contas sobre D: dá para refazer com `reler`
const T95 = [6.31, 2.92, 2.35, 2.13, 2.02, 1.94, 1.89, 1.86, 1.83, 1.81, 1.80, 1.78, 1.77, 1.76, 1.75, 1.75, 1.74, 1.73, 1.73, 1.72];   // t de uma cauda, 95%
// Com poucos blocos o acaso pode parecer pequeno por sorte. Então o balanço que medi no hub de verdade (s0, em MB) entra na conta como mais 4 observações
const AMPARO = 4, S0 = { peso: 8, vivo: 3, fina: 5, lixo: 6 };
function contraste(a, b, s0 = 0) { if (a.length < 2 || b.length < 2) return null; const h = s0 ? AMPARO / 2 : 0, v = x => { const m = media(x); return (x.reduce((s, y) => s + (y - m) ** 2, 0) + h * s0 * s0) / (x.length - 1 + h) / x.length; }, va = v(a), vb = v(b), se = Math.sqrt(va + vb), gl = se > 0 ? (va + vb) ** 2 / (va ** 2 / (a.length - 1 + h) + vb ** 2 / (b.length - 1 + h)) : a.length + b.length - 2, d = media(a) - media(b), t = T95[Math.max(0, Math.min(T95.length - 1, Math.floor(gl) - 1))]; return { a: media(a), b: media(b), d, lo: d - t * se, hi: d + t * se }; }
// mínimos quadrados: y ≈ Σ b·x. Devolve cada b, o erro dele e os graus de liberdade
function mq(X, y, s0 = 0) {
    const n = X.length, k = X[0]?.length; if (n <= k) return null; const A = Array.from({ length: k }, (_, i) => [...Array.from({ length: k }, (_, j) => X.reduce((s, r) => s + r[i] * r[j], 0)), ...Array.from({ length: k }, (_, j) => +(i === j))]);
    for (let i = 0; i < k; i++) { let p = i; for (let r = i + 1; r < k; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]]; const d = A[i][i]; if (Math.abs(d) < 1e-9) return null; A[i] = A[i].map(v => v / d); for (let r = 0; r < k; r++) if (r !== i) { const f = A[r][i]; A[r] = A[r].map((v, j) => v - f * A[i][j]); } }
    const I = A.map(r => r.slice(k)), Xy = Array.from({ length: k }, (_, i) => X.reduce((s, r, m) => s + r[i] * y[m], 0)), b = I.map(r => r.reduce((s, v, j) => s + v * Xy[j], 0)), h = s0 ? AMPARO : 0, s2 = (X.reduce((s, r, m) => s + (y[m] - r.reduce((q, v, j) => q + v * b[j], 0)) ** 2, 0) + h * s0 * s0) / (n - k + h); return { b, se: b.map((_, i) => Math.sqrt(Math.max(0, s2 * I[i][i]))), gl: n - k + h };
}
// quanto o piso sobe com (A) e sem (B) as novidades: uma reta só para todos os pisos, com inclinação própria em cada condição, e um termo para o
// que a troca de condição muda NA HORA (isso não é encher). Se o número de criaturas andou, entra também. `livres`: blocos com degrau próprio.
// O acaso pode vir de dois jeitos: cada pesagem erra um pouco (conta feita nos pisos) ou o peso vagueia, criatura nasce, criatura morre (conta
// feita nas diferenças entre pisos). Não sei qual manda no celular, então faço as duas e fico com a margem que cobre ambas
function comparaPisos(F, B, livres, relogio, valor, s0) {
    const X = [], y = [], cr = so(F.slice(0, B.length + 1), 'cr'), gente = cr.length === B.length + 1 && B.length - livres.length >= 6 && Math.max(...cr) - Math.min(...cr) >= 3; let a = 0, b = 0;
    for (let i = 0; i <= B.length; i++) { if (i) { const d = relogio(B[i - 1]); if (!(d > 0)) return null; if (B[i - 1].q === '') a += d; else b += d; } const v = F[i] && valor(F[i]); if (!Number.isFinite(v)) return null; X.push([1, a + b, (a - b) / 2, +(F[i].passa === ''), ...(gente ? [F[i].cr] : []), ...livres.map(k => +(i > k))]); y.push(v); }
    const m = mq(X, y, s0), z = mq(X.slice(1).map((r, i) => r.slice(1).map((v, k) => v - X[i][k + 1])), y.slice(1).map((v, i) => v - y[i]), s0 * 1.4); if (!m || !z) return null;
    const te = x => T95[Math.min(T95.length, x.gl) - 1], faixa = k => { const e = m.se[k] * te(m), f = z.se[k - 1] * te(z); return [Math.min(m.b[k] - e, z.b[k - 1] - f), Math.max(m.b[k] + e, z.b[k - 1] + f)]; }, med = m.b[1], d = m.b[2], [lo, hi] = faixa(2), [horaLo, horaHi] = faixa(3), g = 4 + gente;
    return { a: med + d / 2, b: med - d / 2, d, lo, hi, hora: m.b[3], horaLo, horaHi, porCriatura: gente ? m.b[4] : null, linha: (ta, tb, i) => m.b[0] + med * (ta + tb) + d * (ta - tb) / 2 + (B[i].q === '' ? m.b[3] : 0) + (gente ? m.b[4] * (F[i].cr + F[i + 1].cr) / 2 : 0) + livres.reduce((s, k, j) => s + (i > k ? m.b[g + j] : 0), 0) };
}
// a subida de uma série de pisos: mediana das inclinações, ou, se houve um degrau no bloco k, reta com degrau
function inclina(T, Y, k = -1) { const t = T.map(x => x - T[0]); if (k >= 0) { const m = mq(t.map((x, i) => [1, x, +(i > k)]), Y); if (m) return { r: m.b[1], base: m.b[0], degrau: m.b[2] }; } const r = reta(t, Y); return { r, base: mediana(Y.map((y, i) => y - r * t[i])), degrau: 0 }; }
const VIVO = x => x.js + x.bu + (x.wu || 0) + (x.wb || 0);   // o que o JS da página e dos Workers guarda de verdade, sem folga de motor
const culpa = (c, minimo) => !c ? 'poucos blocos' : c.a < minimo ? 'nada enche' : c.lo > 0 && c.d >= c.a / 2 ? 'culpadas' : c.hi < c.a / 2 ? 'inocentes' : 'não separou';
const reta = (X, Y) => { const r = []; for (let i = 0; i < X.length; i++) for (let j = i + 1; j < X.length; j++) if (Number.isFinite(Y[i]) && Number.isFinite(Y[j]) && X[j] > X[i]) r.push((Y[j] - Y[i]) / (X[j] - X[i])); return mediana(r); };   // mediana de todas as inclinações: um ponto fora não estraga
const EM_NOV = { 'JS da página': 137, 'JS dos Workers': 95, 'blocos de dados (ArrayBuffers)': 57, 'outros blocos do navegador': 40, 'motor do navegador (malloc)': 59, 'elementos da página (Blink)': 23, 'telas e desenho': 35, 'código e textos guardados': 33 };   // 17/11, minuto 5
function gavetas(x, comInfra) {
    const s = (...k) => k.reduce((t, y) => t + (x.inf?.[y] || 0), 0), bu = (x.bu || 0) + (x.wb || 0), g = comInfra ? { 'JS da página': s('v8/main'), 'JS dos Workers': s('v8/workers'), 'blocos de dados (ArrayBuffers)': bu, 'outros blocos do navegador': Math.max(0, s('partition_alloc') - bu), 'motor do navegador (malloc)': s('malloc'), 'elementos da página (Blink)': s('blink_gc', 'blink_objects'), 'telas e desenho': s('cc', 'canvas', 'gpu', 'skia', 'shared_memory', 'discardable', 'gpumemorybuffer'), 'código e textos guardados': s('parkable_strings', 'parkable_images', 'web_cache', 'v8/shared', 'font_caches') } : { 'JS da página': x.jr || 0, 'JS dos Workers': x.wk || 0, 'blocos de dados (ArrayBuffers)': bu };
    if (x.mb != null) g[comInfra ? 'não identificado' : 'fora do JS'] = x.mb - Object.values(g).reduce((a, b) => a + b, 0); return g;
}
function julgar(D) {
    const P = D.P.filter(a => a.mb != null), F = D.pisos, f0 = F[0], fn = ult(F), u = ult(P), J = { vida: (D.fimQ - D.ini) / 60000 }, em = (q, l) => mediana(so(P.filter(a => a.q >= q && a.q < q + l), 'mb')), sobe = (a, b) => { const k = Math.min(20000, (b - a) / 4), x = em(a, k), y = em(b - k, k); return x != null && y != null ? { de: x, ate: y, r: (y - x) / ((b - k - a) / 60000) } : null; };
    // 1) quem matou
    const m = D.morte, reg = (D.registro || []).join('\n'); J.livre = u ? u.livre + (u.sl || 0) : null;
    J.quem = D.vivo ? 'viva' : D.vivo == null ? 'sem dado' : /lowmemorykiller|lmkd/i.test(reg) || m?.r === 3 ? 'memória' : m?.r === 5 || m?.r === 2 && [4, 5, 6, 7, 11].includes(m.st) || /crash detected|Fatal signal/i.test(reg) ? 'motor' : m?.r === 2 && m.st === 9 ? 'fora' : m?.r === 10 ? 'você' : 'sem dado';
    // 2) como encheu, nos trechos em que ninguém mexeu; e o golpe final
    J.nat = D.t3 ? sobe(D.t3, D.quente?.q ?? (f0 ? f0.q - (f0.pausa || 0) : D.fimQ)) : null; J.nat4 = D.q4 && D.fimQ - D.q4 > 1.5 * L_BLOCO ? sobe(D.q4, D.fimQ) : null;
    // o alto: os últimos 45 s; se a medida parou logo depois de uma faxina, o último bloco com tudo ligado, que é como o hub anda de verdade
    if (u) { const c = Math.max(D.q4 || 0, f0 ? fn.q + 3000 : 0, u.q - 60000), z = P.filter(a => a.q >= c && a.q <= u.q - Math.min(8000, (u.q - c) / 3)); if (z.length > 4) { const r = reta(z.map(a => a.q), so(z, 'mb')); J.salto = u.mb - mediana(z.map(a => a.mb + r * (u.q - a.q))); } J.fim = mediana(so(P.slice(-5), 'mb')); { const alto = (a, b) => { const z = so(P.filter(x => x.q >= a && x.q <= b), 'mb').sort((x, y) => x - y); return z.length ? z[Math.floor(0.9 * (z.length - 1))] : J.fim; }, d = Math.max(u.q - 45000, fn?.q || 0); const k = D.blocos.map(b => b.q === '').lastIndexOf(true), n = k >= 0 && F[k + 1] ? k : F.length - 2; J.alto = F.length < 2 || P.filter(a => a.q >= d).length >= 6 ? alto(d, u.q) : alto(F[n].q, F[n + 1].q); } J.max = Math.max(...so(P, 'mb')); }
    // 3) do que é feito o peso no fim: a base (1º piso) + um degrau, se houve + o que ficou preso aos poucos + o que ainda era lixo
    const U = D.blocos.filter(b => b.fase === 2), md = mediana(so(D.blocos, 'mb')), O = [...D.blocos].sort((x, y) => y.mb - x.mb); if (O.length > 4 && O[0].mb - md >= 25 && O[0].mb - md >= 2 * (O[1].mb - md)) J.degrau = O[0]; const kd = J.degrau ? D.blocos.indexOf(J.degrau) : -1, X = F.map(x => x.q / 60000);
    if (F.length > 2 && u) { const l = inclina(X, F.map(x => x.mb), kd); J.preso = l.r; const cheio = J.alto - l.base, pre = Math.max(0, l.r) * (D.fimQ / 60000 - X[0]); J.peso = { base: l.base, degrau: l.degrau, preso: pre, lixo: cheio - l.degrau - pre, cheio }; J.parte = cheio - l.degrau >= 20 ? Math.max(0, Math.min(1, J.peso.lixo / (cheio - l.degrau))) : null; }
    J.lado = J.parte == null ? 'pouco' : J.parte >= 0.6 ? 'lixo' : J.parte <= 0.4 ? 'preso' : 'os dois';
    if (J.degrau) { const a = F[kd], b = F[kd + 1], ci = !!(a.inf && b.inf), dif = (x, y) => { const A = gavetas(x, ci), C = gavetas(y, ci), W = new Map((x.quem?.F || []).map(z => [z[0], z[1]])); return { gav: Object.keys(A).map(n => [n, C[n] - A[n]]).sort((p, q) => q[1] - p[1]), func: x.ger === y.ger ? (y.quem?.F || []).map(([k, v]) => [k, v - (W.get(k) || 0)]).sort((p, q) => q[1] - p[1]).slice(0, 3) : [] }; };
        let z = dif(a, b); if (/identificado|fora do JS/.test(z.gav[0][0]) && F[kd - 1] && !!F[kd - 1].inf === ci) { const w = dif(F[kd - 1], b); if (!/identificado|fora do JS/.test(w.gav[0][0])) z = w; } J.passo = { de: a, ate: b, gav: z.gav.slice(0, 2), func: z.func.filter(x => x[1] >= 1) }; }   // o degrau pode cair entre a pesagem e a leitura das gavetas: aí conta desde o piso anterior
    // 4) as gavetas, de piso a piso
    const K = F.filter(x => x.inf), G = K.length > 2 ? K : F, ci = G === K; if (G.length > 1) { const T = G.map(x => x.q / 60000), L = G.map(x => gavetas(x, ci)), k = J.degrau ? G.findIndex(x => x.q > J.passo.de.q) - 1 : -1; J.gav = Object.keys(L[0]).map(n => ({ n, a: L[0][n], b: ult(L)[n], r: inclina(T, L.map(g => g[n]), k).r })).sort((a, b) => b.r - a.r); } else if (f0) J.gav = Object.entries(gavetas(f0, !!f0.inf)).map(([n, a]) => ({ n, a, b: a, r: null }));
    // 5) quem guarda, no JS da página: o último piso contra o primeiro da mesma amostragem (fora o bloco do degrau)
    const Q = F.filter(x => x.quem && x.ger === fn?.ger), pula = Q.length > 3 && J.degrau && Q.includes(J.passo.de) && Q.includes(J.passo.ate) ? [J.passo.de.quem, J.passo.ate.quem, J.degrau.min] : null, par = Q.length > 1 ? [Q[0].quem, ult(Q).quem, (ult(Q).q - Q[0].q) / 60000] : D.vivo1 && D.perfil3 && D.vivo1.ger === D.perfil3.ger ? [D.perfil3, D.vivo1, D.vivo1.min - D.perfil3.min] : null;
    if (par && par[2] > 0) { const [a, b, t] = par, M = x => new Map((x || []).map(z => [z[0], z[1]])), t2 = t - (pula ? pula[2] : 0), dif = c => { const A = M(a[c]), p = M(pula?.[0][c]), q = M(pula?.[1][c]); return b[c].map(([k, v, de]) => ({ k, v, de, r: (v - (A.get(k) || 0) - ((q.get(k) || 0) - (p.get(k) || 0))) / t2 })).sort((x, y) => y.r - x.r); }; J.func = dif('F'); J.arqs = dif('A'); J.funcTot = (b.tot - a.tot - (pula ? pula[1].tot - pula[0].tot : 0)) / t2; J.cru = Q.length < 2; J.base = a; }
    // 6) as novidades: 4 blocos com, 4 sem. Um bloco com um degrau isolado, ou com a página escondida, ganha um degrau próprio e não acusa ninguém
    const livres = U.map((b, i) => b === J.degrau || b.fora ? i : -1).filter(i => i >= 0), vale = U.filter((b, i) => !livres.includes(i)), g = (q, f) => vale.filter(b => b.q === q).map(f).filter(Number.isFinite); J.nA = g('', b => b.mb).length; J.nB = g(TUDO, b => b.mb).length;
    if (J.nA > 1 && J.nB > 1) { J.cPreso = comparaPisos(F, U, livres, b => b.min, x => x.mb, S0.peso); J.cVivo = comparaPisos(F, U, livres, b => b.min, VIVO, S0.vivo); J.cFina = comparaPisos(F, U, livres, b => b.min, x => x.inf ? VIVO(x) + (x.inf.malloc || 0) + Math.max(0, (x.inf.partition_alloc || 0) - x.bu) : NaN, S0.fina); J.cQuadro = comparaPisos(F, U, livres, b => b.f / 1000, x => x.mb, S0.peso); }
    if (J.cPreso) { let a = 0, b = 0; const agua = new Map(); U.forEach((x, i) => { const m = x.min / 2; if (x.nivel != null) agua.set(x, x.nivel - J.cPreso.linha(a + (x.q === '' ? m : 0), b + (x.q === '' ? 0 : m), i)); if (x.q === '') a += x.min; else b += x.min; }); J.cLixo = contraste(g('', x => agua.get(x)), g(TUDO, x => agua.get(x)), S0.lixo); }
    const tA = U.filter(b => b.q === '').reduce((s, b) => s + b.min, 0), minimo = Math.max(3, 12 / (tA || 1)), v = J.cVivo, cl = J.cLixo && J.cLixo.a < 5 && J.lado === 'lixo' ? 'não separou' : culpa(J.cLixo, 5); let cp = culpa(J.cPreso, minimo);   // para contar como "enche", tem de somar 12 MB no tempo em que elas ficaram ligadas
    // o peso balança 6 a 11 MB de um piso a outro; os bytes vivos, 2 a 3. Então o peso sozinho não acusa: a conta fina tem de mostrar o mesmo, no JS
    // (é onde um módulo guarda) ou somada ao que o motor guarda fora dele (fila de mensagens para um Worker). E "quase nada enche" não tem culpado
    if (cp === 'nada enche' && v?.a >= minimo) cp = 'não separou';
    if (v && J.cPreso && cp !== 'nada enche') { const c = J.cPreso, prova = z => !!z && z.lo > 0 && z.d >= Math.max(minimo, z.a / 2, c.a / 3), sim = prova(v) || prova(J.cFina), nao = J.preso > 0 && (J.cFina ? v.hi < J.preso / 2 && J.cFina.d + J.cFina.hi < J.preso : v.hi < J.preso / 4 && c.d < c.a / 2); cp = sim ? (cp === 'inocentes' ? 'não separou' : 'culpadas') : cp === 'culpadas' ? 'não separou' : cp === 'não separou' && nao ? 'inocentes' : cp; }
    if (J.lado === 'pouco' && cp === 'culpadas') cp = 'não separou';
    // cada lado que pesa é julgado por si, mesmo quando o outro pesa mais
    J.presoDiz = cp; J.lixoDiz = cl; J.lados = !J.cPreso ? [] : [...(J.lado !== 'lixo' || J.peso.preso >= 12 ? [['o que fica preso', cp]] : []), ...(J.lado === 'lixo' || J.lado === 'os dois' || J.peso?.lixo >= 20 ? [['o lixo', cl]] : [])]; J.novDiz = !J.lados.length ? 'poucos blocos' : J.lados.some(x => x[1] === 'culpadas') ? 'culpadas' : J.lados.every(x => x[1] === J.lados[0][1]) ? J.lados[0][1] : J.lados.some(x => x[1] === 'não separou') ? 'não separou' : 'inocentes';
    J.uma = [...TUDO].map(k => { const v = D.blocos.filter(b => b.fase === 3 && b.q === k); const vivo = v.map(b => { const i = D.blocos.indexOf(b); return F[i + 1] ? (VIVO(F[i + 1]) - VIVO(F[i])) / b.min : NaN; }); return v.length ? { k, n: v.length, r: vivo.every(Number.isFinite) ? media(vivo) : media(v.map(b => b.mb / b.min)), agua: media(so(v, 'agua')) } : null; }).filter(Boolean); if (J.uma.length > 2) { const c = J.lados.find(x => x[1] === 'culpadas')?.[0] === 'o lixo' ? 'agua' : 'r', o = [...J.uma].sort((a, b) => a[c] - b[c]), m = mediana(o.slice(1).map(x => x[c])); J.qual = m > 0 && o[0][c] <= 0.65 * m ? o[0].k : null; } const sq = q => { const b = U.filter(x => x.q === q && x.f > 0); return b.length ? b.reduce((s, x) => s + x.min * 60, 0) / b.reduce((s, x) => s + x.f, 0) : null; }; J.quadro = [sq(''), sq(TUDO)];
    // 7) o lixo em pé, por gaveta: o que cada uma tinha a mais no meio dos blocos do que nos pisos em volta
    if (D.blocos.length) { const v = { 'JS da página': x => x.jr, 'JS dos Workers': x => x.wk, 'blocos de dados (ArrayBuffers)': x => (x.bu || 0) + (x.wb || 0) }, l = Object.entries(v).map(([n, f]) => [n, media(D.blocos.map((b, i) => { const e = D.E.filter(z => !z.piso && z.jr != null && z.q > F[i].q && z.q < F[i + 1].q).map(f); return e.length ? media(e) - (f(F[i]) + f(F[i + 1])) / 2 : null; }).filter(Number.isFinite))]).filter(x => x[1] != null), tot = media(so(D.blocos, 'agua')); if (l.length && tot != null) J.sujo = { tot, l: [...l, ['fora do JS', tot - l.reduce((s, x) => s + x[1], 0)]].sort((a, b) => b[1] - a[1]) }; }
    // 8) os outros programas: de quando a medição começou até o fim
    const o3 = (D.O || []).filter(x => !D.t3 || x.min >= (D.t3 - D.ini) / 60000 - 0.1), de = new Map(o3[0]?.l.map(x => [x[2], x[1]])); if (o3.length > 1) J.outros = ult(o3).l.filter(x => !/copo|node|termux|adb/i.test(x[0]) && (de.has(x[2]) || x[1] >= 60)).map(([n, m, pid]) => ({ n, a: de.get(pid) ?? null, b: m, d: m - (de.get(pid) ?? 0) })).sort((x, y) => y.d - x.d);   // o mesmo processo no começo e no fim, ou um que abriu no meio
    const e3 = D.E.filter(x => x.tt != null && (!D.t3 || x.q >= D.t3)); if (e3.length > 1) J.tens = [e3[0], ult(e3)];
    // 9) Workers
    const dep = D.t3 ? D.wk.filter(w => w.nasceu > D.t3) : [], C = new Map(); for (const w of dep) C.set(w.nome, (C.get(w.nome) || 0) + 1); J.wk = { nasceram: dep.length, porMin: D.t3 ? dep.length / ((D.fimQ - D.t3) / 60000) : null, vivos: D.wk.filter(w => !w.morreu || w.morreu >= D.fimQ - 3000), quem: [...C].sort((a, b) => b[1] - a[1]), sobe: D.wk.filter(w => w.h?.length > 2).map(w => ({ nome: w.nome, a: w.h[0][1], b: ult(w.h)[1], r: reta(w.h.map(x => x[0]), w.h.map(x => x[1])) })).sort((a, b) => b.r - a.r) };
    // 10) o copo e a base, contra novembro
    J.copoMenor = J.quem !== 'viva' && J.fim != null && J.fim < 500; J.baseMaior = D.pss != null ? D.pss - 611 : null; return J;
}
const porque = m => m.r === 3 ? 'falta de memória' : m.r === 2 && m.st === 9 ? 'morta por fora (sinal 9)' : m.r === 5 || m.r === 2 ? 'o motor quebrou' : m.r === 10 ? 'fechada por você' : m.r === 12 ? 'o app que a mostrava morreu' : m.r === 1 ? 'saiu sozinha' : 'outro motivo';
function laudoTexto(D) {
    const J = julgar(D), L = [], ri = '─'.repeat(40), mm = x => `${sinal(x)} MB/min`, m3 = D.t3 ? n0((D.t3 - D.ini) / 60000) : '?';
    L.push(`══ LAUDO DA QUEDA · C.O.P.O. ${D.v} ══`, `sessão de ${dia(D.ini)} · viveu ${n1(J.vida)} min · ${[...D.E].reverse().find(x => x.f)?.f ?? '?'} quadros · até ${Math.max(0, ...so(D.E, 'cr'))} criaturas · ${D.blocos.length} blocos`, ri);
    const QUEM = { memória: 'o Android, por FALTA DE MEMÓRIA no celular', motor: 'o próprio motor do navegador quebrou: não foi o Android limpando memória', fora: `alguém de fora matou o processo (sinal 9), e o Android não registrou que foi por memória${J.livre != null && J.livre < 300 ? `; mas só restavam ${n0(J.livre)} MB, então é quase certo que foi` : ''}`, você: 'você fechou o app', viva: `ninguém, a página não caiu (${D.motivo === 'limite' ? `parei no minuto ${n0(J.vida)}` : D.motivo})`, 'sem dado': `não deu para saber (${D.motivo})` };
    L.push('1. QUEM MATOU', '   ' + QUEM[J.quem]); for (const l of (D.registro || []).slice(-2)) L.push('   Android: ' + l.replace(/^.*?(lowmemorykiller|lmkd|am_kill|am_proc_died|crash detected|Fatal signal)/i, '$1').slice(0, 230));
    const C = new Map(); for (const x of D.mortesAntes || []) C.set(porque(x), (C.get(porque(x)) || 0) + 1); if (C.size) L.push(`   os ${D.mortesAntes.length} encerramentos de antes, segundo o Android: ${[...C].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${n}× ${k}`).join(' · ')}`);
    const u = ult(D.P); if (u) L.push(`   no fim: página ${n0(J.fim)} MB (pico ${n0(J.max)}) · livre no celular ${n0(u.livre)} MB + ${n0(u.sl)} de swap${u.th ? ` · ${u.th} linhas de execução · endereços ${n1(u.vm / 1024)} GB` : ''}`); if (D.antes?.livre != null) L.push(`   antes do hub abrir${D.antes.aberta ? ' (já estava aberto)' : ''}: livre ${n0(D.antes.livre)} MB + ${n0(D.antes.sl)} de swap, de ${n0(D.antes.total)}`);
    L.push('2. COMO ENCHEU'); if (J.nat) L.push(`   minuto ${m3} em diante, sem eu mexer: ${n0(J.nat.de)} → ${n0(J.nat.ate)} MB${(D.quente?.q ?? D.fimQ) - D.t3 > 80000 || J.quem === 'viva' && L_NAT < 3 ? `, ${mm(J.nat.r)}` : ' (trecho curto)'}`); if (J.nat4) L.push(`   no fim, sem faxina: ${n0(J.nat4.de)} → ${n0(J.nat4.ate)} MB, ${mm(J.nat4.r)}`); if (J.salto != null && J.quem !== 'viva') L.push(J.salto > 60 ? `   e um SALTO final: ${sinal(J.salto)} MB acima do que já vinha subindo, nos últimos segundos` : `   sem salto final (${sinal(J.salto)} MB acima do que já vinha subindo)`);
    if (J.passo) L.push(`   um DEGRAU de ${sinal(J.degrau.mb)} MB entre os minutos ${n1(J.passo.de.min)} e ${n1(J.passo.ate.min)} (quadros ${J.passo.de.f} a ${J.passo.ate.f}): ${J.passo.gav.map(([n, v]) => `${n} ${sinal(v)}`).join(' · ')}${J.passo.func.length ? ` · ${J.passo.func.map(([k, v]) => `${k} ${sinal(v)}`).join(' · ')}` : ''}`);
    if (J.outros?.length) L.push('   os outros programas, no mesmo tempo: ' + J.outros.slice(0, 3).map(x => `${x.n} ${x.a == null ? 'abriu' : n0(x.a)} → ${n0(x.b)}`).join(' · ') + ' MB'); L.push('3. DO QUE É FEITO O PESO NO FIM'); if (J.peso) L.push(`   ${n0(J.alto)} MB, no alto dos últimos segundos = ${n0(J.peso.base)} que já estavam no 1º piso (minuto ${n0(D.pisos[0].min)}) ${J.degrau ? `+ ${n0(J.peso.degrau)} do degrau ` : ''}+ ${n0(J.peso.preso)} que ficaram presos aos poucos ${J.peso.lixo < 0 ? '−' : '+'} ${n0(Math.abs(J.peso.lixo))} de lixo`, `   preso: ${mm(J.preso)} · lixo: cada faxina devolveu ${n0(media(D.pisos.map(x => x.antes - x.mb)))} MB, em ${n1(media(so(D.pisos, 'pausa')) / 1000)} s`); else L.push('   poucas faxinas: não deu para separar'); if (J.sujo) L.push(`   o lixo em pé, na média dos blocos: ${n0(J.sujo.tot)} MB = ${J.sujo.l.map(([n, v]) => `${n} ${n0(v)}`).join(' · ')}`);
    if (J.gav) { L.push(`4. EM QUE GAVETA (1º piso → último; entre parênteses, novembro)`); for (const g of J.gav.filter(x => Math.abs(x.r || 0) >= 0.3 || x.b >= 15)) L.push(`   ${mm(g.r).padStart(13)}  ${g.n}: ${n0(g.a)} → ${n0(g.b)}${EM_NOV[g.n] ? ` (${EM_NOV[g.n]})` : ''}`); }
    if (J.tens) { const [a, b] = J.tens; L.push(`   tensores do TF.js: ${a.tt} → ${b.tt} (${n1(a.tf)} → ${n1(b.tf)} MB${b.tg ? `, ${n1(b.tg)} na placa de vídeo` : ''})`); }
    if (J.func?.length) { L.push(`5. QUEM GUARDA, no JS da página${J.cru ? ' (com lixo no meio)' : ''}: ${mm(J.funcTot)} ao todo`); for (const f of J.func.filter(x => x.r > 0.02).slice(0, 7)) L.push(`   ${mm(f.r).padStart(13)}  ${f.k} (${n1(f.v)} MB)${f.de ? '\n                    ← ' + f.de.split(' ← ').slice(0, 2).join(' ← ') : ''}`); L.push('   por arquivo, o que cresce: ' + J.arqs.slice(0, 5).map(x => `${x.k} ${sinal(x.r)}`).join(' · '), `   por arquivo, o que já pesava: ` + J.base.A.slice(0, 6).map(([a, v]) => `${a} ${n1(v)}`).join(' · ')); }
    if (D.suja?.F?.length) { const x = D.suja; L.push(`   QUEM MAIS SUJA (tudo o que foi criado num minuto, vivo ou não): ${n0(x.tot / x.dt)} MB/min ao todo`); for (const [k, v, de, b] of x.F.slice(0, 7)) L.push(`   ${n1(v / x.dt).padStart(7)} MB/min  ${k}${b > 0.5 * v ? ' (dentro de biblioteca)' : ''}${de ? '\n                    ← ' + de.split(' ← ').slice(0, 2).join(' ← ') : ''}`); L.push('   por arquivo: ' + x.A.slice(0, 6).map(([a, v]) => `${a} ${n0(v / x.dt)}`).join(' · ') + (x.B?.length ? ` · e, disso, por dentro do ${x.B.slice(0, 2).map(([a, v]) => `${a} ${n0(v / x.dt)}`).join(', ')}` : '')); }
    const T = D.pisos.map(x => x.torn).filter(x => x?.length).pop(); if (T) { L.push('   quem criou os blocos de dados:'); for (const [k, v] of T.slice(0, 5)) L.push(`   ${n1(v).padStart(6)} MB  ${k.slice(0, 220)}`); }
    if (J.wk.porMin != null) { L.push(`   Workers: ${J.wk.vivos.length} vivos no fim · nasceram ${n1(J.wk.porMin)} por minuto${J.wk.quem.length ? ': ' + J.wk.quem.slice(0, 4).map(([n, k]) => `${k}× ${n}`).join(' · ') : ''}`); const s = J.wk.sobe.slice(0, 3); if (s.length) L.push('   os que mais crescem: ' + s.map(w => `${w.nome} ${n0(w.a)} → ${n0(w.b)} MB`).join(' · ')); }
    const X = D.pisos.filter(x => x.dom), n = D.pisos.filter(x => x.nos != null); if (n.length > 1) { const a = new Map(X[0]?.dom.L || []), g = X.length > 1 ? ult(X).dom.L.map(([k, v]) => [k, v - (a.get(k) || 0)]).filter(x => x[1] > 300).sort((x, y) => y[1] - x[1]).slice(0, 4) : []; L.push(`   elementos da página: ${n[0].nos} → ${ult(n).nos}${X.length && ult(X).dom.vivos ? ` (${Math.max(0, ult(X).dom.vivos - ult(X).dom.n)} soltos, fora da página)` : ''}${g.length ? ' · cresceram: ' + g.map(([k, v]) => `${k} +${v}`).join(' · ') : ''}`); }
    L.push('6. AS NOVIDADES DE 22/12 TÊM CULPA?'); const c = J.cPreso, z = J.cLixo; if (c) { L.push(`   o que fica preso: com elas ${mm(c.a)} (${J.nA} blocos), sem elas ${mm(c.b)} (${J.nB}); diferença entre ${sinal(c.lo)} e ${sinal(c.hi)} → ${J.presoDiz}`); if (J.cVivo) L.push(`   só o que o JS guarda (a conta fina, que balança menos): com elas ${mm(J.cVivo.a)}, sem elas ${mm(J.cVivo.b)}; diferença entre ${sinal(J.cVivo.lo)} e ${sinal(J.cVivo.hi)}`); if (Math.abs(c.hora) >= 10) L.push(`   ligá-las muda o peso na hora: ${sinal(c.hora)} MB (entre ${sinal(c.horaLo)} e ${sinal(c.horaHi)})`); if (c.porCriatura != null) L.push(`   descontado o vaivém das criaturas: ${sinal(c.porCriatura)} MB por criatura`); if (z) L.push(`   o lixo em pé: com elas ${n0(z.a)} MB, sem elas ${n0(z.b)}; diferença entre ${sinal(z.lo)} e ${sinal(z.hi)} → ${J.lixoDiz}`); } else L.push('   a página não viveu o bastante para comparar');
    if (J.uma.length) L.push('   desligando uma por vez, na conta fina: ' + J.uma.map(x => `sem ${NOVA[x.k]} ${mm(x.r)}, lixo ${n0(x.agua)} MB (${x.n})`).join(' · ')); if (J.quadro[0] && J.quadro[1]) L.push(`   um quadro leva ${n0(J.quadro[0] * 1000)} ms com elas e ${n0(J.quadro[1] * 1000)} ms sem`);
    L.push('7. CONTRA NOVEMBRO'); if (D.pss) L.push(`   peso antes da 1ª faxina, medido do mesmo jeito: ${n0(D.pss)} MB (era 611 a 634 entre os minutos 4 e 5; caía entre 558 e 752)`); if (D.outros?.length) L.push('   os outros maiores no celular: ' + D.outros.slice(0, 6).map(([a, b]) => `${a} ${b}`).join(' · ') + ` · esta ferramenta ${D.minhas ?? '?'}`);
    const K = D.ficha; if (K && typeof K === 'object') L.push(`   cópia leve dos módulos: ${K.bolso > 0 ? `em uso (${K.bolso})` : 'NÃO está em uso'} · ${K.modulos ?? '?'} módulos · hub ${K.hub ?? '?'} · ${K.nunc || 'sem N.U.N.C.'} · guardado no celular: ${D.disco ?? '?'} MB${Array.isArray(K.chaves) && K.chaves.length ? ' · desligados: ' + K.chaves.slice(0, 8).join(', ') : ''}`);
    L.push(ri, 'RESPOSTA', ...resposta(D, J).map(x => ' • ' + x.replace(/\.\.$/, '.').replace(/\.\. /g, '. '))); if (D.E.some(x => x.plat)) D.notas.includes('a Platônia foi aberta') || D.notas.push('a Platônia foi aberta'); if (D.blocos.some(b => b.fora)) L.push(`(${D.blocos.filter(b => b.fora).length} blocos não valeram: a página ficou escondida)`); if (D.notas.length) L.push('observações: ' + D.notas.join(' · ')); return { L, J };
}
function resposta(D, J) {
    const R = [], g = (J.gav || []).filter(x => x.r != null && x.r > 0), f = J.func?.[0]; R.push({ memória: 'Quem matou: o Android, por falta de memória.', motor: 'Quem matou: o próprio motor do navegador, que quebrou por dentro.', fora: 'Quem matou: algo de fora, sem registro de falta de memória.', você: 'A página foi fechada por você.', viva: 'A página não caiu nesta sessão.', 'sem dado': 'Não sei quem fechou a página.' }[J.quem]);
    if (J.salto > 60 && J.quem !== 'viva') R.push(`O golpe final foi um salto de ${n0(J.salto)} MB em segundos.`); if (J.degrau) R.push(`Um degrau sozinho somou ${n0(J.degrau.mb)} MB por volta do quadro ${J.passo?.de.f ?? '?'}.`);
    if (J.peso) R.push({ pouco: `${J.degrau ? 'Fora o degrau' : 'Depois da montagem'}, quase nada enche: o peso já nasce com a página.`, lixo: `O que enche é LIXO (${n0(Math.min(J.peso.lixo, J.peso.cheio))} de ${n0(J.peso.cheio - J.peso.degrau)} MB): ela suja mais rápido do que a faxina automática recolhe.`, preso: `O que enche é memória PRESA (${n0(Math.min(J.peso.preso, J.peso.cheio))} de ${n0(J.peso.cheio - J.peso.degrau)} MB, ${sinal(J.preso)} por minuto).`, 'os dois': `Enche pelos dois lados: ${n0(J.peso.preso)} MB presos e ${n0(J.peso.lixo)} de lixo.` }[J.lado]);
    else if (J.quem !== 'viva') { const z = D.suja; R.push(`Ela caiu antes de eu separar lixo de memória presa${J.nat ? `; vinha subindo ${sinal(J.nat.r)} MB por minuto` : ''}. Vale rodar mais uma sessão.`); if (z?.F?.length) R.push(`Quem mais suja: ${z.F[0][0]} (${n0(z.F[0][1] / z.dt)} de ${n0(z.tot / z.dt)} MB por minuto).`); }
    if (J.sujo && (J.lado === 'lixo' || J.lado === 'os dois')) { const [n, v] = J.sujo.l[0], z = D.suja; if (J.sujo.tot >= 5 && v >= 0.4 * J.sujo.tot) R.push(`O lixo fica em: ${n} (${n0(Math.min(v, J.sujo.tot))} de ${n0(J.sujo.tot)} MB, na média).`); if (z?.F?.length) R.push(`Quem mais suja, no JS da página: ${z.F[0][0]} (${n0(z.F[0][1] / z.dt)} de ${n0(z.tot / z.dt)} MB por minuto).`); }
    if (J.preso >= 3 && J.lado !== 'pouco' && g.length) { R.push(`A gaveta que mais sobe: ${g[0].n} (${g[0].r > J.preso ? '' : sinal(g[0].r) + ' de '}${sinal(Math.max(J.preso, g[0].r))} por minuto).`); const T = D.pisos.map(x => x.torn).filter(x => x?.length).pop(), w = J.wk.sobe[0], X = D.pisos.filter(x => x.dom), a = new Map(X[0]?.dom.L || []), dg = X.length > 1 ? ult(X).dom.L.map(([k, v]) => [k, v - (a.get(k) || 0)]).sort((x, y) => y[1] - x[1])[0] : null;
        if (/ArrayBuffers/.test(g[0].n) && T) R.push(`Quem mais cria esses blocos: ${T[0][0].split(' ← ')[0]}.`); else if (/Workers/.test(g[0].n) && w?.r > 0) R.push(`O Worker que mais cresce: ${w.nome} (${n0(w.a)} → ${n0(w.b)} MB).`); else if (/elementos/.test(g[0].n) && dg?.[1] > 300) R.push(`O painel que mais cresce: ${dg[0]} (+${dg[1]} elementos).`); else if (f && f.r >= 0.3 * J.preso) R.push(`Quem mais guarda: ${f.k} (${sinal(f.r)} por minuto).`); else if (J.func && J.funcTot >= 0.5 * J.preso) R.push('Nenhuma função sozinha guarda muito: é uma cauda longa.'); }
    const S = J.lados, igual = S.every(x => x[1] === S[0][1]), qual = J.uma.length && J.novDiz === 'culpadas' ? (J.qual ? ` Sozinha, a que mais pesa é ${NOVA[J.qual]}.` : ' Uma por vez, nenhuma se destacou.') : '';
    if (S.length > 1 && !igual) R.push(`As novidades de 22/12: ${S.map(([n, d]) => `${n}, ${{ culpadas: 'são a causa principal', inocentes: 'não são a causa', 'nada enche': 'é pouco com elas ligadas', 'não separou': 'não deu para separar' }[d]}`).join('; ')}.${qual}`);
    else R.push({ culpadas: `As novidades de 22/12 SÃO a causa principal.${qual}`, inocentes: 'As novidades de 22/12 que dá para desligar NÃO são a causa.', 'nada enche': 'As novidades de 22/12 não são a causa: com elas ligadas quase nada se acumula.', 'poucos blocos': 'A página não viveu o bastante para julgar as novidades de 22/12.', 'não separou': 'Sobre as novidades de 22/12: não deu para separar do acaso.' }[J.novDiz]);
    { const c = J.cVivo || J.cPreso, z = J.cLixo; if (J.presoDiz === 'não separou' && c && J.preso >= 3 && c.hi - c.lo < 4 * J.preso && S.some(x => x[0] === 'o que fica preso')) R.push(`Do que fica preso (${sinal(J.preso)} por minuto), a parte delas está entre ${sinal(c.lo)} e ${sinal(c.hi)}.`); if (J.lixoDiz === 'não separou' && z && S.some(x => x[0] === 'o lixo')) R.push(`Do lixo em pé (${n0(z.a)} MB com elas), a parte delas está entre ${sinal(z.lo)} e ${sinal(z.hi)}.`); }
    if (/culpadas|inocentes/.test(J.novDiz) && J.nA + J.nB < 6) R.push(`Essa parte se apoia em só ${J.nA + J.nB} blocos: trate como indício, não como prova.`);
    if (J.cPreso?.horaLo > 0 && J.cPreso.hora >= 30) R.push(`Só por estarem ligadas, elas pesam ${n0(J.cPreso.hora)} MB a mais.`);
    { const o = J.outros?.[0], w = J.nat && J.fim != null ? J.fim - J.nat.de : null; if (o && w != null && o.d >= 60 && o.d > w) R.push(`Quem mais cresceu no celular não foi a página: foi ${o.n} (+${n0(o.d)} MB, contra ${sinal(w)} dela).`); }
    if (J.baseMaior >= 60) R.push(`Ela já começa ${n0(J.baseMaior)} MB mais pesada do que em novembro.`); if (J.copoMenor) R.push(`Ela morreu pesando só ${n0(J.fim)} MB (em novembro, de 558 para cima): o celular tinha menos espaço para ela.`); return R;
}
async function entregar(D) {
    const { L } = laudoTexto(D), T = L.join('\n'), d = new Date(D.ini), z = n => String(n).padStart(2, '0'), base = `copo_laudo_${z(d.getMonth() + 1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}`, a = `${CASA}/${base}.txt`, b = `${CASA}/${base}.json`; console.log('\n' + T); try { fs.appendFileSync(DIARIO, T + '\n'); } catch (_) {} fs.writeFileSync(a, T + '\n'); grava(b, D); fs.rmSync(PARCIAL, { force: true });
    let ok = 0; for (const x of [a, b]) { const n = x.split('/').pop(); if (via === 'adb' && (await roda('adb', ['-s', serie, 'push', x, '/sdcard/Download/' + n], 60000)).ok) { ok++; continue; } for (const y of ['/sdcard/Download/', CASA + '/storage/downloads/']) try { fs.copyFileSync(x, y + n); ok++; break; } catch (_) {} }
    console.log(ok === 2 ? `\x07\nGuardei dois arquivos na pasta Download: ${base}.txt e ${base}.json\nMande os dois na conversa.` : `\x07\nO laudo está em ~/${base}.txt (não consegui copiar para a pasta Download). Mande fotos desta tela.`);
}

// ---------------------------------------------------------------- celular: o que mudou no aparelho, sem precisar do hub (só lê)
const BOA = new Date(2026, 11, 21, 11, 43).getTime(), RUIM = new Date(2026, 11, 22, 1, 28).getTime();   // fim da última sessão longa (50 min) e começo da primeira curta (11 min), hora do aparelho
const lerRss = t => { const m = /^([\d.]+)\s*([KMG])?B?$/i.exec(t || ''); if (!m) return null; const v = +m[1] * ({ K: 1 / 1024, M: 1, G: 1024 }[(m[2] || 'K').toUpperCase()]); return v > 0 ? v : null; };
function lerPacotes(txt) {   // o 1º bloco de cada app é o que está em uso; os "Hidden system packages" vêm depois e são a versão de fábrica
    const o = new Map(); let a = null;
    for (const l of txt.split('\n')) {
        let m = /^\s*Package \[([^\]]+)\]/.exec(l); if (m) { a = o.has(m[1]) ? null : { nome: m[1], versao: null, q: null }; if (a) o.set(m[1], a); continue; }
        if (!a) continue; if ((m = /versionName=(\S+)/.exec(l)) && !a.versao) a.versao = m[1];
        if ((m = /lastUpdateTime=(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d)/.exec(l)) && !a.q) a.q = Date.parse(m[1].replace(' ', 'T'));
    }
    return [...o.values()];
}
function lerDisco(txt, app) {   // dumpsys diskstats: listas paralelas; o Android refaz a conta mais ou menos uma vez por dia
    const l = n => { const m = new RegExp(n + ':\\s*(\\[.*\\])').exec(txt); try { return m ? JSON.parse(m[1]) : []; } catch (_) { return []; } }, N = l('Package Names'), i = N.indexOf(app);
    return i < 0 ? null : { app: l('App Sizes')[i] / 1048576, dados: l('App Data Sizes')[i] / 1048576, cache: l('Cache Sizes')[i] / 1048576 };
}
async function celular() {
    const C = { quando: Date.now(), cru: {} }, T = [], poe = t => { T.push(t); }, pega = async (k, c, ms = 30000) => { const r = await sh(c, ms); C.cru[k] = r.txt.slice(0, 400000) + (r.erro ? '\n[erro] ' + r.erro.slice(0, 300) : ''); return r.txt; };
    console.log('\nolhando o celular… (menos de um minuto)');
    const M = lerMortes(await pega('mortes', 'dumpsys activity exit-info')), wv = await pega('webview', 'dumpsys webviewupdate'), pk = await pega('pacotes', "dumpsys package packages | grep -E '^ *Package \\[|versionName=|lastUpdateTime='", 90000);
    const mem = await pega('memoria', 'cat /proc/meminfo; echo "##"; ps -A -o PID,RSS,NAME'), up = await pega('ligado', 'cat /proc/uptime'), df = await pega('disco', 'df -k /data'), ds = await pega('apps', 'dumpsys diskstats', 60000);
    const lg = await pega('registro', "logcat -d -b all -t 20000 | grep -iE 'lowmemorykiller|lmkd|am_kill|am_low_memory' | tail -120", 40000);
    // 1. as quedas
    const Q = M.filter(ehPagina).slice(-12), pesa = m => lerRss(m.rss) ?? lerRss(m.pss), app = Q.length ? Q[Q.length - 1].dono : (M.find(m => /spck/i.test(m.nome + m.dono)) || {}).dono;
    poe('1. QUEDAS DA PÁGINA QUE O ANDROID GUARDOU'); if (!Q.length) poe(M.length ? `   nenhuma de página (guardou ${M.length} de outros programas)` : '   o Android não entregou a lista');
    for (const m of Q) poe(`   ${dia(m.q)} · ${m.hoje.replace(/: em celular simples.*/, '')}${pesa(m) ? ` · pesava ${n0(pesa(m))} MB` : ' · peso não anotado'}`);
    { const a = Q.filter(m => m.q <= BOA + 6e5 && pesa(m)).map(pesa), b = Q.filter(m => m.q >= RUIM && pesa(m)).map(pesa); if (a.length && b.length) poe(`   → antes de 21/12 11:43 ela morria com ${n0(media(a))} MB; depois, com ${n0(media(b))} MB`); }
    { const u = Q[Q.length - 1], L = lg.split('\n').filter(l => l.trim()), d = u ? L.filter(l => new RegExp(`\\b${u.pid}\\b`).test(l)).slice(-2) : []; for (const l of d) poe('   registro: ' + l.trim().slice(0, 300)); C.mortesPorMemoria = L.filter(l => /lowmemorykiller.*\bkill/i.test(l)).length; if (C.mortesPorMemoria) poe(`   no registro recente, o Android matou ${C.mortesPorMemoria} programa(s) por falta de memória`); }
    // 2 e 3. o navegador interno e os apps
    const P = lerPacotes(pk), w = /Current WebView package[^:]*:\s*\(([^,\s]+),\s*([^)\s]+)\)/.exec(wv), pw = w && P.find(x => x.nome === w[1]), marca = q => q == null ? '' : q > BOA && q < RUIM ? '  ◀ BEM ENTRE a última boa e a primeira ruim' : q >= RUIM ? '  (depois da primeira ruim)' : '  (antes: não explica)';
    poe('\n2. O NAVEGADOR INTERNO (é ele que roda o hub)'); poe(w ? `   ${w[1]} ${w[2]} · atualizado em ${pw?.q ? dia(pw.q) : 'data não lida'}${marca(pw?.q)}` : '   não consegui ler a versão');
    const N = P.filter(x => x.q > BOA - 864e5 && x.nome !== w?.[1]).sort((a, b) => a.q - b.q); poe(`\n3. APPS ATUALIZADOS DESDE 20/12 11:43: ${P.length ? N.length : 'não consegui ler'}`); for (const x of N.slice(0, 14)) poe(`   ${dia(x.q)} · ${x.nome}${x.q > BOA && x.q < RUIM ? '  ◀' : ''}`); if (N.length > 14) poe(`   e mais ${N.length - 14} (no arquivo)`);
    C.apps = P.filter(x => x.q > BOA - 7 * 864e5); C.webview = w ? { nome: w[1], versao: w[2], q: pw?.q ?? null } : null;
    // 4 e 5. memória, tempo ligado e disco
    const [a, b = ''] = mem.split('##'), l = lerLivre(a), st = +((/SwapTotal:\s+(\d+)/.exec(a) || [])[1] / 1024), h = parseFloat(up) / 3600, ps = lerPs(b);
    poe('\n4. MEMÓRIA AGORA'); poe(`   livre ${n0(l.livre)} de ${n0(l.total)} MB · troca livre ${n0(l.swapLivre)} de ${n0(st)} MB`); if (h > 0) poe(`   ligado sem reiniciar há ${h >= 48 ? n1(h / 24) + ' dias' : n1(h) + ' h'}`);
    if (ps.length) poe('   quem mais ocupa (MB): ' + ps.slice(0, 7).map(x => `${x.nome.split(':')[0].split('.').slice(-2).join('.').slice(0, 24)} ${n0(x.mb)}`).join(' · '));
    const f = df.trim().split('\n').pop().trim().split(/\s+/), d = app && lerDisco(ds, app); poe('\n5. DISCO'); poe(+f[3] > 0 ? `   livres ${n1(+f[3] / 1048576)} GB (${f[4]} usado)` : '   não consegui ler o disco'); if (d) poe(`   ${app}: dados ${n0(d.dados)} MB · cache ${n0(d.cache)} MB (conta que o Android refaz uma vez por dia)`);
    const X = [`C.O.P.O. ${VERSAO} · o celular · ${dia(C.quando)}`, '', ...T].join('\n'); console.log('\n' + X); try { fs.appendFileSync(DIARIO, X + '\n'); } catch (_) {}
    delete C.cru.pacotes; delete C.cru.apps; C.cru.memoria = a; C.ps = ps.slice(0, 40).map(x => ({ n: x.nome, mb: r1(x.mb) }));
    const z = n => String(n).padStart(2, '0'), D = new Date(C.quando), nome = `copo_celular_${z(D.getMonth() + 1)}${z(D.getDate())}-${z(D.getHours())}${z(D.getMinutes())}.txt`, arq = CASA + '/' + nome;
    fs.writeFileSync(arq, X + '\n\n===== para o Claude =====\n' + JSON.stringify(C, null, 1) + '\n'); let ok = via === 'adb' && (await roda('adb', ['-s', serie, 'push', arq, '/sdcard/Download/' + nome], 60000)).ok; if (!ok) for (const y of ['/sdcard/Download/', CASA + '/storage/downloads/']) try { fs.copyFileSync(arq, y + nome); ok = true; break; } catch (_) {}
    console.log(ok ? `\nGuardei ${nome} na pasta Download. Mande na conversa, ou fotos desta tela.` : `\nNão consegui copiar para a pasta Download (está em ~/${nome}). Mande fotos desta tela.`);
}

// ---------------------------------------------------------------- vigia: mede de dentro do shell do Android. O Termux é um app como os outros: quando falta memória, o Android o mata junto
const VIGIA = String.raw`#!/system/bin/sh
# C.O.P.O. vigia. Só lê; grava em $1. Para sozinho: 3 h, 4 quedas (fechar o app não conta), ou se existir $B/copo_para
F="$1"; B="$2"; PASSO="$3"; [ -z "$PASSO" ] && PASSO=5
echo $$ > "$B/copo_vigia.pid"
quem() { ps -A -o RSS,NAME | sort -rn | head -14; }
mem() { MA=0; SF=0; while read -r k v _; do case "$k" in MemAvailable:) MA=$v;; SwapFree:) SF=$v;; esac; done < /proc/meminfo; }
acha() { P=""; ps -A -o RSS,PID,NAME | grep 'webview:sandboxed' | sort -rn | head -1 > "$B/copo_ps"; read -r r P _ < "$B/copo_ps"; }
porque() { echo "== laudo do aborto"; logcat -d -b crash -v time | tail -160; echo "== avisos do navegador"; logcat -d -b main,system -v time -t 6000 | grep -iE 'chromium|cr_|Fatal signal|out of memory|TRAP_|aw_browser|render process|Last few GCs|Mark-Compact|crashpad|crash_dump|tombstoned|partition_alloc|mmap failed' | tail -60; }
mortos() { logcat -d -b all -v time -t 6000 | grep -iE 'lowmemorykiller|lmkd|am_kill|am_low_memory' | tail -"$1"; }
{ echo "COPO-VIGIA 3"; date '+%Y-%m-%d %H:%M:%S %z'; echo "adj $(cat /proc/self/oom_score_adj)"; echo "== ligado"; uptime; cat /proc/uptime; echo "== boot"; getprop ro.boot.bootreason; getprop ro.build.version.security_patch; echo "== navegador"; dumpsys webviewupdate; echo "== disco"; df -k /data; echo "== memoria"; cat /proc/meminfo; echo "== programas"; quem; echo "== lmk"; getprop | grep -iE 'lmk|low_ram'; } >> "$F" 2>&1
# a página saiu porque alguém fechou o app? O Android anota o motivo: "remove task" (tirou da lista de recentes) ou "stop ..." (forçou parar)
fechou() { logcat -d -b events -v time -t 4000 | grep -E "am_kill.*\[[0-9]+,$1,.*,(remove task|stop [^]]*)\]" | tail -1; }
{ echo "== pacotes"; dumpsys package packages | grep -E '^ *Package \[|versionName=|lastUpdateTime='; echo "== fim do cabecalho"; } >> "$F" 2>&1
P=""; N=0; Q=0; K=0; MX=0; V=0; VP=0; TH=0; T0=$(date +%s)
while [ ! -e "$B/copo_para" ]; do
  T=$(date +%s); [ $((T - T0)) -gt 10800 ] && break
  if [ -n "$P" ] && [ ! -d "/proc/$P" ]; then
    echo "X $T $P $MX" >> "$F"; if [ $MX -lt 150000 ]; then P=""; continue; fi   # página pequena de outro app: não é o hub
    sleep 2; M=$(fechou "$P"); if [ -n "$M" ]; then K=$((K + 1)); echo "C $T $P $MX $M" >> "$F"; P=""; continue; fi   # foi fechada, não caiu
    Q=$((Q + 1))
    { echo "== quem ficou"; quem; echo "== ultimo tamanho: virtual $V KB, pico virtual $VP KB, linhas $TH"; porque; echo "== registro"; mortos 80; echo "== saidas"; dumpsys activity exit-info io.spck | head -120; echo "== fim da queda"; } >> "$F" 2>&1
    P=""; cmd notification post -t 'C.O.P.O.' copo 'A pagina caiu. O arquivo copo_vigia esta na pasta Download.' > /dev/null 2>&1; [ $Q -ge 4 ] && break
  fi
  if [ -z "$P" ] || [ $((N % 6)) -eq 0 ]; then O="$P"; acha; [ -n "$P" ] && [ "$P" != "$O" ] && { MX=0; echo "A $T $P" >> "$F"; }; [ -z "$P" ] && P="$O"; fi   # segue sempre a maior página aberta
  mem; R=0; W=0; [ -n "$P" ] && while read -r k v _; do case "$k" in VmRSS:) R=$v;; VmSwap:) W=$v;; VmSize:) V=$v;; VmPeak:) VP=$v;; Threads:) TH=$v;; esac; done 2>/dev/null < "/proc/$P/status"
  Z=$((R + W)); [ $Z -gt $MX ] && MX=$Z; echo "S $T $MA $SF $R $W $V $TH" >> "$F"
  N=$((N + 1)); [ $((N % 6)) -eq 0 ] && { echo "T $T"; quem; } >> "$F" 2>&1
  [ $((N % 24)) -eq 0 ] && { echo "R $T"; mortos 25; } >> "$F" 2>&1
  sleep "$PASSO"
done
echo "FIM $(date +%s) quedas $Q fechadas $K" >> "$F"; rm -f "$B/copo_vigia.pid" "$B/copo_ps"
`;
async function vigia() {
    const B = process.env.COPO_TMP || '/data/local/tmp', DL = process.env.COPO_DL || '/sdcard/Download', PASSO = process.env.COPO_PASSO || '5', aqui = CASA + '/copo_vigia.sh', prova = CASA + '/copo_vigia_prova.txt', D = new Date(), z = n => String(n).padStart(2, '0'), nome = `copo_vigia_${z(D.getMonth() + 1)}${z(D.getDate())}-${z(D.getHours())}${z(D.getMinutes())}.txt`;
    if (via !== 'adb') { console.log('O vigia precisa do adb. Rode:  source ~/conectar.sh'); return false; }
    fs.writeFileSync(aqui, VIGIA); const e = await roda('adb', ['-s', serie, 'push', aqui, B + '/copo_vigia.sh'], 30000); if (!e.ok) { console.log('Não consegui mandar o vigia: ' + e.erro.slice(0, 200)); return false; }
    // um vigia antigo sai antes (só se aquele número ainda for mesmo o vigia); depois o novo começa solto do Termux
    await sh(`p=$(cat ${B}/copo_vigia.pid 2>/dev/null); [ -n "$p" ] && grep -q copo_vigia /proc/$p/cmdline 2>/dev/null && kill $p; rm -f ${B}/copo_para; setsid nohup sh ${B}/copo_vigia.sh ${DL}/${nome} ${B} ${PASSO} >/dev/null 2>&1 </dev/null &`, 15000);
    process.stdout.write('ligando o vigia'); let ok = false; for (let i = 0; i < 40 && !ok; i++) { await espera(2000); process.stdout.write('.'); if ((await roda('adb', ['-s', serie, 'pull', `${DL}/${nome}`, prova], 20000)).ok) { const x = fs.readFileSync(prova, 'utf8'); ok = (x.match(/^S \d+ [1-9]\d* \d+ \d+ \d+ \d+ \d+$/gm) || []).length >= 2; } }   // só digo que está ligado depois de ler duas medidas de verdade
    if (!ok) { console.log('\nO vigia não começou a gravar. Mande uma foto desta tela' + (fs.existsSync(prova) ? ' e o arquivo ' + nome + ' da pasta Download.' : '.')); return false; }
    const x = fs.readFileSync(prova, 'utf8'), h = parseFloat((/^([\d.]+) [\d.]+$/m.exec(x) || [])[1]) / 3600, m = /^S \d+ (\d+) (\d+)/m.exec(x);
    console.log(`\n\nVIGIA LIGADO e gravando em Download/${nome}\nmemória livre agora: ${n0(m[1] / 1024)} MB · celular ligado há ${h > 0 ? n1(h) + ' h' : '?'}\n\nAgora: 1) toque em EXIT na notificação do Termux  2) deixe a Depuração por Wi-Fi LIGADA  3) abra o hub.\nQuando a página cair (ou depois de 30 min), mande esse arquivo.`); return true;
}

// ---------------------------------------------------------------- porque: quando a página ABORTA sozinha (sinal 5, 6 ou 11), o Android guarda o laudo do aborto até o celular ser reiniciado
const PORQUE = String.raw`F="$1"
{ echo "COPO-PORQUE 1"; date '+%Y-%m-%d %H:%M:%S %z'; cat /proc/uptime; getconf LONG_BIT 2>/dev/null; uname -m
echo "== laudo do aborto"; logcat -d -b crash -v time | tail -400
echo "== avisos do navegador"; logcat -d -b main,system -v time | grep -iE 'chromium|cr_|Fatal signal|out of memory|TRAP_|aw_browser|render process|Last few GCs|Mark-Compact|crashpad|crash_dump|tombstoned|partition_alloc|mmap failed' | tail -150
echo "== mortes do registro"; logcat -d -b events -v time | grep -iE 'am_proc_died|am_crash|am_kill' | grep -iE 'webview|spck' | tail -30
echo "== saidas"; dumpsys activity exit-info io.spck | head -260
echo "== gaveta de laudos"; dumpsys dropbox | grep -iE 'native_crash|tombstone' | tail -20
for g in data_app_native_crash SYSTEM_TOMBSTONE; do echo "== $g"; dumpsys dropbox --print $g | grep -vE '^    [0-9a-f]{8} ' | tail -300; done
echo "== fim"; } > "$F" 2>&1
`;
async function lerPorque() {
    const B = process.env.COPO_TMP || '/data/local/tmp', DL = process.env.COPO_DL || '/sdcard/Download', D = new Date(), z = n => String(n).padStart(2, '0'), nome = `copo_porque_${z(D.getMonth() + 1)}${z(D.getDate())}-${z(D.getHours())}${z(D.getMinutes())}.txt`, aqui = CASA + '/copo_porque.sh', prova = CASA + '/copo_porque_prova.txt';
    if (via !== 'adb') { console.log('Preciso do adb. Rode:  source ~/conectar.sh'); return false; }
    fs.writeFileSync(aqui, PORQUE); fs.rmSync(prova, { force: true }); const e = await roda('adb', ['-s', serie, 'push', aqui, B + '/copo_porque.sh'], 30000); if (!e.ok) { console.log('Não consegui mandar o leitor: ' + e.erro.slice(0, 200)); return false; }
    console.log('lendo o laudo que o Android guardou…'); await sh(`sh ${B}/copo_porque.sh ${DL}/${nome}`, 90000);
    if (!(await roda('adb', ['-s', serie, 'pull', `${DL}/${nome}`, prova], 30000)).ok) { console.log('O arquivo não apareceu na pasta Download. Mande uma foto desta tela.'); return false; }
    const x = fs.readFileSync(prova, 'utf8'), l = x.split('\n').filter(q => /Fatal signal|Abort message|out of memory/i.test(q)).map(q => q.trim().slice(0, 220)), inteiro = /^== fim$/m.test(x), corta = x.split('== avisos do navegador')[0];
    console.log(`\nGUARDEI ${nome} na pasta Download${inteiro ? '' : ' (INCOMPLETO)'}.`); console.log(/Fatal signal|\*\*\* \*\*\*/.test(corta) ? 'O laudo do aborto ESTÁ no arquivo:' : 'O Android não guardou laudo de aborto (o celular foi reiniciado depois da queda, ou ela não deixou laudo).'); for (const q of [...new Set(l)].slice(-6)) console.log('  ' + q);
    console.log('\nMande esse arquivo na conversa.'); return inteiro;
}

// ---------------------------------------------------------------- começo
if (MODO === 'resumo') { resumo(); process.exit(0); }
if (MODO === 'reler') { const a = process.argv[3] || fs.readdirSync(CASA).filter(x => /^copo_laudo_.*\.json$/.test(x)).map(x => CASA + '/' + x).sort((x, y) => fs.statSync(x).mtimeMs - fs.statSync(y).mtimeMs).pop(); if (!a) console.log('nenhum laudo guardado ainda'); else console.log(laudoTexto(JSON.parse(fs.readFileSync(a, 'utf8'))).L.join('\n')); process.exit(0); }
if (!await ligar()) { console.log('O adb não está ligado. Rode antes:  source ~/conectar.sh\nSe ele não achar a porta sozinho:  source ~/conectar.sh PORTA   (a porta fica em Configurações → Opções do desenvolvedor → Depuração por Wi-Fi)'); process.exit(1); }
if (MODO === 'vigia') process.exit(await vigia() ? 0 : 1);
if (MODO === 'porque') process.exit(await lerPorque() ? 0 : 1);
if (MODO === 'celular') { await celular(); process.exit(0); }
diz(`C.O.P.O. ${VERSAO} · ${dia(Date.now())} · ligado pelo ${via}`); await mostrarMortes(); if (MODO === 'mortes') process.exit(0);
if (via !== 'adb') { console.log('\nPara medir ao vivo é preciso o adb (o rish só serve para o laudo). Rode:  source ~/conectar.sh'); process.exit(1); }
if (MODO === 'laudo') {
    if (fs.existsSync(PARCIAL)) { let D = null; try { D = JSON.parse(fs.readFileSync(PARCIAL, 'utf8')); } catch (_) { fs.rmSync(PARCIAL, { force: true }); } if (D?.sid && D.P.length) { diz('\nachei um laudo que ficou pela metade: entrego o que ele já tinha'); await entregar(await autopsia(D)); if (D.blocos.length >= 6) { console.log('Para medir outra sessão, rode de novo.'); process.exit(0); } } }
    const D = await laudo(); if (D) await entregar(await autopsia(D)); process.exit(0);
}
process.on('SIGINT', () => { resumo(); process.exit(0); });
diz('\nesperando o hub abrir… (deixe o Termux aberto; Ctrl+C termina)'); let quieto = 0;
for (;;) {
    let a = null; try { a = await acharPagina(); if (a) { quieto = 0; await medirSessao(a); diz('\nesperando o hub abrir de novo…'); } } catch (e) { if (process.env.COPO_DEBUG) console.log(e); }
    if (!a && ++quieto === 12) diz('ainda não vejo o hub. Se ele já está aberto: feche o Spck nos recentes, abra de novo, e confira se o adb continua ligado');
    await espera(a ? 3000 : 5000); if (!a && quieto % 6 === 0) await ligar();
    if (process.env.COPO_UMA && a && fs.existsSync(DADOS) && fs.readFileSync(DADOS, 'utf8').trim().split('\n').length >= +process.env.COPO_UMA) { resumo(); process.exit(0); }
}
