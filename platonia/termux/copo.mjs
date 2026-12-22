#!/usr/bin/env node
// ============================================================================
//  C.O.P.O. 1.0.0 (2026-12-22) — mede o hub POR FORA, do Termux do próprio celular. Um arquivo, sem instalar nada.
//
//  Por que por fora: quando a página cai, ela morre junto com qualquer medidor que esteja dentro dela, e o navegador não conta
//  à página quanto o processo pesa. O Termux é outro processo: vê o peso, vê a memória livre do celular e sobrevive à queda.
//
//  Uso (o adb já ligado, por exemplo com `source ~/conectar.sh`):
//    node ~/copo.mjs            mostra as últimas quedas segundo o Android e mede todas as sessões até Ctrl+C
//    node ~/copo.mjs mortes     só o laudo do Android sobre as quedas que já aconteceram
//    node ~/copo.mjs resumo     a tabela das sessões já medidas
//
//  O que ele faz na página: lê 6 números a cada 20 s e deixa em window.__copo o peso medido (o painel do N.U.N.C. mostra). Não muda a
//  simulação, não força limpeza, não recarrega. Nada sai do celular: tudo fica em ~/copo.jsonl (uma linha por sessão) e ~/copo.log.
// ============================================================================
import { execFile } from 'node:child_process'; import http from 'node:http'; import net from 'node:net'; import fs from 'node:fs'; import os from 'node:os'; import crypto from 'node:crypto';

const CASA = process.env.COPO_CASA || os.homedir(), DADOS = CASA + '/copo.jsonl', DIARIO = CASA + '/copo.log', MODO = process.argv[2] || 'medir';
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
        const u = new URL(url), s = net.connect(+u.port || 80, '127.0.0.1'), chave = crypto.randomBytes(16).toString('base64'); let buf = Buffer.alloc(0), aberto = false, id = 0, partes = []; const fila = new Map();
        const P = { vivo: true, motivo: '', aoCair: null,
            pede(method, params = {}, ms = 25000) { return new Promise((r, j) => { if (!P.vivo) return j(new Error('fechada')); const k = ++id, t = setTimeout(() => { fila.delete(k); j(new Error('demorou')); }, ms); fila.set(k, m => { clearTimeout(t); m.error ? j(new Error(m.error.message)) : r(m.result); }); manda(1, Buffer.from(JSON.stringify({ id: k, method, params }))); }); },
            fecha() { try { s.destroy(); } catch (_) {} } };
        const manda = (op, d) => { const n = d.length, c = n < 126 ? Buffer.from([0x80 | op, 0x80 | n]) : n < 65536 ? Buffer.from([0x80 | op, 0xfe, n >> 8, n & 255]) : (() => { const x = Buffer.alloc(10); x[0] = 0x80 | op; x[1] = 0xff; x.writeBigUInt64BE(BigInt(n), 2); return x; })(), m = crypto.randomBytes(4), o = Buffer.alloc(n); for (let i = 0; i < n; i++) o[i] = d[i] ^ m[i & 3]; try { s.write(Buffer.concat([c, m, o])); } catch (_) {} };
        const cai = m => { if (!P.vivo) return; P.vivo = false; P.motivo = P.motivo || m; for (const f of fila.values()) f({ error: { message: 'caiu' } }); fila.clear(); s.destroy(); if (!aberto) rej(new Error(m)); else P.aoCair?.(P.motivo); };
        s.on('connect', () => s.write(`GET ${u.pathname} HTTP/1.1\r\nHost: 127.0.0.1:${u.port}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ${chave}\r\nSec-WebSocket-Version: 13\r\n\r\n`));
        s.on('error', e => cai(e.message)); s.on('close', () => cai('conexão fechada'));
        s.on('data', d => { buf = Buffer.concat([buf, d]);
            if (!aberto) { const i = buf.indexOf('\r\n\r\n'); if (i < 0) return; if (!/^HTTP\/1\.1 101/.test(buf.toString('latin1', 0, 20))) return cai('a página recusou a conexão'); buf = buf.subarray(i + 4); aberto = true; res(P); }
            for (;;) { if (buf.length < 2) return; let n = buf[1] & 127, o = 2; if (n === 126) { if (buf.length < 4) return; n = buf.readUInt16BE(2); o = 4; } else if (n === 127) { if (buf.length < 10) return; n = Number(buf.readBigUInt64BE(2)); o = 10; } if (buf.length < o + n) return;
                const fim = buf[0] & 128, op = buf[0] & 15, c = Buffer.from(buf.subarray(o, o + n)); buf = buf.subarray(o + n);
                if (op === 8) return cai('conexão fechada'); if (op === 9) { manda(10, c); continue; } if (op > 2) continue; partes.push(c); if (!fim) continue;
                let m; try { m = JSON.parse(Buffer.concat(partes).toString('utf8')); } catch (_) { m = null; } partes = []; if (!m) continue;
                if (m.id && fila.has(m.id)) { const f = fila.get(m.id); fila.delete(m.id); f(m); } else if (m.method === 'Inspector.detached') cai(m.params?.reason || 'desligada'); else if (m.method === 'Inspector.targetCrashed') cai('a página morreu'); } });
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

// ---------------------------------------------------------------- começo
if (MODO === 'resumo') { resumo(); process.exit(0); }
if (!await ligar()) { console.log('O adb não está ligado. Rode antes:  source ~/conectar.sh\nSe ele não achar a porta sozinho:  source ~/conectar.sh PORTA   (a porta fica em Configurações → Opções do desenvolvedor → Depuração por Wi-Fi)'); process.exit(1); }
diz(`C.O.P.O. 1.0.0 · ${dia(Date.now())} · ligado pelo ${via}`); await mostrarMortes(); if (MODO === 'mortes') process.exit(0);
if (via !== 'adb') { console.log('\nPara medir ao vivo é preciso o adb (o rish só serve para o laudo). Rode:  source ~/conectar.sh'); process.exit(1); }
process.on('SIGINT', () => { resumo(); process.exit(0); });
diz('\nesperando o hub abrir… (deixe o Termux aberto; Ctrl+C termina)'); let quieto = 0;
for (;;) {
    let a = null; try { a = await acharPagina(); if (a) { quieto = 0; await medirSessao(a); diz('\nesperando o hub abrir de novo…'); } } catch (e) { if (process.env.COPO_DEBUG) console.log(e); }
    if (!a && ++quieto === 12) diz('ainda não vejo o hub. Se ele já está aberto: feche o Spck nos recentes, abra de novo, e confira se o adb continua ligado');
    await espera(a ? 3000 : 5000); if (!a && quieto % 6 === 0) await ligar();
    if (process.env.COPO_UMA && a && fs.existsSync(DADOS) && fs.readFileSync(DADOS, 'utf8').trim().split('\n').length >= +process.env.COPO_UMA) { resumo(); process.exit(0); }
}
