// ./js/modules/OMEGA/metamath.js
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  O NÚCLEO DE PROVAS — um verificador Metamath completo, em JavaScript, sem dependências (31/12/2026) · v1.3.0
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  ANALOGIA
//   Um fiscal de dominó. Cada peça é um axioma ou um teorema já aceito. Uma prova é uma fila de peças; o fiscal só olha
//   se cada peça encaixa na anterior, e não precisa entender nada de matemática para isso. Por isso dá para confiar nele:
//   ele é pequeno, e qualquer pessoa pode ler as regras dele inteiras.
//
//  O QUE ELE CHECA (a especificação do livro "Metamath", de Norman Megill e David A. Wheeler, 2ª ed., 2019, cap. 4)
//   · constantes, variáveis, escopos ${ $}, hipóteses $f e $e, axiomas $a, teoremas $p, restrições $d
//   · as hipóteses obrigatórias de cada asserção (as $e ativas e as $f das variáveis que aparecem), na ordem do arquivo
//   · provas normais e comprimidas (o formato "( rótulos ) LETRAS" da set.mm, com Z para guardar um passo)
//   · a substituição: cada passo é a asserção citada com as variáveis trocadas pelo que estava na pilha; as $e têm de
//     bater símbolo por símbolo; no fim sobra uma só linha, igual ao teorema
//   · as restrições $d: se a asserção citada exige x e y distintos, nenhuma variável do que entrou no lugar de x pode
//     aparecer no que entrou no lugar de y, e cada par tem de estar num $d ativo do teorema que está sendo provado
//   · regras de formação: rótulo único, símbolo declarado, toda variável de uma asserção com $f ativo, $c só fora de
//     escopos, $d só entre variáveis distintas
//  O QUE ELE NÃO FAZ: não lê $[ arquivo $] (a set.mm não usa) e não confere a gramática dos comentários.
//
//  USO
//   const b = new BaseMM(); b.ler(texto)            // lê a base; erro de formação lança exceção com o rótulo e o motivo
//   b.verificar(rotulo)                              // { ok, erro, passos, tamanho } · tamanho = passos distintos
//   b.verificarTudo()                                // { teoremas, ok, falhas: [[rótulo, erro]], incompletas }
//   b.checarProva(alvo, rotulos)                     // o JUIZ: confere uma prova nova (lista de rótulos) do teorema alvo
//   b.tamanhoComprimido(n, passos)                   // a régua dos mantenedores: letras da prova comprimida canônica
//
//  1.3.0 (01/01/2027, MILENIO-R8): o mesmo revisor mostrou que economizar uma letra não é contribuição (com35, conax1k). Vencer passa a exigir
//   MENOS LINHAS na página da prova, sem mais símbolos nelas, além de ser menor no arquivo. As linhas contadas aqui são as mesmas das
//   páginas HTML do metamath.exe em 2 686 dos 2 686 teoremas "|- …" da logica.mm. A régua da 1.2.0 continua em r.menorNoArquivo.
//  1.2.0 (31/12/2026, MILENIO-R5): um revisor da set.mm (pedido #5693) lembrou a regra deles, "Acceptable shorter proofs": a prova tem de
//   ser menor no arquivo E, na diferença pequena, valem primeiro os passos comprimidos (as letras depois do parêntese); empate, menos
//   rótulos diferentes. Trocar o nome de uma peça por outro mais curto não é vitória. b.medidaComprimida dá as três medidas.
//  1.1.0 (31/12/2026, MILENIO-R3): a vitória passa a usar a régua dos mantenedores da set.mm. A 1.0.0 contava os passos do
//   formato normal, com os passos que só escrevem fórmulas (wph, wi…). Medido com o metamath.exe oficial, 11 das 23 "vitórias"
//   ficavam iguais ou MAIORES na prova comprimida que a set.mm guarda. Agora vence quem tem a prova comprimida canônica
//   (a mesma conta do MINIMIZE_WITH do metamath.exe) estritamente menor, sem axioma nem definição a mais. A conta bate
//   letra por letra com o metamath.exe (veja RESULTADOS_PROVAS.md).
//   b.texto(rotulo)                                  // o enunciado em texto
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════

export const MM_VERSAO = '1.3.0';

export class BaseMM {
  constructor() {
    this.id = new Map(); this.nome = []; this.tipoSimb = [];   // símbolo → número; tipoSimb: 'c' ou 'v'
    this.rot = new Map(); this.st = [];                         // rótulo → índice em st
    this._fr = [{ v: [], f: [], e: [], d: [] }];                 // pilha de escopos durante a leitura
    this._fAtivo = new Map();                                    // variável → índice da $f ativa
    this._vAtiva = new Set(); this._cAtiva = new Set();
  }

