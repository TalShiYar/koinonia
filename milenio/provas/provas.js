// ./js/modules/OMEGA/provas.js
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  A ESCADA DE PROVAS — provas que uma máquina confere, até o cume da Hipótese de Riemann (31/12/2026) · v1.0.0
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  ANALOGIA
//   Uma academia de escalada com um fiscal na porta. A parede é a matemática da set.mm, teorema por teorema, na ordem em
//   que os humanos a construíram. As provadoras sobem uma pegada por vez: cada pegada é um teorema que elas provam só com
//   as pegadas abaixo. O fiscal (o núcleo Metamath) não confia em ninguém, nem nelas nem em mim: ele confere cada passo.
//   No topo da parede há uma placa com a Hipótese de Riemann, escrita na mesma língua. Nenhuma pegada chega lá ainda.
//
//  AS TRÊS PEÇAS QUE O OPERADOR PEDIU (31/12/2026: "Eu quero essas 3 coisas grandes, faça seu melhor, não aceito menos")
//   1. A LINGUAGEM: Metamath (metamath.js, ao lado deste arquivo). O núcleo confere os 48 697 teoremas da set.mm e recusou
//      exatamente as mesmas 2 244 + 3 731 provas estragadas que o verificador independente metamath-knife.
//   2. A MATEMÁTICA ESCRITA NELA: logica.mm (a lógica da set.mm: 2 688 teoremas, conferidos aqui toda vez que abre) e
//      cume.mm (a gramática até a função zeta, a definição dela, os enunciados que a set.mm deixou sem prova e a Hipótese
//      de Riemann). As provas da análise (26 000 teoremas até a zeta) ficam na bancada: não cabem num celular.
//   3. O JUIZ: o mesmo núcleo, com a régua "vence o humano": prova certa, estritamente menos passos que a prova humana da
//      set.mm, não mais passos distintos, e nenhum axioma ou definição que a humana não use.
//
//  AS PROVADORAS: 8, cada uma com genes (quantos chutes, quão fundo, quanto esforço) e um caderno: para cada peça, quantas
//   vezes ela tentou e quantas vezes a peça entrou numa prova que fechou. Ela tenta primeiro as peças que mais dão certo.
//   Elas treinam nos teoremas VISTOS (60%). A campeã tenta os GUARDADOS (40%) em ordem: é a escada. A cada 4 eras, a pior
//   vira uma cópia da campeã com os genes mexidos (o caderno vai junto).
//   Na bancada (a exploração da lógica proposicional), o caderno fez as guardadas provadas irem de 222 para 289 (z = 7,6).
//
//  O QUE ISSO NÃO É: não é uma prova de nenhum problema do milênio, e nada aqui chega perto do cume. Uma vitória sobre o
//   humano é uma prova MENOR de um teorema que a set.mm já tem, e pode ser mandada aos mantenedores da set.mm.
//
//  CUSTO: zero por quadro. Fatias de no máximo 8 ms a cada 40 ms, só com a aba visível; uma era (9 tentativas) e depois
//   30 s de descanso. Rede: os dois arquivos (102 KB + 9 KB comprimidos), uma vez.
//  JANELA: botão "🧩 Provas" no título do painel 🏛 A.L.E.X.A.N.D.R.I.A. (ao lado do 🏆 Milênio).
//  ABLAÇÃO: window.provasOff = true antes de abrir o mundo.
//  GLASS_BOX: window.provas.getStats() · window.provas.relatorio() · window.provas.juiz(meta, 'rótulo rótulo …')
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════

import { BaseMM, GramaticaMM, MM_VERSAO } from './metamath.js';
import { Provador, PROVADOR_VERSAO } from './provador.js';

const PROV_VERSAO = '1.0.0', PROV_LS = 'provas_v1';
const PROV_FATIA_MS = 8, PROV_PAUSA_MS = 40, PROV_DESCANSO_MS = 30000, PROV_N = 8;
const PROV_DEGRAUS = [['proposicional', 'idi', 'ax-gen'], ['predicados', 'ax-gen', null]];   // null = até o fim de logica.mm
const PROV_ORC = [2000, 60000], PROV_CADERNO_MAX = 600;
const PROV_REPO = 'https://raw.githubusercontent.com/TalShiYar/koinonia/main/milenio/provas/';

