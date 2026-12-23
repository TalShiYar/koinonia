// ============================================================================
// saida.js — a caixa de saída, os avisos no aparelho, o museu e os futuros compartilhados pela Koinonia.
// Regra: nada sai do aparelho sem um toque no item. Entrar na caixa é automático; sair, nunca.
// ============================================================================
async function copiar(txt) { try { await navigator.clipboard.writeText(txt); estado('Copiado.'); return true; } catch (_) { const t = document.createElement('textarea'); t.value = txt; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} t.remove(); estado(ok ? 'Copiado.' : 'Esta moldura não deixou copiar.'); return ok; } }
// dentro do artefato do Claude, baixar passa pela permissão "downloads" da moldura; fora dele, window.claude não existe e vale o link comum
const downloadsP = (typeof window.claude?.use === 'function') ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null);
const NOME_FEITO = { github: 'aberto no GitHub', copiado: 'copiado', partilhado: 'compartilhado', baixado: 'baixado', koinonia: 'no mural da Koinonia' };
const caixa = {
    itens: LS.get('caixa', []),
    add(it) { it.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); it.quando = new Date().toLocaleString('pt-BR'); it.feitos = []; this.itens.unshift(it); this.aparar(); this.salvar(); this.mostrar(); },
    /** No teto de 200, sai primeiro o que já saiu do aparelho, depois o que pisca; naves e leis que ainda não saíram ficam (cortar por idade perdia naves). */
    aparar() { const I = this.itens, nave = i => i.tipo === 'lei' || /^nave /.test(i.titulo); for (const pode of [i => i.mistura, i => i.feitos.length, i => i.tipo === 'objeto' && !nave(i), i => !nave(i)]) for (let k = I.length - 1; k > 0 && I.length > 200; k--) if (pode(I[k])) I.splice(k, 1); },
    quantos: 40,
    salvar() { LS.set('caixa', this.itens); },
    feito(it, f) { if (!it.feitos.includes(f)) it.feitos.push(f); this.salvar(); this.mostrar(); },
    caminho(it) { return `descobertas/${hoje()}-${slug(it.titulo)}.md`; },
    url(it, comTexto = true) { const repo = $('repo').value.trim().replace(/^\/+|\/+$/g, ''), ramo = $('ramo').value.trim() || 'main', base = `https://github.com/${repo.split('/').map(encodeURIComponent).join('/')}/new/${encodeURIComponent(ramo)}?filename=${encodeURIComponent(this.caminho(it))}`; return comTexto ? base + '&value=' + encodeURIComponent(it.texto) : base; },
    mostrar() {
        const el = $('caixa'); if (!this.itens.length) { el.innerHTML = '<p class="nota">Vazia. Quando um Nunc provar uma lei nova, a caça achar uma nave ou você guardar um resultado, aparece aqui.</p>'; return; }
        el.innerHTML = this.itens.slice(0, this.quantos).map((it, i) => { const longo = this.url(it).length > 7500; return `<div class="cartao"><h3>${esc(it.titulo)}</h3><p class="nota">${esc(it.quando)}${it.feitos.length ? ' · ' + it.feitos.map(f => NOME_FEITO[f] || f).join(', ') : ' · ainda não saiu do aparelho'}${it.mistura ? ` · <b>mistura (${esc(it.mistura)}): não vale enviar</b>` : ''}</p>
          <details><summary>Ver o texto</summary><pre>${esc(it.texto)}</pre></details>
          <div class="ctl">${longo ? `<button data-acao="githubLongo" data-i="${i}">Copiar e abrir o GitHub</button>` : `<a href="${esc(this.url(it))}" target="_blank" rel="noopener" data-acao="github" data-i="${i}">Publicar no GitHub</a>`}<button data-acao="partilhar" data-i="${i}">Compartilhar</button><button data-acao="copiar" data-i="${i}">Copiar</button><button data-acao="baixar" data-i="${i}">Baixar</button><button data-acao="koinonia" data-i="${i}">Mural da Koinonia</button><button data-acao="apagar" data-i="${i}">Apagar</button></div></div>`; }).join('') + (this.itens.length > this.quantos ? `<div class="ctl"><button data-acao="mais">Mostrar mais (${this.itens.length - this.quantos})</button></div>` : '');
    }
};
$('caixa').addEventListener('click', async e => {
    const b = e.target.closest('[data-acao]'); if (!b) return; if (b.dataset.acao === 'mais') { caixa.quantos += 40; caixa.mostrar(); return; } const it = caixa.itens[+b.dataset.i]; if (!it) return; const a = b.dataset.acao;
    if (a === 'github') { caixa.feito(it, 'github'); estado('No GitHub, confira o texto e toque em "Commit changes" para publicar.', 6000); }
    else if (a === 'githubLongo') { await copiar(it.texto); const l = document.createElement('a'); l.href = caixa.url(it, false); l.target = '_blank'; l.rel = 'noopener'; document.body.append(l); l.click(); l.remove(); caixa.feito(it, 'github'); estado('O texto é longo demais para ir no endereço: foi copiado. Cole na página do GitHub.', 7000); }
    else if (a === 'partilhar') { try { await navigator.share({ title: it.titulo, text: it.texto }); caixa.feito(it, 'partilhado'); } catch (err) { if (err && err.name !== 'AbortError') estado('Este navegador ou esta moldura não abre o compartilhar. Use Copiar.'); } }
    else if (a === 'copiar') { if (await copiar(it.texto)) caixa.feito(it, 'copiado'); }
    else if (a === 'baixar') { const nome = caixa.caminho(it).split('/')[1];
        const d = await Promise.race([downloadsP, new Promise(r => setTimeout(() => r(null), 3000))]);   // dentro do Claude: o salvar da própria moldura
        if (d) { try { await d.save({ filename: nome, data: it.texto }); caixa.feito(it, 'baixado'); } catch (_) { estado('Não foi salvo. Use Copiar.'); } }
        else { try { const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([it.texto], { type: 'text/markdown' })); l.download = nome; document.body.append(l); l.click(); l.remove(); caixa.feito(it, 'baixado'); } catch (_) { estado('Esta moldura não deixa baixar. Use Copiar.'); } } }
    else if (a === 'koinonia') { const m = LS.get('mural', []); if (!m.some(x => x.id === it.id)) { m.unshift({ id: it.id, titulo: it.titulo, texto: it.texto.slice(0, 4000), quando: it.quando }); if (m.length > 30) m.length = 30; LS.set('mural', m); } caixa.feito(it, 'koinonia'); estado(kNode ? 'No mural: os pares conectados podem ler.' : 'No mural. Ele só é servido enquanto você estiver conectado à Koinonia.', 5000); }
    else if (a === 'apagar') { caixa.itens.splice(+b.dataset.i, 1); caixa.salvar(); caixa.mostrar(); }
});

