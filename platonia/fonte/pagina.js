// ============================================================================
// pagina.js — a tela da Platônia. Script comum, dentro de um bloco { } no index.html; usa o núcleo (atemporal, nuncs, caça…)
// já carregado na página e o Worker (trabalhador.js) para o que pesa.
// ============================================================================
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get(k, d) { try { const v = localStorage.getItem('platonia.' + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } }, set(k, v) { try { localStorage.setItem('platonia.' + k, JSON.stringify(v)); } catch (_) {} } };
const fmt = (x, d = 0) => Number(x).toLocaleString('pt-BR', { maximumFractionDigits: d, minimumFractionDigits: d });
const pct = x => fmt(100 * x) + '%';
const fmtT = T => T >= 2 ** 20 ? `2^${fmt(Math.log2(T), Number.isInteger(Math.log2(T)) ? 0 : 1)} (${Number(T).toLocaleString('pt-BR')})` : fmt(T);
const hoje = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
const slug = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'achado';
const NOME_BRACO = { sequencia: 'sequência', relacoes: 'relações' };
const NOME_MUNDO = { ordem: 'com ordem', maodupla: 'mão dupla', controle: 'controle' };
let toastT = null;
function estado(txt, ms = 3500) { const e = $('estado'); e.textContent = txt; e.style.display = txt ? 'block' : 'none'; clearTimeout(toastT); if (txt && ms) toastT = setTimeout(() => { e.style.display = 'none'; }, ms); }
const MOLDURA = 'nesta moldura a rede de fora é bloqueada: abra a página pelo endereço do GitHub Pages ou cole os dados';

// ---------------------------------------------------------------- o trabalhador
let W = null, wid = 0, URL_W = null; const esperando = new Map();
// dentro dos Pytronicos (o nunc.js dá este nome à janela): modo leve, para a página e o hub caberem juntos na memória do celular
const NO_HUB = window.name === 'platonia-no-hub';
// o que a página está fazendo agora, só na memória (o hub lê isto a cada 5 s para a caixa-preta do N.U.N.C.; nada vai para o disco)
const ATV = window.platoniaAtividade = { aba: 'universo', emCurso: {}, ultima: '', vistas: {} };
// e conta ao hub por mensagem (funciona mesmo quando o hub não pode olhar dentro desta janela), no máximo 1 vez por segundo
let avisoT = 0;
function avisarHub() { if (!NO_HUB || avisoT || window.parent === window) return; avisoT = setTimeout(() => { avisoT = 0; const agora = Date.now(), em = Object.keys(ATV.vistas).filter(k => ATV.emCurso[k] > 0 || agora - ATV.vistas[k] < 3000); try { window.parent.postMessage({ platoniaAtividade: { aba: ATV.aba, em } }, '*'); } catch (_) {} }, 1000); }
function iniciarW() {
    const src = $('nucleo').textContent + '\n' + $('trab').textContent;
    URL_W = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); W = new Worker(URL_W);
    W.onmessage = e => { const m = e.data, h = esperando.get(m.id); if (!h) return; if ('progresso' in m) { h.prog?.(m.progresso); return; } esperando.delete(m.id); ATV.emCurso[h.tipo] = Math.max(0, (ATV.emCurso[h.tipo] || 1) - 1); if (m.erro) h.no(Object.assign(new Error(m.erro), { estouro: m.estouro })); else h.ok(m.fim); };
    W.onerror = e => estado('O trabalhador caiu: ' + (e.message || 'erro desconhecido'), 8000);
    if (NO_HUB) { W.postMessage({ id: 0, tipo: 'config', args: { teto: 1 << 19 } }); const m = document.getElementById('modoLeve'); if (m) m.hidden = false; }
}
// Modo leve: as tarefas pesadas e de uma vez só rodam num trabalhador descartável, encerrado ao terminar. Medido na D-2026-12-22-04:
// quase nada fica guardado (menos de 1 MB depois de uma limpeza forçada), mas o lixo entre uma limpeza e outra chegava a ~70 MB,
// e o celular pode matar a página antes de o navegador limpar. Encerrar o trabalhador devolve tudo de uma vez.
const AVULSAS = new Set(['p1', 'p4', 'p5', 'atlas', 'harry', 'sat', 'cores', 'prever', 'bancada']), avulsos = new Map();
// Ao fechar a janela dentro do hub: solta o que é grande na hora, sem esperar o navegador limpar.
function soltarTudo() { for (const w of avulsos.values()) w.terminate(); avulsos.clear(); if (W) W.terminate(); W = null; if (rafD) cancelAnimationFrame(rafD); quadros = []; pts = null; tela = null; document.querySelectorAll('canvas').forEach(c => { c.width = 0; c.height = 0; }); document.body.replaceChildren(); }
if (NO_HUB) window.platoniaSoltar = soltarTudo;
function pedirAvulso(tipo, args, prog) {
    const id = ++wid, w = new Worker(URL_W), fim = () => { w.terminate(); avulsos.delete(id); ATV.avulsos = avulsos.size; ATV.emCurso[tipo] = Math.max(0, (ATV.emCurso[tipo] || 1) - 1); };
    const p = new Promise((ok, no) => {
        w.onmessage = e => { const m = e.data; if (m.id !== id) return; if ('progresso' in m) { prog?.(m.progresso); return; } fim(); if (m.erro) no(Object.assign(new Error(m.erro), { estouro: m.estouro })); else ok(m.fim); };
        w.onerror = e => { fim(); no(new Error('o trabalhador caiu: ' + (e.message || 'erro desconhecido'))); };
        w.postMessage({ id: 0, tipo: 'config', args: { teto: 1 << 19 } }); w.postMessage({ id, tipo, args });
    });
    avulsos.set(id, w); ATV.avulsos = avulsos.size; ATV.emCurso[tipo] = (ATV.emCurso[tipo] || 0) + 1; ATV.ultima = tipo; ATV.vistas[tipo] = Date.now(); avisarHub(); p.id = id; return p;
}
function pedir(tipo, args, prog) { if (NO_HUB && AVULSAS.has(tipo)) return pedirAvulso(tipo, args, prog); const id = ++wid, p = new Promise((ok, no) => { esperando.set(id, { ok, no, prog, tipo }); W.postMessage({ id, tipo, args }); }); ATV.emCurso[tipo] = (ATV.emCurso[tipo] || 0) + 1; ATV.ultima = tipo; ATV.vistas[tipo] = Date.now(); avisarHub(); p.id = id; return p; }
const parar = id => (avulsos.get(id) || W).postMessage({ tipo: 'parar', args: { alvo: id } });

// ---------------------------------------------------------------- abas
const ABAS = ['universo', 'nuncs', 'perguntas', 'caca', 'viratempo', 'previsao', 'biblioteca', 'saida'];
const abaAtual = () => { const h = location.hash.slice(1); return ABAS.includes(h) ? h : 'universo'; };
function rota() { const h = location.hash.slice(1), a = ABAS.includes(h) ? h : 'universo'; ATV.aba = a; avisarHub(); for (const x of ABAS) $(x).classList.toggle('ativa', x === a); document.querySelectorAll('nav a').forEach(l => l.setAttribute('aria-current', l.getAttribute('href') === '#' + a ? 'page' : 'false')); if (a === 'universo') pedirDesenho(); }
addEventListener('hashchange', () => { rota(); scrollTo(0, 0); });

