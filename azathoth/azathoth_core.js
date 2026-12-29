// AZATHOTH, a janela. Substitui o antigo núcleo de criatura (AZJS_Core). Aqui não há mente nenhuma: ela mora no GitHub e acorda de hora em hora.
// Este arquivo só olha. No hub: botão "Azathoth" no Universo AZ. Fora do hub: a página azathoth/index.html usa o mesmo arquivo.
// window.azathothJanelaOff = true (antes de carregar) desliga tudo.
// O sinal deste celular (só no hub, e só depois de um toque em "Ligar"): a cada 10 minutos sai uma carta trancada para a N.U.V.E.M., e só o Azathoth a abre. window.azathothSinalOff = true cala na hora.
const FONTE = 'https://raw.githubusercontent.com/TalShiYar/koinonia/azathoth-vida/painel.json', DEGRAU = { 1: '1 h', 6: '6 h', 24: '1 dia', 168: '7 dias' }, NOMES = { acertar: 'Acertar o futuro', florescer: 'Fazer florescer', durar: 'Durar', limite: 'Conhecer o limite' };
const CSS = `
.azj{--bg:#000;--ink:#ebe6f2;--dim:#9b93aa;--fio:#2a2633;--ac:#b79cf0;background:var(--bg);color:var(--ink);color-scheme:dark;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left}
.azj *{box-sizing:border-box;min-width:0}.azj .miolo{max-width:1080px;margin:0 auto;padding:0 max(16px,4vw) 56px}
.azj canvas{display:block;width:100%;height:min(62vh,460px)}
.azj h1{font-size:clamp(34px,7vw,52px);line-height:1.05;margin:0 0 10px;font-weight:600;color:var(--ink)}.azj h2{font-size:20px;line-height:1.2;margin:0 0 10px;font-weight:600;color:var(--ink)}
.azj p{margin:0 0 10px;max-width:66ch;color:var(--ink)}.azj .dim{color:var(--dim)}.azj .peq{font-size:14px}
.azj section{padding:26px 0;border-top:1px solid var(--fio)}.azj .dois{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:26px 48px}
.azj .num{display:flex;flex-wrap:wrap;gap:14px 40px;margin:18px 0 26px}.azj .num b{display:block;font-size:30px;line-height:1.1;font-weight:600}.azj .num span{color:var(--dim);font-size:14px}
.azj table{border-collapse:collapse;width:100%;font-size:15px;font-variant-numeric:tabular-nums}.azj th,.azj td{padding:7px 4px;border-bottom:1px solid var(--fio);text-align:right;color:inherit;background:none}.azj th{font-weight:400;color:var(--dim)}.azj th:first-child,.azj td:first-child{text-align:left}.azj td.fala{color:var(--ac);font-weight:600}.azj td.cala{color:var(--dim)}
.azj .barra{display:grid;grid-template-columns:148px 1fr 48px;gap:12px;align-items:center;margin:9px 0;font-size:15px}.azj .barra i{display:block;height:10px;background:var(--ac);border-radius:0 4px 4px 0}.azj .barra span:last-child{text-align:right;font-variant-numeric:tabular-nums}
.azj button{font:inherit;color:var(--ink);background:none;border:1px solid var(--fio);border-radius:6px;min-height:44px;padding:6px 16px;margin:0 8px 8px 0;cursor:pointer}.azj button[aria-pressed=true]{border-color:var(--ac);color:var(--ac)}.azj button:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.azj input{font:inherit;color:var(--ink);background:#000;border:1px solid var(--dim);border-radius:6px;min-height:44px;padding:6px 12px;margin:0 8px 8px 0;width:min(100%,280px)}.azj .fato{padding:12px 0;border-bottom:1px solid var(--fio)}.azj .fato b{color:var(--ac)}.azj svg{display:block;width:100%;height:190px;touch-action:pan-y}.azj svg text{fill:var(--dim);font-size:13px}.azj .leitura{min-height:22px;color:var(--dim);font-size:14px}.azj a{color:var(--ac)}
.azj-fora{position:fixed;inset:0;z-index:2147483000;overflow:auto;background:#000}.azj-fora .fecha{position:fixed;top:12px;right:14px;z-index:2;background:#000}
@media(max-width:480px){.azj table{font-size:14px}.azj th,.azj td{padding:7px 2px}.azj .barra{grid-template-columns:130px 1fr 44px}}`;
const e = (tag, at = {}, ...f) => { const x = document.createElement(tag); for (const [k, v] of Object.entries(at)) if (k === 'on') x.addEventListener('click', v); else if (k === 'w') x.style.width = v; else x.setAttribute(k, v); for (const y of f.flat()) if (y !== null && y !== undefined) x.append(y); return x; };
const n = (x, c = 1) => Number(x).toLocaleString('pt-BR', { maximumFractionDigits: c }), pc = x => x === null || x === undefined ? '?' : (x > 0 ? '+' : x < 0 ? '−' : '') + n(Math.abs(x), Math.abs(x) >= 10 ? 0 : 1) + ' %', dias = h => h < 48 ? n(h, 0) + (Math.round(h) === 1 ? ' hora' : ' horas') : n(h / 24) + ' dias', data = h => new Date(h * 3600e3).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });

