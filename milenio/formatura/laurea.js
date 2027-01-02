// ./js/modules/OMEGA/laurea.js
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  L.Á.U.R.E.A. — Leis Aprovadas que Unem Raciocínios Entre Áreas (2027-01-02) · v1.1.0
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  MEDIDO NA BANCADA (milenio/formatura/RESULTADOS.md): a régua + aprender com o erro formam 5 salas em 18 a 190 propostas (o museu de antes: nenhuma em
//   600, quase sempre). Os moldes de outras salas: em duas medidas com sementes novas NÃO ficou provado que ajudam no conjunto. O placar continua no celular.
//
//  ANALOGIA
//   Passar de ano não é se formar. Uma sala do museu "comprovada" só mostrava que a lei vence a moeda; e quem repetia a mesma lei seguia
//   ganhando comida. Aqui a sala vira faculdade: a régua sobe, a lei formada faz prova com dados que ainda não tinham nascido, e o que ela
//   aprendeu vira um MOLDE: a lei sem os números. Quem sabe que "no Bitcoin a verdade está longe do meio" entra na sala dos primos já
//   perguntando "e aqui, é longe ou perto do meio?". O número certo ela ainda tem de achar sozinha.
//
//  AS CINCO PEÇAS
//   1. A RÉGUA QUE SOBE. Nível 0: vencer o acaso (o de sempre). Nível 1 (comprovada): a lei nova tem de vencer o melhor corte simples da sala.
//      Nível 2 em diante (formada): tem de vencer a CAMPEÃ. Sempre nos GUARDADOS, com folga ≥ 1 ponto e z ≥ o corte do Hardy. Quem não vence
//      recebe ABAIXO_DA_REGUA (não paga). Sala com regra humana continua com a regra humana. Só a campeã de cada sala paga a quem a carrega.
//   2. O DIPLOMA TEM VALIDADE. Quando os dados da sala mudam, a campeã refaz a prova. Se a resposta mudou (segredo novo), o diploma vence.
//   3. A PROVA DO FUTURO. Nas salas com data, a lei é congelada e só é julgada com dias que ainda não existiam. Uma prova só, marcada antes.
//   4. OS MOLDES (o bônus). Lei formada → forma sem números, em coordenadas universais: "7 minutos" vira "o quarto de baixo da sala". Numa sala
//      nova a criatura olha linhas dos VISTOS, experimenta 30 encaixes de vários moldes e de formas ao acaso (inclusive o ESPELHO, a lei ao
//      contrário), confere o melhor em linhas que ainda não tinha olhado e só fala se ele passar. O Hardy julga nos GUARDADOS, como sempre.
//      Ninguém diz a lei: diz a pergunta que já valeu a pena em outro lugar. Salas onde os mesmos moldes encaixam são PARENTES e se ouvem mais.
//      PRIMEIRO SOZINHA: a biblioteca de fora só abre conforme a sala resiste. Sala fácil ela resolve só; ajuda é para quem travou.
//   5. APRENDER COM O ERRO. Onde já há campeã, metade das vezes a criatura tenta consertá-la: mais um pedaço, ou as posições afinadas.
//
//   6. A SALA DO TEMPO (1.1.0). Um cômodo à parte do processador (Worker) onde um dia aqui fora é um ano lá dentro. Entram DUAS criaturas, pagam
//      energia (20, 40, 80… cada volta custa o dobro) e escolhem uma sala do museu. Um ano = 365 dias; em cada dia, cada uma faz os 36 encaixes que
//      uma criatura comum faz numa proposta. TREINO DE COMBATE: o que uma erra pesa mais na nota da outra. No fim tentam a FUSÃO das duas leis.
//      SEM COLA: só entram as linhas VISTAS, em 3 partes (treino, simulado, saída). Os guardados do Hardy ficam do lado de fora. Cada dupla traz no
//      máximo UMA tese, e só se ela vencer a régua na parte "saída". O juiz é o de sempre. 1 viagem em 8 vai a um alarme (placebo ou regra 30).
//
//  CONTROLE. 1 em cada 3 criaturas é AUTODIDATA: mesmo esforço (mesmas linhas, mesmos encaixes), mas só usa formas ao acaso e moldes nascidos na
//   própria sala. A diferença entre ALUNA e AUTODIDATA é a transferência, e mais nada. O placar só conta enquanto a sala NÃO se formou (depois disso
//   o molde já é dela, e os dois braços o usam). Se as alunas forem piores (z ≤ −3, com 600 propostas ou mais), a transferência se desliga sozinha.
//  O PLACEBO e a regra 30 recebem as mesmas propostas: se uma delas "se formar", a régua está vazando.
//  FORA: plantio, bancada da dimensão escondida e salas do C.E.R.N.E. (são instrumentos de outras medidas), e Ramsey (a lei é uma coloração).
//
//  CUSTO: nada por quadro. Proposta: ~2,5 ms (Node); no celular, mais, por isso há um freio: depois de gastar t, espera 30·t (nunca passa de ~3% do
//   tempo). Provas do futuro: um relógio de 5 s, só com a aba visível, uma sala por vez.
//  LIGAÇÕES: alexandria.conjectura() → propor(ent, sala) · ramanujan (depois do juízo) → juizo(r, chave) · ramanujan._talvezPagar → naoPaga(r, chave).
//  DESLIGAR: window.laureaOff = true (tudo) · laureaSemRegua · laureaSemMoldes · laureaSemTransferencia (todas autodidatas) · laureaSemFuturo · laureaSemCamara (a sala do tempo) ·
//   laureaSemVida (nenhuma energia).   LER: laurea.relatorio() · laurea.getStats()
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════
const LAU_VERSAO = '1.1.0', LAU_LS = 'laurea_m1';
const LAU_P_PROPOR = 0.85;           // das conjecturas de sala, quantas passam por aqui (o resto segue o museu de sempre)
const LAU_OLHAR = 144, LAU_ENCAIXES = 36, LAU_TENTA = 6;   // linhas que cada criatura olha, encaixes que experimenta (igual para aluna e autodidata) e encaixes por molde
const LAU_FOLGA = 0.01;              // 1 ponto: sem isso a régua subiria de milímetro em milímetro, pagando cada um
const LAU_FUT_DIAS = 4, LAU_FUT_MIN = 200;   // a prova do futuro: 4 dias inteiros novos e 200 linhas
const LAU_PREMIO_FORMOU = 60, LAU_ROYALTY = 20, LAU_PREMIO_FUTURO = 40;
const LAU_REMENDOS = ['outro lado', 'outra coisa', 'uma conta', 'um resto'];
const LAU_CANSACO = 0.012;   // um molde insistente larga o osso: ~5 propostas sem formar e ele volta para o fim da fila
const LAU_TRAVA = 4;   // primeiro tenta sozinha: com f propostas falhadas na sala, a biblioteca de fora entra com chance f/(f+4)
const LAU_CAM_DIAS = 365, LAU_CAM_PAUSA = 60000, LAU_CAM_PRECO = 20, LAU_CAM_SOBRA = 30, LAU_CAM_REST = 600000, LAU_CAM_CTRL = 8, LAU_CAM_PAR = 30;   // a sala do tempo
const LAU_MOLDES_MAX = 60, LAU_CTRL_MIN = 150, LAU_FREIO = 30;
// t de Student, p = 0,01 de um lado (uma prova só, marcada antes): gl = 1…30
const LAU_T01 = [31.82, 6.96, 4.54, 3.75, 3.36, 3.14, 3.0, 2.9, 2.82, 2.76, 2.72, 2.68, 2.65, 2.62, 2.6, 2.58, 2.57, 2.55, 2.54, 2.53, 2.52, 2.51, 2.5, 2.49, 2.49, 2.48, 2.47, 2.47, 2.46, 2.46];
// o corte do Hardy (ramanujan.js, T_CRIT_SALA): t com a cauda de 3σ
const LAU_T3S = [235.78, 19.21, 9.22, 6.62, 5.51, 4.9, 4.53, 4.28, 4.09, 3.96, 3.85, 3.76, 3.69, 3.64, 3.59, 3.54, 3.51, 3.48, 3.45, 3.42, 3.4, 3.38, 3.36, 3.34, 3.33, 3.32, 3.3, 3.29, 3.28, 3.27, 3.26, 3.25, 3.24, 3.24, 3.23, 3.22, 3.22, 3.21, 3.2, 3.2, 3.19, 3.19, 3.18, 3.18, 3.18, 3.17, 3.17, 3.16, 3.16, 3.16, 3.15, 3.15, 3.15, 3.14, 3.14, 3.14, 3.14, 3.13, 3.13];
const _tCrit = g => { const gl = (g | 0) - 1; return gl < 1 ? Infinity : gl <= 59 ? LAU_T3S[gl - 1] : 3 + 7.5 / gl; };
const _t01 = g => { const gl = (g | 0) - 1; return gl < 1 ? Infinity : gl <= 30 ? LAU_T01[gl - 1] : 2.33 + 4 / gl; };
const _ls = { get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); return true; } catch (_) { return false; } } };
const _esc = s => String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const _pct = x => Number.isFinite(x) ? (100 * x).toFixed(1).replace('.', ',') + '%' : '—';
const _pts = x => Number.isFinite(x) ? (x >= 0 ? '+' : '−') + Math.abs(100 * x).toFixed(1).replace('.', ',') + ' pontos' : '—';
const _hoje = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); };
const _hn = s => { let h = 0x811c9dc5 | 0; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ (h >>> 13)) >>> 0; };
const _pk = a => a[Math.floor(Math.random() * a.length)];
function _gama(k) { if (k < 1) return _gama(k + 1) * Math.pow(Math.random() || 1e-9, 1 / k); const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d); for (;;) { let x, v; do { x = Math.sqrt(-2 * Math.log(Math.random() || 1e-9)) * Math.cos(2 * Math.PI * Math.random()); v = 1 + c * x; } while (v <= 0); v = v * v * v; if (Math.log(Math.random() || 1e-9) < 0.5 * x * x + d - d * v + d * Math.log(v)) return d * v; } }
const _beta = (a, b) => { const x = _gama(a), y = _gama(b); return x / (x + y); };
// número → símbolos da língua delas (o mesmo jeito do museu)
function _numKeys(n) {
  n = Math.round(n); if (n < 0) return ['paren_l', 'op_minus', ..._numKeys(-n), 'paren_r']; if (n <= 9) return ['num_' + n];
  for (let d = 9; d >= 2; d--) if (n % d === 0 && n / d > 1) return ['paren_l', 'num_' + d, 'op_times', ..._numKeys(n / d), 'paren_r'];
  const r = n % 9; return ['paren_l', ..._numKeys(n - r), 'op_plus', 'num_' + r, 'paren_r'];
}