  _simb(t) { let k = this.id.get(t); if (k === undefined) { k = this.nome.length; this.id.set(t, k); this.nome.push(t); this.tipoSimb.push(null); } return k; }

  ler(texto) { const it = this.lerPassos(texto, Infinity); while (!it.next().done); return this; }

  // a leitura em fatias: cede a vez a cada `cada` declarações (para o celular nunca travar)
  *lerPassos(texto, cada = 400) {
    // a especificação só aceita ASCII imprimível, espaço, tab, CR, LF e FF
    const ruim = /[^\x20-\x7e\t\r\n\f]/.exec(texto); if (ruim) throw new Error('caractere fora do ASCII na posição ' + ruim.index + ' (código ' + texto.charCodeAt(ruim.index) + ')');
    const re = /\S+/g; let m; const prox = () => { m = re.exec(texto); return m ? m[0] : null; };
    const ate = (fim, ctx) => { const L = []; for (;;) { const t = prox(); if (t === null) throw new Error('fim do arquivo dentro de ' + ctx); if (t === fim) return L; if (t === '$(') { this._pularComentario(prox, ctx); continue; } if (t[0] === '$' && t.length === 2) throw new Error('"' + t + '" dentro de ' + ctx); L.push(t); } };
    let ultRot = null, conta = 0;
    for (;;) {
      const t = prox(); if (t === null) break;
      if (++conta >= cada) { conta = 0; yield; }
      if (t === '$(') { this._ultimoComent = this._pularComentario(prox, 'comentário'); continue; }
      if (t === '${') { this._fr.push({ v: [], f: [], e: [], d: [] }); continue; }
      if (t === '$}') { if (this._fr.length < 2) throw new Error('$} sem ${'); this._fecharEscopo(); continue; }
      if (t === '$c') { if (this._fr.length > 1) throw new Error('$c dentro de um escopo'); for (const s of ate('$.', '$c')) { const k = this._simb(s); if (this.tipoSimb[k] !== null) throw new Error('símbolo declarado duas vezes: ' + s); if (this.rot.has(s)) throw new Error('símbolo igual a um rótulo: ' + s); this.tipoSimb[k] = 'c'; this._cAtiva.add(k); } continue; }
      if (t === '$v') { for (const s of ate('$.', '$v')) { const k = this._simb(s); if (this.tipoSimb[k] === 'c') throw new Error('variável já é constante: ' + s); if (this._vAtiva.has(k)) throw new Error('variável já ativa: ' + s); if (this.rot.has(s)) throw new Error('símbolo igual a um rótulo: ' + s); this.tipoSimb[k] = 'v'; this._vAtiva.add(k); this._fr[this._fr.length - 1].v.push(k); } continue; }
      if (t === '$d') { const L = ate('$.', '$d').map(s => { const k = this.id.get(s); if (k === undefined || !this._vAtiva.has(k)) throw new Error('$d com algo que não é variável ativa: ' + s); return k; }); if (new Set(L).size !== L.length) throw new Error('$d com variável repetida'); const fr = this._fr[this._fr.length - 1]; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) fr.d.push(L[i] < L[j] ? [L[i], L[j]] : [L[j], L[i]]); continue; }
      if (t[0] === '$') throw new Error('palavra-chave fora de lugar: ' + t + (ultRot ? ' (depois de ' + ultRot + ')' : ''));
      // um rótulo
      const rotulo = t; if (!/^[A-Za-z0-9._-]+$/.test(rotulo)) throw new Error('rótulo com caractere proibido: ' + rotulo);
      if (this.rot.has(rotulo)) throw new Error('rótulo repetido: ' + rotulo); if (this.id.has(rotulo)) throw new Error('rótulo igual a um símbolo: ' + rotulo);
      const kw = prox(); ultRot = rotulo;
      if (kw === '$f') { const L = ate('$.', rotulo); if (L.length !== 2) throw new Error(rotulo + ': $f precisa de 2 símbolos'); const c = this.id.get(L[0]), v = this.id.get(L[1]);
        if (c === undefined || !this._cAtiva.has(c)) throw new Error(rotulo + ': tipo não é constante'); if (v === undefined || !this._vAtiva.has(v)) throw new Error(rotulo + ': não é variável ativa');
        if (this._fAtivo.has(v)) throw new Error(rotulo + ': variável já tem $f ativo');
        const k = this._novo({ tipo: 'f', rot: rotulo, expr: Int32Array.of(c, v), fim: Infinity }); this._fAtivo.set(v, k); this._fr[this._fr.length - 1].f.push(k); continue; }
      if (kw === '$e') { const e = this._expr(ate('$.', rotulo), rotulo); const k = this._novo({ tipo: 'e', rot: rotulo, expr: e, fim: Infinity }); this._fr[this._fr.length - 1].e.push(k); continue; }
      if (kw === '$a' || kw === '$p') {
        let L, prova = null;
        if (kw === '$a') L = ate('$.', rotulo);
        else { L = []; for (;;) { const s = prox(); if (s === null) throw new Error('fim do arquivo em ' + rotulo); if (s === '$=') break; if (s === '$(') { this._pularComentario(prox, rotulo); continue; } if (s[0] === '$' && s.length === 2) throw new Error(rotulo + ': "' + s + '" antes de $='); L.push(s); } prova = ate('$.', rotulo + ' (prova)'); }
        const e = this._expr(L, rotulo); this._quadro(rotulo, e, kw === '$a' ? 'a' : 'p', prova); continue; }
      throw new Error(rotulo + ': esperava $f, $e, $a ou $p, veio ' + kw);
    }
    if (this._fr.length !== 1) throw new Error('arquivo terminou com escopo aberto');
  }

  // devolve só o que importa do comentário: se ele marca a asserção seguinte com "(New usage is discouraged.)"
  _pularComentario(prox, ctx) { let des = false, a = '', b = '', c = ''; for (;;) { const t = prox(); if (t === null) throw new Error('comentário sem fim (' + ctx + ')'); if (t === '$)') return des; if (t.includes('$(') || (t.includes('$)') && t !== '$)')) throw new Error('"$(" ou "$)" dentro de comentário (' + ctx + ')'); if (t === 'discouraged.)' && c === 'is' && b === 'usage' && a === '(New') des = true; a = b; b = c; c = t; } }

  _fecharEscopo() {
    const fr = this._fr.pop(), agora = this.st.length;
    for (const k of fr.f) { this.st[k].fim = agora; this._fAtivo.delete(this.st[k].expr[1]); }
    for (const k of fr.e) this.st[k].fim = agora;
    for (const v of fr.v) this._vAtiva.delete(v);
  }

  _novo(o) { o.n = this.st.length; this.st.push(o); this.rot.set(o.rot, o.n); return o.n; }

  _expr(L, rotulo) {
    if (!L.length) throw new Error(rotulo + ': expressão vazia');
    const e = new Int32Array(L.length);
    for (let i = 0; i < L.length; i++) { const k = this.id.get(L[i]);
      if (k === undefined) throw new Error(rotulo + ': símbolo não declarado: ' + L[i]);
      if (this.tipoSimb[k] === 'c') { if (!this._cAtiva.has(k)) throw new Error(rotulo + ': constante inativa ' + L[i]); }
      else { if (!this._vAtiva.has(k)) throw new Error(rotulo + ': variável inativa ' + L[i]); if (!this._fAtivo.has(k)) throw new Error(rotulo + ': variável sem $f ativo: ' + L[i]); }
      e[i] = k; }
    if (this.tipoSimb[e[0]] !== 'c') throw new Error(rotulo + ': o primeiro símbolo tem de ser constante');
    return e;
  }

  _quadro(rotulo, e, tipo, prova) {
    const vars = new Set(); const marca = x => { for (let i = 1; i < x.length; i++) if (this.tipoSimb[x[i]] === 'v') vars.add(x[i]); };
    marca(e); const es = []; for (const fr of this._fr) for (const k of fr.e) { es.push(k); marca(this.st[k].expr); }
    const hs = []; for (const v of vars) hs.push(this._fAtivo.get(v)); for (const k of es) hs.push(k); hs.sort((a, b) => a - b);
    const dTodos = []; for (const fr of this._fr) for (const p of fr.d) dTodos.push(p);
    const dObrig = dTodos.filter(([a, b]) => vars.has(a) && vars.has(b));
    const o = { tipo, rot: rotulo, expr: e, hyps: Int32Array.from(hs), dv: dObrig, desencorajado: this._ultimoComent === true || /(OLD|ALT)$/.test(rotulo) }; this._ultimoComent = false;
    if (tipo === 'p') { o.prova = prova; o.dvAtivos = dTodos; }
    this._novo(o);
  }

  texto(r) { const k = typeof r === 'number' ? r : this.rot.get(r); return Array.from(this.st[k].expr, s => this.nome[s]).join(' '); }

  _ativa(k, n) { const h = this.st[k]; return h.n < n && h.fim > n; }

  // a máquina de pilha: roda uma prova (lista de passos já decodificada) para o teorema de índice n
  // passos: números ≥ 0 = índice em st; −(j+1) = passo guardado j; 'Z' guarda o topo. Devolve { ok, erro, passos, tamanho }
  _rodar(n, passos, salvar, alvoExpr, dvAtivos) {
    const pilha = [], ids = [], guardados = [], guardIds = []; const nos = new Map(); let nPassos = 0;
    // [1.3.0] o que o leitor vê na página: as linhas "|- …" (peças e hipóteses), cada subprova contada uma vez, e os símbolos delas
    const lidas = new Set(), tt = this.id.get('|-'); let nSimb = 0; const le = () => { const e = pilha[pilha.length - 1], d = ids[ids.length - 1]; if (e[0] === tt && !lidas.has(d)) { lidas.add(d); nSimb += e.length; } };
    const dvSet = new Set(); const N = this.nome.length; for (const [a, b] of dvAtivos) dvSet.add(a * N + b);
    const erro = msg => ({ ok: false, erro: msg, passos: nPassos });
    for (let i = 0; i < passos.length; i++) {
      const p = passos[i];
      if (p === 'Z') { if (!pilha.length) return erro('Z com a pilha vazia'); guardados.push(pilha[pilha.length - 1]); guardIds.push(ids[ids.length - 1]); continue; }
      if (p < 0) { const j = -p - 1; if (j >= guardados.length) return erro('passo guardado inexistente'); pilha.push(guardados[j]); ids.push(guardIds[j]); continue; }
      nPassos++;
      const s = this.st[p];
      if (s.tipo === 'f' || s.tipo === 'e') {
        if (!this._ativa(p, n)) return erro('hipótese fora do escopo: ' + s.rot);
        pilha.push(s.expr); ids.push(this._no(nos, p, null)); le(); continue; }
      if (s.n >= n) return erro('cita asserção posterior: ' + s.rot);
      const k = s.hyps.length; if (pilha.length < k) return erro('pilha curta para ' + s.rot);
      const base = pilha.length - k; const sub = new Map();
      for (let j = 0; j < k; j++) { const h = this.st[s.hyps[j]]; if (h.tipo === 'f') { const x = pilha[base + j]; if (x[0] !== h.expr[0]) return erro(s.rot + ': tipo errado na hipótese ' + h.rot); sub.set(h.expr[1], x.subarray(1)); } }
      for (let j = 0; j < k; j++) { const h = this.st[s.hyps[j]]; if (h.tipo === 'e') { const y = this._subst(h.expr, sub); if (!igual(y, pilha[base + j])) return erro(s.rot + ': a hipótese ' + h.rot + ' não bate'); } }
      for (const [x, y] of s.dv) {
        const ex = sub.get(x), ey = sub.get(y);
        for (let a = 0; a < ex.length; a++) { const va = ex[a]; if (this.tipoSimb[va] !== 'v') continue;
          for (let b = 0; b < ey.length; b++) { const vb = ey[b]; if (this.tipoSimb[vb] !== 'v') continue;
            if (va === vb) return erro(s.rot + ': $d violado (' + this.nome[va] + ' nos dois lados)');
            const kk = va < vb ? va * N + vb : vb * N + va; if (!dvSet.has(kk)) return erro(s.rot + ': falta $d ' + this.nome[va] + ' ' + this.nome[vb]); } } }
      const filhos = ids.slice(base); pilha.length = base; ids.length = base;
      pilha.push(this._subst(s.expr, sub)); ids.push(this._no(nos, p, filhos)); le();
    }
    if (pilha.length !== 1) return erro('a pilha terminou com ' + pilha.length + ' linhas');
    if (!igual(pilha[0], alvoExpr)) return erro('a última linha não é o teorema');
    return { ok: true, erro: null, passos: nPassos, tamanho: nos.size, linhas: lidas.size, simbolos: nSimb };
  }

  _no(nos, p, filhos) { const k = p + (filhos ? ':' + filhos.join(',') : ''); let v = nos.get(k); if (v === undefined) { v = nos.size; nos.set(k, v); } return v; }

  _subst(e, sub) {
    let n = 0; for (let i = 0; i < e.length; i++) { const r = sub.get(e[i]); n += r === undefined ? 1 : r.length; }
    const o = new Int32Array(n); let j = 0;
    for (let i = 0; i < e.length; i++) { const r = sub.get(e[i]); if (r === undefined) o[j++] = e[i]; else { o.set(r, j); j += r.length; } }
    return o;
  }

  // decodifica a prova guardada de um $p (normal ou comprimida) em passos para _rodar
  _decodificar(s) {
    const P = s.prova;
    if (P[0] !== '(') {
      const out = []; for (const t of P) { if (t === '?') return { incompleta: true }; const k = this.rot.get(t); if (k === undefined) return { erro: 'rótulo desconhecido na prova: ' + t }; out.push(k); } return { passos: out };
    }
    const fecha = P.indexOf(')'); if (fecha < 0) return { erro: 'prova comprimida sem ")"' };
    const L = []; for (let i = 1; i < fecha; i++) { const k = this.rot.get(P[i]); if (k === undefined) return { erro: 'rótulo desconhecido na prova: ' + P[i] }; if (s.hyps.includes(k)) return { erro: 'hipótese obrigatória na lista da prova comprimida' }; L.push(k); }
    const m = s.hyps.length, out = []; let acc = 0, nGuard = 0; const letras = P.slice(fecha + 1).join('');
    for (let i = 0; i < letras.length; i++) {
      const c = letras.charCodeAt(i);
      if (c === 63) return { incompleta: true };                                   // '?'
      if (c === 90) { if (acc) return { erro: 'Z no meio de um número' }; out.push('Z'); nGuard++; continue; }
      if (c >= 85 && c <= 89) { acc = acc * 5 + (c - 84); continue; }              // U..Y
      if (c >= 65 && c <= 84) { const x = acc * 20 + (c - 64); acc = 0;           // A..T
        if (x <= m) out.push(s.hyps[x - 1]); else if (x <= m + L.length) out.push(L[x - m - 1]); else { const j = x - m - L.length - 1; out.push(-(j + 1)); }
        continue; }
      return { erro: 'letra inválida na prova comprimida: ' + letras[i] };
    }
    if (acc) return { erro: 'prova comprimida terminou no meio de um número' };
    return { passos: out };
  }

  verificar(r) {
    const n = typeof r === 'number' ? r : this.rot.get(r); const s = this.st[n];
    if (!s || s.tipo !== 'p') return { ok: false, erro: 'não é teorema: ' + r };
    const d = this._decodificar(s); if (d.incompleta) return { ok: false, incompleta: true, erro: 'prova incompleta (?)' }; if (d.erro) return { ok: false, erro: d.erro };
    return this._rodar(n, d.passos, true, s.expr, s.dvAtivos);
  }

  verificarTudo(cada) {
    let t = 0, ok = 0, inc = 0; const falhas = [];
    for (const s of this.st) { if (s.tipo !== 'p') continue; t++; const r = this.verificar(s.n); if (r.ok) ok++; else if (r.incompleta) inc++; else falhas.push([s.rot, r.erro]); if (cada) cada(s, r); }
    return { teoremas: t, ok, incompletas: inc, falhas };
  }

  // confere que um texto ("wff ..." ou "|- ...") é uma fórmula bem formada: a gramática acha a árvore, e a máquina de
  // pilha confere a árvore como prova de "tipo fórmula". Devolve { ok, erro, expr, rpn }
  checarFormula(texto, gram) {
    const toks = texto.trim().split(/\s+/), e = new Int32Array(toks.length);
    for (let i = 0; i < toks.length; i++) { const k = this.id.get(toks[i]); if (k === undefined) return { ok: false, erro: 'símbolo desconhecido: ' + toks[i] }; e[i] = k; }
    const g = gram || new GramaticaMM(this); let arv; try { arv = g.ler(e); } catch (x) { return { ok: false, erro: x.message }; }
    if (!arv) return { ok: false, erro: 'não é fórmula da gramática' };
    const alvo = e.slice(); if (this.nome[alvo[0]] === '|-') alvo[0] = this.id.get('wff');
    const passos = g.rpn(arv); const r = this._rodar(this.st.length, passos, false, alvo, []);
    return { ok: r.ok, erro: r.erro, expr: e, rpn: passos.map(k => this.st[k].rot) };
  }

  // os FUNDAMENTOS de uma asserção: os axiomas e definições ($a do tipo |-) de que ela depende, por todas as provas abaixo
  fundamentos(r) {
    const n = typeof r === 'number' ? r : this.rot.get(r); this._fund ??= new Map();
    const pilha = [n];
    while (pilha.length) {
      const k = pilha[pilha.length - 1]; if (this._fund.has(k)) { pilha.pop(); continue; }
      const s = this.st[k];
      if (s.tipo === 'a') { this._fund.set(k, this.nome[s.expr[0]] === '|-' ? new Set([s.rot]) : new Set()); pilha.pop(); continue; }
      if (s.tipo !== 'p') { this._fund.set(k, new Set()); pilha.pop(); continue; }
      const d = this._decodificar(s); const usados = d.passos ? [...new Set(d.passos.filter(x => typeof x === 'number' && x >= 0 && (this.st[x].tipo === 'a' || this.st[x].tipo === 'p')))] : [];
      const falta = usados.filter(x => !this._fund.has(x)); if (falta.length) { pilha.push(...falta); continue; }
      const S = new Set(); for (const x of usados) for (const a of this._fund.get(x)) S.add(a); this._fund.set(k, S); pilha.pop();
    }
    return this._fund.get(n);
  }
  fundamentosDe(rotulos) { const S = new Set(); for (const t of new Set(rotulos)) { const k = this.rot.get(t); if (k !== undefined && (this.st[k].tipo === 'a' || this.st[k].tipo === 'p')) for (const a of this.fundamentos(k)) S.add(a); } return S; }

  // O JUIZ: uma prova nova do teorema "alvo", escrita como lista de rótulos (formato normal, sem compressão).
  // Só pode citar o que vem ANTES do alvo e as hipóteses ativas dele. Devolve também o tamanho da prova humana guardada.
  checarProva(alvo, rotulos) {
    const n = typeof alvo === 'number' ? alvo : this.rot.get(alvo); const s = this.st[n];
    if (!s || s.tipo !== 'p') return { ok: false, erro: 'alvo não é teorema' };
    const passos = []; for (const t of rotulos) { const k = this.rot.get(t); if (k === undefined) return { ok: false, erro: 'rótulo desconhecido: ' + t }; passos.push(k); }
    const r = this._rodar(n, passos, false, s.expr, s.dvAtivos);
    const h = this.verificar(n); r.humano = h.ok ? h.tamanho : null; r.humanoPassos = h.ok ? this._arvoreHumana(n) : null;
    if (r.ok) { const hu = this.fundamentos(n), meu = this.fundamentosDe(rotulos); r.fundamentosAMais = [...meu].filter(a => !hu.has(a)); }
    // a régua dos mantenedores: letras da prova comprimida canônica, a nova e a humana medidas do mesmo jeito
    if (h.ok) { this._compHum ??= new Map(); if (!this._compHum.has(n)) this._compHum.set(n, this.medidaComprimida(n, this._decodificar(s).passos)); const H = this._compHum.get(n); r.humanaComprimida = H && H.total; r.humanaLetras = H && H.letras; r.humanaRotulos = H && H.rotulos; }
    if (r.ok) { const C = this.medidaComprimida(n, passos); r.comprimida = C && C.total; r.letras = C && C.letras; r.rotulos = C && C.rotulos; }
    // a régua da 1.0.0 (só informação): menor no formato normal e não maior contando os repetidos uma vez
    r.menorNoNormal = !!(r.ok && r.humanoPassos && r.passos < r.humanoPassos && r.tamanho <= r.humano);
    // vence o humano: prova certa, prova comprimida ESTRITAMENTE menor que a humana, sem axioma ou definição que a humana não usa
    r.menorNoArquivo = !!(r.ok && r.humanaComprimida && r.comprimida < r.humanaComprimida && (r.letras < r.humanaLetras || (r.letras === r.humanaLetras && r.rotulos < r.humanaRotulos)) && !r.fundamentosAMais.length);
    // [1.3.0] vence o humano, para quem lê (revisão do pedido #5693, 01/01/2027: "what mathematical contribution is a credit intended to acknowledge?"):
    // além de menor no arquivo, MENOS linhas na página da prova, sem gastar mais símbolos nelas (trocar uma peça geral por uma especializada não conta)
    r.humanaLinhas = h.ok ? h.linhas : null; r.humanaSimbolos = h.ok ? h.simbolos : null;
    r.venceHumano = !!(r.menorNoArquivo && r.linhas < r.humanaLinhas && r.simbolos <= r.humanaSimbolos);
    return r;
  }
}