// ---------------------------------------------------------------- o bloco
const cena = $('cena'), cx = cena.getContext('2d'); let quadros = [], pts = null, yaw = 0.75, pitch = 0.42, agoraT = 0, rafD = 0, tela = null;   // tela: uma imagem só, reaproveitada (cada desenho criava uma nova de ~2 MB e deixava a velha para o navegador limpar quando desse)
function prepararPontos() {
    let n = 0; for (const q of quadros) for (const v of q) n += pop32(v); pts = new Uint16Array(n * 3); let i = 0;
    quadros.forEach((q, t) => { for (let y = 0; y < 64; y++) for (let w = 0; w < 2; w++) { let v = q[y * 2 + w]; while (v) { const b = 31 - Math.clz32(v & -v); v &= v - 1; pts[i++] = w * 32 + b; pts[i++] = y; pts[i++] = t; } } });
}
function pedirDesenho() { if (!rafD) rafD = requestAnimationFrame(() => { rafD = 0; desenhar(); }); }
function desenhar() {
    if (!$('universo').classList.contains('ativa')) return;
    const dpr = Math.min(NO_HUB ? 1.5 : 2, devicePixelRatio || 1), W2 = Math.round(cena.clientWidth * dpr), H2 = Math.round(cena.clientHeight * dpr); if (!W2 || !H2) return;
    if (cena.width !== W2 || cena.height !== H2) { cena.width = W2; cena.height = H2; }
    if (!tela || tela.width !== W2 || tela.height !== H2) tela = cx.createImageData(W2, H2);
    const img = tela, u = new Uint32Array(img.data.buffer); u.fill(0xff120e0d);
    if (!pts) { cx.putImageData(img, 0, 0); return; }
    const nT = quadros.length, alt = 0.72, cY = Math.cos(yaw), sY = Math.sin(yaw), cP = Math.cos(pitch), sP = Math.sin(pitch), esca = Math.min(W2, H2) / 118, f = 230, tam = Math.max(1, Math.round(dpr * 1.2));
    const proj = (X, Y, Z) => { const rx = X * cY - Y * sY, ry = X * sY + Y * cY, up = Z * cP - ry * sP, dep = Z * sP + ry * cP, s = f / (f + dep); return [W2 / 2 + rx * s * esca, H2 / 2 - up * s * esca, dep]; };
    for (let i = 0; i < pts.length; i += 3) {
        const t = pts[i + 2], [sx, sy, dep] = proj(pts[i] - 31.5, pts[i + 1] - 31.5, (t - (nT - 1) / 2) * alt), agora = t === agoraT;
        const k = t / Math.max(1, nT - 1), luz = Math.max(0.35, Math.min(1, 0.85 - dep / 160));
        let r, g, b; if (agora) { r = g = b = 255; } else { r = (125 + 130 * k) * luz; g = (140 - 18 * k) * luz; b = (255 - 186 * k) * luz; }
        const c = 0xff000000 | (b << 16) | (g << 8) | r, s = agora ? tam + 1 : tam, x0 = sx | 0, y0 = sy | 0;
        for (let yy = 0; yy < s; yy++) { const y = y0 + yy; if (y < 0 || y >= H2) continue; for (let xx = 0; xx < s; xx++) { const x = x0 + xx; if (x >= 0 && x < W2) u[y * W2 + x] = c; } }
    }
    cx.putImageData(img, 0, 0);
    const z = (agoraT - (nT - 1) / 2) * alt, cs = [[-32, -32], [32, -32], [32, 32], [-32, 32]].map(([a, b]) => proj(a, b, z));
    cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.lineWidth = dpr; cx.beginPath(); cs.forEach(([x, y], i) => i ? cx.lineTo(x, y) : cx.moveTo(x, y)); cx.closePath(); cx.stroke();
    cx.fillStyle = '#c9c7d8'; cx.font = `${13 * dpr}px Inter, sans-serif`; const top = proj(-32, -32, (nT - 1) / 2 * alt), base = proj(-32, -32, -(nT - 1) / 2 * alt); cx.fillText('depois', top[0] + 6 * dpr, top[1]); cx.fillText('antes', base[0] + 6 * dpr, base[1]);
}
function fatia() { const c = $('fatia'), g = c.getContext('2d'), q = quadros[agoraT]; if (!q) return; const im = g.createImageData(64, 64), u = new Uint32Array(im.data.buffer); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) u[y * 64 + x] = (q[y * 2 + (x >> 5)] >>> (x & 31)) & 1 ? 0xffffffff : 0xff120e0d; g.putImageData(im, 0, 0); }
new ResizeObserver(pedirDesenho).observe(cena);
{ let arr = null; cena.addEventListener('pointerdown', e => { arr = [e.clientX, e.clientY]; cena.setPointerCapture(e.pointerId); cena.style.cursor = 'grabbing'; }); cena.addEventListener('pointermove', e => { if (!arr) return; yaw += (e.clientX - arr[0]) * 0.01; pitch = Math.max(-1.45, Math.min(1.45, pitch + (e.clientY - arr[1]) * 0.01)); arr = [e.clientX, e.clientY]; pedirDesenho(); }); const solta = () => { arr = null; cena.style.cursor = 'grab'; }; cena.addEventListener('pointerup', solta); cena.addEventListener('pointercancel', solta); }
$('agora').addEventListener('input', e => { agoraT = +e.target.value; $('agoraTxt').textContent = agoraT; pedirDesenho(); fatia(); });

// ---------------------------------------------------------------- o universo
let mundoAtual = null, pulouAte = 0;
async function abrirMundo(m) {
    mundoAtual = m; LS.set('mundo', m); $('tipoMundo').value = m.tipo; $('tipoTxt').textContent = 'Mundo ' + NOME_MUNDO[m.tipo] + ': ' + TIPOS[m.tipo] + '.'; $('leiOculta').textContent = ''; $('feed').innerHTML = ''; $('futuroPainel').style.display = 'none';
    await pedir('mundo', { tipo: m.tipo, semente: m.semente, quebrado: +$('quebrado').value }); await carregarBloco(0);
    if (rodando && !timerB) batida();
}
async function carregarBloco(k) {
    try { const r = await pedir('bloco', { k, n: 96 }); quadros = r.quadros.map(b => new Uint32Array(b)); pulouAte = r.pulou; prepararPontos(); pedirDesenho(); fatia(); $('saltoInfo').textContent = r.pulou ? `Pulou ${fmtT(r.pulou)} gerações em ${fmt(r.ms, 1)} ms. O bloco mostra as 96 fotos que vêm depois disso.` + (mundoAtual.tipo === 'maodupla' ? ' Na mão dupla, o salto não tem atalho: foi passo a passo, até 2^16.' : '') : 'Pula até 2^52 gerações sem calcular o meio (HashLife). Só funciona no mundo com ordem.'; }
    catch (e) { $('saltoInfo').textContent = e.estouro ? 'Este mundo não se repete o bastante: a memória estourou antes de chegar lá (' + e.message + '). Isso é uma resposta da pergunta 2, não um defeito.' : 'Erro: ' + e.message; }
}
$('novoMundo').addEventListener('click', () => abrirMundo({ tipo: $('tipoMundo').value, semente: (Math.random() * 2 ** 31) | 0 }));
$('tipoMundo').addEventListener('change', () => abrirMundo({ tipo: $('tipoMundo').value, semente: (Math.random() * 2 ** 31) | 0 }));
$('saltar').addEventListener('click', () => { const k = Math.max(0, Math.min(52, +$('saltoK').value | 0)); if (mundoAtual.tipo === 'controle') { $('saltoInfo').textContent = 'No controle não há "depois" para onde pular: as fotos não têm parentesco.'; return; } $('saltoInfo').textContent = 'pulando…'; carregarBloco(k); });
$('revelar').addEventListener('click', async () => { const provou = nuncsAtuais.some(n => n.lei); if (!provou && !confirmaRevelar) { confirmaRevelar = true; $('leiOculta').textContent = 'Nenhum Nunc provou a lei ainda. Toque de novo para ver mesmo assim.'; return; } const r = await pedir('revelar'); $('leiOculta').textContent = r ? (r.tipo === 'controle' ? `Não há lei entre as fotos. Cada foto saiu de uma sopa diferente, assentada pela ${r.regra}.` : `A lei é ${r.regra}` + (r.tipo === 'maodupla' ? ', usada como "depois = lei(agora) XOR antes".' : '.')) : ''; });
let confirmaRevelar = false;