// ════════ a árvore de uma lei de sala: símbolos ⇄ árvore ⇄ função ════════
const _VAR = { var_obs_a: 0, var_obs_b: 1, var_obs_c: 2, var_obs_d: 3, var_obs_e: 4, var_obs_f: 5, var_obs_g: 6, var_obs_h: 7 }, _VK = Object.keys(_VAR);
const _ARIT = { op_plus: '+', op_minus: '-', op_times: '*', op_div: '/', op_mod: '%', op_intdiv: '//' }, _AK = Object.fromEntries(Object.entries(_ARIT).map(([k, v]) => [v, k]));
const _REL = { rel_eq: '=', rel_neq: '!=', rel_lt: '<', rel_gt: '>' }, _RK = Object.fromEntries(Object.entries(_REL).map(([k, v]) => [v, k]));
const _FN = { func_abs: 'abs', func_sqrt: 'sqrt', func_is_even: 'par', func_is_odd: 'impar', func_id: 'id' }, _FK = Object.fromEntries(Object.entries(_FN).map(([k, v]) => [v, k]));
/** predicado (sem o "oV =") → árvore; lança erro se sair da língua das salas. A mesma precedência do Hardy. */
function _arvore(keys) {
  const tk = keys.filter(k => k !== '?'); let i = 0;
  const fator = () => {
    const t = tk[i]; if (t === undefined) throw new Error('fim');
    if (t === 'op_minus') { i++; const a = fator(); return a.y === 'n' ? { y: 'n', v: -a.v } : { y: 'neg', a }; }
    if (t === 'op_plus') { i++; return fator(); }
    if (t === 'paren_l') { i++; const e = impl(); if (tk[i++] !== 'paren_r') throw new Error('parêntese'); return e; }
    if (/^num_\d$/.test(t)) { i++; return { y: 'n', v: +t[4] }; }
    if (t in _VAR) { i++; return { y: 'v', v: _VAR[t] }; }
    if (t in _FN) { i++; if (tk[i++] !== 'paren_l') throw new Error('função'); const a = impl(); if (tk[i++] !== 'paren_r') throw new Error('função'); return { y: 'f', f: _FN[t], a }; }
    throw new Error('fora: ' + t);
  };
  const un = () => { if (tk[i] === 'op_not') { i++; return { y: 'nao', a: un() }; } return fator(); };
  const bin = (o, l, r) => { if (l.y === 'n' && r.y === 'n') { const v = o === '+' ? l.v + r.v : o === '-' ? l.v - r.v : o === '*' ? l.v * r.v : null; if (v !== null) return { y: 'n', v }; } return { y: 'b', o, l, r }; };
  const mult = () => { let l = un(); while (['op_times', 'op_div', 'op_mod', 'op_intdiv'].includes(tk[i])) { const o = _ARIT[tk[i++]]; l = bin(o, l, un()); } return l; };
  const soma = () => { let l = mult(); while (tk[i] === 'op_plus' || tk[i] === 'op_minus') { const o = _ARIT[tk[i++]]; l = bin(o, l, mult()); } return l; };
  const rel = () => { const l = soma(); if (tk[i] in _REL) { const o = _REL[tk[i++]]; return { y: 'r', o, l, r: soma() }; } return l; };
  const e_ = () => { let l = rel(); while (tk[i] === 'op_and') { i++; l = { y: 'e', l, r: rel() }; } return l; };
  const ou = () => { let l = e_(); while (tk[i] === 'op_or') { i++; l = { y: 'ou', l, r: e_() }; } return l; };
  const impl = () => { let l = ou(); while (tk[i] === 'op_implies') { i++; l = { y: 'ou', l: { y: 'nao', a: l }, r: ou() }; } return l; };
  const a = impl(); if (i !== tk.length) throw new Error('sobrou'); return a;
}
const _temVar = a => !!a && (a.y === 'v' || _temVar(a.l) || _temVar(a.r) || _temVar(a.a));
const _logico = a => !!a && (a.y === 'r' || a.y === 'e' || a.y === 'ou' || a.y === 'nao' || (a.y === 'f' && (a.f === 'par' || a.f === 'impar')));
/** árvore → símbolos (com parênteses onde a precedência pede) */
function _simbolos(a) {
  const P = x => ['paren_l', ..._simbolos(x), 'paren_r'], F = x => (x.y === 'b' || x.y === 'neg' ? P(x) : _simbolos(x));
  switch (a.y) {
    case 'n': return _numKeys(a.v);
    case 'v': return [_VK[a.v]];
    case 'neg': return ['op_minus', ...F(a.a)];
    case 'f': return [_FK[a.f], 'paren_l', ..._simbolos(a.a), 'paren_r'];
    case 'b': return [...F(a.l), _AK[a.o], ...F(a.r)];
    case 'r': { const q = x => (x.y === 'b' ? P(x) : _simbolos(x)); return [...q(a.l), _RK[a.o], ...q(a.r)]; }
    case 'e': return [...P(a.l), 'op_and', ...P(a.r)];
    case 'ou': return [...P(a.l), 'op_or', ...P(a.r)];
    case 'nao': return ['op_not', ...P(a.a)];
  }
  throw new Error('nó ' + a.y);
}
const _E = NaN;   // erro do lado dos números; null do lado lógico (a lei não decide: conta como erro, igual ao Hardy)
/** árvore → função(v) com v = [oA, oB, oC…]. Números: NaN = erro. Lógica: true | false | null. */
function _funcao(a) {
  switch (a.y) {
    case 'n': { const c = a.v; return () => c; }
    case 'v': { const i = a.v; return v => (typeof v[i] === 'number' ? v[i] : _E); }
    case 'neg': { const f = _funcao(a.a); return v => -f(v); }
    case 'f': { const f = _funcao(a.a);
      if (a.f === 'abs') return v => Math.abs(f(v)); if (a.f === 'sqrt') return v => Math.sqrt(f(v)); if (a.f === 'id') return f;
      const q = a.f === 'par' ? 0 : 1; return v => { const x = f(v); if (x !== x) return null; return Number.isInteger(x) ? (Math.abs(x % 2) === q) : false; }; }
    case 'b': { const l = _funcao(a.l), r = _funcao(a.r);
      switch (a.o) { case '+': return v => l(v) + r(v); case '-': return v => l(v) - r(v); case '*': return v => l(v) * r(v);
        case '/': return v => { const y = r(v); return y === 0 ? _E : l(v) / y; }; case '%': return v => { const y = r(v); return y === 0 ? _E : l(v) % y; };
        default: return v => { const y = r(v); return y === 0 ? _E : Math.floor(l(v) / y); }; } }
    case 'r': { const l = _funcao(a.l), r = _funcao(a.r);
      if (_logico(a.l) || _logico(a.r)) return a.o === '=' ? v => { const x = l(v), y = r(v); return typeof x !== 'boolean' || typeof y !== 'boolean' ? null : x === y; } : a.o === '!=' ? v => { const x = l(v), y = r(v); return x === null || y === null ? null : x !== y; } : () => null;
      return v => { const x = l(v), y = r(v); if (x !== x || y !== y) return null; return a.o === '<' ? x < y : a.o === '>' ? x > y : a.o === '=' ? Math.abs(x - y) < 0.01 : x !== y; }; }
    case 'e': { const l = _funcao(a.l), r = _funcao(a.r); return v => { const x = l(v), y = r(v); return typeof x !== 'boolean' || typeof y !== 'boolean' ? null : x && y; }; }
    case 'ou': { const l = _funcao(a.l), r = _funcao(a.r); return v => { const x = l(v), y = r(v); return typeof x !== 'boolean' || typeof y !== 'boolean' ? null : x || y; }; }
    case 'nao': { const f = _funcao(a.a); return v => { const x = f(v); return typeof x !== 'boolean' ? null : !x; }; }
  }
  throw new Error('nó ' + a.y);
}
const _clone = a => { const o = Object.assign({}, a); for (const k of ['l', 'r', 'a']) if (o[k] && typeof o[k] === 'object') o[k] = _clone(o[k]); return o; };
/** o contrário da lei, sem "não": troca os lados das desigualdades e e↔ou (De Morgan) */
function _espelho(a) {
  if (a.y === 'e' || a.y === 'ou') return { y: a.y === 'e' ? 'ou' : 'e', l: _espelho(a.l), r: _espelho(a.r) };
  if (a.y === 'r') return Object.assign({}, a, { o: { '<': '>', '>': '<', '=': '!=', '!=': '=' }[a.o] });
  if (a.y === 'nao') return a.a; return { y: 'nao', a };
}

/** a mesma lei, dita do jeito mais curto: (x − 10) < −5 → x < 5; (x < 5) ou (x < 6) → x < 6. Assim duas leis iguais têm o mesmo molde. */
function _enxuga(a) {
  if (a.y === 'r') {
    let { l, r, o } = a; if (!_temVar(l) && _temVar(r)) { [l, r] = [r, l]; o = { '<': '>', '>': '<' }[o] || o; }
    while (r.y === 'n' && l.y === 'b' && (l.o === '+' || l.o === '-') && l.r.y === 'n') { r = { y: 'n', v: l.o === '+' ? r.v - l.r.v : r.v + l.r.v }; l = l.l; }
    return { y: 'r', o, l, r };
  }
  if (a.y !== 'e' && a.y !== 'ou') return a;
  const P = [], junta = x => { if (x.y === a.y) { junta(x.l); junta(x.r); } else P.push(x); }; junta({ y: a.y, l: _enxuga(a.l), r: _enxuga(a.r) });
  const fica = []; for (const x of P) {
    const k = JSON.stringify(x.l), j = x.y === 'r' && x.r.y === 'n' && (x.o === '<' || x.o === '>') ? fica.findIndex(z => z.y === 'r' && z.r.y === 'n' && z.o === x.o && JSON.stringify(z.l) === k) : fica.findIndex(z => JSON.stringify(z) === JSON.stringify(x));
    if (j < 0) { fica.push(x); continue; } if (x.y !== 'r' || x.r.y !== 'n' || (x.o !== '<' && x.o !== '>')) continue;
    const maior = (x.o === '<') === (a.y === 'ou'); fica[j] = Object.assign({}, x, { r: { y: 'n', v: maior ? Math.max(x.r.v, fica[j].r.v) : Math.min(x.r.v, fica[j].r.v) } });
  }
  return fica.reduce((l, r) => ({ y: a.y, l, r }));
}

// ════════ o molde: a lei sem os números, em coordenadas universais ════════
// Nó novo { y: 'q', q }: "a posição q desta quantidade entre as linhas da sala" (0 = o menor valor, 1 = o maior, 0,5 = o do meio).
/** posição de c entre os valores ordenados; fora da faixa, continua em linha reta (−0,2 = um quinto da largura abaixo do menor) */
function _posicao(ord, c) {
  const n = ord.length; if (!n) return 0.5; const lo = ord[0], hi = ord[n - 1], L = hi - lo || 1; if (c < lo) return (c - lo) / L; if (c > hi) return 1 + (c - hi) / L;
  let a = 0, b = n; while (a < b) { const m = (a + b) >> 1; if (ord[m] < c) a = m + 1; else b = m; } let d = a; while (d < n && ord[d] === c) d++; return (a + d) / 2 / n;
}
function _valor(ord, q) { const n = ord.length; if (!n) return 0; const lo = ord[0], hi = ord[n - 1], L = hi - lo || 1; if (q < 0) return lo + q * L; if (q > 1) return hi + (q - 1) * L; const x = q * n - 0.5, i = Math.max(0, Math.min(n - 1, Math.floor(x))), j = Math.min(n - 1, i + 1), t = Math.max(0, Math.min(1, x - i)); return ord[i] * (1 - t) + ord[j] * t; }
const _ordenado = (f, L) => { const o = []; for (const v of L) { const x = f(v); if (x === x && Number.isFinite(x)) o.push(x); } return o.sort((a, b) => a - b); };
/** lei concreta → molde (na sala das linhas L). Constantes que são POSIÇÃO viram posição; as de receita (× 2, % 8) ficam como estão. null = sem molde. */
function _abstrair(a, L) {
  if (a.y === 'e' || a.y === 'ou') { const l = _abstrair(a.l, L), r = _abstrair(a.r, L); return l && r ? { y: a.y, l, r } : null; }
  if (a.y === 'nao') { const x = _abstrair(a.a, L); return x ? _espelho(x) : null; }
  if (a.y !== 'r') return _logico(a) && _temVar(a) ? _clone(a) : null;
  let { l, r, o } = a; if (!_temVar(l) && _temVar(r)) { [l, r] = [r, l]; o = { '<': '>', '>': '<' }[o] || o; } if (!_temVar(l)) return null;
  const dentro = x => {   // x ± c com x medindo algo: c é um lugar no eixo de x
    if (x.y === 'b' && (x.o === '+' || x.o === '-') && x.r.y === 'n' && _temVar(x.l)) { const i = dentro(x.l), ord = _ordenado(_funcao(x.l), L); return { y: 'b', o: '-', l: i, r: { y: 'q', q: +_posicao(ord, x.o === '-' ? x.r.v : -x.r.v).toFixed(3) } }; }
    if (x.y === 'b') return { y: 'b', o: x.o, l: dentro(x.l), r: dentro(x.r) }; if (x.y === 'f' || x.y === 'neg') return Object.assign({}, x, { a: dentro(x.a) }); return _clone(x);
  };
  if (_temVar(r)) return { y: 'r', o, l: dentro(l), r: dentro(r) };
  if (r.y !== 'n') return null;
  return { y: 'r', o, l: dentro(l), r: { y: 'q', q: +_posicao(_ordenado(_funcao(l), L), r.v).toFixed(3) } };
}
/** nome do molde: a forma, sem posições, sem dizer qual número é qual, igual para a lei e para o espelho dela */
function _nome(m) {
  const txt = a => {
    switch (a.y) { case 'n': return String(a.v); case 'q': return '·'; case 'v': return 'v' + a.v; case 'neg': return '−' + txt(a.a); case 'f': return a.f + '(' + txt(a.a) + ')';
      case 'b': return '(' + txt(a.l) + ' ' + a.o + ' ' + txt(a.r) + ')'; case 'r': return txt(a.l) + ' ' + a.o + ' ' + txt(a.r); case 'nao': return 'não(' + txt(a.a) + ')';
      default: { const s = [txt(a.l), txt(a.r)].sort(); return '[' + s[0] + (a.y === 'e' ? ' e ' : ' ou ') + s[1] + ']'; } } };
  const vars = s => { const M = {}; let k = 0; return s.replace(/v(\d)/g, (_, d) => 'XYZWUVST'[M[d] !== undefined ? M[d] : (M[d] = k++)]); };
  const a = vars(txt(m)), b = vars(txt(_espelho(m))); return a < b ? a : b;
}
const _varsDe = (a, s = new Set()) => { if (!a) return s; if (a.y === 'v') s.add(a.v); _varsDe(a.l, s); _varsDe(a.r, s); _varsDe(a.a, s); return s; };
const _tam = a => a ? 1 + _tam(a.l) + _tam(a.r) + _tam(a.a) : 0;
/** molde → lei concreta nesta sala (linhas L, ncol colunas). "larga" = quanto cada posição pode passear. null = não coube. */
function _encaixar(m, L, ncol, op = {}) {
  const C = op.cache, ordena = l => { if (!C) return _ordenado(_funcao(l), L); const k = JSON.stringify(l); let o = C.get(k); if (!o) { o = _ordenado(_funcao(l), L); if (C.size >= 48) C.delete(C.keys().next().value); C.set(k, o); } return o; };
  let a = _clone(m); if (op.espelho) a = _espelho(a);
  const vs = [..._varsDe(a)], livres = Array.from({ length: ncol }, (_, i) => i).sort(() => Math.random() - 0.5), mapa = {}; if (vs.length > ncol) return null;
  vs.forEach((v, i) => { mapa[v] = op.mesmas ? v : livres[i]; });
  const larga = Number.isFinite(op.larga) ? op.larga : 0.1, mexe = q => (Math.random() < 0.2 ? Math.random() : q + larga * (Math.random() + Math.random() + Math.random() - 1.5) * 1.33), vira = !!op.vira;
  const faz = x => {
    if (x.y === 'v') return { y: 'v', v: mapa[x.v] };
    if (x.y === 'r' && x.r.y === 'q') { const l = faz(x.l), ord = ordena(l); if (!ord.length) throw new Error('vazio'); const q = vira ? 1 - x.r.q : x.r.q, o = vira ? ({ '<': '>', '>': '<' }[x.o] || x.o) : x.o; return { y: 'r', o, l, r: { y: 'n', v: Math.round(_valor(ord, mexe(q))) } }; }
    if (x.y === 'b' && x.r.y === 'q') { const l = faz(x.l), ord = ordena(l), c = Math.round(_valor(ord, mexe(x.r.q))); return c === 0 ? l : c > 0 ? { y: 'b', o: '-', l, r: { y: 'n', v: c } } : { y: 'b', o: '+', l, r: { y: 'n', v: -c } }; }
    const o = Object.assign({}, x); for (const k of ['l', 'r', 'a']) if (o[k] && typeof o[k] === 'object') o[k] = faz(o[k]); return o;
  };
  try { return faz(a); } catch (_) { return null; }
}
/** o molde em português (os mais comuns têm nome; o resto mostra a forma) */
function _molder(nome) {
  const N = { 'X < ·': 'um corte só', '[X < · e X > ·]': 'o meio contra as pontas', '[X < · ou X > ·]': 'o meio contra as pontas', '(X - Y) < ·': 'a diferença entre dois números', '(X + Y) < ·': 'a soma de dois números', 'abs((X - ·)) < ·': 'a distância até um ponto',
    '[X < · e Y < ·]': 'um canto do mapa', '[X < · ou Y < ·]': 'um canto do mapa', '[X > · e Y < ·]': 'um canto do mapa', '[X < · ou Y > ·]': 'um canto do mapa', '[X < · e Y > ·]': 'um canto do mapa', '[X > · ou Y < ·]': 'um canto do mapa', '[X > · ou Y > ·]': 'um canto do mapa' };
  return N[nome] || null;
}