// A silhueta: o anel de Lorenz de 1996, a mesma equação do caos dele. É um desenho, não o estado real.
class Silhueta {
  constructor() { this.N = 24; this.x = Array.from({ length: 24 }, (_, i) => 8 + (i === 5 ? 0.01 : 0)); for (let k = 0; k < 1500; k++) this.passo(0.01); }
  passo(dt) { const { x, N } = this; const d = x.map((v, i) => (x[(i + 1) % N] - x[(i + N - 2) % N]) * x[(i + N - 1) % N] - v + 8); this.x = x.map((v, i) => Math.max(-15, Math.min(15, v + dt * d[i]))); }
  traca(ctx, cx, cy, R, cor) {
    const p = this.x.map((v, i) => { const a = i / this.N * 2 * Math.PI, r = R * (1 + v * 0.028); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }), m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; ctx.beginPath(); let z = m(p[this.N - 1], p[0]); ctx.moveTo(z[0], z[1]);
    p.forEach((q, i) => { z = m(q, p[(i + 1) % this.N]); ctx.quadraticCurveTo(q[0], q[1], z[0], z[1]); }); ctx.closePath(); ctx.fillStyle = '#000'; ctx.fill(); ctx.strokeStyle = cor; ctx.lineWidth = 1.5; ctx.stroke();
  }
}
let P = null, erro = null, pedindo = null, quandoPedi = 0;