// ---------------------------------------------------------------- avisos no aparelho (só vibra e notifica: nada sai)
let avisosOn = LS.get('avisos', false), swReg = null;
async function registrarSW() { try { if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) swReg = await navigator.serviceWorker.register('sw.js'); } catch (_) { swReg = null; } }
function mostrarAvisos() { $('avisos').textContent = avisosOn ? 'Desligar avisos' : 'Ligar avisos no aparelho'; }
$('avisos').addEventListener('click', async () => {
    if (avisosOn) { avisosOn = false; LS.set('avisos', false); mostrarAvisos(); return; }
    let perm = 'indisponível'; try { if ('Notification' in window) perm = await Notification.requestPermission(); } catch (_) {}
    await registrarSW(); avisosOn = true; LS.set('avisos', true); mostrarAvisos(); try { navigator.vibrate?.(60); } catch (_) {}
    $('avisosTxt').textContent = perm === 'granted' ? 'Ligado: vibra e notifica.' : 'Ligado só com vibração e aviso na tela: as notificações ' + (perm === 'denied' ? 'foram negadas neste navegador.' : 'não estão disponíveis aqui.');
});
function avisar(titulo, corpo) {
    if (!avisosOn) return; try { navigator.vibrate?.([90, 50, 90]); } catch (_) {}
    if (!document.hidden) estado(titulo + ': ' + corpo, 5000);
    try { if (document.hidden && 'Notification' in window && Notification.permission === 'granted') { if (swReg) swReg.showNotification(titulo, { body: corpo, tag: 'platonia', renotify: true }); else new Notification(titulo, { body: corpo }); } } catch (_) {}
}

// ---------------------------------------------------------------- museu
$('museuLer').addEventListener('click', async () => {
    const repo = $('repo').value.trim(), ramo = $('ramo').value.trim() || 'main'; $('museu').textContent = 'lendo…';
    try { const r = await fetch(`https://api.github.com/repos/${repo}/contents/descobertas?ref=${encodeURIComponent(ramo)}`); if (r.status === 404) { $('museu').innerHTML = '<p class="nota">A pasta <code>descobertas/</code> ainda não existe neste ramo: a primeira publicação a cria.</p>'; return; } if (!r.ok) throw new Error('resposta ' + r.status); const L = (await r.json()).filter(f => f.type === 'file').sort((a, b) => b.name.localeCompare(a.name));
      $('museu').innerHTML = L.length ? `<ul>${L.map(f => `<li><a href="${esc(f.html_url)}" target="_blank" rel="noopener">${esc(f.name)}</a></li>`).join('')}</ul>` : '<p class="nota">Vazio.</p>'; }
    catch (e) { $('museu').textContent = 'Não deu para ler (' + e.message + '); ' + MOLDURA + '.'; }
});

