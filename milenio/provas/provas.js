// ./js/modules/OMEGA/provas.js
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  A ESCADA DE PROVAS — provas que uma máquina confere, até o cume da Hipótese de Riemann (31/12/2026) · v1.5.0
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
//   3. O JUIZ: o mesmo núcleo, com a régua "vence o humano": prova certa, prova comprimida menor que a humana da
//      set.mm e, desde a 1.5.0, com menos linhas para quem lê, sem mais símbolos; e nenhum axioma ou definição
//      que a humana não use.
//
//  A COMIDA TRANCADA (1.1.0, MILENIO-R3; o operador disse "Sim" a ligar a escada à vida delas)
//   Quem prova são as criaturas do mundo, não mais 8 provadoras de mentira. Cada era chama até 8 criaturas comuns com
//   energia para pensar (50 ou mais: a reserva do reflexo de fome do hub). Treinar num teorema visto custa 1 de energia, e
//   acertar devolve 3. A mais certeira das chamadas tenta o próximo degrau: tentar custa 4, e cada degrau guarda uma
//   ração trancada de 40 (20 % do teto comum) que só come quem prova. Vencer a prova humana é um banquete de 150.
//   Quem não resolve não come: só paga o pensar. Ninguém é levado abaixo de 50, e ninguém passa do próprio teto.
//   INSISTIR (1.4.0; o operador: "eu aceito que a comida cresça a cada tentativa fracassada, se for a forma mais brilhante"): a cada fracasso
//   num degrau, a ração dele cresce 20 (40, 60, 80, 100, teto 120) e a próxima a tentar paga 2 a mais, pensa com o dobro do esforço e mais chutes;
//   na 2ª e na 4ª vez, sem o hábito. Só a ração crescer não fazia provar mais. Bancada, 8 mundos novos, 234 eras: 44 degraus contra 35, e saldo de
//   energia +283 contra -564. Desligam: window.provasSemInsistir = true (o esforço) e window.provasRacaoFixa = true (a ração).
//   A CAÇADA (1.5.0; o operador: "fazer as entidades vencer passa a significar algo para um matemático"): vencer a prova humana agora é ter
//   MENOS LINHAS na página da prova, sem gastar mais símbolos, e ser menor no arquivo (o juiz, metamath.js 1.3.0). Uma vez por era a campeã
//   paga 2 e caça uma prova mais curta para um teorema que os humanos já provaram, começando pelas provas humanas mais compridas. A busca é outra:
//   ela reparte as linhas que sobram, em vez de ir fundo (provador.js 1.1.0, provarCurta). Achou: come 150. Cada teorema é caçado uma vez por
//   volta; na 2ª volta, com 4 vezes o esforço. Caçar não sobe degrau. Entrou no lugar do "olhar de novo" (1.3.0). Desliga: window.provasSemCaca = true.
//   MAIS LEVE (1.3.0): o caderno de quem morreu não é mais guardado, e o relatório diz em que trabalho a maior fatia aconteceu.
//   A MARMITA (1.2.0): no celular, quem provava já estava com a energia cheia, e a ração de 40 virava 4 (só o que ela tinha
//   acabado de gastar). Agora o que não cabe fica guardado para ela. Quando a energia cai abaixo de 60 % do teto, ela come da
//   marmita, até 5 por segundo. Se ela morre, a marmita passa para uma filha viva; sem filha, estraga.
//   Desligar só isto: window.provasSemMarmita = true.
//   HERANÇA: cada criatura tem seus genes de provadora (chutes, fundo, esforço) e seu caderno. A filha nasce com os genes
//   da mãe, mexidos de leve, e com metade do caderno dela. Quem come mais tem mais filhas (parir pede 45 % do teto).
//   A BIBLIOTECA DO POVO (fica no museu): toda tentativa de toda criatura é anotada num caderno só, e quem prova lê o
//   caderno do povo junto com o seu. Na bancada (mundo de brinquedo, 6 sementes, 400 eras) foi isto que funcionou: o acerto
//   no treino foi de uns 9 % para uns 20 % (z de 2,0 a 3,9 na 2ª metade, em todas as sementes). Herdar o caderno da mãe,
//   pela metade ou inteiro, não mudou nada (z perto de 0): cada criatura vive pouco e tenta poucas vezes.
//   COMPARAÇÃO: 1 criatura em 4, pelo número dela, nasce sem herança e não lê a biblioteca (mas escreve nela), para medir
//   no celular se isso ajuda mesmo. Desligar só a biblioteca: window.provasSemPovo = true.
//   Sem mundo (ou com window.provasSemVida = true), as 8 provadoras do módulo continuam, sem tocar em energia nenhuma.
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
//  ABLAÇÃO: window.provasOff = true antes de abrir o mundo · só a comida: window.provasSemVida = true
//   · todas herdam e leem (sem o grupo de comparação): window.provasSemControle = true · sem a biblioteca: window.provasSemPovo = true
//  GLASS_BOX: window.provas.getStats() · window.provas.relatorio() · window.provas.juiz(meta, 'rótulo rótulo …')
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════

import { BaseMM, GramaticaMM, MM_VERSAO } from './metamath.js';
import { Provador, PROVADOR_VERSAO } from './provador.js';