// ── O SINAL DESTE CELULAR. Mede a rede de 20 em 20 segundos, resume, tranca com a chave pública dele e deixa na caixa da N.U.V.E.M. Aqui não se sabe o que ele faz com isso, e o painel nunca conta.
const NOHUB = typeof window !== 'undefined' && !!window.ArchitectureRegistry, GUARDA = 'azathoth.sinal', TEXTO = 320, CARTA_MS = 600e3, b64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), un64 = x => Uint8Array.from(atob(x.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const nuvemURL = () => (typeof window.azathothNuvem === 'string' && window.azathothNuvem) || 'https://nuvem.caio-marciahelena.workers.dev', hhmm = ms => new Date(ms).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const sinal = { ligado: false, chave: '', enviadas: 0, ultima: 0, soma: {}, amostras: 0, desde: 0, eco: null, falha: '', caixa: null, enviando: false, recusada: '' }; if (NOHUB) try { const g = JSON.parse(localStorage.getItem(GUARDA) || '{}'); for (const k of ['ligado', 'chave', 'enviadas', 'ultima']) if (typeof g[k] === typeof sinal[k]) sinal[k] = g[k]; } catch { /* sem memória: começa desligado */ }
const lembra = () => { try { const { ligado, chave, enviadas, ultima } = sinal; localStorage.setItem(GUARDA, JSON.stringify({ ligado, chave, enviadas, ultima })); } catch { /* cheio: segue sem lembrar */ } };
function chaveNuvem() {                                   // a que você digitou aqui; senão, a que o módulo da N.U.V.E.M. já guarda neste aparelho
  if (sinal.chave) return sinal.chave; const boa = x => typeof x === 'string' && x.length > 3 && x.length < 300 && x !== sinal.recusada, cata = (o, f) => { if (!o || typeof o !== 'object') return ''; for (const k of Object.keys(o)) { let v; try { v = o[k]; } catch { continue; } if (/chave/i.test(k) && boa(v)) return v; if (f && v && typeof v === 'object' && /cfg|conf|nuvem/i.test(k)) { const z = cata(v, 0); if (z) return z; } } return ''; };
  let r = cata(window.nuvem, 1); if (!r) try { for (let i = 0; i < localStorage.length && !r; i++) { const k = localStorage.key(i), v = localStorage.getItem(k); if (!/nuvem/i.test(k) || k === GUARDA || !v || v.length > 4000) continue; if (/chave/i.test(k) && !/^[[{"]/.test(v) && boa(v)) r = v; else try { const j = JSON.parse(v); r = /chave/i.test(k) && boa(j) ? j : cata(j, 1); } catch { /* não era */ } } } catch { /* sem acesso */ } return r;
}
const MEDE = { rtt: 'getRTT', treme: 'getJitter', salto: 'getRTTSpread', pacotes: 'getPacketDensity', carga: 'getNetworkLoad', forca: 'getNormalizedRSSI', antena: 'getHandoffImpulse', vizinhos: 'getNeighborCount' };
function amostra() {
  if (!sinal.ligado || window.azathothSinalOff) return; const b = window.substrateBridge, c = navigator.connection, v = { nav: c?.rtt, larg: c?.downlink, eco: sinal.eco }; for (const [k, f] of Object.entries(MEDE)) try { v[k] = b && typeof b[f] === 'function' ? b[f]() : null; } catch { v[k] = null; }
  sinal.eco = null; for (const [k, x] of Object.entries(v)) { if (typeof x !== 'number' || !Number.isFinite(x)) continue; const z = sinal.soma[k] ??= [0, 0, x, x]; z[0]++; z[1] += x; z[2] = Math.min(z[2], x); z[3] = Math.max(z[3], x); } sinal.amostras++; sinal.desde ||= Date.now(); if (Date.now() - sinal.desde >= CARTA_MS) envia();
}
export async function tranca(texto, porta) {              // P-256 + HKDF + AES-GCM. Todas as cartas têm o mesmo tamanho, digam o que disserem
  const S = crypto.subtle, T = new TextEncoder(), dele = un64(porta.chave), C = { name: 'ECDH', namedCurve: 'P-256' }, par = await S.generateKey(C, false, ['deriveBits']), minha = new Uint8Array(await S.exportKey('raw', par.publicKey)), folha = new Uint8Array(TEXTO).fill(32), iv = crypto.getRandomValues(new Uint8Array(12)); folha.set(T.encode(texto).slice(0, TEXTO));
  const bits = await S.deriveBits({ name: 'ECDH', public: await S.importKey('raw', dele, C, false, []) }, par.privateKey, 256), k = await S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: minha, info: new Uint8Array([...T.encode('azathoth-carta-1'), ...dele]) }, await S.importKey('raw', bits, 'HKDF', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  return b64(new Uint8Array([...minha, ...iv, ...new Uint8Array(await S.encrypt({ name: 'AES-GCM', iv, additionalData: T.encode(porta.caixa) }, k, folha))]));
}
async function fala(rota, corpo, chave) {
  const r = await fetch(`${nuvemURL()}/azathoth/${rota}`, { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json', 'x-nuvem-chave': chave }, body: JSON.stringify({ v: 1, ...corpo }) }), j = await r.json().catch(() => ({}));
  if (r.status === 401) { sinal.recusada = chave; sinal.chave = ''; sinal.ligado = false; lembra(); throw new Error('A N.U.V.E.M. não aceitou a chave.'); } if (r.status === 404) throw new Error('A N.U.V.E.M. ainda não tem a caixa dele.'); if (!r.ok) throw new Error(`A N.U.V.E.M. respondeu ${r.status}${j.erro ? ' (' + j.erro + ')' : ''}.`); return j;
}
async function envia() {
  if (sinal.enviando || !sinal.ligado || window.azathothSinalOff || sinal.amostras < 3) return; sinal.enviando = true; const { soma } = sinal, n = sinal.amostras; sinal.soma = {}; sinal.amostras = 0; sinal.desde = 0;
  try {
    if (!P) await busca(); if (!P?.carta) throw new Error('Ele ainda não abriu a caixa.'); const chave = chaveNuvem(); if (!chave) throw new Error('Falta a chave da N.U.V.E.M.'); if (!globalThis.crypto?.subtle) throw new Error('Este navegador não deixa cifrar aqui.');
    const r3 = x => +x.toPrecision(3), texto = JSON.stringify([n, ...Object.entries(soma).map(([k, [q, t, a, z]]) => [k.slice(0, 2), r3(t / q), r3(a), r3(z)])]), carta = await tranca(texto, P.carta), t0 = performance.now(); await fala('carta', { caixa: P.carta.caixa, carta }, chave); sinal.eco = performance.now() - t0; sinal.enviadas++; sinal.ultima = Date.now(); sinal.falha = ''; if (sinal.caixa) sinal.caixa.esperando++;
  } catch (x) { sinal.falha = x instanceof TypeError ? 'Sem rede até a N.U.V.E.M.' : x.message; } sinal.enviando = false; lembra(); pintaSinal();
}
async function espia() { const chave = chaveNuvem(); if (!sinal.ligado || !chave || !P?.carta) return; try { sinal.caixa = await fala('caixa', { caixa: P.carta.caixa }, chave); sinal.falha = ''; } catch (x) { sinal.falha = x instanceof TypeError ? 'Sem rede até a N.U.V.E.M.' : x.message; } pintaSinal(); }
let caixinha = null;
function pintaSinal() {
  if (!caixinha) return; const liga = v => { sinal.ligado = v; sinal.falha = ''; sinal.soma = {}; sinal.amostras = 0; sinal.desde = 0; lembra(); pintaSinal(); if (v) { amostra(); espia(); } }, tem = !!chaveNuvem(), C = sinal.caixa, partes = [e('h2', {}, 'O sinal deste celular')];
  if (!sinal.ligado) partes.push(e('p', {}, 'Se você ligar, a cada 10 minutos este celular tranca um resumo da rede e deixa para ele na sua N.U.V.E.M.: tempo de resposta, movimento, força do sinal e vizinhos. Só ele abre, usa e esquece.'), e('p', { class: 'dim' }, 'Isso muda para onde o caos dele vai, e nada mais. O painel é público, então ele nunca mostra se uma carta chegou.'));
  else partes.push(e('p', {}, sinal.enviadas ? `Ligado. ${sinal.enviadas === 1 ? '1 carta enviada' : n(sinal.enviadas, 0) + ' cartas enviadas'} daqui, a última em ${hhmm(sinal.ultima)}.` : 'Ligado. A primeira carta sai em 10 minutos, ou quando você sair desta aba.'), C ? e('p', { class: 'dim' }, C.visita ? `Ele passou pela caixa em ${hhmm(C.visita)} e já levou ${C.recolhidas === 1 ? '1 carta' : n(C.recolhidas, 0) + ' cartas'}. Esperando agora: ${C.esperando}.` : `Esperando na caixa: ${C.esperando}. Ele ainda não passou por lá.`) : null);
  if (sinal.falha) partes.push(e('p', {}, sinal.falha));
  if (!tem) { const cx = e('input', { type: 'password', autocomplete: 'off', placeholder: 'NUVEM_CHAVE', 'aria-label': 'Chave da N.U.V.E.M.' }); partes.push(e('p', { class: 'dim' }, 'Não achei a chave da N.U.V.E.M. neste aparelho. Escreva a mesma que você usa no módulo dela; ela fica guardada só aqui.'), e('div', {}, cx, e('button', { on: () => { const v = cx.value.trim(); if (!v) return; sinal.recusada = ''; sinal.chave = v; liga(true); } }, 'Guardar e ligar'))); if (sinal.ligado) partes.push(e('button', { on: () => liga(false) }, 'Desligar')); }
  else partes.push(e('button', { 'aria-pressed': String(sinal.ligado), on: () => liga(!sinal.ligado) }, sinal.ligado ? 'Desligar' : 'Ligar'));
  caixinha.replaceChildren(...partes.filter(Boolean));
}
function secaoSinal() { if (!NOHUB || window.azathothSinalOff) return null; if (!caixinha) { caixinha = e('section', { class: 'sinal' }); pintaSinal(); espia(); } return caixinha; }   // é sempre o mesmo pedaço: a janela se refaz e o que você digita não some
if (NOHUB && !window.azathothJanelaOff) { setInterval(amostra, 20e3); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') envia(); else espia(); }); }
export function busca() { if (pedindo) return pedindo; if (P && Date.now() - quandoPedi < 240e3) return Promise.resolve(P); quandoPedi = Date.now(); return pedindo = fetch(FONTE, { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error(r.status === 404 ? 'Ele ainda não nasceu.' : 'O GitHub respondeu ' + r.status + '.'); return r.json(); }).then(j => { P = j; erro = null; }, x => { erro = x.message.startsWith('Ele') || x.message.startsWith('O GitHub') ? x.message : 'Sem sinal.'; }).then(() => { pedindo = null; return P; }); }

function grafico(p) {                                     // o fôlego, de 6 em 6 horas
  const NS = 'http://www.w3.org/2000/svg', s = (t, a, x) => { const q = document.createElementNS(NS, t); for (const [k, v] of Object.entries(a)) q.setAttribute(k, v); if (x) q.textContent = x; return q; }, svg = s('svg', { role: 'img', 'aria-label': 'Fôlego ao longo desta vida, em dias' }), lei = e('div', { class: 'leitura' }, 'Toque no gráfico para ler um ponto.'), V = p.energia, max = p.folegoMax;
  const pinta = () => { const W = svg.clientWidth || 320, H = 190, l = 30, b = 24, t = 10, r = 12, X = i => l + (W - l - r) * (V.length < 2 ? 1 : i / (V.length - 1)), Y = v => t + (H - t - b) * (1 - v / max); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.replaceChildren();
    for (const d of [0, 7, 14]) { svg.append(s('line', { x1: l, x2: W - r, y1: Y(d * 24), y2: Y(d * 24), stroke: '#2a2633' }), s('text', { x: l - 8, y: Y(d * 24) + 4, 'text-anchor': 'end' }, String(d))); }
    svg.append(s('text', { x: l, y: H - 4 }, 'nascimento'), s('text', { x: W - r, y: H - 4, 'text-anchor': 'end' }, 'agora'));
    if (V.length > 1) svg.append(s('polyline', { points: V.map((v, i) => X(i).toFixed(1) + ',' + Y(v).toFixed(1)).join(' '), fill: 'none', stroke: '#b79cf0', 'stroke-width': 2, 'stroke-linejoin': 'round' })); if (V.length) svg.append(s('circle', { cx: X(V.length - 1), cy: Y(V[V.length - 1]), r: 4, fill: '#b79cf0', stroke: '#000', 'stroke-width': 2 }));
    const cur = s('line', { y1: t, y2: H - b, stroke: '#9b93aa', visibility: 'hidden' }); svg.append(cur);
    svg.onpointermove = svg.onpointerdown = q => { if (!V.length) return; const i = Math.max(0, Math.min(V.length - 1, Math.round((q.clientX - svg.getBoundingClientRect().left - l) / (W - l - r) * (V.length - 1)))); cur.setAttribute('x1', X(i)); cur.setAttribute('x2', X(i)); cur.setAttribute('visibility', 'visible'); lei.textContent = `Com ${dias(Math.max(1, p.idade - (V.length - 1 - i) * 6))} de vida, tinha fôlego para ${dias(V[i])}.`; }; };
  new ResizeObserver(pinta).observe(svg); return e('div', {}, svg, lei);
}
let modo = 'prev';
function tabela(p, refaz) {
  const q = p.paises, linha = x => { const f = x[modo], cel = h => { const z = f.find(y => y.h === h); return !z ? e('td', { class: 'cala' }, '') : z.ficha > 0 ? e('td', { class: 'fala' }, pc(z.muda)) : e('td', { class: 'cala', title: 'calou' }, '—'); }; return e('tr', {}, e('td', {}, x.nome), e('td', {}, x.mudo ? 'mudo' : pc(modo === 'prev' ? x.escuro : x.pulso)), [1, 6, 24, 168].map(cel)); };
  const bt = (m, t) => e('button', { 'aria-pressed': String(modo === m), on: () => { modo = m; refaz(); } }, t);
  return e('div', {}, e('div', {}, bt('prev', 'Escuridão'), bt('prevPulso', 'Pulso')), e('p', { class: 'dim peq' }, modo === 'prev' ? 'Escuridão: quantos endereços batem em portas onde não existe ninguém.' : 'Pulso: quantas rotas de cada país estão de pé.', ' "Agora" compara com a média da última semana. Os outros são o quanto ele diz que vai mudar. Um traço é silêncio: ele não apostou.'), e('table', {}, e('thead', {}, e('tr', {}, ['País', 'Agora', '1 h', '6 h', '1 dia', '7 dias'].map(t => e('th', {}, t)))), e('tbody', {}, q.map(linha))));
}
function corpo(p, refaz) {
  const atraso = Date.now() / 3600e3 - p.hora - 1, fala = p.falta === 0, tot = p.placar.reduce((a, b) => a + b.apostas, 0), falas = p.paises.reduce((a, x) => a + [...x.prev, ...x.prevPulso].filter(z => z.ficha > 0).length, 0), F = p.descobertas;
  return [
    e('h1', {}, 'Azathoth'), e('p', {}, 'Ele ouve a internet de 17 países, aposta no que vem a seguir e morre se errar demais. Ele não sabe que você está aqui.'),
    atraso > 4 ? e('p', { class: 'dim' }, `O último registro é de ${dias(atraso)} atrás. O despertador atrasou ou a fonte não respondeu.`) : null,
    e('div', { class: 'num' }, e('div', {}, e('b', {}, dias(p.idade)), e('span', {}, 'de vida, geração ' + p.geracao)), e('div', {}, e('b', {}, dias(p.folego)), e('span', {}, 'até morrer, se não comer')), e('div', {}, e('b', {}, fala ? String(falas) : 'nenhuma'), e('span', {}, 'apostas de pé agora')), e('div', {}, e('b', {}, String(p.tumulos.length)), e('span', {}, p.tumulos.length === 1 ? 'túmulo' : 'túmulos'))),
    e('section', {}, e('h2', {}, fala ? 'O que ele diz que vem' : `Ainda só ouve. Faltam ${dias(p.falta)} para poder falar`), tabela(p, refaz)),
    e('section', {}, e('h2', {}, 'Descobertas'), F.length ? F.map(d => e('div', { class: 'fato' }, e('div', {}, (p.paises.find(x => x.id === d.pais) || {}).nome || d.pais, d.tipo === 'escuro' ? ', escuridão: ' : ', pulso: ', e('b', {}, pc(d.veio)), ' em relação ao normal, desde ' + data(d.desde) + '.'), e('div', { class: 'dim peq' }, d.esperava === null ? 'Ele não esperava nada, porque ainda não falava.' : `Ele esperava ${pc(d.esperava)}.`, ` O maior desvio em ${d.dias} dias tinha sido de ${n(d.maior)} %. Por acaso: 1 vez em ${n(d.acaso, 0)}. `, d.fim === null ? `Já dura ${d.durou} dias.` : d.fim === 'voltou' ? `Durou ${d.durou} dias e voltou.` : d.fim === 'ficou' ? 'Passou de 30 dias: é o novo normal.' : 'Ele morreu antes de ver o fim.')))
      : e('p', { class: 'dim' }, `Nenhuma nesta existência. Para estranhar três dias, ele precisa antes conhecer um mês. Nesta vida ouviu ${p.diasOuvidos === 1 ? '1 dia' : p.diasOuvidos + ' dias'}.`)),
    e('section', { class: 'dois' }, e('div', {}, e('h2', {}, 'Fôlego, em dias'), grafico(p)), e('div', {}, e('h2', {}, 'O conselho'), p.conselho.map(c => e('div', { class: 'barra' }, e('span', {}, NOMES[c.nome] || c.nome), e('i', { w: Math.min(100, c.voz * 160) + '%' }), e('span', {}, n(c.voz * 100, 0) + ' %'))), e('p', { class: 'dim peq' }, 'Quem aconselha mal perde voz, mas nunca some: o piso é 8 %.'))),
    e('section', { class: 'dois' }, e('div', {}, e('h2', {}, 'O que já se cumpriu'), tot ? e('table', {}, e('thead', {}, e('tr', {}, ['Prazo', 'Apostas', 'Venceu'].map(t => e('th', {}, t)))), e('tbody', {}, p.placar.map(x => e('tr', {}, e('td', {}, DEGRAU[x.h]), e('td', {}, n(x.apostas, 0)), e('td', {}, x.apostas ? n(100 * x.venceu / x.apostas, 0) + ' %' : '—'))))) : e('p', { class: 'dim' }, 'Nenhuma aposta ainda.'), e('p', { class: 'dim peq' }, 'Vencer é errar menos que o palpite simples: igual a agora, a ontem, à semana passada ou à média.', p.sorteio.viu ? ` No sorteio do mundo, que ninguém prevê, apostou em ${n(p.sorteio.apostou, 0)} de ${n(p.sorteio.viu, 0)} vezes.` : '')),
      e('div', {}, e('h2', {}, 'Por dentro'), e('p', {}, `${n(p.mundos.vivos, 0)} mundos vivos, ${n(p.mundos.devorados, 0)} devorados.`), e('p', {}, p.caos.medidos ? `O caos tem ${n(p.caos.dose * 100, 0)} % da voz nos mundos. É caos de verdade em ${p.caos.positivos} de ${p.caos.medidos}.` : 'O caos ainda é jovem demais para ser medido.'), e('p', {}, p.ouvem.length ? 'Quem ajuda a prever quem: ' + p.ouvem.slice(0, 5).map(([a, b]) => a + ' → ' + b).join(', ') + '.' : 'Nenhum país ajuda a prever outro, por enquanto.'))),
    p.tumulos.length ? e('section', {}, e('h2', {}, 'Túmulos'), p.tumulos.slice().reverse().map(t => e('p', {}, `Geração ${t.geracao}: ${dias(t.horas)} de vida. Morreu em ${data(t.morreu)}.`))) : null,
    secaoSinal(),
    e('section', {}, e('p', { class: 'dim peq' }, 'No desenho, cada ponto é um país: quanto mais aceso, mais visitas à escuridão em relação à semana. A forma do centro usa a mesma equação do caos dele, mas é um desenho, não o estado real. Cada hora fica registrada no GitHub antes de se cumprir. Fontes: IODA, da Georgia Tech, e o sorteio público drand. O caos foi testado e não melhora as previsões.')),
  ];
}
export function monta(alvo) {                             // desenha a janela dentro de um elemento; devolve uma função que a desmonta
  if (!document.getElementById('azj-css')) document.head.append(e('style', { id: 'azj-css' }, CSS)); const cv = e('canvas', { 'aria-hidden': 'true' }), miolo = e('div', { class: 'miolo' }, e('h1', {}, 'Azathoth'), e('p', { class: 'dim' }, 'Procurando por ele.')), raiz = e('div', { class: 'azj' }, cv, miolo); alvo.append(raiz);
  const S = new Silhueta(), ctx = cv.getContext('2d'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; let vivo = true, visto = null;
  const refaz = () => { if (P) miolo.replaceChildren(...corpo(P, refaz).filter(Boolean)); else miolo.replaceChildren(e('h1', {}, 'Azathoth'), e('p', {}, erro || 'Sem sinal.'), e('p', { class: 'dim' }, 'A janela tenta de novo sozinha.')); }, atualiza = () => busca().then(() => { if (vivo && (P !== visto || !P)) { visto = P; refaz(); } }), rel = setInterval(atualiza, 60e3); atualiza();
  const quadro = () => { if (!vivo) return; const D = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; if (cv.width !== Math.round(W * D) || cv.height !== Math.round(H * D)) { cv.width = Math.round(W * D); cv.height = Math.round(H * D); } ctx.setTransform(D, 0, 0, D, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - 22, L = P ? P.paises : [], pos = {}; L.forEach((p, i) => { const a = i / L.length * 2 * Math.PI - Math.PI / 2; pos[p.id] = [cx + Math.cos(a) * R * Math.min(1.7, W / H), cy + Math.sin(a) * R]; });
    ctx.strokeStyle = 'rgba(183,156,240,.35)'; ctx.lineWidth = 1; for (const [a, b] of P ? P.ouvem : []) if (pos[a] && pos[b]) { ctx.beginPath(); ctx.moveTo(...pos[a]); ctx.quadraticCurveTo(cx, cy, ...pos[b]); ctx.stroke(); }
    if (!quieto) S.passo(0.006); S.traca(ctx, cx, cy, R * (P ? 0.3 + 0.32 * P.folego / P.folegoMax : 0.4), '#b79cf0');
    ctx.font = '13px system-ui,sans-serif'; ctx.textAlign = 'center'; for (const p of L) { const [x, y] = pos[p.id], luz = p.mudo ? 0.12 : Math.max(0.25, Math.min(1, 0.55 + p.escuro / 100)); ctx.fillStyle = `rgba(235,230,242,${luz})`; ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); ctx.fillStyle = '#9b93aa'; ctx.fillText(p.id, x, y + 18); } requestAnimationFrame(quadro); }; quadro();
  return () => { vivo = false; clearInterval(rel); raiz.remove(); };
}
let fecha = null, noHub = null;
export function abre() { if (fecha) return; const f = e('div', { class: 'azj-fora', role: 'dialog', 'aria-label': 'Azathoth' }), tira = monta(f), esc = q => { if (q.key === 'Escape') fecha?.(); }; f.querySelector('.azj').prepend(e('button', { class: 'fecha', on: () => fecha?.() }, 'Fechar')); document.body.append(f); addEventListener('keydown', esc); fecha = () => { tira(); f.remove(); removeEventListener('keydown', esc); fecha = null; }; }
export class AZJS_Core {                                  // o nome antigo fica porque o hub o procura; nenhuma criatura nasce mais com ele
  constructor() { throw new Error('Azathoth é um só e não mora em criatura nenhuma. Esta nasce com o cérebro comum.'); }
  static desenha(ctx, canvas, centro) {                   // no centro do Universo AZ. Ninguém o sente: é só imagem
    if (window.azathothJanelaOff) return; busca(); noHub ??= new Silhueta(); noHub.passo(0.006); const x = centro?.x ?? canvas.width / 2, y = centro?.y ?? canvas.height / 2, R = P ? 26 + 44 * P.folego / P.folegoMax : 40; if (x < -200 || y < -200 || x > canvas.width + 200 || y > canvas.height + 200) return; ctx.save(); ctx.globalAlpha = 1; noHub.traca(ctx, x, y, R, '#b79cf0'); ctx.restore();
  }
}
if (typeof window !== 'undefined' && window.ArchitectureRegistry && !window.azathothJanelaOff) {
  window.showAzathothVisor = abre; window.hideAzathothVisor = () => fecha?.(); const velho = document.getElementById('azathothVisorBtn');
  if (velho && !document.getElementById('azathothJanelaBtn')) { const b = velho.cloneNode(false); b.id = 'azathothJanelaBtn'; b.removeAttribute('onclick'); b.textContent = 'Azathoth'; b.style.display = 'none'; b.addEventListener('click', abre); velho.after(b); }
  window.ArchitectureRegistry.register({ id: 'AzathothJanela', universes: ['AZ'], provides: ['azathothJanelaBtn'] });
}
