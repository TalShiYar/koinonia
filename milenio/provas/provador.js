// ./js/modules/OMEGA/provador.js
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  O PROVADOR — como uma criatura tenta provar um teorema (31/12/2026) · v1.1.0
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  ANALOGIA
//   Um quebra-cabeça montado de trás para frente. A criatura olha a meta e procura, entre as peças já aceitas (axiomas e
//   teoremas anteriores), uma cuja ponta encaixe na meta. As hipóteses dessa peça viram metas novas, e ela repete até tudo
//   fechar. Quando uma peça deixa um buraco sem forma (a variável do meio no "syl", o antecedente do "ax-mp"), ela chuta
//   o recheio entre os pedaços que já vê na meta e nas hipóteses.
//   Os GENES da criatura são a ordem em que ela tenta as peças, quantos chutes ela arrisca e quão fundo ela desce.
//
//  O QUE ELE DEVOLVE: uma prova em formato normal (lista de rótulos), que o núcleo (metamath.js) confere do zero. O provador
//   não é de confiança e não precisa ser: se ele errar, o juiz recusa.
//
//  CUSTO: o trabalho é contado em "encaixes tentados"; provar() é um gerador que cede a vez a cada `fatia` encaixes, para o
//   celular rodar em fatias pequenas.
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════

export const PROVADOR_VERSAO = '1.1.0';

export class Provador {
  constructor(b, g) { this.b = b; this.g = g; this.wff = b.id.get('wff'); this.tt = b.id.get('|-'); this._pecas = null; this._ate = -1; }

  // as peças: toda asserção "|- …" antes de `ate`, com a conclusão e as hipóteses $e em árvore (variáveis viram {v: $f})
  preparar(ate) { const it = this.prepararPassos(ate, Infinity); while (!it.next().done); }
  *prepararPassos(ate, cada = 40) {
    if (this._pecas && this._ate >= ate) return;
    let conta = 0;
    const b = this.b, g = this.g, porRaiz = new Map(), soltas = [], todas = [];
    for (const s of b.st) {
      if (s.n >= ate) break;
      if ((s.tipo !== 'a' && s.tipo !== 'p') || s.expr[0] !== this.tt || s.desencorajado) continue;
      if (++conta >= cada) { conta = 0; yield; }   // "(New usage is discouraged.)", OLD e ALT não entram
      const fs = new Set(), es = [];
      for (const h of s.hyps) { if (b.st[h].tipo === 'f') fs.add(h); else es.push(h); }
      let conc, hip; try { conc = g.ler(s.expr, s.n); hip = es.map(h => g.ler(b.st[h].expr, s.n)); } catch (_) { continue; }
      if (!conc || hip.some(x => !x)) continue;
      const pv = t => t.h !== undefined ? (fs.has(t.h) ? { v: t.h } : t) : { r: t.r, c: t.c.map(pv) };
      const fDaVar = new Map(); for (const f of fs) fDaVar.set(b.st[f].expr[1], f);
      const P = { n: s.n, rot: s.rot, conc: pv(conc), hip: hip.map(pv), hyps: s.hyps, ehyps: es, fs, dv: s.dv.map(([x, y]) => [fDaVar.get(x), fDaVar.get(y)]) };
      const naConc = new Set(); varsDe(P.conc, naConc); P.soltas = [...fs].filter(f => !naConc.has(f) && P.hip.some(h => temVar(h, f)));
      todas.push(P);
      if (P.conc.v !== undefined) soltas.push(P); else { if (!porRaiz.has(P.conc.r)) porRaiz.set(P.conc.r, []); porRaiz.get(P.conc.r).push(P); }
    }
    this._pecas = { porRaiz, soltas, todas }; this._ate = ate;
  }