// ---------------------------------------------------------------- a colônia
let rodando = true, orc = 2500, timerB = null, nuncsAtuais = [], futId = null;
async function batida() {
    timerB = null; if (!rodando || !mundoAtual) return;
    if (NO_HUB && abaAtual() !== 'nuncs') { timerB = setTimeout(batida, 1500); return; }   // modo leve: a colônia espera a aba dela
    try { const r = await pedir('batida', { orcamento: orc, quebrado: +$('quebrado').value }); if (r) { orc = Math.max(300, Math.min(40000, Math.round(orc * Math.min(1.5, Math.max(0.5, 90 / Math.max(5, r.ms)))))); nuncsAtuais = r.nuncs; mostrarNuncs(); for (const e of r.eventos) evento(e); $('batidaInfo').textContent = `batida ${fmt(r.batida)} · ${fmt(r.ms)} ms · ${fmt(orc)} conferências por batida neste aparelho`; } }
    catch (e) { $('batidaInfo').textContent = 'erro: ' + e.message; }
    if (rodando) timerB = setTimeout(batida, document.hidden ? 4000 : 300);
}
function mostrarNuncs() {
    $('listaNuncs').innerHTML = nuncsAtuais.map(n => `<div class="cartao"><h3>${esc(n.nome)}</h3><span class="tag ${n.braco === 'sequencia' ? 'seq' : 'rel'}">${NOME_BRACO[n.braco]}</span><span class="tag">geração ${n.geracao}</span>
      <p class="nota">genes: leis de ${n.genes.ordemMax === 1 ? 'dois' : 'até três'} instantes · procura ${n.genes.busca === 'parecidas' ? 'fotos parecidas primeiro' : 'ao acaso'} · só propõe com ${n.genes.ceticismo} apoios</p>
      <p>${n.provadas} provadas · ${n.refutadas} refutadas · ${fmt(n.conferencias)} conferências</p><p class="nota">${esc(n.ultima)}</p>
      ${n.lei ? `<p><b>Lei:</b> ${esc(n.lei.texto)}</p><p class="nota">relógio: ${n.lei.relogio} fotos em fila${n.lei.anel ? ', em roda' : ''} · ${n.lei.seta ? 'com seta' : 'sem seta'} · concordância com a ordem real τ = ${fmt(n.lei.tau, 2)}</p><button data-futuro="${n.id}">Ler o futuro</button>` : ''}</div>`).join('');
}
$('listaNuncs').addEventListener('click', e => { const b = e.target.closest('[data-futuro]'); if (b) lerFuturoNunc(+b.dataset.futuro); });
function evento(e) {
    const li = document.createElement('li'), f = $('feed');
    if (e.tipo === 'provada') {
        const l = e.lei, txt = `${e.nunc} (${NOME_BRACO[e.braco]}) provou: ${l.texto}. Relógio: ${l.relogio} fotos em fila, ${l.seta ? 'com seta' : 'sem seta'}${l.anel ? ', em roda' : ''}.`;
        if (e.primeira) { li.className = 'eureca'; li.textContent = 'É ISSO. ' + txt; caixa.add({ tipo: 'lei', titulo: `Lei provada por ${e.nunc}: ${l.regra}`, texto: mdLei(e) }); avisar('Um Nunc provou uma lei', `${e.nunc}: ${l.regra}`); } else li.textContent = txt;
    } else if (e.tipo === 'nasceu') li.textContent = `${e.pai} teve um filho, ${e.nunc}. ${e.saiu} saiu da colônia.`; else return;
    f.prepend(li); while (f.children.length > 60) f.lastChild.remove();
}
function mdLei(e) { const l = e.lei; return `# Lei provada por um Nunc: ${l.regra}\n\n- quando: ${new Date().toLocaleString('pt-BR')}\n- mundo: ${NOME_MUNDO[mundoAtual.tipo]} (Platônia, semente ${mundoAtual.semente})\n- Nunc: ${e.nunc}, pensa em ${NOME_BRACO[e.braco]}\n- lei: ${l.texto}\n- relógio inventado: ${l.relogio} fotos em fila, ${l.seta ? 'com seta' : 'sem seta'}${l.anel ? ', em roda' : ''}; concordância com a ordem real τ = ${l.tau.toFixed(2)}\n- conferências até provar: ${e.conferencias}\n\nA lei foi proposta num saco de 32 fotos embaralhadas e sem data, e só valeu depois de ligar as fotos de um lugar que o Nunc nunca tinha visto.\n`; }
$('colRodar').addEventListener('click', () => { rodando = !rodando; $('colRodar').textContent = rodando ? 'Pausar' : 'Continuar'; if (rodando && !timerB) batida(); });
$('quebrado').addEventListener('input', e => { $('quebradoTxt').textContent = e.target.value; });
const draw32 = (c, a) => { const g = c.getContext('2d'), im = g.createImageData(32, 32), u = new Uint32Array(im.data.buffer); for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) u[y * 32 + x] = (a[y] >>> x) & 1 ? 0xffffffff : 0xff120e0d; g.putImageData(im, 0, 0); };
async function lerFuturoNunc(id) {
    futId = id; $('futuroPainel').style.display = ''; $('futTxt').textContent = 'lendo…'; const k = Math.max(0, Math.min(52, +$('futK').value | 0));
    try { const r = await pedir('futuroDoNunc', { id, k }); if (!r) { $('futTxt').textContent = 'Este Nunc já não está na colônia ou ainda não provou lei.'; return; } draw32($('futDele'), r.dele); draw32($('futReal'), r.real); $('futTit').textContent = `${r.nome} lê o futuro`;
      $('futTxt').innerHTML = (r.erradas === 0 ? `<span class="ok">Acertou as 1024 células</span>` : `<span class="ruim">Errou ${r.erradas} de 1024 células</span>`) + ` a ${fmtT(r.T)} passos daqui (${fmt(r.ms, 1)} ms).` + (r.T < 2 ** k ? ' Lei de três instantes não tem atalho: conta passo a passo, até 4096.' : '') + (r.erradas && r.erradas < 1024 ? ' O erro vem das situações que ele nunca viu e chutou "apagada".' : ''); }
    catch (e) { $('futTxt').textContent = e.estouro ? 'Este mundo não se repete o bastante para ler tão longe: a memória estourou antes de chegar lá (' + e.message + '). Diminua o 2^ ou leia outro Nunc. Isso é a pergunta 2 respondendo, não um defeito.' : 'Erro: ' + e.message; }
}
$('futLer').addEventListener('click', () => futId != null && lerFuturoNunc(futId));