// ════════ as contas do duelo (as mesmas do Hardy: acerto equilibrado, jackknife por grupo) ════════
function _baDe(o) { const a = o[1] ? o[0] / o[1] : null, b = o[3] ? o[2] / o[3] : null; return a === null ? b : b === null ? a : (a + b) / 2; }
/** lei × régua nas mesmas linhas. fl, fr: linha → true/false/null. fr = null: só a lei, contra 0,5. */
function _duelo(linhas, fl, fr, grupoDe) {
  const per = new Map(), T = new Float64Array(8); let n = 0;
  for (const r of linhas) {
    const g = grupoDe ? grupoDe(r) : r[3]; let s = per.get(g); if (!s) per.set(g, s = new Float64Array(8)); n++;
    const p = fl(r), v = r[2] === 1; if (v) { s[1]++; if (p === true) s[0]++; } else { s[3]++; if (p === false) s[2]++; }
    if (fr) { const t = fr(r); if (v) { s[5]++; if (t === true) s[4]++; } else { s[7]++; if (t === false) s[6]++; } }
  }
  for (const s of per.values()) for (let k = 0; k < 8; k++) T[k] += s[k];
  const B = o => _baDe([o[0], o[1], o[2], o[3]]), R = o => (fr ? _baDe([o[4], o[5], o[6], o[7]]) : 0.5), ba = B(T), reg = R(T); if (ba === null || reg === null || !n) return null;
  const d = []; for (const s of per.values()) { const o = T.map((x, k) => x - s[k]), b = B(o), q = R(o); if (b !== null && q !== null) d.push(b - q); }
  const m = d.reduce((a, b) => a + b, 0) / Math.max(1, d.length), k = d.length, se = k > 1 ? Math.sqrt(Math.max(fr ? 1e-6 : 1e-4, (k - 1) / k * d.reduce((a, b) => a + (b - m) * (b - m), 0))) : 1;
  return { ba: +ba.toFixed(4), regua: +reg.toFixed(4), dif: +(ba - reg).toFixed(4), z: +((ba - reg) / se).toFixed(2), grupos: per.size, n };
}
/** o duelo contra a régua da sala. Uma régua que nos guardados acerta menos que a moeda não é régua: aí vale a moeda (50%). */
const _contra = (linhas, fl, fr) => { const d = _duelo(linhas, fl, fr); return d && fr && d.regua < 0.5 ? _duelo(linhas, fl, null) : d; };
const _linha = r => (r.length > 5 && Array.isArray(r[5]) ? [r[0], r[1], ...r[5]] : r);   // [oA, oB, v, g…] também serve de [oA, oB] quando não há extras
const _dia = g => { const m = /(\d{5})$/.exec(String(g)); const d = m ? +m[1] : NaN; return d > 18000 && d < 40000 ? d : null; };   // grupos que são datas (dias desde 1970)