// ─── A GRAMÁTICA: lê uma fórmula e devolve a árvore (a "prova de sintaxe") ───────────────────────────────────────────────
// Cada axioma de sintaxe ($a com tipo wff, class ou setvar) é uma regra. A árvore é a prova, em ordem RPN, de que
// "tipo fórmula" está bem formada; o núcleo confere essa prova como confere qualquer outra.
export class GramaticaMM {
  constructor(b, ate = Infinity) {
    this.b = b; this.tipos = new Set(); this.regras = new Map(); this.esq = new Map();
    for (const s of b.st) if (s.tipo === 'f') this.tipos.add(s.expr[0]);
    for (const s of b.st) {
      if (s.n >= ate || s.tipo !== 'a' || !this.tipos.has(s.expr[0])) continue;
      // a regra: o tipo, e os símbolos com cada variável trocada pelo tipo dela; "ordem" diz em que hipótese cai cada variável
      const corpo = [], vars = [];
      for (let i = 1; i < s.expr.length; i++) { const k = s.expr[i]; if (b.tipoSimb[k] === 'v') { const f = b.st[s.hyps.find(h => b.st[h].expr[1] === k)]; corpo.push({ nt: f.expr[0], v: k }); vars.push(k); } else corpo.push({ t: k }); }
      const ordem = Array.from(s.hyps, h => vars.indexOf(b.st[h].expr[1]));
      const r = { n: s.n, tipo: s.expr[0], corpo, ordem };
      const chave = corpo.length && corpo[0].t !== undefined ? s.expr[0] + ':' + corpo[0].t : s.expr[0] + ':*';
      if (!this.regras.has(chave)) this.regras.set(chave, []); this.regras.get(chave).push(r);
    }
  }
  // todas as leituras de e[i..] como o tipo nt: lista de [fim, árvore]
  _p(nt, e, i, memo, ate) {
    const ch = nt + '@' + i; let r = memo.get(ch); if (r) return r; r = []; memo.set(ch, r);
    if (i >= e.length) return r;
    const b = this.b, k = e[i];
    if (b.tipoSimb[k] === 'v') { const f = this._fDe(k, ate); if (f !== undefined && b.st[f].expr[0] === nt) r.push([i + 1, { h: f }]); }
    const cand = (this.regras.get(nt + ':' + k) || []).concat(this.regras.get(nt + ':*') || []);
    for (const regra of cand) {
      if (regra.n >= ate) continue;
      let estados = [[i, []]];
      for (const x of regra.corpo) {
        const prox = [];
        for (const [j, filhos] of estados) {
          if (x.t !== undefined) { if (j < e.length && e[j] === x.t) prox.push([j + 1, filhos]); }
          else for (const [j2, arv] of this._p(x.nt, e, j, memo, ate)) prox.push([j2, filhos.concat([arv])]);
        }
        estados = prox; if (!estados.length) break;
      }
      for (const [j, filhos] of estados) r.push([j, { r: regra.n, c: regra.ordem.map(o => filhos[o]) }]);
    }
    return r;
  }
  // a $f da variável v ativa na posição "ate" da base (Infinity = no fim, onde só as globais estão ativas)
  _fDe(v, ate) { if (!this._fv) { this._fv = new Map(); for (const s of this.b.st) if (s.tipo === 'f') { if (!this._fv.has(s.expr[1])) this._fv.set(s.expr[1], []); this._fv.get(s.expr[1]).push(s); } }
    const L = this._fv.get(v); if (!L) return undefined; for (const f of L) if (f.n < ate && (f.fim > ate || f.fim === Infinity)) return f.n; return undefined; }
  // a árvore de "tipo símbolos…" (o tipo |- é lido como wff); null se não houver leitura, erro se houver duas
  ler(expr, ate = Infinity) {
    const b = this.b; let tc = expr[0]; const corpo = expr.subarray ? expr.subarray(1) : expr.slice(1);
    if (b.nome[tc] === '|-') tc = b.id.get('wff');
    const L = this._p(tc, corpo, 0, new Map(), ate).filter(([j]) => j === corpo.length);
    if (!L.length) return null; if (L.length > 1) throw new Error('fórmula ambígua: ' + L.length + ' leituras');
    return L[0][1];
  }
  rpn(arv, out = []) { if (arv.h !== undefined) { out.push(arv.h); return out; } for (const c of arv.c) this.rpn(c, out); out.push(arv.r); return out; }
}