// ---------------------------------------------------------------- futuros compartilhados (Koinonia)
let kNode = null;
const REGRA_OK = /^B[0-8]*\/S[0-8]*$/i;
async function servirFuturo(p, trapaca = 0) {
    if (!p || typeof p.regra !== 'string' || !REGRA_OK.test(p.regra) || /^B[1-8]*0/i.test(p.regra)) throw new Error('lei inválida');
    const e = p.e | 0; if (e < 3 || e > 52 || typeof p.estado !== 'string' || p.estado.length > 700) throw new Error('pedido inválido');
    const r = await pedir('futuro', { regra: p.regra, estado: p.estado, e, k: 8, trapaca, semente: (Math.random() * 1e9) | 0 }); return { regra: r.regra, e: r.e, k: r.k, estados: r.estados };
}
function conferidor(s, guarda) { return async r => { if (!r || !Array.isArray(r.estados) || r.estados.length !== (r.k | 0) + 1) return false; const c = await pedir('conferir', { resposta: r, s }); guarda.c = c; return c.certo; }; }
$('kTeste').addEventListener('click', async () => {
    const out = $('kTesteRes'); out.textContent = 'criando três nós neste aparelho (eu, um honesto e um trapaceiro)…';
    try {
        const hub = new K.MemoryHub(), eu = await K.Node.create({ name: 'eu' }), hon = await K.Node.create({ name: 'honesto' }), tra = await K.Node.create({ name: 'trapaceiro' });
        for (const n of [eu, hon, tra]) n.attach(hub.connect()); hon.serve('platonia.futuro', p => servirFuturo(p, 0)); tra.serve('platonia.futuro', p => servirFuturo(p, 1)); await new Promise(r => setTimeout(r, 600));
        const est = await pedir('estadoInicial', { semente: 7 }), REP = 12, cont = { hon: 0, tra: 0 };
        for (let i = 0; i < REP; i++) for (const [q, n] of [['hon', hon], ['tra', tra]]) { const g = {}; const r = await eu.request('platonia.futuro', { regra: 'B3/S23', estado: est, e: 40 }, { peer: n.id, check: conferidor(3, g), timeoutMs: 30000 }); if (!r.ok) cont[q]++; out.textContent = `pedido ${i + 1} de ${REP}…`; }
        const esc_ = (5 / 8) ** REP;
        out.innerHTML = `<p>O trapaceiro mente em 1 de 8 trechos a cada resposta; em cada pedido conferem-se 3 trechos sorteados (chance de pegar: 3/8 = 37,5%).</p><p><b>Trapaceiro pego em ${cont.tra} de ${REP} pedidos</b> (esperado ≈ ${fmt(REP * 3 / 8, 1)}). A chance de ele escapar dos ${REP} seria ${fmt(100 * esc_, 2)}%.<br><b>Honesto acusado em ${cont.hon} de ${REP}</b> (esperado 0: o salto é exato, não há falso alarme).</p><p class="nota">Cada futuro é de 2^40 gerações de Life num toro 64×64, com fotos a cada 2^37. Conferir 3 trechos custa 3/8 do trabalho de calcular tudo, e quem pede guarda a reputação de cada par por capacidade.</p>`;
        for (const n of [eu, hon, tra]) n.close();
    } catch (e) { out.textContent = 'Não deu: ' + e.message + (window.isSecureContext === false ? ' (a Koinonia precisa de página segura: https).' : ''); }
});
$('kConectar').addEventListener('click', async () => {
    if (kNode) { kNode.close(); kNode = null; $('kEstado').textContent = 'desconectado'; $('kConectar').textContent = 'Conectar'; $('kPedir').disabled = $('kMural').disabled = true; return; }
    $('kEstado').textContent = 'conectando…';
    try {
        const salvo = LS.get('kId', null), ident = await K.createIdentity(salvo || undefined); if (!salvo || ident.novaCifra) LS.set('kId', await ident.exportar());
        kNode = await K.Node.create({ identity: ident, name: 'platonia', halfLifeMs: 3 * 864e5 }); try { kNode.importLedger(LS.get('kLedger', null)); } catch (_) {}
        kNode.serve('platonia.futuro', p => servirFuturo(p, 0)); kNode.serve('platonia.mural', () => LS.get('mural', []).slice(0, 30));
        kNode.attach(K.channelTransport('platonia')); let viaRede = false;
        try { const l = K.wsTransport($('kRelay').value.trim()); await Promise.race([l.ready, new Promise((_, no) => setTimeout(() => no(new Error('o relay não respondeu em 8 s')), 8000))]); kNode.attach(l); viaRede = true; } catch (e) { estado('Só abas deste aparelho: ' + e.message + '. ' + MOLDURA, 7000); }
        $('kEstado').textContent = `conectado como ${kNode.id.slice(0, 6)}${viaRede ? ' (internet + abas)' : ' (só abas deste aparelho)'}`; $('kConectar').textContent = 'Desconectar'; $('kPedir').disabled = $('kMural').disabled = false;
        setInterval(() => { if (kNode) try { LS.set('kLedger', kNode.exportLedger()); } catch (_) {} }, 30000);
    } catch (e) { kNode = null; $('kEstado').textContent = 'não conectou: ' + e.message; }
});
$('kPedir').addEventListener('click', async () => {
    const regra = $('kRegra').value.trim().toUpperCase(), e = Math.max(3, Math.min(52, +$('kE').value | 0)); if (!REGRA_OK.test(regra)) { $('kRes').textContent = 'Lei no formato B3/S23.'; return; }
    $('kRes').textContent = 'procurando um par que calcule futuros…';
    try { const est = await pedir('estadoInicial', { semente: (Math.random() * 1e9) | 0 }), g = {}, t0 = performance.now(), r = await kNode.request('platonia.futuro', { regra, estado: est, e }, { check: conferidor(3, g), timeoutMs: 60000 });
      if (r.erro === 'sem-candidato') { $('kRes').textContent = 'Nenhum par oferecendo futuros agora. Abra a Platônia em outro aparelho (ou outra aba) e conecte lá também.'; return; }
      $('kRes').innerHTML = r.ok ? `<p><span class="ok">Futuro recebido e conferido.</span> 2^${e} gerações de ${esc(regra)}, de um par ${esc((r.peer || '').slice(0, 6))}, em ${fmt(performance.now() - t0)} ms. Conferi os trechos ${g.c.conferidos.map(i => i + 1).join(', ')} de 8: todos batem. Se ele mentisse em 1 trecho, a chance de eu pegar seria 37,5% por pedido.</p>` : `<p><span class="ruim">Não aceito.</span> ${g.c ? 'Trechos que não bateram: ' + g.c.ruins.map(i => i + 1).join(', ') + '. A reputação desse par caiu.' : esc(r.erro || 'resposta inválida')}</p>`; }
    catch (err) { $('kRes').textContent = 'Erro: ' + err.message; }
});
$('kMural').addEventListener('click', async () => {
    $('kRes').textContent = 'lendo o mural de um par…';
    try { const r = await kNode.request('platonia.mural', null, { check: x => Array.isArray(x), timeoutMs: 15000 }); if (!r.ok) { $('kRes').textContent = r.erro === 'sem-candidato' ? 'Nenhum par conectado agora.' : 'O par não respondeu direito.'; return; }
      $('kRes').innerHTML = r.result.length ? r.result.slice(0, 30).map(x => `<div class="cartao"><h3>${esc(String(x.titulo || '').slice(0, 120))}</h3><p class="nota">${esc(String(x.quando || ''))}</p><details><summary>Ver</summary><pre>${esc(String(x.texto || '').slice(0, 4000))}</pre></details></div>`).join('') : '<p class="nota">O mural desse par está vazio.</p>'; }
    catch (e) { $('kRes').textContent = 'Erro: ' + e.message; }
});

// ---------------------------------------------------------------- começo
(async () => {
    try { iniciarW(); } catch (e) { estado('Este navegador não abriu o trabalhador: ' + e.message, 0); return; }
    rota(); mostrarAvisos(); if (avisosOn) registrarSW(); caixa.mostrar(); mostrarLivro(); textoLimpa(); opcoesPrevisao(); $('pvC').value = cicloDe();
    const at = LS.get('atlas', null); if (at) mostrarP2(at);
    const m = LS.get('mundo', null); await abrirMundo(m && TIPOS[m.tipo] ? m : { tipo: 'ordem', semente: (Math.random() * 2 ** 31) | 0 });
    await limparColecao();
})();