// ════════ 6. a sala do tempo: roda sozinha num Worker (o texto destas funções é copiado para lá) ════════
/** porta = o self do Worker, ou {} na bancada. Devolve cria(trabalho) → { passo(), fim(), dia, testes }. Não conhece os guardados. */
function __lauCamara(porta) {
  const pop = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return Math.imul((x + (x >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24; }, rnd = Math.random, pk = a => a[Math.floor(rnd() * a.length)];
  const INV = { '<': '>', '>': '<', '=': '!=', '!=': '=' }, GENTE = 18;
  const cria = J => {
    const TR = J.treino, n = TR.length, MAXP = Math.max(2, Math.min(5, 1 + Math.floor(n / 60))), W = (n + 31) >> 5, V = new Uint32Array(W), F = new Uint32Array(W); let nV = 0, nF = 0; TR.forEach((r, i) => { if (r[2] === 1) { V[i >> 5] |= 1 << (i & 31); nV++; } else { F[i >> 5] |= 1 << (i & 31); nF++; } });
    // os termos: as contas da língua desta sala, já calculadas em todas as linhas do treino
    const T = []; for (const a of J.termos) { const f = _funcao(a), v = new Float64Array(n); let bom = true; for (let i = 0; i < n && bom; i++) { v[i] = f(_linha(TR[i])); if (!Number.isFinite(v[i])) bom = false; } if (!bom) continue; const u = [...new Set(v)].sort((x, y) => x - y); if (u.length < 2) continue; T.push({ a, v, u, poucos: u.length <= 16, ord: Float64Array.from(v).sort() }); }
    if (!T.length || !nV || !nF) return null;
    const cache = new Map(), rels = J.rels.filter(o => o === '<' || o === '>'), iguais = J.rels.includes('=');
    const lugar = (t, q) => { const x = T[t]; return Math.round(x.poucos ? x.u[Math.min(x.u.length - 1, Math.floor(q * x.u.length))] : x.ord[Math.min(n - 1, Math.floor(q * n))]); };
    const at = () => { const t = Math.floor(rnd() * T.length); if (J.pares && T.length > 1 && rnd() < 0.3) { let u = t; while (u === t) u = Math.floor(rnd() * T.length); return { t, o: iguais && rnd() < 0.5 ? pk(['=', '!=']) : pk(rels), u }; } return { t, o: iguais && T[t].poucos && rnd() < 0.5 ? pk(['=', '!=']) : pk(rels), c: lugar(t, rnd()) }; };
    const nome = g => (g.y ? '(' + nome(g.l) + g.y + nome(g.r) + ')' : g.t + g.o + (g.u !== undefined ? 'T' + g.u : g.c)), conta = g => (g.y ? conta(g.l) + conta(g.r) : 1);
    const folha = g => { const k = nome(g); let b = cache.get(k); if (b) return b; b = new Uint32Array(W); const x = T[g.t].v, y = g.u !== undefined ? T[g.u].v : null, c = g.c, o = g.o; for (let i = 0; i < n; i++) { const p = x[i], q = y ? y[i] : c; if (o === '<' ? p < q : o === '>' ? p > q : o === '=' ? Math.abs(p - q) < 0.01 : p !== q) b[i >> 5] |= 1 << (i & 31); } if (cache.size > 1500) cache.clear(); cache.set(k, b); return b; };
    const bits = g => { if (!g.y) return folha(g); const a = bits(g.l), b = bits(g.r), c = new Uint32Array(W); if (g.y === 'e') for (let i = 0; i < W; i++) c[i] = a[i] & b[i]; else for (let i = 0; i < W; i++) c[i] = a[i] | b[i]; return c; };
    let testes = 0, dia = 0; const E = [{ g: [], erros: null }, { g: [], erros: null }];
    const nota = (b, M, w) => { let tp = 0, tn = 0, mp = 0, mn = 0, a = 0, z = 0; for (let i = 0; i < W; i++) { const x = b[i] & V[i], y = ~b[i] & F[i]; tp += pop(x); tn += pop(y); if (M) { const m = M[i]; if (m) { mp += pop(x & m); mn += pop(y & m); a += pop(V[i] & m); z += pop(F[i] & m); } } } const ba = (tp / nV + tn / nF) / 2; return { ba, s: M && w > 0 ? (1 - w) * ba + w * (((a ? mp / a : ba) + (z ? mn / z : ba)) / 2) : ba }; };
    const copia = g => (g.y ? { y: g.y, l: copia(g.l), r: copia(g.r) } : Object.assign({}, g)), folhas = (g, L = []) => { if (g.y) { folhas(g.l, L); folhas(g.r, L); } else L.push(g); return L; };
    const tira = g => { if (!g.y) return g; if (!g.l.y && rnd() < 0.5) return g.r; if (!g.r.y && rnd() < 0.5) return g.l; return rnd() < 0.5 ? { y: g.y, l: tira(g.l), r: g.r } : { y: g.y, l: g.l, r: tira(g.r) }; };
    const muda = P => {
      const x = rnd(); if (!P.length || x < 0.1) return at(); const g = copia(P[Math.floor(rnd() * rnd() * P.length)].g), L = folhas(g), a = pk(L);
      if (x < 0.5) { if (a.u !== undefined) { const b = at(); for (const k of ['t', 'o', 'c', 'u']) { delete a[k]; if (b[k] !== undefined) a[k] = b[k]; } } else { const t = T[a.t]; if (t.poucos) a.c = lugar(a.t, rnd()); else { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (t.ord[m] < a.c) lo = m + 1; else hi = m; } const q = lo / n + (rnd() + rnd() + rnd() - 1.5) * 0.12; a.c = lugar(a.t, Math.max(0, Math.min(0.9999, q))); } } return g; }
      if (x < 0.62) { const b = at(); for (const k of ['t', 'o', 'c', 'u']) { delete a[k]; if (b[k] !== undefined) a[k] = b[k]; } return g; }
      if (x < 0.82) return L.length < MAXP ? { y: rnd() < 0.5 ? 'e' : 'ou', l: g, r: at() } : tira(g); if (x < 0.9) return tira(g);
      const h = copia(pk(P).g); return L.length + conta(h) <= MAXP ? { y: rnd() < 0.5 ? 'e' : 'ou', l: g, r: h } : tira(g);
    };
    /** um dia: cada uma faz J.encaixes tentativas; o que a parceira erra pesa mais, e pesa mais no meio do ano */
    const passo = () => {
      const w = 0.25 * Math.sin(Math.PI * dia / J.dias); E.forEach((e, k) => {
        const M = E[1 - k].erros, vistos = new Map(), poe = g => { const id = nome(g); if (vistos.has(id)) return; const b = bits(g), q = nota(b, M, w); testes++; vistos.set(id, { g, ba: q.ba, s: q.s - 0.002 * conta(g) }); }; for (const x of e.g) poe(x.g); testes -= e.g.length; for (let i = 0; i < J.encaixes; i++) poe(muda(e.g));
        const L = [...vistos.values()].sort((a, b) => b.s - a.s), fica = [], por = {}; for (const x of L) { const c = conta(x.g); if (!por[c]) { por[c] = 1; fica.push(x); } }   // a melhor de cada tamanho fica sempre: a lei curta não pode sumir
        for (const x of L) { const c = conta(x.g); if (fica.length >= GENTE) break; if (por[c] >= 6 || fica.includes(x)) continue; por[c]++; fica.push(x); } fica.sort((a, b) => b.s - a.s); e.g = fica;
        const b = bits(fica[0].g), er = new Uint32Array(W); for (let i = 0; i < W; i++) er[i] = (b[i] & F[i]) | (~b[i] & V[i]); e.erros = er; });
      return ++dia;
    };
    const arv = g => (g.y ? { y: g.y, l: arv(g.l), r: arv(g.r) } : { y: 'r', o: g.o, l: T[g.t].a, r: g.u !== undefined ? T[g.u].a : { y: 'n', v: g.c } });
    /** o fim do ano: as melhores de cada uma e as fusões fazem o simulado; a vencedora faz a prova de saída (linhas que ninguém lá dentro usou) */
    const fim = () => {
      const contra = (L, f) => { const g = r => f(_linha(r)), d = _duelo(L, g, r => r[4] === 1); return d && d.regua < 0.5 ? _duelo(L, g, null) : d; }, top = k => E[k].g.slice().sort((a, b) => (b.ba - 0.002 * conta(b.g)) - (a.ba - 0.002 * conta(a.g))), A = top(0), B = top(1), C = [...A.map(x => ({ g: x.g, de: 0 })), ...B.map(x => ({ g: x.g, de: 1 }))];
      for (const a of A.slice(0, 4)) for (const b of B.slice(0, 4)) if (conta(a.g) + conta(b.g) <= 6) for (const y of ['e', 'ou']) C.push({ g: { y, l: a.g, r: b.g }, de: 2 });
      let m = null; for (const c of C) { const a = _enxuga(arv(c.g)); if (_simbolos(a).length > 84) continue; const f = _funcao(a), d = contra(J.simulado, f); testes++; if (!d) continue; const se = d.z ? Math.abs(d.dif / d.z) : 0.05, s = d.dif - se - 0.002 * conta(c.g); if (!m || s > m.s) m = { s, a, f, de: c.de, sim: d }; }
      if (!m) return { passou: false, testes, dia }; const d = contra(J.saida, m.f); return { passou: !!d && d.dif >= 0.01 && d.z >= 1, a: m.a, de: m.de, simulado: m.sim, saida: d, testes, dia };
    };
    return { passo, fim, get dia() { return dia; }, get testes() { return testes; } };
  };
  if (porta && typeof porta.postMessage === 'function') porta.onmessage = ev => {   // trabalha 60 ms, descansa 60 ms: nunca mais que meio núcleo
    const J = ev.data, t0 = Date.now(); let gasto = 0, c; try { c = cria(J); } catch (e) { porta.postMessage({ id: J.id, fim: { erro: String(e && e.message || e) } }); return; } if (!c) { porta.postMessage({ id: J.id, fim: { erro: 'sala sem contas possíveis' } }); return; }
    let avisou = 0; const roda = () => { const a = Date.now(); try { do c.passo(); while (c.dia < J.dias && Date.now() - a < 60); gasto += Date.now() - a; if (c.dia < J.dias) { if (a - avisou > 500) { avisou = a; porta.postMessage({ id: J.id, dia: c.dia }); } setTimeout(roda, 60); return; } const b = Date.now(), f = c.fim(); gasto += Date.now() - b; f.ms = gasto; f.relogio = Date.now() - t0; porta.postMessage({ id: J.id, fim: f }); } catch (e) { porta.postMessage({ id: J.id, fim: { erro: String(e && e.message || e) } }); } }; roda();
  };
  return cria;
}
const _fonteCamara = () => 'const _E = NaN;\n' + Object.entries({ _VAR, _VK, _AK, _RK, _FK, LAU_T3S }).map(([k, v]) => 'const ' + k + ' = ' + JSON.stringify(v) + ';').join('\n') + '\n' + Object.entries({ _temVar, _logico, _linha, _baDe }).map(([k, f]) => (/^function/.test(f.toString()) ? f.toString() : 'const ' + k + ' = ' + f.toString() + ';')).join('\n') + '\n' + [_numKeys, _simbolos, _funcao, _enxuga, _duelo].map(f => f.toString()).join('\n') + '\n(' + __lauCamara.toString() + ')(self);';

export class LAUREA {
  constructor(op = {}) {
    this.versao = LAU_VERSAO; this._m = this._carregar(); this._ev = []; this._ui = null; this._prop = new Map(); this._comp = new Map(); this._pos = new Map(); this._reg = new Map();
    this._tick = 0; this._timer = null; this._relogioOn = false; this._salvoT = 0; this._botaoOk = false; this._custo = { propor: 0, n: 0, maxPropor: 0, relogio: 0, maxRelogio: 0 }; this._livreEm = 0; this._agora = null; this._semFreio = !!op.semFreio;
    this._ligado = { museu: false, hardy: false }; this._cam = { w: null, viagem: null, livre: Date.now() + 20000, n: 0, visitas: new WeakMap(), porque: 'abrindo', ocioso: 0, bat: null }; try { if (typeof navigator !== 'undefined' && navigator.getBattery) navigator.getBattery().then(b => { this._cam.bat = b; }).catch(() => {}); } catch (_) {}
    if (typeof window !== 'undefined') window.laurea = this;
    if (!op.semJanela) { try { this._botao(); } catch (_) {} }
    if (!op.semRelogio) this._relogio();
    try { window.addEventListener('pagehide', () => this._salvar()); } catch (_) {}
  }
  ativo() { return typeof window !== 'undefined' && window.laureaOff !== true; }
  _carregar() {
    let m = null; try { m = JSON.parse(_ls.get(LAU_LS) || 'null'); } catch (_) { m = null; }
    if (!m || m.v !== 1) m = { v: 1, sessoes: 0, criado: _hoje() };
    for (const [k, d] of Object.entries({ salas: {}, moldes: {}, arvore: [], teste: { aluna: [0, 0, 0], auto: [0, 0, 0], porSala: {} }, rotas: {}, remendos: {}, acaso: {}, falsas: 0, controles: 0, energia: 0, desligou: null, camara: { viagens: 0, testes: 0, ms: 0, teses: 0, vazias: 0, repetidas: 0, provadas: 0, formou: 0, controles: 0, falsas: 0, pago: 0, salas: {}, diario: [] } })) if (m[k] === undefined) m[k] = d;
    m.sessoes = (m.sessoes | 0) + 1; return m;
  }
  _salvar() { this._salvoT = Date.now(); return _ls.set(LAU_LS, JSON.stringify(this._m)); }
  _evento(tipo, msg) { this._ev.unshift({ quando: _hoje(), tipo, msg }); if (this._ev.length > 60) this._ev.length = 60; this._renderSeAberta(); }
  _museu() { const A = typeof window !== 'undefined' ? window.alexandria : null; return A && A._salas instanceof Map ? A : null; }
  _hardy() { const R = typeof window !== 'undefined' ? window.ramanujan : null; return R && typeof R.preverSala === 'function' ? R : null; }

  // ── quais salas entram ──
  _serve(S) { return !!(S && S.modo === 'classe' && S.dados && S.dados.n >= 60 && !S.controle && !S.induz && S.dados.iV.length >= 5 && S.dados.iF.length >= 5); }
  _falsa(S) { return !!(S.placebo || S.id === 'regra30'); }   // salas sem lei: servem de alarme. [1.0.1] uma sala ABERTA (zeta × GUE) não é alarme: é pergunta de verdade, e uma lei aprovada ali vale
  _humana(S) { return !!S.teoria && !(typeof window !== 'undefined' && window.protagorasReguaOff === true); }

  // ── a lei como função de uma linha [oA, oB, v, g, teoria, extras] ──
  _predicado(keys) {
    let k = (keys || []).filter(x => x !== '?'); if (k[0] === 'var_obs_v' && k[1] === 'rel_eq') k = k.slice(2); else if (k[k.length - 1] === 'var_obs_v' && k[k.length - 2] === 'rel_eq') k = k.slice(0, -2); else return null;
    return k.length && !k.includes('var_obs_v') ? k : null;
  }
  _lei(keys) {
    const id = keys.join('|'); if (this._comp.has(id)) return this._comp.get(id);
    let o = null; const p = this._predicado(keys);
    if (p) { try { const a = _enxuga(_arvore(p)); if (_logico(a)) { const f = _funcao(a); o = { a, f: r => f(_linha(r)) }; } } catch (_) { o = null; } }
    if (!o) { const H = this._hardy(); o = { a: null, f: r => (H ? H.preverSala(keys, r[0], r[1], r[5]) : null) }; }   // forma fora do comum: o próprio Hardy avalia
    if (this._comp.size >= 64) this._comp.delete(this._comp.keys().next().value); this._comp.set(id, o); return o;
  }
  _corte(S) { const m = /^oV = \(o([AB]) (<|≥) (-?[\d.]+)\)$/.exec((S.ref && S.ref.lei) || ''); if (!m) return null; const i = m[1] === 'A' ? 0 : 1, c = +m[3], lt = m[2] === '<'; return { lei: S.ref.lei, E: S.ref.E, f: r => (lt ? r[i] < c : r[i] >= c) }; }

  // ════════ 1. a régua que sobe ════════
  _estado(S) {
    let st = this._m.salas[S.id];
    if (!st) { st = this._m.salas[S.id] = { nivel: 0, sig: null, campea: null, formou: null, hist: [], futuro: null, vencidas: [] }; this._herdar(S, st); }
    if (st.sig !== S.sig) this._rever(S, st);
    return st;
  }
  // na primeira vez, o que o Hardy já tinha comprovado vale: a melhor lei dele naquela sala, conferida nos dados de hoje
  _herdar(S, st) {
    if (this._falsa(S) || this._humana(S)) return; const H = this._hardy(), J = H && H._m && H._m.juizos; if (!J) return; let best = null, n = 0;
    for (const r of Object.values(J)) if (r && r.tipo === 'SALA' && r.sala === S.id && r.status === 'SALA_COMPROVADA' && Array.isArray(r.keys) && r.keys.join('|') !== this._agora) { n++; const z = (r.acerto && r.acerto.H && r.acerto.H.ba) || 0; if (!best || z > best.z) best = { z, r }; }
    if (!best) return; const r = best.r;
    st.campea = { keys: r.keys, texto: r.texto, E: r.acerto.E.ba, H: r.acerto.H.ba, autor: r.autor, quando: r.criado || r.visto || null, herdada: true }; st.nivel = 1;
    this._evento('SALA', S.nome + ': já tinha ' + n + ' lei(s) comprovada(s). Campeã de partida: ' + r.texto);
  }
  // os dados mudaram: a campeã refaz a prova (2. o diploma tem validade)
  _rever(S, st) {
    const antes = st.sig; st.sig = S.sig; this._reg.delete(S.id); this._pos.delete(S.id); if (!st.campea) return;
    const C = st.campea, L = this._lei(C.keys), G = S.dados.guardados, d = _duelo(G, L.f, null); if (!d) return;
    C.hoje = d.ba; C.conferida = _hoje();
    if (this._humana(S)) return;
    if (!(d.ba >= 0.55 && d.z >= 2)) {
      st.vencidas.unshift({ texto: C.texto, H: C.H, hoje: d.ba, quando: _hoje() }); st.vencidas.length = Math.min(st.vencidas.length, 5); st.campea = null; st.nivel = 0; st.futuro = null;
      this._evento('VENCEU', '⏳ ' + S.nome + ': o diploma venceu. "' + C.texto + '" acertava ' + _pct(C.H) + ' quando foi provada e acerta ' + _pct(d.ba) + ' nos dados de hoje: era a lei de dados (ou de um segredo) que já mudaram'); return;
    }
    const c = this._corte(S), dc = c ? _contra(G, L.f, c.f) : null; if (!dc) return; C.corte = dc.regua; C.dif = dc.dif; C.z = dc.z; C.crit = _tCrit(dc.grupos);
    if (st.nivel >= 2 && dc.dif < 0) { st.nivel = 1; this._evento('CAIU', S.nome + ': com os dados novos, "' + C.texto + '" perde para o corte simples (' + _pct(dc.ba) + ' × ' + _pct(dc.regua) + '). A sala volta ao nível 1'); }
    else if (st.nivel === 1 && dc.dif >= LAU_FOLGA && dc.z >= _tCrit(dc.grupos)) { st.nivel = 2; st.formou = st.formou || _hoje(); this._formou(S, st, C, dc, null, antes === null ? 'conferência' : 'dados novos'); }
  }
  /** o que a lei nova tem de vencer nesta sala: { lei, f, E } ou null (nível 0: o acaso) */
  _regua(S, st) {
    const k = S.sig + ':' + st.nivel + ':' + (st.campea ? st.campea.texto : ''), m = this._reg.get(S.id); if (m && m.k === k) return m.r;
    let r = null;
    if (st.nivel >= 2 && st.campea) { const L = this._lei(st.campea.keys), d = _duelo(S.dados.vistos, L.f, null); r = { lei: st.campea.texto, f: L.f, E: d ? d.ba : null, campea: true }; }
    else { const c = this._corte(S); if (c) r = { lei: c.lei, f: c.f, E: c.E, campea: false }; }
    this._reg.set(S.id, { k, r }); return r;
  }
  /** chamado pelo Hardy depois de cada juízo de sala, antes de pagar. Pode trocar SALA_COMPROVADA por ABAIXO_DA_REGUA. */
  juizo(r, ch) {
    if (!this.ativo() || !r || r.tipo !== 'SALA' || !Array.isArray(r.keys) || !r.acerto) return; this._ligado.hardy = true;
    const A = this._museu(), S = A && A._salas.get(r.sala); if (!this._serve(S) || (ch && !String(ch).endsWith('@S' + S.sig))) return;
    const id = r.keys.join('|'); this._agora = id; let st; try { st = this._estado(S); } finally { this._agora = null; }   // a lei que está sendo julgada agora não conta como herança
    const R = this._regua(S, st), P = this._prop.get(S.id + '#' + id) || null, E = r.acerto.E && r.acerto.E.ba, H = r.acerto.H && r.acerto.H.ba; this._prop.delete(S.id + '#' + id);
    const humana = this._humana(S), reguaE = humana && r.teoria && r.teoria.E ? r.teoria.E.baTeoria : R ? R.E : 0.5;
    const nota = () => { if (P) this._anotar(S, P, Number.isFinite(E) && Number.isFinite(reguaE) && E >= reguaE + LAU_FOLGA, !!r.formou); };
    const nv = st.nivel; try { this._julgar(S, st, r, id, R, P, humana, H); } finally { nota(); if (P) st.trava = r.formou || st.nivel !== nv ? 0 : (st.trava | 0) + 1; if (P && P.rota === 'camara') this._camaraVeredito(S, st, r, P, st.nivel !== nv); }
  }
  _julgar(S, st, r, id, R, P, humana, H) {
    if (this._falsa(S)) { this._m.controles++; if (r.status === 'FALSA_DESCOBERTA' || r.status === 'SALA_COMPROVADA') { this._m.falsas++; this._evento('ALARME', '⚠ ' + S.nome + ': uma lei passou onde nada deveria passar: ' + r.texto); } return; }
    if (r.status !== 'SALA_COMPROVADA') return;
    const mesma = st.campea && st.campea.keys.join('|') === id;
    if (humana) {   // a regra humana já foi vencida pela conta do Hardy; daí em diante a campeã é a régua
      if (mesma) return; const T = r.teoria && r.teoria.H;
      if (st.nivel >= 2 && st.campea) { const d = _contra(S.dados.guardados, this._lei(r.keys).f, R.f); if (!this._vence(d, r)) return this._abaixo(r, d, R); this._subir(S, st, r, d, P); return; }
      st.nivel = 1; this._subir(S, st, r, { ba: H, regua: T ? T.baTeoria : null, dif: T ? T.dif : null, z: T ? T.z : null, grupos: r.acerto.H.grupos }, P); return;
    }
    if (typeof window !== 'undefined' && window.laureaSemRegua === true) return; if (mesma || !R) return;
    const d = _contra(S.dados.guardados, this._lei(r.keys).f, R.f);
    if (this._vence(d, r)) return this._subir(S, st, r, d, P);
    if (st.nivel === 0) { st.nivel = 1; st.campea = this._ficha(r, d, S); this._congelar(S, st); this._evento('COMPROVADA', '🎒 ' + S.nome + ': a primeira lei que vence o acaso é ' + r.texto + ' (' + _pct(H) + '). Daqui em diante a régua é ' + R.lei + ' (' + _pct(d ? d.regua : null) + ')'); return; }
    this._abaixo(r, d, R);
  }
  _vence(d, r) { const zg = r && r.barra && Number.isFinite(r.barra.zGlobal) ? r.barra.zGlobal : 0; return !!d && d.dif >= LAU_FOLGA && d.z >= Math.max(_tCrit(d.grupos), zg); }
  _abaixo(r, d, R) { r.statusAntesDaRegua = r.status; r.status = 'ABAIXO_DA_REGUA'; r.regua = { lei: R.lei, campea: !!R.campea, dif: d ? d.dif : null, z: d ? d.z : null, ba: d ? d.regua : null }; }
  /** a ficha da campeã; "corte" é sempre o corte simples da sala (ou a regra humana), mesmo quando a régua vencida foi a campeã anterior */
  _ficha(r, d, S) { const c = S && !this._humana(S) ? this._corte(S) : null, x = (c && _contra(S.dados.guardados, this._lei(r.keys).f, c.f)) || d; return { keys: r.keys, texto: r.texto, E: r.acerto.E.ba, H: r.acerto.H.ba, hoje: r.acerto.H.ba, corte: x ? x.regua : null, dif: x ? x.dif : null, z: x ? x.z : null, crit: x && x.grupos ? _tCrit(x.grupos) : null, autor: r.autor, quando: _hoje() }; }
  _subir(S, st, r, d, P) {
    const antiga = st.campea ? st.campea.texto : null; st.hist.unshift({ quando: _hoje(), texto: r.texto, H: r.acerto.H.ba, regua: d.regua, venceu: antiga && st.nivel >= 2 ? antiga : 'régua', autor: r.autor }); st.hist.length = Math.min(st.hist.length, 8);
    st.nivel = Math.max(2, st.nivel + 1); st.formou = st.formou || _hoje(); st.campea = this._ficha(r, d, S); r.formou = st.nivel; this._reg.delete(S.id);
    this._formou(S, st, st.campea, d, P, null); this._congelar(S, st);
  }

  // ════════ 4. moldes: nascer, escolher, encaixar, aprender ════════
  _amostraPos(S) {   // linhas dos VISTOS (até 400) só para saber o tamanho dos números da sala; a resposta (oV) não entra
    const m = this._pos.get(S.id); if (m && m.sig === S.sig) return m.L; const V = S.dados.vistos, n = Math.min(400, V.length), L = []; for (let i = 0; i < n; i++) L.push(_linha(V[Math.floor((i + 0.5) * V.length / n)]));
    L.cache = new Map(); this._pos.set(S.id, { sig: S.sig, L }); if (this._pos.size > 30) this._pos.delete(this._pos.keys().next().value); return L;
  }
  _ncol(S) { const r = S.dados.vistos[0]; return r && r.length > 5 && Array.isArray(r[5]) ? 2 + r[5].length : 2; }
  _formou(S, st, C, d, P, via) {
    let M = null, prof = null; const a = this._lei(C.keys).a;
    if (a) { const m = _abstrair(a, this._amostraPos(S)); if (m && _tam(m) <= 40) {
      const nome = _nome(m); M = this._m.moldes[nome]; if (!M) { M = this._m.moldes[nome] = { nome, arv: m, sala: S.id, quando: _hoje(), autor: C.autor, lei: C.texto, salas: {}, traducoes: {}, ensinou: 0 }; this._podar(); this._evento('MOLDE', '🧬 nasceu um molde em ' + S.nome + ': ' + (_molder(nome) || nome) + ' (da lei ' + C.texto + ')'); }
      M.traducoes[S.id] = { texto: C.texto, arv: m, H: C.H, regua: d ? d.regua : null };
      if (P && P.origem && P.origem !== S.id && P.molde) { const p = this._m.moldes[P.molde]; if (p) { p.ensinou = (p.ensinou | 0) + 1; prof = p; this._m.arvore.unshift({ quando: _hoje(), de: P.origem, para: S.id, molde: P.molde, espelho: !!P.espelho, lei: C.texto, leiDe: (p.traducoes[P.origem] || p.traducoes[p.sala] || {}).texto || p.lei, H: C.H, regua: d ? d.regua : null, autor: C.autor }); this._m.arvore.length = Math.min(this._m.arvore.length, 40); } }
    } }
    this._evento('FORMOU', '🎓 ' + S.nome + ': ' + C.texto + ' acerta ' + _pct(C.hoje || C.H) + ' e vence ' + (this._humana(S) ? 'a regra humana' : 'a régua') + ' (' + _pct(d ? d.regua : null) + ', ' + _pts(d ? d.dif : null) + ', z ' + (d ? d.z : '—') + ')' + (prof ? ' · aprendeu com o molde de ' + this._nomeSala(P.origem) + (P.espelho ? ', ao contrário' : '') : '') + (via ? ' · ' + via : ''));
    try { if (typeof window.addGlobalLog === 'function') window.addGlobalLog('EPIPHANY', '🎓 [L.Á.U.R.E.A.] ' + S.nome + ': ' + C.texto); } catch (_) {}
    if (!via) { this._dar(C.autor, C.keys, LAU_PREMIO_FORMOU, 'formar a sala ' + S.nome); if (prof) { const t = prof.traducoes[P.origem]; const Sp = this._m.salas[P.origem]; this._dar(prof.autor, Sp && Sp.campea ? Sp.campea.keys : null, LAU_ROYALTY, 'ensinar ' + S.nome + ' com a lei ' + ((t && t.texto) || prof.lei)); } }
    this._statsSujo(); this._salvar();
  }
  _nomeSala(id) { const A = this._museu(), S = A && A._salas.get(id); return S ? S.nome : String(id); }
  _podar() { const k = Object.values(this._m.moldes); if (k.length <= LAU_MOLDES_MAX) return; k.sort((a, b) => (a.ensinou | 0) - (b.ensinou | 0) || this._saldo(a) - this._saldo(b)); delete this._m.moldes[k[0].nome]; }
  _saldo(m) { let s = 0, n = 0; for (const x of Object.values(m.salas)) { s += x[0]; n += x[1]; } return (1 + s) / (2 + n); }
  /** energia: para quem fez (se vive) ou para uma viva que carrega a lei. Sem ninguém, não paga. */
  _dar(id, keys, v, porque) {
    if (window.laureaSemVida === true) return null; const W = window.world, T = W && W.allEntities; if (!T || typeof T.values !== 'function') return null;
    let e = typeof T.get === 'function' ? T.get(id) : null;
    if (!(e && e.health > 0) && keys) { const id2 = keys.join('|'); e = null; for (const x of T.values()) { if (!(x && x.health > 0)) continue; const F = []; if (x.currentHypothesis && Array.isArray(x.currentHypothesis.keys)) F.push(x.currentHypothesis.keys); const M = Array.isArray(x.symbolicMemory) ? x.symbolicMemory : []; for (let i = M.length - 1, k = 0; i >= 0 && k < 12; i--, k++) if (M[i] && Array.isArray(M[i].keys)) F.push(M[i].keys); if (F.some(k => k.join('|') === id2)) { e = x; break; } } }
    if (!(e && e.health > 0) || typeof e.energy !== 'number') return null;
    const antes = e.energy; e.energy = Math.min(Number.isFinite(e.maxEnergy) ? e.maxEnergy : Infinity, e.energy + v); this._m.energia += e.energy - antes; this._evento('PRÊMIO', '#' + e.id + ' +' + v + ' de energia por ' + porque); return e.id;
  }
  _transfere() { return window.laureaSemTransferencia !== true && !this._m.desligou; }
  braco(ent) { return !this._transfere() || _hn('lau' + (ent && ent.id)) % 3 === 0 ? 'auto' : 'aluna'; }
  // ── a INTUIÇÃO: que molde tentar numa sala. Cada visita anota quanto cada molde encaixou melhor que o corte simples, nas MESMAS linhas olhadas
  //    (m.salas[sala] = [passaram, propostas, visitas, soma do encaixe]). Salas com perfil parecido são PARENTES: o que serviu numa conta mais na outra.
  /** parentesco 0…1 entre duas salas: o quanto os moldes já tentados nas duas encaixaram do mesmo jeito. Sem 3 moldes em comum: 0,3 */
  parentesco(a, b) {
    const X = [], Y = []; for (const m of Object.values(this._m.moldes)) { const p = m.salas[a], q = m.salas[b]; if (p && q && p[2] >= 2 && q[2] >= 2) { X.push(p[3] / p[2]); Y.push(q[3] / q[2]); } } const n = X.length; if (n < 3) return 0.3;
    const mx = X.reduce((s, x) => s + x, 0) / n, my = Y.reduce((s, x) => s + x, 0) / n; let c = 0, u = 0, v = 0; for (let i = 0; i < n; i++) { c += (X[i] - mx) * (Y[i] - my); u += (X[i] - mx) ** 2; v += (Y[i] - my) ** 2; } return u > 0 && v > 0 ? Math.max(0.05, c / Math.sqrt(u * v)) : 0.3;
  }
  /** a porta da biblioteca: fechada para quem acabou de chegar, abre conforme a sala resiste. Sala fácil se resolve sozinha; a ajuda de fora é para quem travou */
  _porta(S) { const st = this._m.salas[S.id], f = (st && st.trava) | 0; return f / (f + LAU_TRAVA); }
  /** o que cada pergunta promete nesta sala: os moldes e a forma ao acaso, cada um com o encaixe esperado (mu) e a dúvida (sd) */
  _promessas(S, braco) {
    const par = new Map(), P = id => { if (!par.has(id)) par.set(id, this.parentesco(S.id, id)); return par.get(id); }, ac = this._m.acaso[S.id] || [0, 0], C = [{ m: null, mu: (-0.03 * 2 + ac[1]) / (2 + ac[0]), sd: 0.06 / Math.sqrt(2 + ac[0]) }];
    for (const m of Object.values(this._m.moldes)) {
      if (braco === 'auto' && !m.traducoes[S.id]) continue; const x = m.salas[S.id] || [0, 0, 0, 0]; let pr = -0.02, pw = 1;
      if (braco === 'aluna') { let a = pr, b = 1; for (const [id, y] of Object.entries(m.salas)) if (id !== S.id && y[2] && !this._alarme(id)) { const w = P(id) * Math.min(3, y[2]); a += w * y[3] / y[2]; b += w; } pr = a / b; pw = Math.min(3, b); }
      C.push({ m, mu: (pr * pw + x[3]) / (pw + x[2]) - LAU_CANSACO * (x[4] || 0), sd: 0.06 / Math.sqrt(pw + x[2]) });   // cada proposta que não formou cansa o molde aqui
    }
    return C;
  }
  _sorteia(C) { let b = null; for (const c of C) { const p = c.mu + c.sd * Math.sqrt(-2 * Math.log(Math.random() || 1e-9)) * Math.cos(2 * Math.PI * Math.random()); if (!b || p > b.p) b = { c, p }; } return b.c; }   // Thompson
  _alarme(id) { const A = this._museu(), S = A && A._salas.get(id); return !!S && this._falsa(S); }
  /** forma ao acaso, sem nenhum molde: 1 ou 2 pedaços com os termos da sala (o que o museu já fazia), com as posições ainda por achar */
  _acaso(S) {
    const F = S.formas ? S.formas() : { termos: [['var_obs_a'], ['var_obs_b']], rels: ['rel_lt', 'rel_gt'] }, rels = (F.rels || ['rel_lt', 'rel_gt']).map(k => _REL[k]).filter(Boolean);
    const T = () => { try { return _arvore(_pk(F.termos)); } catch (_) { return { y: 'v', v: Math.random() < 0.5 ? 0 : 1 }; } }, at = () => (F.pares && Math.random() < 0.5 ? { y: 'r', o: _pk(rels), l: T(), r: T() } : { y: 'r', o: _pk(rels), l: T(), r: { y: 'q', q: Math.random() } });
    return Math.random() < 0.5 ? at() : { y: Math.random() < 0.5 ? 'e' : 'ou', l: at(), r: at() };
  }
  // ── consertos: o JEITO de melhorar uma lei (o que mais passa de uma sala para outra) ──
  // 'outro lado' = a mesma quantidade, no sentido oposto · 'outra coisa' = o outro número da sala · 'uma conta' = soma, diferença, quadrados · 'um resto' = %, //
  _remendo(S, camp, tipo) {
    const dir = () => (Math.random() < 0.5 ? '<' : '>'), q = { y: 'q', q: Math.random() }, at = []; const acha = x => { if (!x) return; if (x.y === 'r') at.push(x); acha(x.l); acha(x.r); acha(x.a); }; acha(camp);
    if (tipo === 'outro lado') { const a = at.filter(x => (x.o === '<' || x.o === '>') && _temVar(x.l)); if (!a.length) return null; const b = _pk(a); return { y: 'r', o: b.o === '<' ? '>' : '<', l: _clone(b.l), r: q }; }
    if (tipo === 'outra coisa') { const u = new Set(at.filter(x => x.l.y === 'v').map(x => x.l.v)), n = this._ncol(S), v = []; for (let i = 0; i < n; i++) if (!u.has(i)) v.push(i); return { y: 'r', o: dir(), l: { y: 'v', v: v.length ? _pk(v) : Math.floor(Math.random() * n) }, r: q }; }
    const resto = tipo === 'um resto', tem = x => !!x && ((x.y === 'b' && (x.o === '%' || x.o === '//')) || tem(x.l) || tem(x.r) || tem(x.a)), F = S.formas ? S.formas() : {}; const T = [];
    for (const k of F.termos || []) { try { const t = _arvore(k); if (t.y !== 'v' && tem(t) === resto) T.push(t); } catch (_) {} }
    const X = { y: 'v', v: 0 }, Y = { y: 'v', v: 1 }; if (!T.length) T.push(resto ? { y: 'b', o: '%', l: _pk([X, Y]), r: { y: 'n', v: 2 + Math.floor(Math.random() * 8) } } : { y: 'b', o: _pk(['+', '-']), l: X, r: Y });
    const o = resto ? _pk(['<', '>', '=', '!=']) : dir(); return { y: 'r', o, l: _pk(T), r: q };
  }
  /** o que cada conserto promete NESTE degrau da sala: ganho sobre a campeã em linhas novas. De fora vem só um palpite (vale até 3 visitas). */
  _promessasRemendo(S, st, br) {
    const porta = this._porta(S), nv = ':' + Math.min(st.nivel, 3), C = []; for (const t of LAU_REMENDOS) {
      const E = this._m.remendos[t] || (this._m.remendos[t] = {}), x = E[S.id + nv] || [0, 0, 0, 0]; let a = -0.01, b = 1;
      if (br === 'aluna') for (const [k, y] of Object.entries(E)) if (y[2] && k.endsWith(nv) && k !== S.id + nv) { const w = 0.3 * porta * Math.min(3, y[2]); a += w * y[3] / y[2]; b += w; }
      const pw = Math.min(3, b); C.push({ t, mu: (a / b * pw + x[3]) / (pw + x[2]), sd: 0.05 / Math.sqrt(pw + x[2]) }); } return C;
  }
  _nota(f, L) { let a = 0, p = 0, b = 0, q = 0; for (const x of L) { const v = f(x.v); if (x.y) { p++; if (v === true) a++; } else { q++; if (v === false) b++; } } return p && q ? (a / p + b / q) / 2 : 0.5; }
  _olhou(ent, S) {   // as linhas que ESTA criatura olha (só vistos, metade verdadeiras, metade falsas), pela porta do museu
    const A = this._museu(); let L = []; const s = (this._tick = (this._tick + 1) | 0);
    if (A && typeof A.linhas === 'function') for (let k = 0; k * 48 < LAU_OLHAR; k++) L.push(...A.linhas(S.id, 48, 'lau' + (ent && ent.id) + ':' + s + ':' + k));
    return L.map(r => ({ v: Array.isArray(r.x) ? [r.oA, r.oB, ...r.x] : [r.oA, r.oB], y: r.oV === true }));
  }
  /** a proposta desta criatura para a sala dela: símbolos de "oV = ( … )" ou null (segue o jeito de sempre do museu) */
  propor(ent, S) {
    this._ligado.museu = true; if (!this.ativo() || window.laureaSemMoldes === true || !this._serve(S) || Math.random() >= LAU_P_PROPOR) return null;
    const t0 = typeof performance !== 'undefined' ? performance.now() : 0; if (!this._semFreio && t0 < this._livreEm) return null; let r = null; try { r = this._propor(ent, S); } catch (_) { r = null; }
    const ms = (typeof performance !== 'undefined' ? performance.now() : 0) - t0; this._custo.propor += ms; this._custo.n++; if (ms > this._custo.maxPropor) this._custo.maxPropor = ms; this._livreEm = t0 + ms * (1 + LAU_FREIO); return r;
  }
  /** duas tentativas: se nenhuma passar na conferência, cala e deixa a vez para o jeito de sempre do museu */
  _propor(ent, S) { return this._tentar(ent, S) || this._tentar(ent, S); }
  _tentar(ent, S) {
    const st = this._estado(S), L = this._olhou(ent, S), N = this._olhou(ent, S); if (L.length < 16 || N.length < 16) return null;   // L: as linhas onde ela experimenta · N: linhas novas, para conferir antes de falar
    const br = this.braco(ent), camp = st.campea ? this._lei(st.campea.keys).a : null, R = this._regua(S, st), rN = R ? this._nota(v => R.f(v), N) : 0.5; let c = null, rota = null;
    if (!camp || Math.random() < 0.5) { c = this._perguntaInteira(S, br, L, N); rota = 'pergunta'; if (camp && !(c && c.conf >= rN)) c = null; }   // não passou na conferência: conserta a campeã em vez de falar à toa
    if (!c && camp) { c = this._conserta(S, st, br, camp, L, N); rota = 'conserto'; }
    if (!c || (st.nivel >= 1 && c.conf < rN)) return null;
    const keys = ['var_obs_v', 'rel_eq', 'paren_l', ..._simbolos(c.a), 'paren_r']; if (keys.length > 90) return null;
    const P = { braco: br, rota: rota === 'pergunta' ? (c.molde ? 'molde' : 'acaso') : c.tipo ? 'conserto' : 'afinar', molde: c.molde || null, origem: c.og || null, espelho: !!c.esp, remendo: c.tipo || null, nivel: st.nivel };
    const id = S.id + '#' + keys.join('|'); if (!this._prop.has(id)) { if (this._prop.size >= 400) this._prop.delete(this._prop.keys().next().value); this._prop.set(id, P); } return keys;
  }
  _nf(a, L) { try { return this._nota(_funcao(a), L); } catch (_) { return 0; } }
  /** uma lei nova: 5 rodadas de 6 encaixes (em cada uma, um molde da biblioteca ou uma forma ao acaso, conforme o que promete) e uma 6ª que afina a melhor */
  _perguntaInteira(S, br, L, N) {
    const pos = this._amostraPos(S), ncol = this._ncol(S), cache = pos.cache, K = this._corte(S), kN = K ? this._nota(v => K.f(v), N) : 0.5, C = this._promessas(S, br), so = C.filter(c => !c.m || c.m.traducoes[S.id]), porta = this._porta(S), fin = [];   // sempre contra o corte simples: contra a campeã, o molde que a formou pareceria inútil na própria casa
    for (let k = 0; k < LAU_ENCAIXES / LAU_TENTA - 1; k++) {
      const e = this._sorteia(Math.random() < porta ? C : so), m = e.m, tr = m ? Object.entries(m.traducoes).filter(([id]) => br === 'aluna' || id === S.id) : null, rasc = m && m.rascunho ? m.rascunho[S.id] : null; let top = null;
      const poe = (a0, mais) => { if (!a0) return; const a = _enxuga(a0), n = this._nf(a, L) - 0.0005 * _tam(a); if (!top || n > top.n) top = Object.assign({ a, n, mu: e.mu }, mais); };
      for (let i = 0; i < LAU_TENTA; i++) {
        if (!m) { poe(_encaixar(this._acaso(S), pos, ncol, { mesmas: true, larga: 0, cache })); continue; }
        if (rasc && i < 3) { poe(_encaixar(rasc.arv, pos, ncol, { mesmas: true, larga: 0.07, cache }), { molde: m.nome, og: rasc.og, esp: rasc.esp }); continue; }   // parte de onde a anterior parou
        const [og, T] = tr.length ? _pk(tr) : [m.sala, { arv: m.arv }], esp = Math.random() < 0.5; poe(_encaixar(T.arv, pos, ncol, { espelho: esp, vira: Math.random() < 0.25, larga: 0.15, cache }), { molde: m.nome, og, esp });
      }
      if (!top) continue; top.conf = this._nf(top.a, N); const d = top.conf - kN, x = m ? m.salas[S.id] || (m.salas[S.id] = [0, 0, 0, 0, 0]) : this._m.acaso[S.id] || (this._m.acaso[S.id] = [0, 0]), p = m ? 2 : 0;
      x[p]++; x[p + 1] += d; if (x[p] > 60) { x[p] *= 0.7; x[p + 1] *= 0.7; } fin.push(top);
      if (m) { const g = m.rascunho || (m.rascunho = {}), o = g[S.id]; if (!o || d > o.v) { const arv = _abstrair(top.a, pos); if (arv) g[S.id] = { arv, v: +d.toFixed(4), og: top.og, esp: !!top.esp }; } else o.v *= 0.95; }   // o melhor encaixe fica de rascunho para a próxima criatura
    }
    if (!fin.length) return null; const nota = c => 0.5 * (c.n + c.conf) + 0.5 * c.mu, b = fin.sort((p, q) => nota(q) - nota(p))[0], mp = _abstrair(b.a, pos); let m = b, mn = b.n + b.conf;
    if (mp) for (let i = 0; i < LAU_TENTA; i++) { const a0 = _encaixar(mp, pos, ncol, { mesmas: true, larga: 0.06, cache }); if (!a0) continue; const a = _enxuga(a0), n = this._nf(a, L), conf = this._nf(a, N); if (n + conf > mn) { mn = n + conf; m = Object.assign({}, b, { a, n, conf }); } }
    return m;
  }
  /** aprender com o erro: a campeã mais um pedaço (3 tipos de conserto × 6 pedaços, com "e" e com "ou") ou, 1 vez em 5, a campeã com as posições afinadas */
  _conserta(S, st, br, camp, L, N) {
    const pos = this._amostraPos(S), ncol = this._ncol(S), cache = pos.cache, b1 = this._nf(camp, L), b2 = this._nf(camp, N), fin = [];
    if (Math.random() < 0.2) { const m = _abstrair(camp, pos); let t = null; if (m) for (let i = 0; i < LAU_ENCAIXES; i++) { const a0 = _encaixar(m, pos, ncol, { mesmas: true, larga: 0.08, cache }); if (!a0) continue; const a = _enxuga(a0), n = this._nf(a, L); if (!t || n > t.n) t = { a, n }; } if (t) { t.conf = this._nf(t.a, N); if (t.n + t.conf > b1 + b2) return t; } }
    const C = this._promessasRemendo(S, st, br), chave = S.id + ':' + Math.min(st.nivel, 3);
    for (let k = 0; k < 3; k++) { const e = this._sorteia(C); let t = null;
      for (let i = 0; i < LAU_TENTA; i++) { const r = this._remendo(S, camp, e.t), b = r && _encaixar(r, pos, ncol, { mesmas: true, larga: 0, cache }); if (!b) continue; for (const y of ['e', 'ou']) { const a = _enxuga({ y, l: camp, r: b }), n = this._nf(a, L) - 0.0005 * _tam(a); if (!t || n > t.n) t = { a, n, tipo: e.t, mu: e.mu }; } }
      if (!t) continue; t.conf = this._nf(t.a, N); const E = this._m.remendos[e.t], x = E[chave] || (E[chave] = [0, 0, 0, 0]); x[2]++; x[3] += t.conf - b2; if (x[2] > 40) { x[2] *= 0.7; x[3] *= 0.7; } fin.push(t); }
    if (!fin.length) return null; const nota = c => c.n + c.conf + c.mu, t = fin.sort((p, q) => nota(q) - nota(p))[0]; return t.n + t.conf > b1 + b2 ? t : null;
  }
  /** o que o juízo ensina: só com os VISTOS (os guardados dão diploma, não dão dica) */
  _anotar(S, P, bom, formou) {
    const R = this._m.rotas[P.rota] || (this._m.rotas[P.rota] = [0, 0]); R[1]++; if (bom) R[0]++;
    if (P.rota === 'camara') return;   // não entra na comparação aluna × autodidata
    if (P.molde && this._m.moldes[P.molde]) { const m = this._m.moldes[P.molde], x = m.salas[S.id] || (m.salas[S.id] = [0, 0, 0, 0, 0]); x[1]++; if (bom) x[0]++; x[4] = formou ? 0 : (x[4] || 0) + 1; }
    if (P.remendo && !this._falsa(S)) { const E = this._m.remendos[P.remendo] || (this._m.remendos[P.remendo] = {}), k = S.id + ':' + Math.min(P.nivel, 3), x = E[k] || (E[k] = [0, 0, 0, 0]); x[1]++; if (bom) x[0]++; }
    if (this._falsa(S) || P.rota === 'afinar' || P.nivel >= 2) return;   // o teste: só os caminhos em que os dois braços diferem, e só enquanto a sala não se formou
    const T = this._m.teste, B = T[P.braco]; if (!this._transfere()) return; B[1]++; if (bom) B[0]++;
    const Z = T.porSala[S.id] || (T.porSala[S.id] = { aluna: [0, 0], auto: [0, 0] }); Z[P.braco][1]++; if (bom) Z[P.braco][0]++;
    const t = this.teste(); if (t.pronto && t.aluna[1] + t.auto[1] >= 600 && t.z <= -3) { this._m.desligou = { quando: _hoje(), z: t.z, aluna: B.slice(), auto: T.auto.slice() }; this._evento('DESLIGOU', 'a transferência estava atrapalhando (z ' + t.z + '): todas voltam a estudar só na própria sala'); }
  }
  /** ALUNA × AUTODIDATA: a parte das propostas que passou do corte simples (ou da regra humana) nos vistos, em salas ainda não formadas. Sala por sala e depois somadas, para uma sala fácil não pesar só de um lado. */
  teste() {
    const T = this._m.teste, pS = T.porSala; let num = 0, v = 0, na = 0, nb = 0, sa = 0, sb = 0;
    for (const Z of Object.values(pS)) { const [a, n] = Z.aluna, [b, m] = Z.auto; na += n; nb += m; sa += a; sb += b; if (!n || !m) continue; const p = (a + b) / (n + m), w = n * m / (n + m); num += w * (a / n - b / m); v += w * p * (1 - p); }   // Cochran–Mantel–Haenszel
    const z = v > 0 ? +(num / Math.sqrt(v)).toFixed(2) : 0; return { aluna: [sa, na], auto: [sb, nb], z, pronto: na >= LAU_CTRL_MIN && nb >= LAU_CTRL_MIN, desligou: this._m.desligou };
  }
  /** chamado pelo Hardy antes de pagar: a sala só paga a quem carrega a campeã de hoje */
  naoPaga(r, ch) {
    if (!this.ativo() || window.laureaSemRegua === true || !r || r.tipo !== 'SALA' || !Array.isArray(r.keys)) return false; const st = this._m.salas[r.sala]; if (!st || !(st.nivel >= 1) || !st.campea) return false;
    return st.campea.keys.join('|') !== r.keys.join('|');
  }

  // ════════ 3. a prova do futuro ════════
  _congelar(S, st) {
    if (window.laureaSemFuturo === true || st.nivel < 2 || !st.campea) return; let d0 = -1; for (const P of [S.dados.vistos, S.dados.guardados]) for (const r of P) { const d = _dia(r[3]); if (d === null) return; if (d > d0) d0 = d; }
    const hoje = Math.floor(Date.now() / 86400000), hum = this._humana(S); d0 = Math.max(d0, hoje); if (!hum && !this._corte(S)) return;
    st.futuro = { lei: st.campea.texto, keys: st.campea.keys, corte: hum ? 'regra humana' : S.ref.lei, desde: d0, marcada: _hoje(), dias: 0, n: 0, veredito: null };
    this._evento('FUTURO', '🔭 ' + S.nome + ': a lei foi congelada. Vai ser julgada uma vez só, com ' + LAU_FUT_DIAS + ' dias que ainda não nasceram');
  }
  _provaFuturo(S, st) {
    const F = st.futuro; if (!F || window.laureaSemFuturo === true) return; const c = F.corte === 'regra humana' ? { f: r => r[4] === 1 } : this._corte({ ref: { lei: F.corte } }); if (!c) return;
    const corte = c.f, hoje = Math.floor(Date.now() / 86400000), N = [], dias = new Set();
    for (const P of [S.dados.vistos, S.dados.guardados]) for (const r of P) { const d = _dia(r[3]); if (d !== null && d > F.desde && d < hoje) { N.push(r); dias.add(d); } }   // só dias inteiros
    F.dias = dias.size; F.n = N.length; if (!N.length) return; const d = _duelo(N, this._lei(F.keys).f, corte, r => _dia(r[3])); if (!d) return; F.agora = { ba: d.ba, corte: d.regua, dif: d.dif, z: d.z };
    if (F.veredito || dias.size < LAU_FUT_DIAS || N.length < LAU_FUT_MIN) return;
    const ok = d.dif > 0 && d.z >= _t01(d.grupos); F.veredito = ok ? 'RESISTIU' : 'NÃO RESISTIU'; F.quando = _hoje(); F.final = { ba: d.ba, corte: d.regua, dif: d.dif, z: d.z, dias: dias.size, n: N.length };
    this._evento('FUTURO', (ok ? '🔭✅ ' : '🔭✗ ') + S.nome + ': "' + F.lei + '" em ' + dias.size + ' dias que não existiam quando ela foi provada: ' + _pct(d.ba) + ' contra ' + _pct(d.regua) + ' do corte simples (z ' + d.z + ') → ' + F.veredito);
    if (ok) this._dar(st.campea ? st.campea.autor : null, F.keys, LAU_PREMIO_FUTURO, 'uma lei que acertou o futuro'); this._salvar();
  }

  // ════════ 6. a sala do tempo ════════
  _camEstado(id) { const C = this._m.camara.salas; return C[id] || (C[id] = { n: 0, falhas: 0, volta: 0 }); }
  /** as linhas VISTAS em três partes por grupo (o mesmo grupo cai sempre na mesma parte): metade treino, um quarto simulado, um quarto saída. null = poucos grupos */
  _camPartes(S, R) {
    // sala com poucos dias de dados (bitcoin, pulso): cada dia vira pedaços. Isso só afrouxa a prova de DENTRO; a do Hardy continua por dia inteiro
    let chave = r => String(r[3]); const dias = new Map(); for (const r of S.dados.vistos) dias.set(chave(r), (dias.get(chave(r)) | 0) + 1); if (dias.size < 2 || S.dados.vistos.length < 120) return null;
    if (dias.size < 24) { const ped = Math.ceil(36 / dias.size), i = new Map(), K = new Map(); for (const r of S.dados.vistos) { const g = String(r[3]), k = i.get(g) | 0; i.set(g, k + 1); K.set(r, g + '/' + Math.floor(k * ped / dias.get(g))); } chave = r => K.get(r); }
    const G = [...new Set(S.dados.vistos.map(chave))].sort((a, b) => _hn('camara' + a) - _hn('camara' + b) || (a < b ? -1 : 1)); if (G.length < 12) return null;
    const q = Math.max(3, Math.round(G.length / 4)), onde = new Map(G.map((g, i) => [g, i < q ? 1 : i < 2 * q ? 2 : 0])), P = [[], [], []], hum = this._humana(S);
    for (const r of S.dados.vistos) { const v = hum && S.teoria ? r[4] === 1 : R ? R.f(r) === true : false, x = [r[0], r[1], r[2], chave(r), v ? 1 : 0]; if (r.length > 5 && Array.isArray(r[5])) x.push(r[5]); P[onde.get(x[3])].push(x); }
    return P.every(p => p.some(r => r[2] === 1) && p.some(r => r[2] !== 1)) ? { treino: P[0], simulado: P[1], saida: P[2] } : null;
  }
  /** as contas que a língua desta sala permite (as formas do museu, sorteadas 150 vezes) + cada número puro */
  _camTermos(S) {
    const M = new Map(), rels = new Set(['<', '>']); let pares = false; const poe = a => { if (_temVar(a) && !_logico(a) && M.size < 120) M.set(JSON.stringify(a), a); }; for (let i = 0; i < this._ncol(S); i++) poe({ y: 'v', v: i });
    for (let k = 0; k < 150; k++) { const F = S.formas ? S.formas() : {}; if (F.pares) pares = true; for (const o of F.rels || []) if (_REL[o]) rels.add(_REL[o]); for (const t of F.termos || []) { try { poe(_arvore(t)); } catch (_) {} } } return { termos: [...M.values()], rels: [...rels], pares };
  }
  _camTrabalho(S, st) { const R = this._humana(S) && st.nivel < 2 ? null : this._regua(S, st), P = this._camPartes(S, R); if (!P) return null; if (this._humana(S) && st.nivel >= 2 && R) for (const p of Object.values(P)) for (const r of p) r[4] = R.f(r) === true ? 1 : 0; return Object.assign({ dias: LAU_CAM_DIAS, encaixes: LAU_ENCAIXES }, this._camTermos(S), P); }
  /** qual sala: as que ainda não se formaram primeiro, a menos visitada antes; quem falhou descansa 10 min, 20, 40… até 5 h. 1 em 8: um alarme */
  _camSala(agora) {
    const A = this._museu(); if (!A) return null; const L = [...A._salas.values()].filter(S => this._serve(S)), C = this._m.camara; if ((C.viagens + 1) % LAU_CAM_CTRL === 0) { const F = L.filter(S => this._falsa(S)); if (F.length) return _pk(F); }
    const nv = S => (((this._m.salas[S.id] || {}).nivel | 0) >= 2 ? 1 : 0), X = L.filter(S => !this._falsa(S) && this._camEstado(S.id).volta <= agora); X.sort((a, b) => nv(a) - nv(b) || this._camEstado(a.id).n - this._camEstado(b.id).n || Math.random() - 0.5); return X[0] || null;
  }
  _camPreco(e) { return LAU_CAM_PRECO * Math.pow(2, this._cam.visitas.get(e) | 0); }
  _camDupla() {
    const W = window.world, T = W && W.allEntities; if (!T || typeof T.values !== 'function') return null; const L = []; for (const e of T.values()) if (e && e.health > 0 && e.id !== undefined && typeof e.energy === 'number' && (window.laureaSemVida === true || e.energy >= this._camPreco(e) + LAU_CAM_SOBRA)) L.push(e);
    if (L.length < 2) return null; L.sort((a, b) => (this._cam.visitas.get(a) | 0) - (this._cam.visitas.get(b) | 0) || Math.random() - 0.5); return [L[0], L[1]];
  }
  /** chamado pelo relógio. agoraMesmo = o botão da janela (pula a espera e o descanso da sala não muda) */
  _camara(agoraMesmo) {
    const K = this._cam, agora = Date.now(), nao = p => { K.porque = p; if (K.w && !K.viagem && agora - K.ocioso > 180000) this._camFecha(); return false; };
    if (K.viagem) { if (agora - K.viagem.sinal > 90000) { this._camFecha(); this._camFim({ erro: 'demorou demais' }); } return false; }
    if (!this.ativo() || window.laureaSemCamara === true) return nao('desligada'); if (K.falha) return nao('este aparelho não abriu a sala: ' + K.falha); if (!agoraMesmo && agora < K.livre) return nao('arejando entre uma dupla e outra');
    if (K.bat && !K.bat.charging && K.bat.level < 0.15) return nao('bateria abaixo de 15%: a porta só abre carregando'); const H = window.ramanujan; if (!H || !Array.isArray(H._fila) || !H._filaSet) return nao('esperando o Hardy');
    const S = this._camSala(agora); if (!S) return nao('todas as salas estão descansando'); const D = this._camDupla(); if (!D) return nao('nenhuma dupla com energia para entrar (precisa de ' + (LAU_CAM_PRECO + LAU_CAM_SOBRA) + ')');
    const st = this._estado(S), J = this._camTrabalho(S, st), X = this._camEstado(S.id); K.ocioso = agora; if (!J) { X.n++; X.volta = agora + 6 * 3600000; return nao(S.nome + ' tem poucos grupos de dados'); }
    J.id = ++K.n; try { this._camWorker().postMessage(J); } catch (e) { K.falha = String(e && e.message || e); this._camFecha(); return nao('este aparelho não abriu a sala: ' + K.falha); }
    let pago = 0; for (const e of D) { const p = this._camPreco(e); K.visitas.set(e, (K.visitas.get(e) | 0) + 1); if (window.laureaSemVida !== true) { e.energy -= p; pago += p; } } this._m.camara.pago += pago;
    K.viagem = { id: J.id, sala: S.id, nome: S.nome, sig: S.sig, nivel: st.nivel, dupla: D.map(e => e.id), dia: 0, sinal: agora }; K.porque = ''; this._evento('ENTROU', '⏳ #' + D[0].id + ' e #' + D[1].id + ' entraram na Sala do Tempo para estudar ' + S.nome + (pago ? ' (−' + pago + ' de energia)' : '')); return true;
  }
  _camWorker() {
    const K = this._cam; if (K.w) return K.w; const url = URL.createObjectURL(new Blob([_fonteCamara()], { type: 'text/javascript' })); K.w = new Worker(url); setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 5000);
    K.w.onmessage = ev => { const m = ev.data || {}, v = K.viagem; if (!v || m.id !== v.id) return; v.sinal = Date.now(); if (m.fim) this._camFim(m.fim); else { v.dia = m.dia | 0; this._renderSeAberta(); } }; K.w.onerror = e => { K.falha = (e && e.message) || 'erro'; this._camFecha(); if (K.viagem) this._camFim({ erro: K.falha }); }; return K.w;
  }
  _camFecha() { const K = this._cam; try { K.w && K.w.terminate(); } catch (_) {} K.w = null; }
  /** a dupla saiu: se trouxe tese nova, ela vai para a fila do Hardy como qualquer outra lei */
  _camFim(f) {
    const K = this._cam, v = K.viagem, C = this._m.camara; if (!v) return null; K.viagem = null; K.livre = Date.now() + LAU_CAM_PAUSA; K.ocioso = Date.now(); const A = this._museu(), S = A && A._salas.get(v.sala), X = this._camEstado(v.sala), quem = '#' + v.dupla[0] + ' e #' + v.dupla[1]; C.viagens++; X.n++; C.testes += f.testes | 0; C.ms += f.ms | 0;
    const descansa = () => { X.volta = Date.now() + LAU_CAM_REST * Math.pow(2, Math.min(5, X.falhas)); X.falhas++; }, diz = (t, x) => { C.diario.unshift(Object.assign({ quando: _hoje(), sala: v.nome, dupla: v.dupla, fim: t }, x || {})); C.diario.length = Math.min(C.diario.length, 12); this._evento('SAIU', '⏳ ' + quem + ' · ' + v.nome + ': ' + t); this._salvar(); };
    if (f.erro || !S || !this._serve(S)) { descansa(); diz('voltaram sem estudar: ' + (f.erro || 'a sala fechou')); return null; } const falsa = this._falsa(S); if (falsa) C.controles++;
    if (!f.passou) { C.vazias++; descansa(); diz('um ano de estudo e nenhuma lei melhor que a régua. Saíram caladas' + (f.saida ? ' (' + _pct(f.saida.ba) + ' contra ' + _pct(f.saida.regua) + ')' : '')); return null; }
    const keys = ['var_obs_v', 'rel_eq', 'paren_l', ..._simbolos(f.a), 'paren_r'], id = keys.join('|'), ch = id + '@S' + S.sig, H = window.ramanujan; if (H._m && H._m.juizos && H._m.juizos[ch] || H._filaSet.has(ch)) { C.repetidas++; descansa(); diz('chegaram a uma lei que o Hardy já tinha julgado'); return null; }
    const a = f.de === 1 ? 1 : 0; this._prop.set(S.id + '#' + id, { braco: 'auto', rota: 'camara', molde: null, origem: null, remendo: null, nivel: this._estado(S).nivel, autora: v.dupla[a], par: v.dupla[1 - a], fusao: f.de === 2 }); H._fila.unshift({ ch, keys, autor: v.dupla[a], sala: S.id }); H._filaSet.add(ch); C.teses++; descansa();
    diz((f.de === 2 ? 'fundiram as duas leis numa só' : '#' + v.dupla[a] + ' trouxe a tese') + ': ' + _pct(f.saida.ba) + ' contra ' + _pct(f.saida.regua) + ' na prova de saída. Agora é com o Hardy', { lei: id }); return keys;
  }
  /** o Hardy julgou a tese (nos guardados, que nunca entraram na sala) */
  _camaraVeredito(S, st, r, P, subiu) {
    const C = this._m.camara, X = this._camEstado(S.id), ok = r.status === 'SALA_COMPROVADA' || r.status === 'FALSA_DESCOBERTA', d = C.diario.find(x => x.lei === r.keys.join('|')); if (this._falsa(S)) { if (ok) C.falsas++; } else if (ok) { C.provadas++; if (r.formou) C.formou++; if (subiu) { X.falhas = 0; X.volta = Date.now() + LAU_CAM_REST; } }
    if (d) { d.lei = r.texto; d.veredito = r.formou ? 'FORMOU A SALA' : r.status; d.H = r.acerto.H ? r.acerto.H.ba : null; } this._evento('HARDY', '⏳ a tese da Sala do Tempo em ' + S.nome + ': ' + r.texto + ' → ' + (r.formou ? '🎓 FORMOU' : r.status) + ' (' + _pct(r.acerto.H ? r.acerto.H.ba : null) + ')');
    if (ok && !this._falsa(S)) { if (r.formou) this._dar(P.par, r.keys, LAU_CAM_PAR, 'treinar junto na Sala do Tempo'); const T = window.world && window.world.allEntities; if (T && typeof T.get === 'function' && window.laureaSemVida !== true) for (const q of [P.autora, P.par]) { const e = T.get(q); if (e && e.health > 0 && Array.isArray(e.symbolicMemory)) { let hd = null; try { hd = window.HYPER ? window.HYPER.compile(r.keys) : null; } catch (_) {} e.symbolicMemory.push({ id: 'mem_camara_' + q + '_' + C.viagens, intent: 'survive', consequence: 'sala_do_tempo', keys: [...r.keys], originalExpression: r.texto, outcome: 'success', confidence: 0.9, hd_vector: hd, source: 'sala_do_tempo', timestamp: window.frameCount || 0 }); } } } this._salvar();
  }
  _camStats() { const C = this._m.camara, K = this._cam, v = K.viagem; return { aberta: !!v, viagem: v ? { sala: v.nome, dupla: v.dupla, dia: v.dia } : null, porque: K.porque, viagens: C.viagens, anos: C.viagens, testes: C.testes, segPorAno: C.viagens ? +(C.ms / C.viagens / 1000).toFixed(1) : 0, teses: C.teses, vazias: C.vazias, repetidas: C.repetidas, provadas: C.provadas, formou: C.formou, controles: C.controles, falsas: C.falsas, pago: C.pago, diario: C.diario }; }
  _camFrase(c) { return c.viagens + ' viagem(ns) · ' + c.testes.toLocaleString('pt-BR') + ' leis experimentadas · 1 ano lá dentro = ' + String(c.segPorAno).replace('.', ',') + ' s de trabalho do processador · ' + c.teses + ' tese(s), ' + c.provadas + ' aprovada(s), ' + c.formou + ' formatura(s) · alarmes: ' + c.falsas + ' falsas em ' + c.controles; }

  // ── relógio: 5 s, aba visível, uma sala por vez ──
  _relogio() {
    if (this._relogioOn) return; this._relogioOn = true; let k = 0; const bate = () => { this._timer = setTimeout(bate, 5000); if (!this.ativo() || (typeof document !== 'undefined' && document.hidden)) return; const t0 = Date.now(); try { this._passo(k++); this._camara(); } catch (e) { this._evento('ERRO', String(e && e.message || e)); } const ms = Date.now() - t0; this._custo.relogio += ms; if (ms > this._custo.maxRelogio) this._custo.maxRelogio = ms; };
    this._timer = setTimeout(bate, 5000); if (this._timer && this._timer.unref) this._timer.unref();
  }
  _passo(k) {
    const A = this._museu(); if (!A) return; const L = [...A._salas.values()].filter(S => this._serve(S)); if (!L.length) return; const S = L[k % L.length], st = this._estado(S);
    if (st.futuro && st.futuro.sigVista !== S.sig) { st.futuro.sigVista = S.sig; this._provaFuturo(S, st); } else if (!st.futuro && st.nivel >= 2 && st.semData !== true) { this._congelar(S, st); if (!st.futuro) st.semData = true; }
    if (Date.now() - this._salvoT > 30000) this._salvar(); this._renderSeAberta();
  }

  // ════════ glass-box ════════
  _statsSujo() { try { if (window.alexandria) window.alexandria._statsCache = null; } catch (_) {} }
  /** uma linha por sala, para a tabela do museu */
  doSala(id) { const st = this._m.salas[id]; if (!st || !this.ativo()) return null; return { nivel: st.nivel, campea: st.campea ? st.campea.texto : null, hoje: st.campea ? st.campea.hoje : null, corte: st.campea ? st.campea.corte : null, z: st.campea ? st.campea.z : null, crit: st.campea ? st.campea.crit : null, futuro: st.futuro ? st.futuro.veredito || 'marcada' : null, vencida: st.vencidas[0] || null }; }
  _rotulo(S, st) { return this._falsa(S) ? 'alarme (nada deve passar)' : this._humana(S) ? (st.nivel >= 2 ? '🎓 venceu a regra humana' : 'regra humana de pé') : st.nivel >= 2 ? '🎓 formada' + (st.nivel > 2 ? ' (' + (st.nivel - 1) + '×)' : '') : st.nivel === 1 ? '🎒 comprovada' : 'estudando'; }
  getStats() {
    const A = this._museu(), salas = [];
    if (A) for (const S of A._salas.values()) { if (!this._serve(S)) continue; const st = this._m.salas[S.id] || { nivel: 0, campea: null, vencidas: [], futuro: null, hist: [] }, m = this._reg.get(S.id);
      salas.push({ id: S.id, nome: S.nome, nivel: st.nivel, rotulo: this._rotulo(S, st), regua: this._humana(S) && st.nivel < 2 ? (S.teoriaNome || 'regra humana') : st.nivel >= 2 && st.campea ? st.campea.texto : st.nivel === 1 ? (S.ref ? S.ref.lei : '—') : 'o acaso', reguaE: m && m.r ? m.r.E : null, campea: st.campea, futuro: st.futuro, vencidas: st.vencidas, hist: st.hist }); }
    const moldes = Object.values(this._m.moldes).map(m => ({ nome: m.nome, jeito: _molder(m.nome), nasceu: m.sala, lei: m.lei, autor: m.autor, ensinou: m.ensinou | 0, tentativas: Object.fromEntries(Object.entries(m.salas).map(([k, x]) => [k, x[0] + '/' + x[1]])), traducoes: Object.fromEntries(Object.entries(m.traducoes).map(([k, t]) => [k, t.texto])) })).sort((a, b) => b.ensinou - a.ensinou);
    return { modulo: 'LAUREA', versao: LAU_VERSAO, ativa: this.ativo(), ligado: this._ligado, sessoes: this._m.sessoes, salas, formadas: salas.filter(s => s.nivel >= 2).length, moldes, arvore: this._m.arvore.slice(0, 20), teste: this.teste(), rotas: this._m.rotas, camara: this._camStats(), alarmes: { falsas: this._m.falsas, tentativas: this._m.controles }, energia: Math.round(this._m.energia),
      custo: { propostas: this._custo.n, msPorProposta: this._custo.n ? +(this._custo.propor / this._custo.n).toFixed(2) : 0, maxProposta: +this._custo.maxPropor.toFixed(1), maxRelogio: this._custo.maxRelogio }, eventos: this._ev.slice(0, 15) };
  }
  _ninguem(s) { return s.moldes.length ? 'ninguém ainda: já há ' + s.moldes.length + ' molde(s), mas nenhuma sala se formou com um molde vindo de outra' : 'ninguém ainda: os moldes nascem quando a primeira sala se forma'; }
  /** por que a sala comprovada ainda não se formou */
  _falta(x) { const C = x.campea; if (x.nivel !== 1 || !C || !Number.isFinite(C.dif)) return ''; return C.dif < LAU_FOLGA ? 'falta vencer o corte simples' : 'está ' + _pts(C.dif).slice(1) + ' à frente do corte simples, mas a vantagem muda muito de um pedaço dos dados para outro e ainda cabe na sorte (força ' + String(C.z).replace('.', ',') + ', precisa de ' + String(C.crit).replace('.', ',') + ')'; }
  _fraseTeste(t) {
    const p = x => (x[1] ? _pct(x[0] / x[1]) + ' (' + x[0] + ' de ' + x[1] + ')' : 'nenhuma ainda');
    return 'alunas (usam o que outras salas ensinaram): ' + p(t.aluna) + ' · autodidatas: ' + p(t.auto) + (t.desligou ? ' · a transferência foi desligada em ' + t.desligou.quando + ' porque atrapalhava' : !t.pronto ? ' · ainda é cedo: o veredito sai com ' + LAU_CTRL_MIN + ' de cada lado' : t.z >= 2 ? ' · VEREDITO: o que aprendem numa sala ajuda em outra (z ' + t.z + ')' : t.z <= -2 ? ' · VEREDITO: atrapalha (z ' + t.z + ')' : ' · VEREDITO por enquanto: não dá para dizer que ajuda (z ' + t.z + ')');
  }
  relatorio() {
    const s = this.getStats(), L = ['# L.Á.U.R.E.A. ' + LAU_VERSAO + ' — a formatura das salas (' + _hoje() + ')', '', '- ligada ao museu: ' + (s.ligado.museu ? 'sim' : 'ainda não') + ' · ligada ao Hardy: ' + (s.ligado.hardy ? 'sim' : 'ainda não') + ' · sessões: ' + s.sessoes + ' · energia dada: ' + s.energia, '', '## Salas', '', '| sala | situação | campeã | acerto hoje | corte simples | futuro |', '|---|---|---|---|---|---|'];
    for (const x of s.salas) L.push('| ' + x.nome + ' | ' + x.rotulo + (this._falta(x) ? ': ' + this._falta(x) : '') + ' | ' + (x.campea ? '`' + x.campea.texto + '`' : '—') + ' | ' + _pct(x.campea ? x.campea.hoje : null) + ' | ' + _pct(x.campea ? x.campea.corte : null) + ' | ' + this._fraseFuturo(x.futuro) + ' |');
    const V = s.salas.filter(x => x.vencidas.length); if (V.length) { L.push('', '## Diplomas vencidos (os dados mudaram)', ''); for (const x of V) for (const v of x.vencidas) L.push('- ' + x.nome + ': `' + v.texto + '` ' + _pct(v.H) + ' na prova, ' + _pct(v.hoje) + ' em ' + v.quando); }
    L.push('', '## Quem ensinou quem', ''); if (!s.arvore.length) L.push('- ' + this._ninguem(s)); for (const a of s.arvore) L.push('- ' + this._nomeSala(a.de) + ' → ' + this._nomeSala(a.para) + (a.espelho ? ' (ao contrário)' : '') + ': `' + a.leiDe + '` virou `' + a.lei + '` (' + _pct(a.H) + ' contra ' + _pct(a.regua) + ') · ' + a.quando);
    L.push('', '## Moldes', ''); if (!s.moldes.length) L.push('- nenhum ainda: nascem quando uma sala se forma'); for (const m of s.moldes) L.push('- ' + (m.jeito ? m.jeito + ' — ' : '') + '`' + m.nome + '` · nasceu em ' + this._nomeSala(m.nasceu) + ' · ensinou ' + m.ensinou + ' · tentativas que passaram da régua: ' + (Object.entries(m.tentativas).filter(([, v]) => !v.endsWith('/0')).map(([k, v]) => k + ' ' + v).join(', ') || 'nenhuma'));
    const c = s.camara; L.push('', '## ⏳ A Sala do Tempo', '', '- ' + (c.viagem ? 'dentro agora: #' + c.viagem.dupla.join(' e #') + ', ' + c.viagem.sala + ', dia ' + c.viagem.dia + ' de ' + LAU_CAM_DIAS : 'vazia agora: ' + c.porque), '- ' + this._camFrase(c), '- energia paga para entrar: ' + Math.round(c.pago)); for (const d of c.diario) L.push('- ' + d.quando + ' · #' + d.dupla.join(' e #') + ' · ' + d.sala + ': ' + d.fim + (d.veredito ? ' → ' + d.veredito + ' (' + _pct(d.H) + ') `' + d.lei + '`' : ''));
    L.push('', '## O que se aprende numa sala ajuda em outra?', '', '- ' + this._fraseTeste(s.teste), '- caminhos (passaram da régua / propostas): ' + (Object.entries(s.rotas).map(([k, v]) => k + ' ' + v[0] + '/' + v[1]).join(' · ') || 'nenhum'), '- alarme (placebo e regra 30): ' + s.alarmes.falsas + ' falsas em ' + s.alarmes.tentativas, '- custo: ' + s.custo.propostas + ' propostas nesta sessão, ' + s.custo.msPorProposta + ' ms cada, maior ' + s.custo.maxProposta + ' ms; maior passo do relógio ' + s.custo.maxRelogio + ' ms', '', '## Eventos', '');
    for (const e of this._ev.slice(0, 25)) L.push('- ' + e.quando + ' [' + e.tipo + '] ' + e.msg); return L.join('\n');
  }
  _fraseFuturo(F) { return !F ? '—' : F.veredito ? F.veredito + ' (' + _pct(F.final.ba) + ' × ' + _pct(F.final.corte) + ', ' + F.final.dias + ' dias)' : 'marcada: ' + F.dias + ' de ' + LAU_FUT_DIAS + ' dias novos' + (F.agora ? ' (até aqui ' + _pct(F.agora.ba) + ' × ' + _pct(F.agora.corte) + ')' : ''); }

  // ════════ janela ════════
  _botao() {
    if (typeof document === 'undefined') return; let k = 0;
    const tenta = () => { if (document.getElementById('lauBotao')) return; const ref = document.getElementById('provBotao') || document.getElementById('milBotao') || document.getElementById('alxDiario'); if (!ref) { if (++k < 600) setTimeout(tenta, 2000); return; }
      const b = document.createElement('button'); b.id = 'lauBotao'; b.textContent = '🎓 Formatura'; b.style.cssText = 'font-size:0.8em;padding:4px 8px;margin-left:4px;'; b.onclick = () => this.abrir(); ref.insertAdjacentElement('afterend', b); this._botaoOk = true; };
    tenta();
  }
  abrir() {
    if (typeof document === 'undefined') return; let w = document.getElementById('lauJanela');
    if (!w) {
      w = document.createElement('div'); w.id = 'lauJanela'; w.style.cssText = 'position:fixed;inset:4% 3%;z-index:99999;background:#0b1512;color:#dff5ea;border:2px solid #63c79a;border-radius:8px;font-family:"Courier New",monospace;font-size:13px;line-height:1.45;display:flex;flex-direction:column;';
      w.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-bottom:1px solid #2f5a48;gap:6px;flex-wrap:wrap;"><b>🎓 L.Á.U.R.E.A. · a formatura das salas</b><span><button id="lauCopiar" style="padding:4px 8px;">Copiar relatório</button> <button id="lauFechar" style="padding:4px 8px;">Fechar</button></span></div><div id="lauCorpo" style="overflow-y:auto;padding:8px 10px;flex:1;"></div><textarea id="lauTexto" readonly style="display:none;height:30%;margin:6px;background:#0d1f19;color:#dff5ea;border:1px solid #2f5a48;font-size:12px;"></textarea>';
      document.body.appendChild(w); w.querySelector('#lauFechar').onclick = () => { w.style.display = 'none'; };
      w.querySelector('#lauCopiar').onclick = () => { const t = this.relatorio(), ta = w.querySelector('#lauTexto'); ta.value = t; ta.style.display = 'block'; try { navigator.clipboard && navigator.clipboard.writeText(t).catch(() => {}); } catch (_) {} };
    }
    w.style.display = 'flex'; this._render();
  }
  _renderSeAberta() { try { const w = typeof document !== 'undefined' && document.getElementById('lauJanela'); if (w && w.style.display !== 'none') this._render(); } catch (_) {} }
  _render() {
    const w = typeof document !== 'undefined' && document.getElementById('lauJanela'); if (!w) return; const s = this.getStats(), li = x => '<div style="margin:2px 0;">' + x + '</div>', tit = x => '<div style="margin:12px 0 4px;color:#8fe0b8;font-weight:bold;">' + x + '</div>';
    let h = '<div style="color:#a9c9ba;">Comprovada = vence a moeda. Formada = vence a melhor regra de um corte só. Depois disso, a régua é a própria campeã, e só ela paga.</div>';
    const c = s.camara; h += tit('⏳ A Sala do Tempo') + '<div style="border:1px solid #c9a94a;border-radius:6px;padding:6px 8px;background:#17160c;">' + (c.viagem ? li('<b>#' + _esc(c.viagem.dupla.join(' e #')) + '</b> lá dentro · ' + _esc(c.viagem.sala)) + li('dia <b>' + c.viagem.dia + '</b> de ' + LAU_CAM_DIAS) + '<div style="height:6px;background:#3a351c;border-radius:3px;"><div style="height:6px;border-radius:3px;background:#f0c04a;width:' + Math.round(100 * c.viagem.dia / LAU_CAM_DIAS) + '%;"></div></div>' : li('vazia agora: ' + _esc(c.porque)) + '<button id="lauEntrar" style="padding:5px 10px;margin:4px 0;">Chamar uma dupla agora</button>') + li('<span style="color:#a9c9ba;">' + _esc(this._camFrase(c)) + '</span>')
      + c.diario.slice(0, 4).map(d => li('#' + _esc(d.dupla.join(' e #')) + ' · <b>' + _esc(d.sala) + '</b>: ' + _esc(d.fim) + (d.veredito ? ' → <b>' + _esc(d.veredito) + '</b> (' + _pct(d.H) + ') ' + _esc(d.lei) : ''))).join('') + '</div>';
    h += tit('O que se aprende numa sala ajuda em outra?') + li(_esc(this._fraseTeste(s.teste)));
    h += tit('Quem ensinou quem') + (s.arvore.length ? s.arvore.slice(0, 8).map(a => '<div style="border-left:3px solid #63c79a;padding:2px 8px;margin:4px 0;">' + _esc(this._nomeSala(a.de)) + ' → <b>' + _esc(this._nomeSala(a.para)) + '</b>' + (a.espelho ? ' <span style="color:#f0c04a;">(ao contrário)</span>' : '') + '<br><span style="color:#a9c9ba;">' + _esc(a.leiDe) + '</span><br>' + _esc(a.lei) + ' · ' + _pct(a.H) + ' contra ' + _pct(a.regua) + '</div>').join('') : li(this._ninguem(s)));
    h += tit('Salas');
    for (const x of s.salas.sort((a, b) => b.nivel - a.nivel)) { h += '<div style="border:1px solid #2f5a48;border-radius:6px;padding:5px 8px;margin:5px 0;">' + li('<b>' + _esc(x.nome) + '</b> · ' + _esc(x.rotulo)) + li('<span style="color:#a9c9ba;">a régua de hoje: ' + _esc(x.campea && x.regua === x.campea.texto ? 'a própria campeã' : x.regua) + '</span>');
      if (x.campea) h += li('campeã: ' + _esc(x.campea.texto) + ' · ' + _pct(x.campea.hoje) + (Number.isFinite(x.campea.corte) ? ' (corte simples ' + _pct(x.campea.corte) + ')' : '') + (x.campea.autor !== null && x.campea.autor !== undefined ? ' · #' + _esc(x.campea.autor) : ''));
      if (this._falta(x)) h += li('<span style="color:#f0c04a;">' + _esc(this._falta(x)) + '</span>'); if (x.futuro) h += li('🔭 futuro: ' + _esc(this._fraseFuturo(x.futuro))); if (x.vencidas[0]) h += li('<span style="color:#e0b080;">⏳ diploma vencido: ' + _esc(x.vencidas[0].texto) + ' (' + _pct(x.vencidas[0].H) + ' na prova, ' + _pct(x.vencidas[0].hoje) + ' depois)</span>'); h += '</div>'; }
    h += tit('Moldes (a lei sem os números)') + (s.moldes.length ? s.moldes.map(m => li('🧬 <b>' + _esc(m.jeito || m.nome) + '</b> · nasceu em ' + _esc(this._nomeSala(m.nasceu)) + ' · ensinou ' + m.ensinou + ' sala(s)' + Object.entries(m.traducoes).map(([k, t]) => '<br><span style="color:#a9c9ba;">&nbsp;&nbsp;' + _esc(this._nomeSala(k)) + ': ' + _esc(t) + '</span>').join(''))).join('') : li('nenhum ainda'));
    h += '<div style="margin-top:10px;color:#a9c9ba;">alarme (placebo e regra 30): ' + s.alarmes.falsas + ' falsas em ' + s.alarmes.tentativas + ' · energia dada ' + s.energia + ' · ' + s.custo.propostas + ' propostas, ' + s.custo.msPorProposta + ' ms cada</div>';
    h += '<div style="margin-top:6px;color:#8aa89a;max-height:160px;overflow-y:auto;">' + this._ev.slice(0, 14).map(e => '<div>' + _esc(e.quando + ' [' + e.tipo + '] ' + e.msg) + '</div>').join('') + '</div>'; w.querySelector('#lauCorpo').innerHTML = h; const be = w.querySelector('#lauEntrar'); if (be) be.onclick = () => { this._camara(true); this._render(); };
  }
}
// o carregador do hub usa isClass: false: o módulo nasce ao ser importado
if (typeof window !== 'undefined' && !window.__laureaSemAuto && !(window.laurea instanceof LAUREA)) { try { new LAUREA(); } catch (e) { try { console.error('[LAUREA] não nasceu:', e); } catch (_) {} } }