  // genes: { peso: Map(rótulo → número), chutes, fundo, orcamento, soltas (usa peças de conclusão solta?) }
  *provar(alvo, genes = {}, fatia = 2000) {
    const b = this.b, g = this.g, n = typeof alvo === 'number' ? alvo : b.rot.get(alvo), s = b.st[n];
    yield { encaixes: 0 };
    this.preparar(genes.ateBase ?? n);
    const meta0 = g.ler(s.expr, n); if (!meta0) return { ok: false, erro: 'alvo fora da gramática', encaixes: 0 };
    const hipAlvo = []; for (const h of s.hyps) if (b.st[h].tipo === 'e') hipAlvo.push({ rot: b.st[h].rot, n: h, arv: g.ler(b.st[h].expr, n) });
    const registro = genes.registro || null, proibidas = genes.proibidas || new Set(), peso = genes.peso || new Map(), CH = genes.chutes ?? 6, FUNDO = genes.fundo ?? 5, ORC = genes.orcamento ?? 20000, usaSoltas = genes.soltas !== false;
    const ordena = L => L.slice().sort((x, y) => (peso.get(y.rot) || 0) - (peso.get(x.rot) || 0) || x.ehyps.length - y.ehyps.length || y.n - x.n);
    // UMA ordenação por tentativa (todas as peças); a lista de cada forma de meta é um filtro dela, que mantém a ordem
    yield { encaixes: 0 };
    const ordemTodas = ordena(this._pecas.todas.filter(P => P.n < n && !proibidas.has(P.rot) && (usaSoltas || P.conc.v === undefined)));
    const cacheOrd = new Map();
    const cands = r => { let L = cacheOrd.get(r); if (!L) { L = ordemTodas.filter(P => P.conc.v !== undefined || P.conc.r === r); cacheOrd.set(r, L); } return L; };
    yield { encaixes: 0 };
    // o estoque de chutes: os pedaços (de tipo wff) da meta e das hipóteses do alvo, dos menores para os maiores
    const estoque = [], vistos = new Set(); const junta = t => { if (t.h === undefined) for (const c of t.c) junta(c); if (tipo(b, t) === this.wff) { const k = chave(t); if (!vistos.has(k)) { vistos.add(k); estoque.push(t); } } };
    junta(meta0); for (const h of hipAlvo) junta(h.arv); estoque.sort((x, y) => tam(x) - tam(y));
    const sv = b.id.get('setvar'), vistosSv = new Set(); const juntaSv = t => { if (t.h !== undefined) { if (b.st[t.h].expr[0] === sv && !vistosSv.has(t.h)) { vistosSv.add(t.h); estoque.push(t); } } else for (const c of t.c) juntaSv(c); };
    juntaSv(meta0); for (const h of hipAlvo) juntaSv(h.arv);
    for (const f of b.st) { if (f.n >= n) break; if (f.tipo === 'f' && f.expr[0] === sv && b._ativa(f.n, n) && !vistosSv.has(f.n)) { vistosSv.add(f.n); estoque.push({ h: f.n }); } }
    // as restrições $d do alvo, para podar já na busca o que o juiz recusaria
    const NN = b.nome.length, dvAlvo = new Set(); for (const [x, y] of s.dvAtivos) dvAlvo.add(x * NN + y);
    const varsArv = (t, S) => { if (t.h !== undefined) { if (b.tipoSimb[b.st[t.h].expr[1]] === 'v') S.add(b.st[t.h].expr[1]); } else for (const c of t.c) varsArv(c, S); return S; };
    const dvOk = (P, m) => { for (const [x, y] of P.dv) { const tx = m.get(x), ty = m.get(y); if (!tx || !ty) continue; const A = varsArv(tx, new Set()), B = varsArv(ty, new Set());
      for (const a of A) for (const c of B) { if (a === c) return false; if (!dvAlvo.has(a < c ? a * NN + c : c * NN + a)) return false; } } return true; };
    const provadas = new Map(), falhou = new Map(); let encaixes = 0, prox = fatia; const est = { encaixes: 0 };
    const self = this;
    function* busca(meta, fundo) {
      const k = chave(meta); const p = provadas.get(k); if (p) return p;
      if ((falhou.get(k) ?? -1) >= fundo) return null;
      for (const h of hipAlvo) if (chave(h.arv) === k) { const r = [h.n]; provadas.set(k, r); return r; }
      if (fundo <= 0) { falhou.set(k, fundo); return null; }
      for (const P of cands(meta.r)) {
        if (encaixes >= ORC) return null;
        encaixes++; if (encaixes >= prox) { prox += fatia; est.encaixes = encaixes; yield est; }
        const sub = new Map(); if (!unir(b, P.conc, meta, sub)) continue;
        if (registro) registro.set(P.rot, (registro.get(P.rot) || 0) + 1);   // tentativas da peça (o encaixe da ponta deu certo)
        if (P.ehyps.length && fundo <= 1) continue;
        // as variáveis soltas: cada uma recebe um chute do estoque (até CH chutes por variável)
        const soltas = P.soltas.filter(f => !sub.has(f)); const combos = [];
        if (!soltas.length) combos.push(sub);
        else { const rec = (i, m) => { if (combos.length >= CH * CH) return; if (i === soltas.length) { combos.push(m); return; } let c = 0; for (const t of estoque) { if (tipo(b, t) !== b.st[soltas[i]].expr[0]) continue; const m2 = new Map(m); m2.set(soltas[i], t); rec(i + 1, m2); if (++c >= CH) break; } }; rec(0, sub); }
        for (const m of combos) {
          if (P.dv.length && !dvOk(P, m)) continue;
          const provas = []; let ok = true;
          for (const h of P.hip) { const sm = aplicar(h, m); const r = yield* busca(sm, fundo - 1); if (!r) { ok = false; break; } provas.push(r); }
          if (!ok) continue;
          // a prova: para cada hipótese da peça, na ordem da base: a sintaxe do recheio ($f) ou a prova da submeta ($e)
          const out = []; let ie = 0, ruim = false;
          for (const h of P.hyps) { if (b.st[h].tipo === 'f') { const t = m.get(h); if (!t) { ruim = true; break; } g.rpn(t, out); } else for (const x of provas[ie++]) out.push(x); }
          if (ruim) continue;
          out.push(P.n); provadas.set(k, out); return out;
        }
      }
      falhou.set(k, Math.max(falhou.get(k) ?? -1, fundo)); return null;
    }
    let achou = null;
    for (let f = 1; f <= FUNDO && !achou && encaixes < ORC; f++) { falhou.clear(); achou = yield* busca(meta0, f); }
    if (!achou) return { ok: false, erro: encaixes >= ORC ? 'orçamento acabou' : 'não achou', encaixes };
    const rotulos = achou.map(k => b.st[k].rot); const j = b.checarProva(n, rotulos);
    return { ok: j.ok, erro: j.erro, prova: rotulos, tamanho: j.tamanho, humano: j.humano, encaixes };
  }