const _agora = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
const _visivel = () => typeof document === 'undefined' || document.visibilityState !== 'hidden';
const _h32 = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; };
const _rng = a => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const _esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const _data = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()); };
export const provaVista = rot => _h32('provas#' + rot) % 5 < 3;   // o mesmo corte da bancada (bancada_provas.mjs)

export class PROVAS {
  constructor(op = {}) {
    this.versao = PROV_VERSAO; this._op = op;
    this._fila = []; this._custo = { fatias: 0, msTotal: 0, msMax: 0 }; this._eventos = [];
    this.estado = 'esperando a biblioteca'; this.bib = null; this.cume = null; this.metas = null;
    this._carregar();
    if (typeof window !== 'undefined' && !op.semJanela) window.provas = this;
    this._fila.push(this._trabalhoInicio());
    if (!op.semRelogio) this._relogio();
    if (!op.semJanela) this._botao();
  }

  // ── o que fica guardado no aparelho ──
  _carregar() {
    let d = null; try { d = JSON.parse(localStorage.getItem(PROV_LS) || 'null'); } catch (_) {}
    this.mem = d && d.v === 1 ? d : { v: 1, semente: (Math.random() * 4294967296) >>> 0, eras: 0, pop: null, provadas: {}, tentativas: {}, treino: { tent: 0, ok: 0 } };
    this._rand = _rng(this.mem.semente ^ (this.mem.eras * 2654435761));
  }
  _salvar() {
    try { for (const p of this.mem.pop || []) this._podar(p); localStorage.setItem(PROV_LS, JSON.stringify(this.mem)); } catch (e) { this._evento('ERRO', 'não salvou: ' + String((e && e.message) || e).slice(0, 80)); }
  }
  _podar(p) { const L = Object.entries(p.tent); if (L.length <= PROV_CADERNO_MAX) return; L.sort((a, b) => b[1] - a[1]); const fica = new Set(L.slice(0, PROV_CADERNO_MAX).map(x => x[0])); for (const k of Object.keys(p.tent)) if (!fica.has(k)) { delete p.tent[k]; delete p.usos[k]; } }
  _evento(tipo, txt) { this._eventos.push(_data() + ' ' + tipo + ': ' + txt); if (this._eventos.length > 40) this._eventos.shift(); }

  // ── o relógio: uma fatia de no máximo 8 ms a cada 40 ms, só com a aba visível ──
  _relogio() { const passo = () => { this._passo(); setTimeout(passo, PROV_PAUSA_MS); }; setTimeout(passo, PROV_PAUSA_MS); }
  _passo() {
    try {
      if (_visivel() && this._fila.length) {
        const t0 = _agora(), it = this._fila[0], r = it.next(t0 + PROV_FATIA_MS); const dt = _agora() - t0;
        this._custo.fatias++; this._custo.msTotal += dt; if (dt > this._custo.msMax) this._custo.msMax = dt;
        if (r.done) this._fila.shift();
      }
    } catch (e) { this._evento('ERRO', 'fatia: ' + String((e && e.message) || e).slice(0, 160)); this._fila.shift(); this.estado = 'parado por erro (veja os eventos)'; }
  }