const PROV_VERSAO = '1.5.0', PROV_LS = 'provas_v1';
const PROV_FATIA_MS = 8, PROV_PAUSA_MS = 40, PROV_DESCANSO_MS = 30000, PROV_N = 8;
const PROV_DEGRAUS = [['proposicional', 'idi', 'ax-gen'], ['predicados', 'ax-gen', null]];   // null = até o fim de logica.mm
const PROV_ORC = [2000, 60000], PROV_CADERNO_MAX = 600;
const PROV_REPO = 'https://raw.githubusercontent.com/TalShiYar/koinonia/main/milenio/provas/';
// a comida trancada (1.1.0)
const PROV_PISO = 50;                                   // a reserva do reflexo de fome do hub (FOME-R1): ninguém é chamado nem levado abaixo disto
const PROV_TETO_COMUM = 250;                            // só as comuns (teto 200); as de 5 000 e 10 000 são outra história
const PROV_CUSTO_TREINO = 1, PROV_RACAO_TREINO = 3;     // treinar numa vista
const PROV_CUSTO_DEGRAU = 4, PROV_RACAO_DEGRAU = 40, PROV_RACAO_SOBE = 20, PROV_RACAO_TETO = 120, PROV_CUSTO_INSISTIR = 2, PROV_ESFORCO_TETO = 300000;    // o degrau: a ração trancada
const PROV_MARMITA_MAX = 300, PROV_MARMITA_ALVO = 0.6, PROV_MORDIDA = 5, PROV_LANCHE_MS = 1000;   // o que não coube, guardado
const PROV_BANQUETE = 150;                              // vencer a prova humana: menos linhas para quem lê
const PROV_CUSTO_CACA = 2, PROV_CACA_ORC = 15000, PROV_CACA_TETO = 4;   // a caçada: o preço, o esforço da 1ª volta, as peças da prova
const PROV_FICHAS_MAX = 80, PROV_CADERNO_CRIATURA = 150;
const PROV_HERANCA = 0.5;                               // que parte do caderno da mãe a filha herda
const PROV_POVO = true;                                 // a biblioteca do povo: todas escrevem, quem não é do controle lê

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
    this._fila = []; this._custo = { fatias: 0, msTotal: 0, msMax: 0, onde: null }; this._eventos = []; this._onde = null; this._letras = 0; this._presas = null; this._linhas = new Map();
    this.estado = 'esperando a biblioteca'; this.bib = null; this.cume = null; this.metas = null;
    this._vistosVivos = new Set(); this._ultLanche = 0;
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
    this.mem.fichas ??= {}; this.mem.vida ??= { eras: 0, semNinguem: 0, ganho: 0, gasto: 0, comidas: 0, banquetes: 0, chamadas: 0, grupos: { herdou: [0, 0], controle: [0, 0], nova: [0, 0] }, ultimas: [] };
    this._rand = _rng(this.mem.semente ^ (this.mem.eras * 2654435761));
  }
  _salvar() {
    try { for (const p of this.mem.pop || []) this._podar(p); this._podarFichas(); if (this.mem.povo) this._podar(this.mem.povo); const s = JSON.stringify(this.mem); this._letras = s.length; localStorage.setItem(PROV_LS, s); } catch (e) { this._evento('ERRO', 'não salvou: ' + String((e && e.message) || e).slice(0, 80)); }
  }
  _podar(p, max = PROV_CADERNO_MAX) { const L = Object.entries(p.tent); if (L.length <= max) return; L.sort((a, b) => b[1] - a[1]); const fica = new Set(L.slice(0, max).map(x => x[0])); for (const k of Object.keys(p.tent)) if (!fica.has(k)) { delete p.tent[k]; delete p.usos[k]; } }
  _evento(tipo, txt) { this._eventos.push(_data() + ' ' + tipo + ': ' + txt); if (this._eventos.length > 40) this._eventos.shift(); }

  // ── o relógio: uma fatia de no máximo 8 ms a cada 40 ms, só com a aba visível ──
  _relogio() { const passo = () => { this._passo(); setTimeout(passo, PROV_PAUSA_MS); }; setTimeout(passo, PROV_PAUSA_MS); }
  _passo() {
    try { if (this.estado === 'subindo' && _visivel() && Date.now() - this._ultLanche >= PROV_LANCHE_MS) { this._ultLanche = Date.now(); this._lanchar(); } } catch (e) { this._ultLanche = Date.now() + 60000; this._evento('ERRO', 'marmita: ' + String((e && e.message) || e).slice(0, 120)); }
    try {
      if (_visivel() && this._fila.length) {
        const t0 = _agora(), it = this._fila[0], r = it.next(t0 + PROV_FATIA_MS); const dt = _agora() - t0;
        this._custo.fatias++; this._custo.msTotal += dt; if (dt > this._custo.msMax) { this._custo.msMax = dt; this._custo.onde = this._onde || this.estado; }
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
    for (const s of b.st) { if (s.tipo !== 'p') continue; const r = b.verificar(s.n); if (r.ok) { ok++; this._linhas.set(s.n, r.linhas); } else { falhas++; if (exFalha.length < 3) exFalha.push(s.rot + ': ' + r.erro); } if (_agora() > prazo) prazo = yield; }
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
    // 1.1.0: as vitórias guardadas com a régua da 1.0.0 passam pelo juiz novo (a régua dos mantenedores)
    if (this.mem.regra !== 4) { let antes = 0, ficam = 0; for (const [rot, x] of Object.entries(this.mem.provadas)) { if (!x.v || !x.prova) continue; antes++; const k = b.rot.get(rot); const j = k !== undefined ? b.checarProva(k, x.prova.split(' ')) : { ok: false }; if (j.ok && j.venceHumano) { ficam++; Object.assign(x, this._medidas(j)); } else { if (j.menorNoArquivo) { (this.mem.antigas ??= {})[rot] = { c: j.comprimida, ch: j.humanaComprimida, l: j.linhas, hl: j.humanaLinhas, quem: x.quem, era: x.era }; } x.v = 0; x.prova = undefined; } if (_agora() > prazo) prazo = yield; } this.mem.regra = 4; if (antes) this._evento('JUIZ', 'régua nova: das ' + antes + ' vitórias antigas, ' + ficam + ' têm menos linhas para quem lê; as outras ficam anotadas como vitórias da régua antiga'); }
    this._evento('PRONTA', this.bib.ok + '/' + this.bib.teoremas + ' teoremas conferidos em ' + this.bib.ms + ' ms; cume: ' + this.cume.filter(x => x.bemFormada).length + '/' + this.cume.length + ' bem formados');
    this.estado = 'subindo'; this._renderSeAberta();
    this._fila.push(this._trabalhoEras());
  }

  _nova(i) { const r = this._rand; return { id: i + 1, geracao: 0, chutes: 2 + Math.floor(r() * 7), fundo: 3 + Math.floor(r() * 4), orc: Math.round(PROV_ORC[0] * Math.pow(PROV_ORC[1] / PROV_ORC[0], r() * 0.6)), tent: {}, usos: {}, nota: 0, feitas: 0, acertos: 0 }; }
  _genes(p, alvo, orcExtra = 1, povo = null) {
    const peso = new Map(); for (const k in p.tent) peso.set(k, ((p.usos[k] || 0) + 1) / (p.tent[k] + 2));
    if (povo) { for (const k in povo.tent) { const t = (p.tent[k] || 0) + povo.tent[k], u = (p.usos[k] || 0) + (povo.usos[k] || 0); peso.set(k, (u + 1) / (t + 2)); } }
    return { chutes: p.chutes, fundo: p.fundo, orcamento: Math.round(p.orc * orcExtra), peso, registro: new Map(), proibidas: new Set([alvo.rot]), ateBase: this._b.st.length };
  }
  // roda uma tentativa em fatias; devolve o resultado do provador
  *_tentar(p, alvo, orcExtra, prazoRef, povo = null, escreve = null, insiste = 0) {
    if (_agora() > prazoRef.t) prazoRef.t = yield;
    const genes = this._genes(p, alvo, orcExtra, povo); 
    // [1.4.0] insistir: a cada fracasso naquele degrau, o dobro do esforço e mais chutes; na 2ª e na 4ª vez, sem o hábito (caderno e biblioteca)
    if (insiste) { genes.orcamento = Math.min(PROV_ESFORCO_TETO, genes.orcamento * 2 ** insiste); genes.chutes = Math.max(8, genes.chutes); if (insiste % 2 === 1) genes.peso = new Map(); }
    const it = this._P.provar(alvo.n, genes, 30); let r;
    for (;;) { r = it.next(); if (r.done) break; if (_agora() > prazoRef.t) prazoRef.t = yield; }
    const res = r.value;
    for (const C of escreve ? [p, escreve] : [p]) {
      for (const [k, v] of genes.registro) C.tent[k] = (C.tent[k] || 0) + v;
      if (res.ok) for (const k of new Set(res.prova)) { const s = this._b.st[this._b.rot.get(k)]; if (s.tipo === 'a' || s.tipo === 'p') C.usos[k] = (C.usos[k] || 0) + 1; }
    }
    return res;
  }

  // ── A COMIDA TRANCADA (1.1.0): as criaturas do mundo provam, pagam o pensar e comem o que provam ──
  _mundo() { if (this._op.mundo) return this._op.mundo(); return typeof window !== 'undefined' ? window.world : null; }
  _comVida() { const W = this._mundo(); return !(typeof window !== 'undefined' && window.provasSemVida === true) && !!(W && W.allEntities instanceof Map); }
  _viva(e) { const W = this._mundo(); return !!(W && W.allEntities instanceof Map && W.allEntities.get(e.id) === e); }
  _comum(e) { return e && Number.isFinite(e.energy) && Number.isFinite(e.maxEnergy) && e.maxEnergy > 0 && e.maxEnergy <= PROV_TETO_COMUM; }
  _controleVida(id) { return !(typeof window !== 'undefined' && window.provasSemControle === true) && (Math.imul((id | 0) + 29, 0x85EBCA6B) >>> 30) === 1; }
  // a ficha de provadora de uma criatura: na 1ª vez que é chamada, herda da mãe (se a mãe tinha ficha e ela não é do controle)
  _ficha(e) {
    // a ficha guarda a linhagem e a geração: se o mundo recomeçou e o número voltou a ser usado, a ficha velha não é desta criatura
    const F = this.mem.fichas, linh = typeof e.lineageId === 'string' ? e.lineageId.slice(0, 24) : null, ger = Number.isFinite(e.generation) ? e.generation : null;
    const confere = (x, g) => !!x && (!x.linh || !linh || x.linh === linh) && (g === undefined || x.ger == null || ger == null || x.ger === g);
    let f = F[e.id]; if (f && confere(f, ger)) return f;
    const m0 = e.parentId != null ? F[e.parentId] : null, mae = confere(m0) ? m0 : null, ctl = this._controleVida(e.id), r = this._rand;
    f = this._nova(0); f.id = e.id; f.mae = e.parentId ?? null; f.linh = linh; f.ger = ger; f.maeTinha = !!mae;
    f.heranca = mae && !ctl ? 'herdou' : (ctl ? 'controle' : 'nova'); f.comeu = 0; f.gastou = 0; f.degraus = 0; f.vitorias = 0;
    if (mae && !ctl) {   // genes da mãe, mexidos de leve; metade do caderno dela
      f.geracao = (mae.geracao || 0) + 1;
      f.chutes = Math.max(1, Math.min(12, mae.chutes + Math.round((r() - 0.5) * 3))); f.fundo = Math.max(2, Math.min(8, mae.fundo + Math.round((r() - 0.5) * 2)));
      f.orc = Math.round(Math.max(PROV_ORC[0], Math.min(PROV_ORC[1], mae.orc * Math.pow(1.6, r() * 2 - 1))));
      const fr = this._op.herancaFracao ?? PROV_HERANCA; for (const k in mae.tent) { const t = Math.round(mae.tent[k] * fr); if (!t) continue; f.tent[k] = t; const u = Math.min(t, Math.round((mae.usos[k] || 0) * fr)); if (u) f.usos[k] = u; }
    }
    f.visto = this.mem.eras; F[e.id] = f; this.mem.vida.chamadas++; return f;
  }
  // mexe na energia sem levar abaixo do piso nem acima do teto; devolve o que mexeu de fato
  _mexer(e, x, f) {
    if (!this._viva(e) || !Number.isFinite(e.energy)) return 0;
    const d = x < 0 ? -Math.min(-x, Math.max(0, e.energy - PROV_PISO)) : Math.min(x, Math.max(0, e.maxEnergy - e.energy));
    e.energy += d; const V = this.mem.vida; if (d > 0) { V.ganho += d; if (f) f.comeu += d; } else { V.gasto -= d; if (f) f.gastou -= d; }
    return d;
  }
  // a marmita: o que não coube na hora fica guardado; quem tem fome come da sua; a de quem morreu passa para uma filha viva
  _usaMarmita() { return (this._op.marmita ?? true) && !(typeof window !== 'undefined' && window.provasSemMarmita === true); }
  _guardar(f, x) { if (!this._usaMarmita() || !(x > 0)) return 0; const d = Math.min(x, Math.max(0, PROV_MARMITA_MAX - (f.marmita || 0))); f.marmita = (f.marmita || 0) + d; return d; }
  _lanchar() {
    if (!this._usaMarmita() || !this._comVida()) return; const W = this._mundo(), F = this.mem.fichas, V = this.mem.vida;
    for (const k in F) {
      const f = F[k]; if (!(f.marmita > 0)) continue; const e = W.allEntities.get(f.id);
      if (e && F[k] === this._ficha(e)) {
        this._vistosVivos.add(f.id); if (!this._comum(e) || !(e.energy > 0)) continue;
        const falta = PROV_MARMITA_ALVO * e.maxEnergy - e.energy; if (falta <= 0) continue;
        const d = this._mexer(e, Math.min(PROV_MORDIDA, falta, f.marmita), f); f.marmita -= d; V.marmitaComida = (V.marmitaComida || 0) + d;
      } else if (this._vistosVivos.has(f.id)) {   // só conta como morta quem esteve viva nesta sessão (o mundo pode estar abrindo)
        const x = f.marmita; f.marmita = 0; this._vistosVivos.delete(f.id);
        const filha = [...W.allEntities.values()].find(c => c.parentId === f.id && this._comum(c) && (!f.linh || typeof c.lineageId !== 'string' || c.lineageId.slice(0, 24) === f.linh));
        const g = filha ? this._guardar(this._ficha(filha), x) : 0; if (g) V.marmitaHerdada = (V.marmitaHerdada || 0) + g; V.marmitaPerdida = (V.marmitaPerdida || 0) + x - g;
      }
    }
  }
  _podarFichas() {
    const F = this.mem.fichas, ids = Object.keys(F), W = this._mundo(), M = W && W.allEntities instanceof Map ? W.allEntities : null, viva = k => (M && (M.has(+k) || M.has(k)) ? 1 : 0);
    // [1.3.0] o caderno de quem morreu há 5 eras ou mais é esvaziado (a ficha, os genes e a conta ficam): eram 90% do que o módulo guardava, e
    // herdar o caderno não muda o acerto (celular 01/01/2027: 101/556 com herança, 55/302 só com a biblioteca do povo). Sem mundo, não mexe.
    if (M && M.size) for (const k of ids) if (!viva(k) && F[k].visto <= this.mem.eras - 5) { F[k].tent = {}; F[k].usos = {}; }
    if (ids.length <= PROV_FICHAS_MAX && ids.every(k => Object.keys(F[k].tent).length <= PROV_CADERNO_CRIATURA)) return;
    ids.sort((a, b) => (viva(b) - viva(a)) || (F[b].visto - F[a].visto)); for (const k of ids.slice(PROV_FICHAS_MAX)) delete F[k];
    for (const k in F) this._podar(F[k], PROV_CADERNO_CRIATURA);
  }
  _usaPovo() { return (this._op.povo ?? PROV_POVO) && !(typeof window !== 'undefined' && window.provasSemPovo === true); }
  _povo() { if (!this._usaPovo()) return null; return this.mem.povo ??= { tent: {}, usos: {} }; }
  _lePovo(f) { return f.heranca === 'controle' ? null : this._povo(); }
  _grupo(f) { return this.mem.vida.grupos[f.heranca] || (this.mem.vida.grupos[f.heranca] = [0, 0]); }

  *_trabalhoEras() {
    const pr = { t: yield };
    for (;;) {
      if (this._comVida()) yield* this._eraVida(pr); else yield* this._eraModulo(pr);
      pr.t = yield; this._onde = 'gravação do caderno'; this._salvar(); pr.t = yield; this._onde = 'desenho da janela'; this._renderSeAberta();
      // descanso: a escada não precisa correr; 30 s parada entre eras
      const ate = Date.now() + (this._op.descansoMs ?? PROV_DESCANSO_MS); while (Date.now() < ate) { pr.t = yield; this._onde = 'descanso'; }
    }
  }

  // o próximo degrau: o próximo GUARDADO ainda não provado (até 4 vezes cada, ou 3 sem insistir; depois os que sobraram)
  _proximoDegrau() { return this._guardadas.find(m => !this.mem.provadas[m.rot] && (this.mem.tentativas[m.rot] || 0) < (this._op.vezes ?? (this._usaInsistir() ? 4 : 3))) || this._guardadas.find(m => !this.mem.provadas[m.rot]) || null; }
  // [1.4.0] a ração cresce 20 a cada tentativa fracassada naquele degrau, até 120
  _usaInsistir() { return (this._op.insistir ?? true) && !(typeof window !== 'undefined' && window.provasSemInsistir === true); }
  _usaRacaoSobe() { return (this._op.racaoSobe ?? true) && !(typeof window !== 'undefined' && window.provasRacaoFixa === true); }
  _racao(rot, fracassos = this.mem.tentativas[rot] || 0) { return this._usaRacaoSobe() ? Math.min(PROV_RACAO_TETO, PROV_RACAO_DEGRAU + PROV_RACAO_SOBE * fracassos) : PROV_RACAO_DEGRAU; }
  _medidas(j) { return { c: j.comprimida, ch: j.humanaComprimida, l: j.linhas, hl: j.humanaLinhas, s: j.simbolos, hs: j.humanaSimbolos }; }
  _placar(x) { return x.l + (x.l === 1 ? ' linha' : ' linhas') + ' contra ' + x.hl + ' da prova humana, ' + x.s + ' símbolos contra ' + x.hs; }
  // a prova de um degrau passa pelo juiz de novo, do zero; devolve o veredito (ou null se recusou)
  _registrarDegrau(alvo, r, quem, extra) {
    const j = this._b.checarProva(alvo.n, r.prova);
    if (!j.ok) { this._evento('JUIZ', 'recusou a prova de ' + alvo.rot + ': ' + j.erro); return null; }
    this.mem.provadas[alvo.rot] = { p: j.passos, h: j.humanoPassos, ...this._medidas(j), v: j.venceHumano ? 1 : 0, quem, era: this.mem.eras + 1, prova: j.venceHumano ? r.prova.join(' ') : undefined, ...extra };
    if (j.venceHumano) this._evento('VITÓRIA', alvo.rot + ': ' + this._placar(this._medidas(j)) + ' (' + quem + ')');
    return j;
  }

  // uma era com as CRIATURAS do mundo
  *_eraVida(pr) {
    const W = this._mundo(), V = this.mem.vida;
    const aptas = [...W.allEntities.values()].filter(e => this._comum(e) && e.energy >= PROV_PISO + PROV_CUSTO_DEGRAU);
    if (!aptas.length) { V.semNinguem++; if (V.semNinguem % 10 === 1) this._evento('FOME', 'nenhuma criatura comum com ' + (PROV_PISO + PROV_CUSTO_DEGRAU) + ' de energia para pensar; a escada espera'); return; }
    // chamadas: as que menos treinaram (empate: sorteio)
    const r0 = this._rand, sorteio = new Map(aptas.map(e => [e, r0()])), feitas = e => (this.mem.fichas[e.id] ? this.mem.fichas[e.id].feitas : 0);
    const chamadas = aptas.sort((a, b) => feitas(a) - feitas(b) || sorteio.get(a) - sorteio.get(b)).slice(0, PROV_N);
    // treino: cada chamada paga 1 e tenta um teorema VISTO; acertar devolve 3
    for (const e of chamadas) {
      if (!this._viva(e)) continue; const f = this._ficha(e); f.visto = this.mem.eras; this._mexer(e, -PROV_CUSTO_TREINO, f);
      const alvo = this._vistas[Math.floor(this._rand() * this._vistas.length)];
      this._onde = 'treino das criaturas'; const r = yield* this._tentar(f, alvo, 1, pr, this._lePovo(f), this._povo());
      f.feitas++; if (r.ok) f.acertos++; f.nota = 0.9 * f.nota + 0.1 * (r.ok ? 1 : 0); const G = this._grupo(f); G[0]++; if (r.ok) G[1]++;
      this.mem.treino.tent++; if (r.ok) { this.mem.treino.ok++; this._mexer(e, PROV_RACAO_TREINO, f); }
    }
    // o degrau: a mais certeira das chamadas (Laplace) paga 4 e tenta; a ração trancada é dela se provar
    const vivas = chamadas.filter(e => this._viva(e) && this.mem.fichas[e.id] && e.energy >= PROV_PISO + PROV_CUSTO_DEGRAU);
    const lap = e => { const f = this.mem.fichas[e.id]; return (f.acertos + 1) / (f.feitas + 2); };
    const camp = vivas.sort((a, b) => lap(b) - lap(a))[0], alvo = this._proximoDegrau();
    if (camp && alvo) {
      const f = this.mem.fichas[camp.id], racao = this._racao(alvo.rot), fracassos = this.mem.tentativas[alvo.rot] || 0, insiste = this._usaInsistir() ? Math.min(3, fracassos) : 0; this.mem.tentativas[alvo.rot] = fracassos + 1; this._mexer(camp, -(PROV_CUSTO_DEGRAU + PROV_CUSTO_INSISTIR * insiste), f);
      this._onde = 'degrau da escada'; const r = yield* this._tentar(f, alvo, 4, pr, this._lePovo(f), null, insiste); { const I = V.insistir ??= [[0, 0], [0, 0], [0, 0], [0, 0]], c = I[Math.min(3, fracassos)]; c[0]++; if (r.ok) c[1]++; }
      if (r.ok) {
        const j = this._registrarDegrau(alvo, r, 'criatura ' + camp.id, { linh: f.linh, rc: racao });
        if (j) {
          if (j.venceHumano && this.mem.caca && this.mem.caca.vitorias[alvo.rot]) j.venceHumano = false;   // já comeu o banquete deste teorema na caçada
          const comida = j.venceHumano ? PROV_BANQUETE : racao, comeu = this._mexer(camp, comida, f), sobra = this._guardar(f, comida - comeu); this._vistosVivos.add(f.id);
          f.degraus++; V.comidas++; if (j.venceHumano) { f.vitorias++; V.banquetes++; }
          V.ultimas.unshift({ id: camp.id, rot: alvo.rot, comeu: Math.round(comeu), guardou: Math.round(sobra), banquete: j.venceHumano ? 1 : 0, era: this.mem.eras + 1, viva: this._viva(camp) ? 1 : 0 }); V.ultimas.length = Math.min(V.ultimas.length, 12);
          this._evento(j.venceHumano ? 'BANQUETE' : 'COMIDA', 'a criatura ' + camp.id + ' provou ' + alvo.rot + ' e comeu ' + Math.round(comeu) + (sobra > 0 ? ' e guardou ' + Math.round(sobra) + ' na marmita' : comeu < comida ? ' (o resto não coube)' : ''));
        }
      }
    }
    if (camp) yield* this._cacar(camp, pr);
    this.mem.eras++; V.eras++;
  }

  // a caçada: uma prova com menos linhas que a humana, para qualquer teorema da biblioteca que tenha linha sobrando
  _usaCaca() { return (this._op.caca ?? true) && !(typeof window !== 'undefined' && window.provasSemCaca === true); }
  _listaPresas() {
    if (this._presas) return this._presas; const b = this._b, i0 = b.rot.get(PROV_DEGRAUS[0][1]), tt = b.id.get('|-'), L = [];
    for (const s of b.st) { if (s.tipo !== 'p' || s.n < i0 || s.desencorajado || s.expr[0] !== tt) continue; const hl = this._linhas.get(s.n), ne = s.hyps.reduce((q, x) => q + (b.st[x].tipo === 'e' ? 1 : 0), 0); if (hl - 1 - ne >= 1) L.push({ rot: s.rot, n: s.n, hl, teto: Math.min(PROV_CACA_TETO, hl - 1 - ne) }); }
    return this._presas = L.sort((x, y) => y.hl - x.hl || x.n - y.n);
  }
  *_cacar(camp, pr) {
    if (!this._usaCaca() || !/^1\.[1-9]/.test(PROVADOR_VERSAO) || !this._viva(camp) || camp.energy < PROV_PISO + PROV_CUSTO_CACA) return;
    this._onde = 'caçada'; if (_agora() > pr.t) pr.t = yield;
    const L = this._listaPresas(), C = this.mem.caca ??= { i: 0, volta: 1, feitos: 0, vitorias: {} }, tem = r => C.vitorias[r] || (this.mem.provadas[r] && this.mem.provadas[r].v);
    while (C.i < L.length && tem(L[C.i].rot)) C.i++;
    if (C.i >= L.length) { C.i = 0; C.volta++; return; }
    const alvo = L[C.i++], V = this.mem.vida, f = this._ficha(camp); this._mexer(camp, -PROV_CUSTO_CACA, f); C.feitos++;
    const it = this._P.provarCurta(alvo.n, { teto: alvo.teto, chutes: Math.max(8, f.chutes), orcamento: PROV_CACA_ORC * (C.volta > 1 ? 4 : 1), proibidas: new Set([alvo.rot]), ateBase: this._b.st.length }, 30); let r;
    for (;;) { r = it.next(); if (r.done) break; if (_agora() > pr.t) pr.t = yield; }
    if (!r.value.ok) return; const j = this._b.checarProva(alvo.n, r.value.prova); if (!j.ok || !j.venceHumano) return;
    const quem = 'criatura ' + camp.id + ', na caçada'; C.vitorias[alvo.rot] = { ...this._medidas(j), p: j.passos, h: j.humanoPassos, quem, era: this.mem.eras + 1, linh: f.linh, prova: r.value.prova.join(' ') };
    this._evento('VITÓRIA', alvo.rot + ': ' + this._placar(this._medidas(j)) + ' (' + quem + ')');
    const comeu = this._mexer(camp, PROV_BANQUETE, f), sobra = this._guardar(f, PROV_BANQUETE - comeu); this._vistosVivos.add(f.id); f.vitorias++; V.banquetes++;
    V.ultimas.unshift({ id: camp.id, rot: alvo.rot, comeu: Math.round(comeu), guardou: Math.round(sobra), banquete: 1, era: this.mem.eras + 1, viva: this._viva(camp) ? 1 : 0 }); V.ultimas.length = Math.min(V.ultimas.length, 12);
    this._evento('BANQUETE', 'a criatura ' + camp.id + ' caçou ' + alvo.rot + ' e comeu ' + Math.round(comeu) + (sobra > 0 ? ' e guardou ' + Math.round(sobra) + ' na marmita' : ''));
  }

  // uma era com as 8 provadoras do próprio módulo (sem mundo, ou window.provasSemVida = true): como na 1.0.0
  *_eraModulo(pr) {
    if (!this.mem.pop) this.mem.pop = Array.from({ length: PROV_N }, (_, i) => this._nova(i));
    // treino: cada provadora tenta um teorema VISTO sorteado
    for (const p of this.mem.pop) {
      const alvo = this._vistas[Math.floor(this._rand() * this._vistas.length)];
      const r = yield* this._tentar(p, alvo, 1, pr);
      p.feitas++; if (r.ok) p.acertos++; p.nota = 0.9 * p.nota + 0.1 * (r.ok ? 1 : 0);
      this.mem.treino.tent++; if (r.ok) this.mem.treino.ok++;
    }
    // a escada: a campeã tenta o próximo GUARDADO ainda não provado (até 3 vezes cada, com 4× o esforço dela)
    const camp = this.mem.pop.slice().sort((a, b) => b.nota - a.nota)[0], alvo = this._proximoDegrau();
    if (alvo) {
      this.mem.tentativas[alvo.rot] = (this.mem.tentativas[alvo.rot] || 0) + 1;
      const r = yield* this._tentar(camp, alvo, 4, pr);
      if (r.ok) this._registrarDegrau(alvo, r, 'provadora ' + camp.id, {});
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
  }

  // ── o juiz, para qualquer um testar uma prova (lista de rótulos no formato normal) ──
  juiz(meta, rotulos) {
    if (!this._b) return { ok: false, erro: 'a biblioteca ainda não carregou' };
    const k = this._b.rot.get(String(meta).trim()); if (k === undefined || this._b.st[k].tipo !== 'p') return { ok: false, erro: 'meta desconhecida (use o rótulo de um teorema da lógica, como pm2.43)' };
    const L = Array.isArray(rotulos) ? rotulos : String(rotulos).trim().split(/\s+/).filter(Boolean);
    const r = this._b.checarProva(k, L); return { ok: r.ok, erro: r.erro, passos: r.passos, humanoPassos: r.humanoPassos, comprimida: r.comprimida, humanaComprimida: r.humanaComprimida, linhas: r.linhas, humanaLinhas: r.humanaLinhas, simbolos: r.simbolos, humanaSimbolos: r.humanaSimbolos, menorNoArquivo: r.menorNoArquivo, venceHumano: r.venceHumano, menorNoNormal: r.menorNoNormal, fundamentosAMais: r.fundamentosAMais };
  }

  getStats() {
    const prov = Object.entries(this.mem.provadas), porDegrau = {};
    if (this.metas) for (const m of this._guardadas) { porDegrau[m.degrau] ??= { guardadas: 0, provadas: 0, vitorias: 0 }; const d = porDegrau[m.degrau]; d.guardadas++; const x = this.mem.provadas[m.rot]; if (x) { d.provadas++; if (x.v) d.vitorias++; } }
    return { versao: PROV_VERSAO, nucleo: MM_VERSAO, provador: PROVADOR_VERSAO, estado: this.estado, biblioteca: this.bib, cume: this.cume, eras: this.mem.eras, treino: this.mem.treino, degraus: porDegrau,
      antigas: Object.entries(this.mem.antigas || {}).map(([rot, x]) => ({ rot, ...x })), vitorias: prov.filter(([, x]) => x.v).concat(Object.entries((this.mem.caca && this.mem.caca.vitorias) || {})).map(([r, x]) => ({ rot: r, placar: this._placar(x), letras: x.c, humana: x.ch, passos: x.p, humano: x.h, quem: x.quem, era: x.era, prova: x.prova })),
      vida: this._statsVida(),
      provadoras: (this.mem.pop || []).map(p => ({ id: p.id, geracao: p.geracao, chutes: p.chutes, fundo: p.fundo, orc: p.orc, nota: +p.nota.toFixed(3), feitas: p.feitas, acertos: p.acertos, caderno: Object.keys(p.tent).length })),
      custo: { ...this._custo, msMedio: this._custo.fatias ? +(this._custo.msTotal / this._custo.fatias).toFixed(2) : 0 }, letras: this._letras, eventos: this._eventos.slice(-12) };
  }

  _statsVida() {
    const V = this.mem.vida, F = this.mem.fichas, W = this._mundo(), M = W && W.allEntities instanceof Map ? W.allEntities : null, fs = Object.values(F);
    const taxa = g => (g && g[0] ? +(g[1] / g[0]).toFixed(3) : null), alvo = this._guardadas ? this._proximoDegrau() : null;
    const fortes = fs.filter(f => f.feitas >= 3).sort((a, b) => (b.acertos + 1) / (b.feitas + 2) - (a.acertos + 1) / (a.feitas + 2)).slice(0, 5)
      .map(f => ({ id: f.id, heranca: f.heranca, geracao: f.geracao, acertos: f.acertos, feitas: f.feitas, comeu: Math.round(f.comeu), gastou: Math.round(f.gastou), degraus: f.degraus, viva: M ? (M.has(f.id) ? 1 : 0) : null }));
    return { ligada: this._comVida(), eras: V.eras, semNinguem: V.semNinguem, criaturas: fs.filter(f => f.feitas > 0).length, marmitas: Math.round(fs.reduce((n, f) => n + (f.marmita || 0), 0)), marmitaComida: Math.round(V.marmitaComida || 0), marmitaHerdada: Math.round(V.marmitaHerdada || 0), marmitaPerdida: Math.round(V.marmitaPerdida || 0), chamadas: V.chamadas, ganho: Math.round(V.ganho), gasto: Math.round(V.gasto), comidas: V.comidas, banquetes: V.banquetes, caca: { ligada: this._usaCaca(), feitos: 0, volta: 1, i: 0, ...(this.mem.caca || {}), venceu: Object.keys((this.mem.caca && this.mem.caca.vitorias) || {}).length, total: this._presas ? this._presas.length : null },
      proximo: alvo ? alvo.rot : null, racao: alvo ? this._racao(alvo.rot) : null, fracassos: alvo ? this.mem.tentativas[alvo.rot] || 0 : 0, insistir: { ligado: this._usaInsistir(), vezes: V.insistir || [[0, 0], [0, 0], [0, 0], [0, 0]] }, povo: this.mem.povo ? Object.keys(this.mem.povo.tent).length : 0, grupos: Object.fromEntries(Object.entries(V.grupos).map(([k, g]) => [k, { feitas: g[0], acertos: g[1], taxa: taxa(g) }])), fortes, ultimas: V.ultimas.slice(0, 6) };
  }

  relatorio() {
    const s = this.getStats(), L = [];
    L.push('A ESCADA DE PROVAS ' + s.versao + ' (núcleo ' + s.nucleo + ', provador ' + s.provador + ') · ' + _data() + ' · estado: ' + s.estado);
    if (s.biblioteca) L.push('biblioteca (logica.mm): ' + s.biblioteca.ok + '/' + s.biblioteca.teoremas + ' teoremas conferidos pelo núcleo aqui, em ' + s.biblioteca.ms + ' ms' + (s.biblioteca.falhas ? ' · FALHAS: ' + s.biblioteca.exFalha.join(' · ') : ''));
    if (s.cume) for (const c of s.cume) L.push('cume · ' + c.rot + ': ' + (c.bemFormada ? 'bem formada' : 'MAL FORMADA') + ' · prova: ' + c.prova + ' · ' + c.texto);
    L.push('eras: ' + s.eras + ' · treino nas vistas: ' + s.treino.ok + '/' + s.treino.tent);
    for (const [d, x] of Object.entries(s.degraus)) L.push('degrau ' + d + ': ' + x.provadas + '/' + x.guardadas + ' guardadas provadas · ' + x.vitorias + ' vitória(s) sobre a prova humana');
    for (const v of s.vitorias) L.push('VITÓRIA ' + v.rot + ': ' + v.placar + ' (' + v.quem + ', era ' + v.era + ') · prova: ' + v.prova);
    for (const v of s.antigas) L.push('vitória da régua antiga: ' + v.rot + ': ' + v.c + ' letras contra ' + v.ch + ', ' + v.l + ' linhas contra ' + v.hl + ' (' + v.quem + ', era ' + v.era + ')');
    { const x = s.vida, g = x.grupos; L.push('comida trancada: ' + (x.ligada ? 'LIGADA' : 'desligada (sem mundo ou provasSemVida)') + ' · eras com criaturas ' + x.eras + ' (sem ninguém apto: ' + x.semNinguem + ') · ' + x.criaturas + ' criaturas já tentaram · marmitas: guardado ' + x.marmitas + ', comido ' + x.marmitaComida + ', herdado ' + x.marmitaHerdada + ', perdido ' + x.marmitaPerdida + ' · energia ganha ' + x.ganho + ', gasta ' + x.gasto + ' · rações de degrau ' + x.comidas + ' · banquetes ' + x.banquetes + ' · caçada' + (x.caca.ligada ? '' : ' (desligada)') + ': ' + x.caca.feitos + ' teoremas' + (x.caca.total ? ' (' + x.caca.i + ' de ' + x.caca.total + ', volta ' + x.caca.volta + ')' : '') + ', ' + x.caca.venceu + ' vitórias · degraus provados por tentativa' + (x.insistir.ligado ? '' : ' (insistir desligado)') + ': ' + x.insistir.vezes.map(([n, k], i) => (i + 1) + 'ª ' + k + '/' + n).join(', ') + ' · próximo degrau: ' + x.proximo + ' (ração ' + x.racao + ', fracassos ' + x.fracassos + ')');
      L.push('treino por grupo (acertos/feitas): com biblioteca e herança ' + (g.herdou ? g.herdou.acertos + '/' + g.herdou.feitas : '-') + ' · com biblioteca, mãe sem ficha ' + (g.nova ? g.nova.acertos + '/' + g.nova.feitas : '-') + ' · CONTROLE sem biblioteca nem herança ' + (g.controle ? g.controle.acertos + '/' + g.controle.feitas : '-') + ' · biblioteca do povo: ' + x.povo + ' peças');
      for (const f of x.fortes) L.push('criatura ' + f.id + ' (' + f.heranca + ', geração ' + f.geracao + (f.viva === 0 ? ', morta' : '') + '): ' + f.acertos + '/' + f.feitas + ' · comeu ' + f.comeu + ', gastou ' + f.gastou + ' · degraus ' + f.degraus);
      for (const u of x.ultimas) L.push('comeu: criatura ' + u.id + ' · ' + u.rot + ' · ' + u.comeu + (u.guardou ? ' (+' + u.guardou + ' na marmita)' : '') + (u.banquete ? ' (BANQUETE)' : '') + ' · era ' + u.era); }
    for (const p of s.provadoras) L.push('provadora ' + p.id + ' (geração ' + p.geracao + '): chutes ' + p.chutes + ', fundo ' + p.fundo + ', esforço ' + p.orc + ' · nota ' + p.nota + ' · ' + p.acertos + '/' + p.feitas + ' · caderno ' + p.caderno + ' peças');
    L.push('custo: ' + s.custo.fatias + ' fatias, média ' + s.custo.msMedio + ' ms, maior ' + s.custo.msMax.toFixed(1) + ' ms' + (s.custo.onde ? ' em: ' + s.custo.onde : '') + ' · guardado no aparelho: ' + Math.round(s.letras / 1000) + ' mil letras');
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
        w.querySelector('#provVeredito').innerHTML = r.ok ? '<span style="color:#9f9;">✔ prova certa</span> · ' + r.linhas + ' linhas para quem lê (a humana, ' + r.humanaLinhas + ') · comprimida: ' + r.comprimida + ' letras (a humana tem ' + r.humanaComprimida + ') · ' + r.passos + ' passos no formato normal (a humana, ' + r.humanoPassos + ')' + (r.venceHumano ? ' · <b style="color:#ffe08a;">vence a prova humana</b>' : (r.menorNoArquivo ? ' · menor só no arquivo: não vence' : '')) + (r.fundamentosAMais && r.fundamentosAMais.length ? ' · usa a mais: ' + _esc(r.fundamentosAMais.join(' ')) : '') : '<span style="color:#f99;">✘ recusada:</span> ' + _esc(r.erro); };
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
    h += caixa('🏅 Vitórias sobre a prova humana', (s.vitorias.length ? s.vitorias.map(v => q('<b>' + _esc(v.rot) + '</b>: ' + v.placar + ' (' + _esc(v.quem) + ')')).join('') : q('nenhuma ainda')) + s.antigas.map(v => q('<span style="color:#9bb;">régua antiga · ' + _esc(v.rot) + ': ' + v.c + ' letras contra ' + v.ch + ', mas ' + v.l + ' linhas contra ' + v.hl + ' (' + _esc(v.quem) + ')</span>')).join('') + q('<span style="color:#9bb;">Vencer é ter menos linhas que a prova humana para quem lê, sem gastar mais símbolos, e ser menor no arquivo, sem axioma nem definição a mais.</span>'));
    { const x = s.vida, g = x.grupos, t = k => (g[k] && g[k].feitas ? g[k].acertos + ' de ' + g[k].feitas + ' (' + Math.round(100 * g[k].taxa) + '%)' : '—');
      if (x.ligada || x.eras) h += caixa('🍞 A comida trancada', q('O próximo degrau' + (x.proximo ? ' (<b>' + _esc(x.proximo) + '</b>)' : '') + ' guarda ' + (x.racao ?? PROV_RACAO_DEGRAU) + ' de energia para quem provar' + (x.fracassos ? ' (já resistiu ' + x.fracassos + (x.fracassos > 1 ? ' vezes)' : ' vez)') : '') + '; vencer a prova humana vale ' + PROV_BANQUETE + '. Treinar custa ' + PROV_CUSTO_TREINO + ' e acertar devolve ' + PROV_RACAO_TREINO + '. Ninguém com menos de ' + PROV_PISO + ' é chamado.') +
        q('eras com criaturas: ' + x.eras + ' · criaturas que já tentaram: ' + x.criaturas + ' · energia ganha ' + x.ganho + ', gasta ' + x.gasto + ' · rações comidas: ' + x.comidas + (x.banquetes ? ' · banquetes: ' + x.banquetes : '')) +
        q('🍱 marmitas: guardado agora ' + x.marmitas + ' · comido depois ' + x.marmitaComida + ' · herdado pelas filhas ' + x.marmitaHerdada + ' · perdido ' + x.marmitaPerdida) +
        q('💪 insistir, degraus provados por tentativa: ' + (x.insistir.ligado ? '' : 'desligado · ') + x.insistir.vezes.map(([n, k], i) => (i + 1) + 'ª: ' + k + ' de ' + n).join(' · ')) +
        q('🏹 a caçada de provas mais curtas: ' + (x.caca.ligada ? '' : 'desligada · ') + x.caca.feitos + ' teoremas caçados' + (x.caca.total ? ' (' + x.caca.i + ' de ' + x.caca.total + (x.caca.volta > 1 ? ', volta ' + x.caca.volta : '') + ')' : '') + ', ' + x.caca.venceu + ' com menos linhas que a humana') +
        q('acerto no treino · com a biblioteca do povo: herdou da mãe ' + t('herdou') + ', mãe sem ficha ' + t('nova') + ' · <b>sem biblioteca nem herança (comparação)</b>: ' + t('controle')) + (s.vida.povo ? q('📖 a biblioteca do povo tem ' + s.vida.povo + ' peças anotadas') : '') +
        x.ultimas.map(u => q('🍽 criatura ' + u.id + ' provou <b>' + _esc(u.rot) + '</b> e comeu ' + u.comeu + (u.guardou ? ', guardou ' + u.guardou : '') + (u.banquete ? ' (banquete)' : '') + (u.viva ? '' : ' · já morreu'))).join('')); }
    if (!s.vida.ligada) h += caixa('🧬 As provadoras do módulo', s.provadoras.map(p => q('#' + p.id + ' g' + p.geracao + ' · chutes ' + p.chutes + ' · fundo ' + p.fundo + ' · esforço ' + p.orc + ' · nota ' + p.nota + ' · caderno ' + p.caderno)).join(''));
    else h += caixa('🧬 As melhores provadoras do mundo', s.vida.fortes.map(f => q('criatura ' + f.id + ' · ' + (f.heranca === 'herdou' ? 'herdou da mãe (geração ' + f.geracao + ')' : f.heranca === 'controle' ? 'comparação: sem biblioteca nem herança' : 'mãe sem ficha') + ' · ' + f.acertos + ' de ' + f.feitas + ' · comeu ' + f.comeu + ', gastou ' + f.gastou + (f.viva === 0 ? ' · morta' : ''))).join('') || q('—'));
    h += caixa('📜 Eventos', s.eventos.map(e => q(_esc(e))).join('') || q('—'));
    w.querySelector('#provCorpo').innerHTML = h;
  }
}

if (typeof window !== 'undefined' && typeof document !== 'undefined' && window.provasOff !== true && !window.provas) {
  try { new PROVAS(); } catch (e) { try { console.warn('[PROVAS] não iniciou:', e); } catch (_) {} }
}