  // [1.1.0] a busca CURTA: a prova com menos linhas (peças; as hipóteses do alvo são de graça) e no máximo `teto` linhas.
  // Em vez de ir fundo, ela reparte as linhas que sobram entre as hipóteses de cada peça: primeiro tudo de 1 linha, depois de 2…
  // genes: { teto, chutes, orcamento, proibidas, ateBase }. Mesmo resultado de provar(): { ok, prova, encaixes, erro }
  *provarCurta(alvo, genes = {}, fatia = 30) {
    const b = this.b, g = this.g, n = typeof alvo === 'number' ? alvo : b.rot.get(alvo), s = b.st[n]; yield; this.preparar(genes.ateBase ?? n);
    const meta0 = g.ler(s.expr, n); if (!meta0) return { ok: false, erro: 'alvo fora da gramática', encaixes: 0 };
    const hips = []; for (const h of s.hyps) if (b.st[h].tipo === 'e') hips.push({ n: h, arv: g.ler(b.st[h].expr, n) });
    const TETO = genes.teto ?? 3, CH = genes.chutes ?? 8, ORC = genes.orcamento ?? 60000, proib = genes.proibidas || new Set();
    const pecas = this._pecas.todas.filter(P => P.n < n && !proib.has(P.rot)).sort((x, y) => x.ehyps.length - y.ehyps.length || y.n - x.n), cache = new Map(); yield;
    // o índice: só as peças cuja conclusão combina com a forma da meta em dois andares (a raiz e cada filho); a ordem é a mesma
    const rz = t => t.h !== undefined ? -1 - t.h : t.r, serve = (p, q) => p.v !== undefined || rz(p) === q;
    const cands = m => { const fs = m.h !== undefined ? [] : m.c.map(rz), r = rz(m), k = r + '|' + fs.join(','); let L = cache.get(k); if (!L) { L = pecas.filter(P => P.conc.v !== undefined || (rz(P.conc) === r && P.conc.c.every((x, i) => serve(x, fs[i])))); cache.set(k, L); } return L; };
    const estoque = [], vistos = new Set(), sv = b.id.get('setvar'); const junta = t => { if (t.h === undefined) for (const c of t.c) junta(c); const ti = tipo(b, t); if (ti === this.wff || (ti === sv && t.h !== undefined)) { const k = chave(t); if (!vistos.has(k)) { vistos.add(k); estoque.push(t); } } };
    junta(meta0); for (const h of hips) junta(h.arv); estoque.sort((x, y) => tam(x) - tam(y));
    const NN = b.nome.length, dvAlvo = new Set(); for (const [x, y] of s.dvAtivos) dvAlvo.add(x * NN + y);
    const vars = (t, S) => { if (t.h !== undefined) { if (b.tipoSimb[b.st[t.h].expr[1]] === 'v') S.add(b.st[t.h].expr[1]); } else for (const c of t.c) vars(c, S); return S; };
    const dvOk = (P, m) => { for (const [x, y] of P.dv) { const tx = m.get(x), ty = m.get(y); if (!tx || !ty) continue; const A = vars(tx, new Set()), B = vars(ty, new Set()); for (const a of A) for (const c of B) if (a === c || !dvAlvo.has(a < c ? a * NN + c : c * NN + a)) return false; } return true; };
    const sabe = new Map(), nao = new Map(); let enc = 0, trab = 0;
    function* menor(meta, cap) {   // a menor prova da meta com até `cap` linhas, ou null
      const k = chave(meta), v = sabe.get(k); if (v) return v.l <= cap ? v : null;
      for (const h of hips) if (chave(h.arv) === k) { const r = { l: 0, p: [h.n] }; sabe.set(k, r); return r; }
      for (let c = (nao.get(k) ?? 0) + 1; c <= cap; c++) {
        for (const P of cands(meta)) {
          if (P.hip.length && c === 1 && !hips.length) break;   // estão em ordem de hipóteses: daqui para a frente todas pedem mais de 1 linha
          if (enc >= ORC) return null; enc++; if (++trab >= fatia) { trab = 0; yield; }
          if (!P.hip.length && c > 1) continue;
          const sub = new Map(); if (!unir(b, P.conc, meta, sub)) continue;
          const soltas = P.soltas.filter(f => !sub.has(f)); let combos = [sub];
          for (const f of soltas) { const prox = []; for (const m of combos) { let q = 0; for (const t of estoque) { if (tipo(b, t) !== b.st[f].expr[0]) continue; const m2 = new Map(m); m2.set(f, t); prox.push(m2); if (++q >= CH) break; } if (prox.length >= CH * CH) break; } combos = prox; }
          for (const m of combos) {
            if (++trab >= fatia) { trab = 0; yield; }
            if (P.dv.length && !dvOk(P, m)) continue;
            let sobra = c - 1, ok = true; const ps = []; for (const h of P.hip) { const r = yield* menor(aplicar(h, m), sobra); if (!r) { ok = false; break; } sobra -= r.l; ps.push(r.p); }
            if (!ok) { if (enc >= ORC) return null; continue; }
            const out = []; let ie = 0, ruim = false; for (const h of P.hyps) { if (b.st[h].tipo === 'f') { const t = m.get(h); if (!t) { ruim = true; break; } g.rpn(t, out); } else for (const x of ps[ie++]) out.push(x); }
            if (ruim) continue; out.push(P.n); const r = { l: c - sobra, p: out }; sabe.set(k, r); return r;
          }
        }
        nao.set(k, c);
      }
      return null;
    }
    const r = yield* menor(meta0, TETO); if (!r) return { ok: false, erro: enc >= ORC ? 'orçamento acabou' : 'não existe com estes chutes', encaixes: enc };
    const rot = r.p.map(k => b.st[k].rot), j = b.checarProva(n, rot); return { ok: j.ok, erro: j.erro, prova: rot, tamanho: j.tamanho, humano: j.humano, encaixes: enc };
  }

  // roda o gerador até o fim (para a bancada)
  provarJa(alvo, genes) { const it = this.provar(alvo, genes, 1e12); for (;;) { const r = it.next(); if (r.done) return r.value; } }
}

function tipo(b, t) { return b.st[t.h !== undefined ? t.h : t.r].expr[0]; }
function chave(t) { if (t._k) return t._k; const k = t.h !== undefined ? 'h' + t.h : t.v !== undefined ? 'v' + t.v : t.c.length ? t.r + '(' + t.c.map(chave).join(',') + ')' : 'r' + t.r; t._k = k; return k; }
function tam(t) { if (t._t) return t._t; let n = 1; if (t.c) for (const c of t.c) n += tam(c); t._t = n; return n; }
function varsDe(t, S) { if (t.v !== undefined) S.add(t.v); else if (t.c) for (const c of t.c) varsDe(c, S); }
function temVar(t, f) { if (t.v !== undefined) return t.v === f; if (t.c) for (const c of t.c) if (temVar(c, f)) return true; return false; }
function unir(b, p, t, sub) {
  if (p.v !== undefined) { const j = sub.get(p.v); if (j) return chave(j) === chave(t); if (tipo(b, t) !== b.st[p.v].expr[0]) return false; sub.set(p.v, t); return true; }
  if (p.h !== undefined) return t.h === p.h;
  if (t.r !== p.r || t.h !== undefined) return false;
  for (let i = 0; i < p.c.length; i++) if (!unir(b, p.c[i], t.c[i], sub)) return false;
  return true;
}
function aplicar(p, sub) { if (p.v !== undefined) return sub.get(p.v); if (p.h !== undefined) return p; return { r: p.r, c: p.c.map(c => aplicar(c, sub)) }; }