// ---------------------------------------------------------------- as perguntas
const veredito = (ok, sim, nao) => ok ? `<span class="ok">✓ ${sim}</span>` : `<span class="ruim">✗ ${nao}</span>`;
function botaoCaixa(id, titulo, md) { return `<div class="ctl"><button data-caixa="${id}">Pôr na caixa de saída</button></div>` + (resultados[id] = { titulo, md }, ''); }
const resultados = {};
document.addEventListener('click', e => { const b = e.target.closest('[data-caixa]'); if (!b) return; const r = resultados[b.dataset.caixa]; if (r) { caixa.add({ tipo: 'resultado', titulo: r.titulo, texto: r.md }); estado('Foi para a caixa de saída.'); } });
function mostrarP1(R) {
    const lin = ['ordem', 'maodupla', 'controle'].filter(t => R[t]).map(t => { const r = R[t], tm = r.taus.length ? r.taus.reduce((a, b) => a + Math.abs(b), 0) / r.taus.length : 0, mais = r.taus.filter(x => x > 0).length;
        const ok = t === 'ordem' ? r.provadas >= 0.9 * r.n && tm >= 0.95 && r.comSeta >= 0.9 * r.provadas && mais === r.provadas : t === 'maodupla' ? r.provadas >= 0.9 * r.n && tm >= 0.95 && r.comSeta === 0 && mais > 0 && mais < r.provadas : r.provadas === 0;
        return { t, r, tm, mais, ok }; });
    const md = '| mundo | lugares | propostas | provadas | lei certa | |τ| médio | τ > 0 | com seta | previsto |\n|---|---|---|---|---|---|---|---|---|\n' + lin.map(({ t, r, tm, mais, ok }) => `| ${NOME_MUNDO[t]} | ${r.n} | ${r.propostas} | ${r.provadas} | ${r.certas} | ${tm.toFixed(2)} | ${mais} | ${r.comSeta} | ${ok ? 'confirmado' : 'não confirmado'} |`).join('\n');
    $('p1Res').innerHTML = `<div class="scroll"><table class="stack"><thead><tr><th>Mundo</th><th>Lugares</th><th>Provadas</th><th>Lei certa</th><th>|τ| médio</th><th>Fila no sentido real</th><th>Com seta</th><th>Previsto</th></tr></thead><tbody>${lin.map(({ t, r, tm, mais, ok }) => `<tr><td>${NOME_MUNDO[t]}</td><td>${r.n}</td><td>${r.provadas}</td><td>${r.certas}</td><td>${r.taus.length ? fmt(tm, 2) : '—'}</td><td>${r.taus.length ? mais + ' de ' + r.taus.length : '—'}</td><td>${r.comSeta}</td><td>${veredito(ok, 'confirmado', 'não confirmado')}</td></tr>`).join('')}</tbody></table></div>` + botaoCaixa('p1', 'Pergunta 1: perceber o tempo de dentro', `# Pergunta 1 · ${new Date().toLocaleString('pt-BR')}\n\n${md}\n`);
}
$('p1Rodar').addEventListener('click', async () => { $('p1Res').textContent = 'rodando…'; const r = await pedir('p1', { lugares: 12, semente: (Math.random() * 2 ** 31) | 0 }, p => { $('p1Res').textContent = `rodando… ${p.feito} de 12 lugares no mundo ${NOME_MUNDO[p.tipo]}`; }); mostrarP1(r); avisar('Pergunta 1 terminou', 'resultado na página'); });
function mostrarP2(R) {
    $('p2Res').innerHTML = `<div class="barras">${R.map(r => `<div class="barra"><span>${esc(r.regra)}</span><span class="trilho"><span class="cheio${r.veredito === 'não pula' ? ' f' : ''}" style="width:${Math.min(100, 100 * Math.log2(r.alcance + 1) / 40)}%"></span></span><span>${r.veredito === 'não pula' ? 'até 2^' + fmt(Math.log2(r.alcance + 1), 0) : '2^' + fmt(Math.log2(r.alcance + 1), 0)}</span></div>`).join('')}</div><p class="nota">Barra = até onde o salto chegou (2^40 é o teto pedido). Laranja = a memória estourou: o mundo não se repete e pular custa o mesmo que andar.</p>
    <div class="scroll"><table class="stack"><thead><tr><th>Lei</th><th>Veredito</th><th>Pedaços diferentes</th><th>Tempo do salto</th><th>Vezes mais rápido que andar</th></tr></thead><tbody>${R.map(r => { const d = r.dobras[r.dobras.length - 1] || { pedacos: 0, ms: 0 }; return `<tr><td>${esc(r.regra)}</td><td>${r.veredito}</td><td>${fmt(d.pedacos)}</td><td>${fmt(d.ms)} ms</td><td>${r.vantagem >= 1 ? fmt(r.vantagem) : 'mais lento (' + fmt(r.vantagem, 2) + '×)'}</td></tr>`; }).join('')}</tbody></table></div>` + botaoCaixa('p2', 'Pergunta 2: atlas do salto', `# Pergunta 2 · atlas do salto · ${new Date().toLocaleString('pt-BR')}\n\n| lei | veredito | alcance | pedaços | ms | vantagem |\n|---|---|---|---|---|---|\n` + R.map(r => { const d = r.dobras[r.dobras.length - 1] || { pedacos: 0, ms: 0 }; return `| ${r.regra} | ${r.veredito} | 2^${Math.log2(r.alcance + 1).toFixed(0)} | ${d.pedacos} | ${d.ms.toFixed(0)} | ${r.vantagem.toExponential(1)} |`; }).join('\n') + '\n');
    if (NO_HUB) $('p2Res').insertAdjacentHTML('afterbegin', '<p class="nota">Modo leve (dentro do hub): o teto é de 2^19 pedaços, metade do de fora. Uma lei perto do limite pode aparecer aqui como "não pula" e pular fora do hub.</p>');
}
$('p2Rodar').addEventListener('click', async () => { $('p2Res').textContent = 'medindo…'; const r = await pedir('atlas', { maxMs: 2500 }, p => { $('p2Res').textContent = `medindo… ${p.feito} de ${p.de} leis`; }); LS.set('atlas', r.map(x => ({ ...x, dobras: x.dobras.slice(-1) }))); mostrarP2(r); });
function mostrarP4(G) {
    const por = q => ({ s: G.find(g => g.quebrado === q && g.braco === 'sequencia'), r: G.find(g => g.quebrado === q && g.braco === 'relacoes') }), n = G[0].n;
    const a0 = por(0), a100 = por(100), ok0 = a0.s.certas >= a0.r.certas - Math.max(1, 0.1 * n) && a0.s.conferencias < a0.r.conferencias, ok100 = a100.r.certas >= a100.s.certas + 0.5 * n;
    $('p4Res').innerHTML = `<div class="barras">${RELOGIOS.map(q => { const { s, r } = por(q); return `<div class="barra"><span>relógio ${q}% trocado</span><span class="trilho"><span class="cheio f" style="width:${100 * s.certas / s.n}%"></span></span><span>sequência ${pct(s.certas / s.n)}</span></div><div class="barra"><span></span><span class="trilho"><span class="cheio" style="width:${100 * r.certas / r.n}%"></span></span><span>relações ${pct(r.certas / r.n)}</span></div>`; }).join('')}</div>
    <p class="nota">Esforço médio por saco: sequência ${fmt(a0.s.conferencias / n)} conferências, relações ${fmt(a0.r.conferencias / n)}.</p><p>${veredito(ok0, 'relógio certo: sequência acerta igual e gasta menos', 'relógio certo: a previsão falhou')}<br>${veredito(ok100, 'relógio embaralhado: relações vence', 'relógio embaralhado: a previsão falhou')}</p>`
        + botaoCaixa('p4', 'Pergunta 4: sequência ou relações', `# Pergunta 4 · ${new Date().toLocaleString('pt-BR')}\n\n| relógio trocado | braço | acertos | conferências médias |\n|---|---|---|---|\n` + G.map(g => `| ${g.quebrado}% | ${NOME_BRACO[g.braco]} | ${g.certas}/${g.n} | ${(g.conferencias / g.n).toFixed(0)} |`).join('\n') + '\n');
}
$('p4Rodar').addEventListener('click', async () => { $('p4Res').textContent = 'rodando…'; const r = await pedir('p4', { repeticoes: 16, semente: (Math.random() * 2 ** 31) | 0 }, p => { $('p4Res').textContent = `rodando… ${p.feito} de ${p.de}`; }); mostrarP4(r); });
// pergunta 5: uma escada; cada degrau roda sozinho e o quadro de cima guarda o veredito
const res5 = {}; let ocupado5 = false;
const selo5 = v => v == null ? '<span class="nota">não sabe ler</span>' : v === 'parte' ? '<b>em parte</b>' : veredito(v, 'consegue', 'não consegue');
function mostrarP5() {
    $('p5Escada').innerHTML = `<div class="scroll"><table class="stack"><thead><tr><th>Capacidade</th><th>Nunc de hoje</th><th>Que perdoa, ou a ideia refeita</th><th>O que falta</th><th>Rodar</th></tr></thead><tbody>${DEGRAUS.map((d, i) => { const j = res5[d.id]; return `<tr><td>${i + 1}. ${d.nome}</td><td>${j ? selo5(j.hoje) : '—'}</td><td>${j ? selo5(!j.novo && j.parcial ? 'parte' : j.novo) : '—'}</td><td>${d.falta}</td><td><button data-p5="${d.id}"${ocupado5 ? ' disabled' : ''}>${j ? 'De novo' : 'Rodar'}</button></td></tr>`; }).join('')}</tbody></table></div>`;
    $('p5Todos').disabled = ocupado5; const feitos = DEGRAUS.filter(d => res5[d.id]);
    $('p5Res').innerHTML = feitos.map(d => { const j = res5[d.id]; return `<h4>${d.nome}</h4><p>${esc(j.resumo)}</p>${j.partes ? `<p>${j.partes.map(([n, ok, v]) => veredito(ok, `${n}: ${fmt(v, 2)}`, `${n}: ${fmt(v, 2)}`)).join('<br>')}</p>` : ''}<details><summary>Ver os números</summary><div class="scroll"><table class="stack"><thead><tr>${j.cab.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${j.linhas.map(l => `<tr>${l.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`; }).join('')
        + (feitos.length ? botaoCaixa('p5', 'Pergunta 5: até onde vai o jeito Nunc de pensar', `# Pergunta 5 · ${new Date().toLocaleString('pt-BR')}\n\n` + feitos.map(d => { const j = res5[d.id], t = v => v == null ? 'não sabe ler' : v ? 'consegue' : 'não consegue'; return `## ${d.nome}\n\nNunc de hoje: ${t(j.hoje)}. Que perdoa, ou a ideia refeita: ${!j.novo && j.parcial ? 'em parte' : t(j.novo)}.\n\n${j.resumo}\n\n| ${j.cab.join(' | ')} |\n|${j.cab.map(() => '---').join('|')}|\n${j.linhas.map(l => `| ${l.join(' | ')} |`).join('\n')}\n`; }).join('\n')) : '');
}
async function subir5(ids) {
    if (ocupado5) return; ocupado5 = true; mostrarP5();
    try { for (const id of ids) { const nome = DEGRAUS.find(d => d.id === id).nome; $('p5Info').textContent = nome + '…'; const r = await pedir('p5', { degrau: id, semente: (Math.random() * 2 ** 31) | 0 }, p => { $('p5Info').textContent = `${nome}: ${p.feito} de ${p.de}`; }); res5[id] = julgar(id, r); mostrarP5(); } $('p5Info').textContent = ''; }
    catch (e) { $('p5Info').textContent = 'erro: ' + e.message; }
    ocupado5 = false; mostrarP5();
}
$('p5Todos').addEventListener('click', () => subir5(DEGRAUS.map(d => d.id))); $('p5Escada').addEventListener('click', e => { const b = e.target.closest('[data-p5]'); if (b) subir5([b.dataset.p5]); }); mostrarP5();

// ---------------------------------------------------------------- a caça
let cacando = false, cacaVez = 0, sopasSessao = 0, cacaSem = (Math.random() * 2 ** 31) | 0, livro = LS.get('livro', []), ultExpl = [];
function lerRLE(txt) { const c = []; let x = 0, y = 0, n = ''; const corpo = txt.split('\n').filter(l => l && l[0] !== '#' && !/^x\s*=/.test(l)).join(''); for (const ch of corpo) { if (ch >= '0' && ch <= '9') { n += ch; continue; } const k = n ? +n : 1; n = ''; if (ch === 'b') x += k; else if (ch === 'o') { for (let i = 0; i < k; i++) c.push([x + i, y]); x += k; } else if (ch === '$') { y += k; x = 0; } else if (ch === '!') break; } return c; }
function desenharObj(c, cel) { let w = 1, h = 1; for (const [x, y] of cel) { w = Math.max(w, x + 1); h = Math.max(h, y + 1); } const L = Math.max(w, h) + 2; c.width = L; c.height = L; const g = c.getContext('2d'); g.fillStyle = '#0d0e12'; g.fillRect(0, 0, L, L); g.fillStyle = '#fff'; const ox = Math.floor((L - w) / 2), oy = Math.floor((L - h) / 2); for (const [x, y] of cel) g.fillRect(ox + x, oy + y, 1, 1); }
const NOME_TIPO = { nave: 'nave', pisca: 'pisca', parado: 'parado' };
function mostrarLivro() {
    const L = livro.slice(0, 60); $('cacaLista').innerHTML = L.length ? L.map((d, i) => `<div class="cartao"><canvas class="obj" data-obj="${i}"></canvas><h3>${NOME_TIPO[d.tipo]}${d.p > 1 ? ', período ' + d.p : ''}</h3><p class="nota">${esc(d.regra)} · ${d.pop} células${d.tipo === 'nave' ? ` · anda (${d.dx}, ${d.dy}) a cada ${d.p}` : ''} · visto ${d.vezes}×</p><p><code>${esc(d.cod)}</code></p><div class="ctl"><a href="${esc(d.link)}" target="_blank" rel="noopener">Alguém já viu?</a><button data-rle="${i}">Copiar RLE</button><button data-pub="${i}">Caixa de saída</button></div></div>`).join('') : '<p class="nota">Nada ainda. Comece a caça.</p>';
    document.querySelectorAll('[data-obj]').forEach(c => desenharObj(c, lerRLE(livro[+c.dataset.obj].rle)));
    textoCaca();
}
// o contador é reescrito inteiro (antes, " · N sopas" era acrescentado a cada rodada sem apagar o anterior)
function textoCaca() { const n = livro.filter(d => d.tipo === 'nave').length, p = livro.filter(d => d.tipo === 'pisca').length; $('cacaInfo').textContent = `${livro.length} objetos neste aparelho: ${n} naves, ${p} que piscam, ${livro.length - n - p} parados` + (sopasSessao ? ` · ${fmt(sopasSessao)} sopas nesta sessão` : ''); }
$('cacaLista').addEventListener('click', async e => { const r = e.target.closest('[data-rle]'), p = e.target.closest('[data-pub]'); if (r) copiar(livro[+r.dataset.rle].rle); if (p) { caixa.add({ tipo: 'objeto', titulo: tituloObj(livro[+p.dataset.pub]), texto: mdObj(livro[+p.dataset.pub]) }); estado('Foi para a caixa de saída.'); } });
const tituloObj = d => `${NOME_TIPO[d.tipo]} ${d.cod} em ${d.regra}`;
const mdObj = d => `# ${tituloObj(d)}\n\n- achado por um Nunc explorador da Platônia em ${new Date(d.quando).toLocaleString('pt-BR')}\n- ${d.p > 1 ? 'período ' + d.p : 'parado'}${d.tipo === 'nave' ? `, anda (${d.dx}, ${d.dy}) a cada período` : ''}, ${d.pop} células\n- nome canônico (apgcode): \`${d.cod}\`\n- alguém já viu? ${d.link}\n\n\`\`\`\n${d.rle}\`\`\`\n`;
function mostrarExpl() { $('cacaExpl').innerHTML = ultExpl.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Lei</th><th>Pontos por sopa</th><th>Achou</th><th>Explodiu</th><th>Mãe</th></tr></thead><tbody>${ultExpl.map(e => `<tr><td>${esc(e.regra)}</td><td>${fmt(e.pontos / Math.max(1, e.sopas), 2)}</td><td>${e.achou}</td><td>${e.explosoes}</td><td>${e.pai ? esc(e.pai) : '—'}</td></tr>`).join('')}</tbody></table></div>` : ''; }
async function cacar(vez = cacaVez) {
    if (!cacando || vez !== cacaVez) return;
    if (NO_HUB && abaAtual() !== 'caca') { setTimeout(() => cacar(vez), 1500); return; }   // modo leve: a caça espera a aba dela
    try { const r = await pedir('caca', { sopas: 12, semente: cacaSem }); ultExpl = r.exploradoras; const vistos = new Set(livro.map(d => d.chave));
      for (const d of r.novos) { if (vistos.has(d.chave)) continue; livro.unshift(d); if (d.tipo === 'nave' || (d.tipo === 'pisca' && d.p > 2)) { caixa.add({ tipo: 'objeto', titulo: tituloObj(d), texto: mdObj(d) }); if (d.tipo === 'nave') avisar('A caça achou uma nave', `${d.cod} em ${d.regra}`); } }
      if (livro.length > 300) livro.length = 300; sopasSessao = r.sopas; if (r.novos.length) { LS.set('livro', livro); mostrarLivro(); } else textoCaca(); mostrarExpl(); }
    catch (e) { $('cacaInfo').textContent = 'erro: ' + e.message; }
    if (cacando && vez === cacaVez) setTimeout(() => cacar(vez), document.hidden ? 3000 : NO_HUB ? 400 : 120);
}
$('cacaRodar').addEventListener('click', () => { cacando = !cacando; cacaVez++; $('cacaRodar').textContent = cacando ? 'Parar a caça' : 'Continuar a caça'; if (cacando) cacar(cacaVez); });
addEventListener('claude:export', e => e.detail?.setRows?.('#cacaLista', livro.map(d => ({ Tipo: NOME_TIPO[d.tipo], Lei: d.regra, Apgcode: d.cod, Período: d.p, Deslocamento: `${d.dx},${d.dy}`, Células: d.pop, 'Alguém já viu?': d.link, RLE: d.rle }))));

// ---------------------------------------------------------------- Vira-Tempo
$('hRodar').addEventListener('click', async () => {
    const N = $('hN').value.replace(/\D/g, ''); if (!N || N.length > 30) { $('hRes').textContent = 'Digite um número inteiro de até 30 dígitos.'; return; } $('hRes').textContent = 'procurando…';
    try { const r = await pedir('harry', { N, medo: $('hMedo').checked });
      $('hRes').innerHTML = `<p>Histórias que se fecham: ${r.fixos.length ? r.fixos.map(f => `<b>${esc(f)}</b>`).join(' · ') : 'nenhuma'}.</p><p class="nota">Para achá-las sem Vira-Tempo, foram ${fmt(r.conferencias)} conferências${r.completo ? ' (todas as candidatas até a raiz)' : ', e a busca parou antes de terminar'}, em ${fmt(r.ms)} ms.${r.primo && r.completo ? ' O número é primo: só o aviso fecha a história.' : ''}${$('hMedo').checked ? ' O aviso fecha a história sem fatorar nada: é a saída barata que o universo do Harry escolheu.' : ''}</p><p class="nota">Matemática em vez de força bruta: o rho de Pollard achou ${r.rho.fatores.join(' × ')} em ${fmt(r.rho.passos)} passos (${fmt(r.rho.ms, 1)} ms).</p>`; }
    catch (e) { $('hRes').textContent = 'Erro: ' + e.message; }
});
const linhaSAT = (r, nome) => r ? `<tr><td>${nome}</td><td>${r.ok ? '<span class="ok">achou</span>' : 'não achou'}</td><td>${fmt(r.passos)}</td><td>${fmt(r.tocadas / Math.max(1, r.passos), 1)}</td><td>${fmt(r.ms / Math.max(1, r.passos) * 1000, 1)} µs</td></tr>` : '';
$('satRodar').addEventListener('click', async () => {
    const dim = $('satDimacs').value.trim(), { n, aviso } = dentro('satN', 10, 5000, 'variáveis'), m = Math.round(n * Math.max(1, Math.min(6, +$('satR').value))); $('satRes').textContent = 'procurando…';
    try { const r = await pedir('sat', dim ? { dimacs: dim } : { n, m, semente: (Math.random() * 2 ** 31) | 0 }, p => { $('satRes').textContent = `procurando (${p.modo === 'muda' ? 'só o que mudou' : 'recontando tudo'})… ${fmt(p.passos)} passos, faltam ${p.faltam} cláusulas`; });
      $('satRes').innerHTML = `${dim ? '' : aviso}<p class="nota">${fmt(r.n)} variáveis, ${fmt(r.m)} cláusulas.${dim ? '' : ' Problema sorteado com resposta plantada (a busca não sabe qual).'}</p><div class="scroll"><table class="stack"><thead><tr><th>Jeito</th><th>Resultado</th><th>Passos</th><th>Cláusulas tocadas por passo</th><th>Tempo por passo</th></tr></thead><tbody>${linhaSAT(r.muda, 'só o que mudou')}${linhaSAT(r.tudo, 'recontar tudo')}</tbody></table></div><p>${r.muda.ok ? (r.muda.confere ? '<span class="ok">A resposta confere, cláusula por cláusula.</span>' : '<span class="ruim">A resposta não confere.</span>') : 'Busca local não prova que não há resposta: só que não achou nesse tanto de passos.'}</p>`; }
    catch (e) { $('satRes').textContent = 'Erro: ' + e.message; }
});
// um número fora do limite é trocado no próprio campo, e a página diz que trocou
function dentro(id, min, max, oque) { const v = +$(id).value | 0, n = Math.max(min, Math.min(max, v)); $(id).value = n; return { n, aviso: n === v ? '' : `<p>Você pediu ${fmt(v)} ${oque}; aqui o limite vai de ${fmt(min)} a ${fmt(max)}. Usei ${fmt(n)}.</p>` }; }
$('corRodar').addEventListener('click', async () => {
    const { n, aviso } = dentro('corN', 6, 400, 'países'); $('corRes').textContent = 'colorindo…';
    try { const r = await pedir('cores', { n, m: Math.round(n * 2.1), semente: (Math.random() * 2 ** 31) | 0 }), G = r.G, Wd = 300, R = 130, pos = i => [Wd / 2 + R * Math.cos(2 * Math.PI * i / G.n), Wd / 2 + R * Math.sin(2 * Math.PI * i / G.n)], cor = ['var(--azul)', 'var(--fogo)', 'var(--ok)'];
      $('corRes').innerHTML = `${aviso}<p>${r.confere ? '<span class="ok">Três cores, nenhum vizinho igual.</span>' : 'Não achou em ' + fmt(r.muda.passos) + ' passos.'} <span class="nota">${G.n} países, ${G.A.length} fronteiras, ${fmt(r.muda.passos)} passos (${fmt(r.muda.ms)} ms). Virou um SAT de ${G.n * 3} variáveis.</span></p><svg viewBox="0 0 ${Wd} ${Wd}" width="100%" style="max-width:340px" role="img" aria-label="Mapa como grafo colorido">${G.A.map(([a, b]) => { const [x1, y1] = pos(a), [x2, y2] = pos(b); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="currentColor" stroke-opacity=".18"/>`; }).join('')}${[...Array(G.n)].map((_, i) => { const [x, y] = pos(i); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n > 120 ? 2.5 : 4.5}" fill="${r.cores ? cor[r.cores[i]] : 'gray'}"/>`; }).join('')}</svg>`; }
    catch (e) { $('corRes').textContent = 'Erro: ' + e.message; }
});

// ---------------------------------------------------------------- previsão
function opcoesPrevisao() {
    const f = $('pvFonte').value;
    $('pvOpc').innerHTML = f === 'colar' ? '<textarea id="pvColar" placeholder="um número por linha, ou um CSV: usa a última coluna numérica"></textarea>'
        : f === 'binance' ? '<div class="ctl"><label for="pvPar">Par</label><input id="pvPar" type="text" value="BTCUSDT"><label for="pvInt">intervalo</label><select id="pvInt"><option>1h</option><option>4h</option><option>1d</option><option>15m</option></select></div>'
        : f === 'openmeteo' ? '<div class="ctl"><label for="pvLat">Latitude</label><input id="pvLat" type="text" inputmode="decimal" value="-23.55"><label for="pvLon">longitude</label><input id="pvLon" type="text" inputmode="decimal" value="-46.63"><button id="pvGeo">Usar minha localização</button></div><p class="nota">Exemplo preenchido: São Paulo. Hora a hora, últimos 60 dias.</p>'
        : '<p class="nota">Série sintética, gerada aqui mesmo.</p>';
    $('pvGeo')?.addEventListener('click', () => navigator.geolocation ? navigator.geolocation.getCurrentPosition(p => { $('pvLat').value = p.coords.latitude.toFixed(2); $('pvLon').value = p.coords.longitude.toFixed(2); }, () => estado('A localização não foi liberada.')) : estado('Este navegador não dá a localização.'));
}
$('pvFonte').addEventListener('change', opcoesPrevisao);
async function serieEscolhida() {
    const f = $('pvFonte').value; if (f === 'lorenz') return lorenz(1200); if (f === 'passeio') return passeio(1200, (Math.random() * 1e6) | 0); if (f === 'colar') return lerNumeros($('pvColar').value);
    const F = f === 'binance' ? fontes.binance($('pvPar').value.trim().toUpperCase(), $('pvInt').value) : fontes.openMeteo($('pvLat').value, $('pvLon').value);
    let ult = null; for (const u of [F.url, F.reserva].filter(Boolean)) { try { const r = await fetch(u); if (!r.ok) throw new Error('resposta ' + r.status); return F.ler(await r.json()); } catch (e) { ult = e; } } throw new Error('não deu para buscar os dados (' + ult.message + '); ' + MOLDURA);
}
function grafico(serie) {
    // duas séries, um eixo: o real (azul) e o que os análogos previram (laranja); régua que acompanha o dedo; tabela para quem não enxerga cor
    const svg = $('pvGraf'), dica = $('pvDica'), w = svg.clientWidth || 600, h = 250, esq = 46, dir = 74, cima = 10, baixo = 26, ult = serie.slice(-120);
    if (!ult.length) { svg.innerHTML = ''; return; }
    const vs = ult.flatMap(s => [s[1], s[2]]), lo = Math.min(...vs), hi = Math.max(...vs), X = i => esq + (w - esq - dir) * i / Math.max(1, ult.length - 1), Y = v => cima + (h - cima - baixo) * (1 - (v - lo) / ((hi - lo) || 1));
    const linha = (k, cor) => `<polyline fill="none" stroke="var(${cor})" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${ult.map((s, i) => X(i).toFixed(1) + ',' + Y(s[k]).toFixed(1)).join(' ')}"/>`;
    const yr = Y(ult[ult.length - 1][1]), ya = Y(ult[ult.length - 1][2]), sep = Math.abs(yr - ya) < 14 ? (14 - Math.abs(yr - ya)) / 2 * (yr <= ya ? -1 : 1) : 0;
    const marcas = [lo, (lo + hi) / 2, hi].map(v => `<line class="eixo" x1="${esq}" x2="${w - dir}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke-width="1"/><text x="${esq - 6}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${fmt(v, Math.abs(hi - lo) < 10 ? 2 : 0)}</text>`).join('');
    svg.innerHTML = `${marcas}<text x="${esq}" y="${h - 6}">${ult.length} pontos do teste →</text>${linha(1, '--s1')}${linha(2, '--s2')}<text x="${w - dir + 6}" y="${(yr + 4 + sep).toFixed(1)}">real</text><text x="${w - dir + 6}" y="${(ya + 4 - sep).toFixed(1)}">análogos</text><line id="pvRegua" class="eixo" y1="${cima}" y2="${h - baixo}" stroke-width="1" style="display:none;stroke:var(--mid)"/><circle id="pvP1" r="4" fill="var(--s1)" stroke="var(--bg)" stroke-width="2" style="display:none"/><circle id="pvP2" r="4" fill="var(--s2)" stroke="var(--bg)" stroke-width="2" style="display:none"/><rect x="${esq}" y="0" width="${w - esq - dir}" height="${h}" fill="transparent" id="pvAlvo"/>`;
    const legenda = '<div class="legenda"><span><i style="background:var(--s1)"></i>real</span><span><i style="background:var(--s2)"></i>previsto pelos análogos</span></div>';
    $('pvGrafCx').querySelector('.legenda')?.remove(); $('pvGrafCx').insertAdjacentHTML('afterbegin', legenda);
    const alvo = $('pvAlvo'), mostra = ev => { const r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(ult.length - 1, Math.round((ev.clientX - r.left - esq) / ((w - esq - dir) / Math.max(1, ult.length - 1))))), s = ult[i], x = X(i);
        const rg = $('pvRegua'); rg.setAttribute('x1', x); rg.setAttribute('x2', x); rg.style.display = ''; for (const [id, k] of [['pvP1', 1], ['pvP2', 2]]) { const c = $(id); c.setAttribute('cx', x); c.setAttribute('cy', Y(s[k])); c.style.display = ''; }
        dica.replaceChildren(); const lin = (t) => { const d = document.createElement('div'); d.textContent = t; return d; }; dica.append(lin('ponto ' + s[0])); const a = lin('real ' + fmt(s[1], 3)), b = lin('análogos ' + fmt(s[2], 3)), c = lin('persistência ' + fmt(s[3], 3)); a.prepend(Object.assign(document.createElement('i'), { style: 'background:var(--s1)' })); b.prepend(Object.assign(document.createElement('i'), { style: 'background:var(--s2)' })); dica.append(a, b, c);
        dica.style.display = 'block'; const dw = dica.offsetWidth; dica.style.left = Math.max(0, Math.min(w - dw, x + 12 + dw > w ? x - dw - 12 : x + 12)) + 'px'; dica.style.top = (svg.offsetTop + 8) + 'px'; };
    const some = () => { dica.style.display = 'none'; for (const id of ['pvRegua', 'pvP1', 'pvP2']) $(id).style.display = 'none'; };
    alvo.addEventListener('pointermove', mostra); alvo.addEventListener('pointerdown', mostra); alvo.addEventListener('pointerleave', some);
    $('pvTabela').innerHTML = `<details><summary>Ver como tabela</summary><div class="scroll"><table><thead><tr><th>Ponto</th><th>Real</th><th>Análogos</th><th>Persistência</th></tr></thead><tbody>${ult.map(s => `<tr><td>${s[0]}</td><td>${fmt(s[1], 3)}</td><td>${fmt(s[2], 3)}</td><td>${fmt(s[3], 3)}</td></tr>`).join('')}</tbody></table></div></details>`;
}
$('pvRodar').addEventListener('click', async () => {
    $('pvRes').textContent = 'preparando…'; let x; try { x = await serieEscolhida(); } catch (e) { $('pvRes').textContent = e.message; return; }
    if (x.length < 120) { $('pvRes').textContent = `Só ${x.length} números: são precisos pelo menos 120.`; return; } if (x.length > 3000) x = x.slice(-3000);
    const h = Math.max(1, +$('pvH').value | 0), m = Math.max(2, +$('pvM').value | 0), k = Math.max(1, +$('pvK').value | 0);
    try { const r = await pedir('prever', { serie: x, h, m, k }, p => { $('pvRes').textContent = `prevendo… ${p.feito} de ${p.de}`; }), E = r.erros, mx = Math.max(...Object.values(E)), NOM = { persistencia: 'persistência', direto: 'análogos', encadeado: 'análogos encadeados', embaralhado: 'passado embaralhado' };
      $('pvRes').innerHTML = `<p><span class="num">${r.habilidade >= 0 ? '+' : ''}${pct(r.habilidade)}</span> de habilidade dos análogos sobre a persistência (t = ${fmt(r.t, 1)}, ${r.pontos} pontos de teste, ${x.length} números na série)</p><div class="barras">${Object.entries(E).map(([c, e]) => `<div class="barra"><span>${NOM[c]}</span><span class="trilho"><span class="cheio${c === 'direto' ? ' f' : ''}" style="width:${100 * e / mx}%"></span></span><span>erro ${fmt(e, 3)}</span></div>`).join('')}</div>
      <p class="nota">Erro médio absoluto a ${h} passo(s): barra menor é melhor. ${r.direcao ? `Acerta a direção ${pct(r.direcao.direto)} das vezes (o passado embaralhado, ${pct(r.direcao.embaralhado)}).` : ''} ${Math.abs(r.t) < 2 ? 'Com |t| < 2, a diferença para a persistência pode ser acaso.' : r.habilidade > 0 ? 'A estrutura no tempo ajuda de verdade aqui.' : 'Aqui a persistência ganha: não há padrão que os análogos achem.'}</p>` + botaoCaixa('pv', 'Previsão por análogos', `# Previsão por análogos · ${new Date().toLocaleString('pt-BR')}\n\n- série: ${$('pvFonte').selectedOptions[0].textContent}, ${x.length} números; prever a ${h} passo(s), trecho ${m}, vizinhos ${k}\n- habilidade sobre a persistência: ${(100 * r.habilidade).toFixed(1)}% (t = ${r.t.toFixed(2)}, ${r.pontos} pontos)\n` + Object.entries(E).map(([c, e]) => `- erro ${NOM[c]}: ${e.toFixed(4)}`).join('\n') + '\n'); grafico(r.serie); }
    catch (e) { $('pvRes').textContent = 'Erro: ' + e.message; }
});

// ---------------------------------------------------------------- biblioteca
$('bRodar').addEventListener('click', async () => {
    $('bRes').textContent = 'medindo…'; const mostra = R => { $('bRes').innerHTML = `<div class="scroll"><table class="stack"><thead><tr><th>Truque</th><th>Teste</th><th>Ingênuo</th><th>Com o truque</th><th>Vezes</th><th>Confere?</th></tr></thead><tbody>${R.map(x => { const v = x.ingenuo / x.truque; return `<tr><td>${esc(x.nome)}</td><td>${esc(x.o)}<br><span class="nota">${esc(x.nota)}</span></td><td>${fmt(x.ingenuo, x.ingenuo < 10 ? 1 : 0)} ${x.unidade}</td><td>${fmt(x.truque, x.truque < 10 ? 2 : 0)} ${x.unidade}</td><td class="${v >= 1.5 ? 'ok' : v < 0.9 ? 'ruim' : ''}">${v >= 1e6 ? v.toExponential(1).replace('e+', ' × 10^') : fmt(v, v < 10 ? 1 : 0)}×</td><td>${esc(x.confere)}</td></tr>`; }).join('')}</tbody></table></div>`; };
    try { const R = await pedir('bancada', {}, p => p.R && mostra(p.R)); mostra(R); resultados.banc = { titulo: 'Bancada do atemporal.js', md: `# Bancada do atemporal.js · ${new Date().toLocaleString('pt-BR')} · ${navigator.userAgent}\n\n| truque | teste | ingênuo | truque | confere |\n|---|---|---|---|---|\n` + R.map(x => `| ${x.nome} | ${x.o} | ${x.ingenuo.toPrecision(3)} ${x.unidade} | ${x.truque.toPrecision(3)} ${x.unidade} | ${x.confere} |`).join('\n') + '\n' }; $('bRes').insertAdjacentHTML('beforeend', '<div class="ctl"><button data-caixa="banc">Pôr na caixa de saída</button></div>'); }
    catch (e) { $('bRes').textContent = 'Erro: ' + e.message; }
});
$('copiarUso').addEventListener('click', () => copiar($('uso').textContent));