  // primeiro ao lado deste arquivo (js/modules/OMEGA/); se o hub não tiver, a cópia pública do repositório (ramo main)
  _baixar(nome) {
    if (this._op.ler) return Promise.resolve(this._op.ler(nome));
    const pega = u => fetch(u, { cache: 'force-cache' }).then(r => { if (!r.ok) throw new Error(nome + ': http ' + r.status); return r.text(); }).then(t => { if (!/^\$\(/.test(t)) throw new Error(nome + ': não parece um arquivo Metamath'); return t; });
    return pega(new URL('./' + nome, import.meta.url).href).catch(e1 => { this._evento('REDE', nome + ' não está ao lado do módulo (' + e1.message + '); buscando no repositório'); return pega(PROV_REPO + nome); });
  }

  *_trabalhoInicio() {
    // 1. os dois arquivos
    this.estado = 'baixando a biblioteca'; let txt = null, cumeTxt = null, erro = null;
    this._baixar('logica.mm').then(t => { txt = t; }, e => { erro = e; }); this._baixar('cume.mm').then(t => { cumeTxt = t; }, e => { erro = e; });
    while (!(txt && cumeTxt)) { if (erro) { this.estado = 'sem biblioteca: ' + erro.message; this._evento('REDE', this.estado); return; } yield; }
    // 2. o núcleo lê e confere TODA a lógica, teorema por teorema, aqui no aparelho
    this.estado = 'lendo a biblioteca'; const t0 = Date.now(); const b = new BaseMM();
    let prazo = yield; for (const _ of b.lerPassos(txt, 60)) { if (_agora() > prazo) prazo = yield; }
    this.estado = 'conferindo a biblioteca'; let ok = 0, falhas = 0; const exFalha = [];
    for (const s of b.st) { if (s.tipo !== 'p') continue; const r = b.verificar(s.n); if (r.ok) ok++; else { falhas++; if (exFalha.length < 3) exFalha.push(s.rot + ': ' + r.erro); } if (_agora() > prazo) prazo = yield; }
    this.bib = { teoremas: ok + falhas, ok, falhas, exFalha, ms: Date.now() - t0, simbolos: b.nome.length, assercoes: b.st.filter(s => s.tipo === 'a' || s.tipo === 'p').length };
    if (falhas) this._evento('NÚCLEO', falhas + ' teorema(s) da biblioteca não passaram: ' + exFalha.join(' · '));
    // 3. a gramática e as peças do provador
    this.estado = 'preparando as peças'; const g = new GramaticaMM(b), P = new Provador(b, g); this._b = b; this._g = g; this._P = P;
    for (const _ of P.prepararPassos(b.st.length, 6)) { if (_agora() > prazo) prazo = yield; }
    // 4. o cume: a gramática da análise e os enunciados sem prova, conferidos como fórmulas bem formadas
    this.estado = 'lendo o cume'; const c = new BaseMM(); for (const _ of c.lerPassos(cumeTxt, 60)) { if (_agora() > prazo) prazo = yield; }
    prazo = yield; const gc = new GramaticaMM(c); prazo = yield; this._c = c; this._gc = gc; this.cume = [];
    for (const s of c.st) { if (s.tipo !== 'p') continue; const arv = gc.ler(s.expr); let bem = false; if (arv) { const alvo = s.expr.slice(); alvo[0] = c.id.get('wff'); bem = c._rodar(c.st.length, gc.rpn(arv), false, alvo, []).ok; } this.cume.push({ rot: s.rot, texto: c.texto(s.n), bemFormada: bem, prova: c.verificar(s.n).incompleta ? 'nenhuma' : '?' }); if (_agora() > prazo) prazo = yield; }
    // 5. as metas: todo teorema não desencorajado da lógica, por degrau, vistas e guardadas
    this.metas = []; for (const [nome, de, ate] of PROV_DEGRAUS) { const i0 = b.rot.get(de), i1 = ate ? b.rot.get(ate) : b.st.length; for (const s of b.st) if (s.tipo === 'p' && s.n >= i0 && s.n < i1 && !s.desencorajado) this.metas.push({ rot: s.rot, n: s.n, degrau: nome, vista: provaVista(s.rot) }); }
    this._vistas = this.metas.filter(m => m.vista); this._guardadas = this.metas.filter(m => !m.vista);
    if (!this.mem.pop) this.mem.pop = Array.from({ length: PROV_N }, (_, i) => this._nova(i));
    this._evento('PRONTA', this.bib.ok + '/' + this.bib.teoremas + ' teoremas conferidos em ' + this.bib.ms + ' ms; cume: ' + this.cume.filter(x => x.bemFormada).length + '/' + this.cume.length + ' bem formados');
    this.estado = 'subindo'; this._renderSeAberta();
    this._fila.push(this._trabalhoEras());
  }

  _nova(i) { const r = this._rand; return { id: i + 1, geracao: 0, chutes: 2 + Math.floor(r() * 7), fundo: 3 + Math.floor(r() * 4), orc: Math.round(PROV_ORC[0] * Math.pow(PROV_ORC[1] / PROV_ORC[0], r() * 0.6)), tent: {}, usos: {}, nota: 0, feitas: 0, acertos: 0 }; }
  _genes(p, alvo, orcExtra = 1) {
    const peso = new Map(); for (const k in p.tent) peso.set(k, ((p.usos[k] || 0) + 1) / (p.tent[k] + 2));
    return { chutes: p.chutes, fundo: p.fundo, orcamento: Math.round(p.orc * orcExtra), peso, registro: new Map(), proibidas: new Set([alvo.rot]), ateBase: this._b.st.length };
  }
  // roda uma tentativa em fatias; devolve o resultado do provador
  *_tentar(p, alvo, orcExtra, prazoRef) {
    if (_agora() > prazoRef.t) prazoRef.t = yield;
    const genes = this._genes(p, alvo, orcExtra), it = this._P.provar(alvo.n, genes, 30); let r;
    for (;;) { r = it.next(); if (r.done) break; if (_agora() > prazoRef.t) prazoRef.t = yield; }
    const res = r.value;
    for (const [k, v] of genes.registro) p.tent[k] = (p.tent[k] || 0) + v;
    if (res.ok) for (const k of new Set(res.prova)) { const s = this._b.st[this._b.rot.get(k)]; if (s.tipo === 'a' || s.tipo === 'p') p.usos[k] = (p.usos[k] || 0) + 1; }
    return res;
  }

  *_trabalhoEras() {
    const pr = { t: yield };
    for (;;) {
      // treino: cada provadora tenta um teorema VISTO sorteado
      for (const p of this.mem.pop) {
        const alvo = this._vistas[Math.floor(this._rand() * this._vistas.length)];
        const r = yield* this._tentar(p, alvo, 1, pr);
        p.feitas++; if (r.ok) p.acertos++; p.nota = 0.9 * p.nota + 0.1 * (r.ok ? 1 : 0);
        this.mem.treino.tent++; if (r.ok) this.mem.treino.ok++;
      }
      // a escada: a campeã tenta o próximo GUARDADO ainda não provado (até 3 vezes cada, com 4× o esforço dela)
      const camp = this.mem.pop.slice().sort((a, b) => b.nota - a.nota)[0];
      const alvo = this._guardadas.find(m => !this.mem.provadas[m.rot] && (this.mem.tentativas[m.rot] || 0) < 3) || this._guardadas.find(m => !this.mem.provadas[m.rot]);
      if (alvo) {
        this.mem.tentativas[alvo.rot] = (this.mem.tentativas[alvo.rot] || 0) + 1;
        const r = yield* this._tentar(camp, alvo, 4, pr);
        if (r.ok) {
          const j = this._b.checarProva(alvo.n, r.prova);   // o juiz, de novo, do zero, com a régua inteira
          if (j.ok) {
            this.mem.provadas[alvo.rot] = { p: j.passos, h: j.humanoPassos, d: j.tamanho, dh: j.humano, v: j.venceHumano ? 1 : 0, quem: camp.id, era: this.mem.eras + 1, prova: j.venceHumano ? r.prova.join(' ') : undefined };
            if (j.venceHumano) this._evento('VITÓRIA', alvo.rot + ': ' + j.passos + ' passos contra ' + j.humanoPassos + ' da prova humana (provadora ' + camp.id + ')');
          } else this._evento('JUIZ', 'recusou a prova de ' + alvo.rot + ': ' + j.erro);
        }
      }
      // a evolução: a cada 4 eras, a pior vira cópia mexida da campeã (com o caderno)
      this.mem.eras++;
      if (this.mem.eras % 4 === 0) {
        const ord = this.mem.pop.slice().sort((a, b) => b.nota - a.nota), pior = ord[ord.length - 1], c = ord[0], r = this._rand;
        const filha = JSON.parse(JSON.stringify(c)); filha.id = pior.id; filha.geracao = c.geracao + 1; filha.feitas = 0; filha.acertos = 0; filha.nota = c.nota * 0.8;
        filha.chutes = Math.max(1, Math.min(12, filha.chutes + Math.round((r() - 0.5) * 3))); filha.fundo = Math.max(2, Math.min(8, filha.fundo + Math.round((r() - 0.5) * 2)));
        filha.orc = Math.round(Math.max(PROV_ORC[0], Math.min(PROV_ORC[1], filha.orc * Math.pow(1.6, r() * 2 - 1))));
        this.mem.pop[this.mem.pop.indexOf(pior)] = filha;
      }
      pr.t = yield; this._salvar(); pr.t = yield; this._renderSeAberta();
      // descanso: a escada não precisa correr; 30 s parada entre eras
      const ate = Date.now() + (this._op.descansoMs ?? PROV_DESCANSO_MS); while (Date.now() < ate) pr.t = yield;
    }
  }

  // ── o juiz, para qualquer um testar uma prova (lista de rótulos no formato normal) ──
  juiz(meta, rotulos) {
    if (!this._b) return { ok: false, erro: 'a biblioteca ainda não carregou' };
    const k = this._b.rot.get(String(meta).trim()); if (k === undefined || this._b.st[k].tipo !== 'p') return { ok: false, erro: 'meta desconhecida (use o rótulo de um teorema da lógica, como pm2.43)' };
    const L = Array.isArray(rotulos) ? rotulos : String(rotulos).trim().split(/\s+/).filter(Boolean);
    const r = this._b.checarProva(k, L); return { ok: r.ok, erro: r.erro, passos: r.passos, humanoPassos: r.humanoPassos, venceHumano: r.venceHumano, fundamentosAMais: r.fundamentosAMais };
  }

  getStats() {
    const prov = Object.entries(this.mem.provadas), porDegrau = {};
    if (this.metas) for (const m of this._guardadas) { porDegrau[m.degrau] ??= { guardadas: 0, provadas: 0, vitorias: 0 }; const d = porDegrau[m.degrau]; d.guardadas++; const x = this.mem.provadas[m.rot]; if (x) { d.provadas++; if (x.v) d.vitorias++; } }
    return { versao: PROV_VERSAO, nucleo: MM_VERSAO, provador: PROVADOR_VERSAO, estado: this.estado, biblioteca: this.bib, cume: this.cume, eras: this.mem.eras, treino: this.mem.treino, degraus: porDegrau,
      vitorias: prov.filter(([, x]) => x.v).map(([r, x]) => ({ rot: r, passos: x.p, humano: x.h, quem: x.quem, era: x.era, prova: x.prova })),
      provadoras: (this.mem.pop || []).map(p => ({ id: p.id, geracao: p.geracao, chutes: p.chutes, fundo: p.fundo, orc: p.orc, nota: +p.nota.toFixed(3), feitas: p.feitas, acertos: p.acertos, caderno: Object.keys(p.tent).length })),
      custo: { ...this._custo, msMedio: this._custo.fatias ? +(this._custo.msTotal / this._custo.fatias).toFixed(2) : 0 }, eventos: this._eventos.slice(-12) };
  }

  relatorio() {
    const s = this.getStats(), L = [];
    L.push('A ESCADA DE PROVAS ' + s.versao + ' (núcleo ' + s.nucleo + ', provador ' + s.provador + ') · ' + _data() + ' · estado: ' + s.estado);
    if (s.biblioteca) L.push('biblioteca (logica.mm): ' + s.biblioteca.ok + '/' + s.biblioteca.teoremas + ' teoremas conferidos pelo núcleo aqui, em ' + s.biblioteca.ms + ' ms' + (s.biblioteca.falhas ? ' · FALHAS: ' + s.biblioteca.exFalha.join(' · ') : ''));
    if (s.cume) for (const c of s.cume) L.push('cume · ' + c.rot + ': ' + (c.bemFormada ? 'bem formada' : 'MAL FORMADA') + ' · prova: ' + c.prova + ' · ' + c.texto);
    L.push('eras: ' + s.eras + ' · treino nas vistas: ' + s.treino.ok + '/' + s.treino.tent);
    for (const [d, x] of Object.entries(s.degraus)) L.push('degrau ' + d + ': ' + x.provadas + '/' + x.guardadas + ' guardadas provadas · ' + x.vitorias + ' vitória(s) sobre a prova humana');
    for (const v of s.vitorias) L.push('VITÓRIA ' + v.rot + ': ' + v.passos + ' passos contra ' + v.humano + ' (provadora ' + v.quem + ', era ' + v.era + ') · prova: ' + v.prova);
    for (const p of s.provadoras) L.push('provadora ' + p.id + ' (geração ' + p.geracao + '): chutes ' + p.chutes + ', fundo ' + p.fundo + ', esforço ' + p.orc + ' · nota ' + p.nota + ' · ' + p.acertos + '/' + p.feitas + ' · caderno ' + p.caderno + ' peças');
    L.push('custo: ' + s.custo.fatias + ' fatias, média ' + s.custo.msMedio + ' ms, maior ' + s.custo.msMax.toFixed(1) + ' ms');
    for (const e of s.eventos) L.push('· ' + e);
    return L.join('\n');
  }

  // ── a janela ──
  _botao() {
    if (typeof document === 'undefined') return; let k = 0;
    const tenta = () => {
      if (document.getElementById('provBotao')) return;
      const ref = document.getElementById('milBotao') || document.getElementById('alxDiario');
      if (!ref) { if (++k < 600) setTimeout(tenta, 2000); return; }
      const b = document.createElement('button'); b.id = 'provBotao'; b.textContent = '🧩 Provas'; b.style.cssText = 'font-size:0.8em;padding:4px 8px;margin-left:4px;';
      b.onclick = () => this.abrir(); ref.insertAdjacentElement('afterend', b);
    };
    tenta();
  }
  abrir() {
    if (typeof document === 'undefined') return;
    let w = document.getElementById('provJanela');
    if (!w) {
      w = document.createElement('div'); w.id = 'provJanela';
      w.style.cssText = 'position:fixed;inset:4% 3%;z-index:99999;background:#0b1016;color:#dcefff;border:2px solid #7fd0ff;border-radius:8px;font-family:"Courier New",monospace;font-size:13px;line-height:1.45;display:flex;flex-direction:column;';
      w.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-bottom:1px solid #2f4a60;gap:6px;flex-wrap:wrap;"><b>🧩 A escada de provas</b><span><button id="provCopiar">Copiar relatório</button> <button id="provFechar">Fechar</button></span></div>' +
        '<div id="provCorpo" style="overflow-y:auto;padding:8px 10px;flex:1;"></div>' +
        '<div style="border-top:1px solid #2f4a60;padding:6px 10px;"><b>⚖ O juiz</b> · meta: <input id="provMeta" style="width:7em;background:#101a24;color:#dcefff;border:1px solid #2f4a60;" placeholder="pm2.43"> <button id="provJulgar">Conferir</button><br><textarea id="provRotulos" style="width:98%;height:3.2em;background:#101a24;color:#dcefff;border:1px solid #2f4a60;font-size:12px;" placeholder="a prova: rótulos separados por espaço, no formato normal (ex.: wph wps ax-1 …)"></textarea><div id="provVeredito"></div></div>' +
        '<textarea id="provTexto" readonly style="display:none;height:25%;margin:6px;background:#101a24;color:#cfe6ff;border:1px solid #2f4a60;font-size:12px;"></textarea>';
      document.body.appendChild(w);
      w.querySelector('#provFechar').onclick = () => { w.style.display = 'none'; };
      w.querySelector('#provCopiar').onclick = () => { const t = this.relatorio(), ta = w.querySelector('#provTexto'); ta.value = t; ta.style.display = 'block'; try { navigator.clipboard && navigator.clipboard.writeText(t).catch(() => {}); } catch (_) {} };
      w.querySelector('#provJulgar').onclick = () => { const r = this.juiz(w.querySelector('#provMeta').value, w.querySelector('#provRotulos').value);
        w.querySelector('#provVeredito').innerHTML = r.ok ? '<span style="color:#9f9;">✔ prova certa</span> · ' + r.passos + ' passos (a humana tem ' + r.humanoPassos + ')' + (r.venceHumano ? ' · <b style="color:#ffe08a;">vence a prova humana</b>' : '') + (r.fundamentosAMais && r.fundamentosAMais.length ? ' · usa a mais: ' + _esc(r.fundamentosAMais.join(' ')) : '') : '<span style="color:#f99;">✘ recusada:</span> ' + _esc(r.erro); };
    }
    w.style.display = 'flex'; this._render();
  }
  _renderSeAberta() { try { const w = typeof document !== 'undefined' && document.getElementById('provJanela'); if (w && w.style.display !== 'none') this._render(); } catch (_) {} }
  _render() {
    const w = typeof document !== 'undefined' && document.getElementById('provJanela'); if (!w) return;
    const s = this.getStats(), q = x => '<div style="margin:2px 0;">' + x + '</div>', caixa = (t, x) => '<div style="border:1px solid #2f4a60;border-radius:6px;padding:6px 8px;margin:6px 0;"><b style="color:#7fd0ff;">' + t + '</b>' + x + '</div>';
    let h = q('<span style="color:#9bb;">Cada pegada é um teorema da set.mm que elas provam só com as pegadas de baixo. O fiscal (o núcleo Metamath) confere cada passo. Estado: ' + _esc(s.estado) + '</span>');
    if (s.biblioteca) h += caixa('📚 A biblioteca', q(s.biblioteca.ok + ' de ' + s.biblioteca.teoremas + ' teoremas da lógica conferidos agora, neste aparelho, em ' + s.biblioteca.ms + ' ms') + (s.biblioteca.falhas ? q('<span style="color:#f99;">' + s.biblioteca.falhas + ' não passaram</span>') : ''));
    if (s.cume) h += caixa('🏔 O cume', s.cume.map(c => q((c.rot === 'riemann' ? '<b style="color:#ffe08a;">Hipótese de Riemann</b>' : _esc(c.rot)) + ': ' + (c.bemFormada ? '✔ bem escrita' : '✘ mal escrita') + ' · prova: ' + c.prova + '<br><span style="color:#9bb;font-size:12px;">' + _esc(c.texto) + '</span>')).join('') + q('<span style="color:#9bb;">Os cinco de baixo a set.mm deixou só como enunciado, sem prova. Para chegar aqui faltam uns 26 000 teoremas de análise, que não cabem no celular.</span>'));
    h += caixa('🧗 A escada', Object.entries(s.degraus).map(([d, x]) => q(d + ': <b>' + x.provadas + '</b> de ' + x.guardadas + ' guardadas · ' + x.vitorias + ' vitória(s) sobre a prova humana')).join('') + q('eras: ' + s.eras + ' · treino nas vistas: ' + s.treino.ok + ' de ' + s.treino.tent));
    h += caixa('🏅 Vitórias sobre a prova humana', s.vitorias.length ? s.vitorias.map(v => q('<b>' + _esc(v.rot) + '</b>: ' + v.passos + ' passos contra ' + v.humano + ' (provadora ' + v.quem + ')')).join('') : q('nenhuma ainda'));
    h += caixa('🧬 As provadoras', s.provadoras.map(p => q('#' + p.id + ' g' + p.geracao + ' · chutes ' + p.chutes + ' · fundo ' + p.fundo + ' · esforço ' + p.orc + ' · nota ' + p.nota + ' · caderno ' + p.caderno)).join(''));
    h += caixa('📜 Eventos', s.eventos.map(e => q(_esc(e))).join('') || q('—'));
    w.querySelector('#provCorpo').innerHTML = h;
  }
}

if (typeof window !== 'undefined' && typeof document !== 'undefined' && window.provasOff !== true && !window.provas) {
  try { new PROVAS(); } catch (e) { try { console.warn('[PROVAS] não iniciou:', e); } catch (_) {} }
}