// o tamanho da prova humana escrita sem passos guardados (cada Z reaproveitado conta de novo), como no formato normal
BaseMM.prototype._arvoreHumana = function (n) {
  const s = this.st[n], d = this._decodificar(s); if (!d.passos) return null;
  const pilha = [], guard = [];
  for (const p of d.passos) {
    if (p === 'Z') { guard.push(pilha[pilha.length - 1]); continue; }
    if (p < 0) { pilha.push(guard[-p - 1]); continue; }
    const t = this.st[p]; if (t.tipo === 'f' || t.tipo === 'e') { pilha.push(1); continue; }
    let soma = 1; for (let j = 0; j < t.hyps.length; j++) soma += pilha.pop(); pilha.push(soma);
  }
  return pilha[0];
};

// A RÉGUA DOS MANTENEDORES: o tamanho, em letras, da prova comprimida canônica que o metamath.exe escreveria
// (nmbrSquishProof + compressProof do metamath-exe; é o número de "bytes" que o MINIMIZE_WITH compara).
// passos: como _decodificar devolve (números, 'Z', guardados negativos) ou uma lista normal de índices.
// 1) a árvore vira um DAG; 2) cada subárvore com filhos que já apareceu vira uma referência à 1ª vez (que ganha um Z);
// 3) os rótulos explícitos são ordenados por uso (mais usados ganham as letras curtas); 4) soma-se tudo.
BaseMM.prototype.tamanhoComprimido = function (n, passos) { const m = this.medidaComprimida(n, passos); return m && m.total; };
BaseMM.prototype.medidaComprimida = function (n, passos) {
  const s = this.st[n], nos = [], chave = new Map(), pilha = [], guard = [];
  for (const p of passos) {
    if (p === 'Z') { guard.push(pilha[pilha.length - 1]); continue; }
    if (p < 0) { pilha.push(guard[-p - 1]); continue; }
    const t = this.st[p], k = (t.tipo === 'f' || t.tipo === 'e') ? 0 : t.hyps.length;
    const filhos = k ? pilha.splice(pilha.length - k, k) : null;
    const ch = k ? p + ':' + filhos.join(',') : '' + p;
    let id = chave.get(ch); if (id === undefined) { id = nos.length; nos.push({ p, filhos }); chave.set(ch, id); }
    pilha.push(id);
  }
  if (pilha.length !== 1) return null;
  // emissão em pós-ordem; def: nó → passo da 1ª vez; ref: passos citados depois
  const saida = [], def = new Map(), citados = new Set(), P = [[pilha[0], 0]];
  while (P.length) {
    const top = P[P.length - 1], no = nos[top[0]];
    if (top[1] === 0) {
      if (no.filhos && def.has(top[0])) { const d = def.get(top[0]); saida.push(-1 - d); citados.add(d); P.pop(); continue; }
      if (no.filhos) { top[1] = 1; for (let i = no.filhos.length - 1; i >= 0; i--) P.push([no.filhos[i], 0]); continue; }
    }
    saida.push(no.p); if (no.filhos) def.set(top[0], saida.length - 1); P.pop();
  }
  const hyps = s.hyps, obrig = new Map(); for (let i = 0; i < hyps.length; i++) obrig.set(hyps[i], i);
  const ordem = [], usos = new Map();
  for (const x of saida) { if (x < 0) continue; if (!usos.has(x)) { usos.set(x, 0); if (!obrig.has(x)) ordem.push(x); } usos.set(x, usos.get(x) + 1); }
  const ehHip = x => { const t = this.st[x].tipo; return t === 'f' || t === 'e'; };
  const expl = ordem.filter(ehHip).concat(ordem.filter(x => !ehHip(x)));
  const pos = new Map(); expl.map((x, i) => [x, i]).sort((a, b) => usos.get(b[0]) - usos.get(a[0]) || a[1] - b[1]).forEach(([x], i) => pos.set(x, hyps.length + i));
  const locais = [...citados].sort((a, b) => a - b), posLocal = new Map(); locais.forEach((d, i) => posLocal.set(d, hyps.length + expl.length + i));
  const nCar = lab => { let c = 1, i = Math.floor(lab / 20); while (i) { c++; i = Math.floor((i - 1) / 5); } return c; };
  let letras = locais.length;   // um Z por passo citado
  for (const x of saida) letras += nCar(x < 0 ? posLocal.get(-1 - x) : (obrig.has(x) ? obrig.get(x) : pos.get(x)));
  let lista = 0; for (const x of expl) lista += this.st[x].rot.length; lista += Math.max(0, expl.length - 1);
  return { total: 2 + lista + 3 + letras, letras, rotulos: expl.length };   // "( " + rótulos + " ) " + letras
};

function igual(a, b) { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }
