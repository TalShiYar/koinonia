// CONSEQUÊNCIA · a mente sente o que cada pensamento rendeu, e aprende com isso
//
//  O PROBLEMA   No hub, a mente decide a cada quadro se vai pensar uma ideia, testar, publicar, refutar, reler a memória ou ler a ideia de outra. O prêmio por
//               pensar (symbolicReward) é somado e nunca entregue: nenhuma linha o lê. As quatro redes da mente só treinam com experiências guardadas, e só o
//               sonho do Holodeck guarda alguma. Resultado: ela repete para sempre o jeito com que nasceu, dê certo ou não.
//  O QUE FAZ    Para cada criatura, uma tabela pequena: em cada situação da mente (sem ideia; ideia minha ou de outra; duvidosa, provável ou certa; já conferida ou
//               não) quanto rendeu fazer e quanto rendeu não fazer cada um dos 6 atos. A diferença empurra de leve o sinal da rede. A rede continua decidindo.
//  O QUE SENTE  Só o corpo dela, e só o que o próprio pensamento mexeu: energia e saúde antes e depois de cada ato. Comida e frio não entram na conta.
//               Duas exceções, para não virar truque: refutar uma ideia que ela nunca contou a ninguém só devolve o que custou pensá-la (1,5), e conferir de
//               novo o que ela já sabe (certeza de 95 % ou mais) não conta como ganho. O prêmio do hub continua igual; muda só o que ela sente.
//  HERANÇA      A filha nasce com metade do que a mãe aprendeu. Sem mãe viva, com metade da média guardada do povo.
//  COMPARAÇÃO   1 criatura em 4 vive sem isto, para medir se ajuda mesmo.
//  IMAGINA      (1.1.0; desde a 1.2.0 nasce DESLIGADA: "boa ideia é a que liga duas coisas" é gosto de quem escreveu este módulo, não delas. Ligar: window.imaginacaoOff = false)
//               Antes de gastar um teste, ela confere a ideia nas próprias lembranças: até 60 momentos que ela mesma sentiu.
//                 atenção: quando a frase fala de um sentido, o outro tende a ser um que mudou junto com ele na vida dela (o que o C.O.V.A.R. já faz nas variáveis de exame);
//                 mistura: a frase vale nas lembranças de verdade, mas deixa de valer quando os valores são embaralhados entre momentos? Então ela liga duas coisas do mundo;
//                 avesso:  a frase nunca acontece, mas aconteceria na mistura? Então ela guarda o "não": "nunca há menos vizinhas do que vizinhas com energia".
//               Ela tenta até 8 rascunhos (4 ms por quadro para o povo todo). Se nenhum liga nada, segue a frase que o hub já tinha dado, intacta. Quem julga continua sendo o teste do hub.
//               Frase de exame ou escrita por outro módulo (P.O.L.I.S., S.P.I.N.E., T.E.L.E.O.S., L.A.R.V.A.) passa sem ser tocada.
//  CORAGEM      (1.3.0) Medido na bancada: em 85 % dos quadros em que ela pensa, nada acontece na mente. O sinal da rede fica logo abaixo do limiar do hub, a rede não
//               treina, e a ideia fica parada na vaga. A coragem é um número só, somado igual aos 6 atos, sem preferir nenhum.
//               Cada vez que vai pensar (e a cada 100 quadros pensando), ela tira uma coragem entre 7 níveis, de contida a muito ousada. O que o corpo sente entra na memória do povo, quadro a quadro.
//               O sorteio segue essa memória: o que rendeu mais sai mais vezes, e o que foi pouco vivido ainda ganha chance (sorteio de Thompson). Ninguém diz qual é o certo:
//               se ousar não render, o povo fica contido. Metade delas tem; 1 em 4 só sente (como na 1.2.0); 1 em 4 vive sem nada.
//               Desligar só isto: window.coragemOff = true
//  NÃO MEXE     em prêmio, física, matemática, nem na resposta de nenhum teste.
//  DESLIGAR     tudo: window.consequenciaOff = true · apagar o que aprenderam: window.consequencia.apagar()
const VERSAO = '1.3.0', CHAVE = 'consequencia_v1', ATOS = [0, 1, 2, 3, 5, 6], NOME = ['generateHypothesis', 'testHypothesis', 'publishAssertion', 'publishRefutation', 'refineMemory', 'considerPublicAssertion'];
const DIZ = ['pensar uma ideia', 'testar', 'publicar', 'refutar', 'reler a memória', 'ler a ideia de outra'], SIT = 13, PASSO = 0.05, FUTURO = 0.9, FORCA = 0.15, TETO = 0.8, CURIOSA = 0.05, CUSTO = 1.5, SABIDA = 0.95, CEL = SIT * ATOS.length * 2, LEMBRA = 60, MINIMO = 40, AMOSTRA = 40, RASCUNHOS = 8, JUNTO = 0.45, GASTO = 4, LEIS = 12, NIVEIS = [-0.2, 0, 0.2, 0.4, 0.6, 0.8, 1], TRECHO = 100, MEMORIA = 3000;
const num = (x, d = 0) => (Number.isFinite(x) ? x : d), DE_OUTRA = s => s === 'internal_gen_mind_palace_build_on' || s === 'public_assertion', novoGrupo = () => ({ quadros: 0, novas: 0, copias: 0, semConferir: 0, refutou: 0, testes: 0, certas: 0, energia: 0, saude: 0, ligam: 0, olhados: 0, parados: 0 }), semTrechos = () => NIVEIS.map(() => ({ n: 0, m: 0, v: 0 }));

export class CONSEQUENCIA_Engine {
  constructor(S = window, op = {}) {
    this.S = S; this.op = op; this.mentes = new WeakMap(); this.grupos = [novoGrupo(), novoGrupo(), novoGrupo()]; this.povo = null; this.povoN = 0; this.trechos = semTrechos(); this.sessoes = 1; this.erro = null; this.vistas = 0; this.herdaram = 0; this._vestida = null; this._dentro = 0; this._relogio = null; this._mundo = null; this._mae = new Map(); this._btn = null; this._tela = null; this._corpo = null; this._css = null; this._visto = ''; this._apaga = false; this._ver = false; this._nAnc = 0; this._guardou = 0; this._corpo2 = null; this._nomes = null; this._lembra = new WeakMap(); this._pensa = null; this._q = -1; this._ms = 0; this.leis = []; this.I = { ideias: 0, rascunhos: 0, achou: 0, avesso: 0, virou: 0, deFora: 0, semTempo: 0, ms: 0 }; this._achada = null; this.refuga = num(op.refuga, CUSTO); this.sabida = num(op.sabida, SABIDA); this._carregar();
  }

  // ── a tabela de cada uma
  _controle(id) { let h = 2166136261; for (const c of 'consequencia' + id) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ((h ^ (h >>> 13)) >>> 0) % 4 === 0; }
  _corajosa(id) { let h = 2166136261; for (const c of 'coragem' + id) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ((h ^ (h >>> 13)) >>> 0) % 3 > 0; }   // 2 em 3 das que sentem
  mente(e) {
    let M = this.mentes.get(e); if (M) return M; const g = this._controle(e.id) ? 1 : 0, q = new Float32Array(CEL); let veio = 0; if (!g) { const mae = this._mae.get(e.parentId), de = mae && !mae.g ? mae.q : this.povo; if (de) { for (let i = 0; i < CEL; i++) q[i] = de[i] * 0.5; veio = de === this.povo ? 2 : 1; this.herdaram++; } }
    const k = !g && (this.op.todas === true || this._corajosa(e.id));
    M = { g, q, veio, n: 0, f: 0, s: -1, fez: new Uint8Array(6), r: 0, k, c: 1, bn: 0, br: 0, bf: -99, voltas: 0, h: null, mexeu: true }; this.mentes.set(e, M); this._mae.set(e.id, M); this.vistas++; return M;
  }
  situacao(m) { const h = m.currentHypothesis; if (!h || typeof h !== 'object') return 0; const c = num(m.hypothesisConfidence), f = c < 0.3 ? 0 : c < 0.8 ? 1 : 2, conferida = m._hipRef === h && num(m._hipN) > 0 ? 1 : 0; return 1 + f + 3 * (DE_OUTRA(m.currentHypothesisSource) ? 1 : 0) + 6 * conferida; }
  _fecha(M, s2) {   // o quadro anterior acabou: cada ato (feito ou não) recebe o que aquele quadro rendeu, mais o que a situação nova promete
    if (M.s < 0) return; let v = 0; for (let i = 0; i < 6; i++) { const p = (s2 * 6 + i) * 2; v += Math.max(M.q[p], M.q[p + 1]); } const alvo = Math.max(-60, Math.min(60, M.r)) + FUTURO * v / 6; for (let i = 0; i < 6; i++) { const p = (M.s * 6 + i) * 2 + M.fez[i]; M.q[p] += PASSO * (alvo - M.q[p]); } M.n++;
  }
  _sorteia() {   // Thompson: cada nível tira um palpite em volta do que já rendeu; quanto menos vivido, mais largo o palpite. Ganha o maior
    const r = this.op.sorteio || Math.random, T = this.trechos, N = T.reduce((s, t) => s + t.n, 0), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()), m0 = N ? T.reduce((s, t) => s + t.n * t.m, 0) / N : 0, v0 = N > 200 ? T.reduce((s, t) => s + t.n * t.v, 0) / N : 4;
    let melhor = 0, alto = -Infinity; T.forEach((t, i) => { const x = (t.n * t.m + 25 * m0) / (t.n + 25) + g() * Math.sqrt(4 * v0 / (t.n + 25)); if (x > alto) { alto = x; melhor = i; } }); return melhor;   // o 4: quadros seguidos se parecem, então valem menos que o número deles
  }
  _trecho(M, f) {   // o quadro anterior entra na conta do nível em que foi vivido; voltou a pensar, ou passou de 100 quadros: outro sorteio
    if (M.bn > 0) { const t = this.trechos[M.c], n = Math.min(MEMORIA, t.n + 1), d = M.br - t.m; t.m += d / n; t.v += (d * (M.br - t.m) - t.v) / n; t.n = n; } M.br = 0; if (f - M.bf > 10 || M.bn >= TRECHO) { M.c = this._sorteia(); M.bn = 0; M.voltas++; } M.bf = f; M.bn++;
  }
  pensa(e, saida) {   // chamado logo depois que a rede dela decidiu: devolve os sinais com o empurrão
    const M = this.mente(e), m = e.mindPalace, s = this.situacao(m), G = this.grupos[M.k ? 2 : M.g]; G.quadros++; G.olhados++; if (!M.mexeu && M.h === m.currentHypothesis) G.parados++; M.h = m.currentHypothesis; M.mexeu = false; if (M.g) return saida; const f = num(this.S.frameCount); if (f - M.f <= 10) this._fecha(M, s); M.f = f; M.s = s; M.r = 0; M.fez.fill(0); const o = saida.slice(), r = this.op.sorteio || Math.random;
    for (let i = 0; i < 6; i++) { const k = ATOS[i], p = (s * 6 + i) * 2; if (!Number.isFinite(o[k])) continue; o[k] = r() < CURIOSA ? r() * 2 - 1 : o[k] + Math.max(-TETO, Math.min(TETO, (M.q[p + 1] - M.q[p]) * FORCA)); }
    if (M.k && this.S.coragemOff === true) { M.br = 0; M.bn = 0; M.bf = -99; } else if (M.k) { this._trecho(M, f); const u = NIVEIS[M.c]; for (const k of ATOS) if (Number.isFinite(o[k])) o[k] += u; } return o;
  }
  sentiu(e, i, a, feito) {   // depois de cada ato: o que ele mexeu no corpo dela
    const M = this.mente(e), G = this.grupos[M.k ? 2 : M.g], de = num(e.energy) - a.en, ds = num(e.health) - a.sa; G.energia += de; G.saude += ds; if (!M.g) { const v = i === 3 && feito && !a.existia ? this.refuga : i === 1 && feito && feito.confirmed && a.certeza >= this.sabida ? 0 : de + 0.5 * ds; M.r += v; M.br += v; if (feito) M.fez[i] = 1; } if (!feito) return; M.mexeu = true;
    if (i === 1) { G.testes++; if (feito.confirmed) G.certas++; } else if (i === 3) G.refutou++; else if (i === 2) { if (a.existia) { if (a.outra) { G.copias++; if (!a.conferida) G.semConferir++; } } else { G.novas++; if (a.liga) { G.ligam++; this.leis.unshift(a.liga); this.leis.length = Math.min(LEIS, this.leis.length); } } }
  }

  // ── a escuta: o método de verdade roda igual. Se a escuta falhar, ele nem percebe
  vestir(e) {
    const P = e && e.mindPalace && Object.getPrototypeOf(e.mindPalace); if (!P || P === this._vestida || typeof P.think !== 'function') return; this._vestida = P; const E = this, ligada = () => E.S.consequenciaOff !== true;
    const dona = (m, x) => (x && x.mindPalace === m ? x : (E.S.world && E.S.world.allEntities && E.S.world.allEntities.get(m.entityId)) || null);
    const pensar = P.think; P.think = async function (...z) { const r = await pensar.apply(this, z); if (!ligada() || !Array.isArray(r)) return r; try { const q = dona(this, z[1]); return q && q.isInSymbolicMode !== false ? E.pensa(q, r) : r; } catch (x) { E.erro = String(x && x.message).slice(0, 120); return r; } };
    NOME.forEach((n, i) => { const o = P[n]; if (typeof o !== 'function') return; P[n] = function (...z) {
      if (E._dentro > 0 || !ligada()) return o.apply(this, z); let q = null, a = null; try { q = dona(this, z[0]); if (q) a = E._antes(q, i); } catch (_) { q = null; } let r; E._dentro++; if (i === 0) E._pensa = q && !E.mente(q).g ? q : null; try { r = o.apply(this, z); } finally { E._dentro--; E._pensa = null; }
      if (i === 0) { const h = r && this.currentHypothesis; if (E._achada && h && h.keys === E._achada) E.I.virou++; E._achada = null; }
      if (q) try { E.sentiu(q, i, a, r && (r === true || r.success || r.tested) ? r : null); } catch (x) { E.erro = String(x && x.message).slice(0, 120); } return r; }; });
  }
  _antes(e, i) {
    const a = { en: num(e.energy), sa: num(e.health), certeza: num(e.mindPalace.hypothesisConfidence), existia: false, outra: false, conferida: false }; if (i !== 2 && i !== 3) return a; const m = e.mindPalace, h = m.currentHypothesis, W = this.S.world; if (!h || !W || !(W.publicAssertions instanceof Map)) return a;
    a.outra = DE_OUTRA(m.currentHypothesisSource); a.conferida = m._hipRef === h && num(m._hipN) > 0; const x = W.publicAssertions, n = this.op.chaveDe ? this.op.chaveDe(h.keys) : typeof this.S.translateToMath === 'function' ? this.S.translateToMath(h.keys).hashCode() : null; a.existia = n !== null ? x.has(n) : a.outra; if (i === 2 && !a.existia && this.S.imaginacaoOff === false) { const F = this.imagina(e, h.keys); if (F && F.c === 'liga') a.liga = String(h.originalExpression || h.keys.join(' ')).slice(0, 120); } return a;
  }

  // ── a imaginação
  _guarda(e, ctx) {   // uma lembrança a cada 5 quadros, aproveitando o que o hub já calculou
    const f = num(this.S.frameCount); let L = this._lembra.get(e); if (!L) { L = { m: [], f: -99, par: null, pf: -1e9, cache: new Map() }; this._lembra.set(e, L); } if (f - L.f < 5 && f >= L.f) return; L.f = f;
    if (!this._nomes) { const D = this.S.fullSymbolDictionary; if (!D) return; this._nomes = new Map(); for (const k in D) if (k !== '?' && !/^(num_|op_|rel_|func_|const_|var_(lab|net|gate|obs|test)_)/.test(k) && typeof ctx[D[k]] === 'number') this._nomes.set(k, D[k]); this._ordem = [...this._nomes.values()]; }
    L.m.push(Float32Array.from(this._ordem, v => num(ctx[v]))); if (L.m.length > LEMBRA) L.m.shift();
  }
  _sao(keys) { const C = this.S.symbolCategories && this.S.symbolCategories.boolean_operator || []; return keys.some(k => k.startsWith('rel_') || k.startsWith('func_is_') || C.includes(k)); }
  imagina(e, keys, rapido) {   // 'liga' · 'banal' (vale também na mistura) · 'nunca' (nunca vale, mas valeria na mistura) · 'acaso' (às vezes vale) · null (não dá para saber)
    const L = this._lembra.get(e), f = num(this.S.frameCount); if (!L || L.m.length < MINIMO || !this._nomes || typeof e.sondaPura !== 'function') return null; const ch = keys.join('|'), g = L.cache.get(ch); if (g && f - g.f < 1500 && f >= g.f) return g;
    const vs = [...new Set(keys.map(k => this._nomes.get(k)).filter(Boolean))], ix = vs.map(v => this._ordem.indexOf(v)), sn = this._sao(keys), r = this.op.sorteio || Math.random, um = () => L.m[(r() * L.m.length) | 0], real = () => { const m = um(), z = {}; vs.forEach((v, i) => { z[v] = m[ix[i]]; }); return z; }, mistura = () => { const z = {}; vs.forEach((v, i) => { z[v] = um()[ix[i]]; }); return z; };
    const vale = x => (sn ? x === 1 : Math.abs(x) < 0.1), conta = Z => { const a = (Z || []).filter(x => x !== null); return a.length > 0.6 * AMOSTRA ? a.filter(vale).length / a.length : null; }; let o;
    if (vs.length < 2) o = { c: 'banal', f }; else {
      if (rapido) { const Y = e.sondaPura(keys, Array.from({ length: 8 }, real)); if (!Y || Y.some(x => x === null || vale(x) !== vale(Y[0]))) return { c: 'acaso' }; }
      const Z = e.sondaPura(keys, [...Array.from({ length: AMOSTRA }, real), ...Array.from({ length: AMOSTRA }, mistura)]), R = conta(Z && Z.slice(0, AMOSTRA)), S = conta(Z && Z.slice(AMOSTRA)); o = { c: R === null || S === null ? null : R >= 0.93 ? (S > R - 0.12 ? 'banal' : 'liga') : sn && R <= 0.05 && S >= R + 0.12 ? 'nunca' : 'acaso', f };
    } if (L.cache.size > 80) L.cache.delete(L.cache.keys().next().value); L.cache.set(ch, o); return o;
  }
  _juntos(L) {   // que sentidos mudaram juntos na vida dela
    const f = num(this.S.frameCount); if (L.par && f - L.pf < 150 && f >= L.pf) return L.par; L.pf = f; const n = L.m.length, K = [...this._nomes.keys()], Z = K.map((_, i) => { let m = 0; for (const x of L.m) m += x[i] / n; const d = L.m.map(x => x[i] - m), s = Math.sqrt(d.reduce((a, b) => a + b * b, 0)); return s > 1e-6 ? d.map(y => y / s) : null; }), P = new Map(), poe = (a, b) => { if (!P.has(a)) P.set(a, []); P.get(a).push(b); };
    for (let i = 0; i < K.length; i++) if (Z[i]) for (let j = i + 1; j < K.length; j++) if (Z[j]) { let c = 0; for (let q = 0; q < n; q++) c += Z[i][q] * Z[j][q]; if (Math.abs(c) >= JUNTO) { poe(K[i], K[j]); poe(K[j], K[i]); } } return L.par = P;
  }
  _atenta(L, k) {
    const r = this.op.sorteio || Math.random; if (!Array.isArray(k) || r() < 0.3) return k; const P = this._juntos(L), i = k.findIndex(x => P.has(x)); if (i < 0) return k; let j = k.findIndex((x, q) => q !== i && this._nomes.has(x)); if (j < 0) j = k.findIndex(x => /^num_/.test(x)); if (j < 0) return k; const A = P.get(k[i]), o = k.slice(); o[j] = A[(r() * A.length) | 0]; return o;
  }
  _deFora(k) {   // frase escrita por outro módulo do hub ou para um exame: ninguém mexe
    const C = this.S.CADERNO, G = this.S.polis && this.S.polis._gerados; return !!(C && C.nome) || k.some(x => /^var_(lab|net|gate)_|^var_test_n$/.test(x)) || !!(G && typeof G.has === 'function' && G.has(k.join('|')));
  }
  _jaELei(e, k) {   // o gerador do hub joga fora lei conhecida e frase letal; o rascunho faz igual
    const S = this.S, A = S.AegisSystem; if (A && typeof A.computeHash === 'function' && typeof A.hasLethal === 'function' && A.hasLethal(A.computeHash(k.filter(x => x !== 'paren_l' && x !== 'paren_r'), e.currentUniverse))) return true;
    if (!S.LEI || typeof S.LEI.chave !== 'function') return false; const c = S.LEI.chave(k, e), P = S.LEI.mapa || S.provenAssertions; return !!(P && P.has(c));
  }
  _rascunha(e, faz) {   // a primeira frase é do gerador do hub, chamado uma vez só; os rascunhos vêm da gramática dela, que não conta nada nem gasta cota de ninguém
    const C = this.S.CADERNO; if (C) C.nome = ''; const L = this._lembra.get(e), k0 = faz(); if (!L || L.m.length < MINIMO || !this._nomes || !Array.isArray(k0) || k0.length < 3 || typeof e.generateTypedSequence !== 'function') return k0;
    if (this._deFora(k0)) { this.I.deFora++; return k0; } const f = num(this.S.frameCount), t0 = performance.now(); if (f !== this._q) { this._q = f; this._ms = 0; } this.I.ideias++; let k = this._atenta(L, k0), certo = null;
    for (let i = 0, n = 0; i < 4 * RASCUNHOS && n < RASCUNHOS && !certo; i++) {
      if (this._ms + performance.now() - t0 > (this.op.gasto || GASTO)) { this.I.semTempo++; break; } if (i) { k = e.generateTypedSequence('BOOLEAN', 2, 4); if (!Array.isArray(k) || k.length < 3 || this._deFora(k)) continue; k = this._atenta(L, k); }
      if (new Set(k.filter(x => this._nomes.has(x))).size < 2) continue; n++;   // uma coisa só não liga nada: nem gasta conta
      let F = this.imagina(e, k, true), avesso = false; this.I.rascunhos++; if (F && F.c === 'nunca') { k = ['op_not', 'paren_l', ...k, 'paren_r']; F = this.imagina(e, k); avesso = true; }
      if (F && F.c === 'liga' && !this._jaELei(e, k)) { certo = k; this.I.achou++; if (avesso) this.I.avesso++; }
    }
    const d = performance.now() - t0; this._ms += d; this.I.ms += d; if (!certo) return k0; if (certo !== k0) { e.usedStrategyTemplateLastTick = false; e.templateUsedKey = null; } return this._achada = certo;
  }
  vestirCorpo(e) {
    const P = Object.getPrototypeOf(e); if (P === this._corpo2 || typeof P.buildEvaluationContext !== 'function' || typeof P.generateInternalExpressionAttempt !== 'function') return; this._corpo2 = P; const E = this, sente = P.buildEvaluationContext, gera = P.generateInternalExpressionAttempt, ligada = () => E.S.consequenciaOff !== true && E.S.imaginacaoOff === false, falhou = x => { E.erro = String(x && x.message).slice(0, 120); };
    P.buildEvaluationContext = function (...z) { const c = sente.apply(this, z); if (c && ligada()) try { E._guarda(this, c); } catch (x) { falhou(x); } return c; };
    P.generateInternalExpressionAttempt = function (...z) { if (E._pensa !== this || !ligada()) return gera.apply(this, z); E._pensa = null; let ult = null; try { return E._rascunha(this, () => (ult = gera.apply(this, z))); } catch (x) { falhou(x); return ult || gera.apply(this, z); } finally { E._pensa = this; } };
  }

  // ── memória entre sessões: a média do povo (156 números), as contas e as últimas leis
  _carregar() { if (this.op.semGuarda) return; try { const d = JSON.parse(localStorage.getItem(CHAVE)); if (!d || d.v !== 1) return; if (Array.isArray(d.q) && d.q.length === CEL && d.q.every(Number.isFinite)) { this.povo = Float32Array.from(d.q); this.povoN = num(d.n); } if (Array.isArray(d.leis)) this.leis = d.leis.filter(x => typeof x === 'string').slice(0, LEIS); if (d.c === 2 && Array.isArray(d.g) && d.g.length === 2) this.grupos = [...d.g, d.k].map(x => { const G = novoGrupo(); for (const k in G) G[k] = num(x && x[k]); return G; }); if (Array.isArray(d.t) && d.t.length === NIVEIS.length) this.trechos = d.t.map(x => ({ n: Math.max(0, Math.min(MEMORIA, num(x && x[0]))), m: num(x && x[1]), v: Math.max(0, num(x && x[2])) })); this.sessoes = num(d.s) + 1; } catch (_) { /* memória estragada: começa do zero */ } }
  _guardar(V) {
    const A = V.map(e => this.mentes.get(e)).filter(M => M && !M.g && M.n >= 200); if (A.length) { const q = new Float32Array(CEL); for (const M of A) for (let i = 0; i < CEL; i++) q[i] += M.q[i] / A.length; this.povo = q; this.povoN = A.length; }
    const conta = G => ({ ...G, energia: Math.round(G.energia), saude: Math.round(G.saude) });
    if (!this.op.semGuarda) try { localStorage.setItem(CHAVE, JSON.stringify({ v: 1, c: 2, leis: this.leis, s: this.sessoes, n: this.povoN, q: this.povo ? Array.from(this.povo, x => +x.toFixed(2)) : null, g: this.grupos.slice(0, 2).map(conta), k: conta(this.grupos[2]), t: this.trechos.map(t => [t.n, +t.m.toFixed(4), +t.v.toFixed(3)]) })); } catch (_) { /* sem espaço: segue só na memória */ }
  }
  apagar() { this.mentes = new WeakMap(); this._mae = new Map(); this.grupos = [novoGrupo(), novoGrupo(), novoGrupo()]; this.povo = null; this.povoN = 0; this.trechos = semTrechos(); this.sessoes = 1; this.leis = []; this._lembra = new WeakMap(); try { localStorage.removeItem(CHAVE); } catch (_) { /* nada guardado */ } }

  // ── o que dá para ler
  gosto() { const Q = this.povo, R = []; if (!Q) return R; const lado = ['ideia dela', 'ideia de outra'], c = ['duvidosa', 'provável', 'quase certa']; for (let s = 0; s < SIT; s++) for (let i = 0; i < 6; i++) { const p = (s * 6 + i) * 2, d = Q[p + 1] - Q[p]; if (Math.abs(d) < 0.5) continue; const t = s - 1; R.push({ d, ato: DIZ[i], quando: s ? lado[Math.floor(t / 3) % 2] + ', ' + c[t % 3] + ', ' + (t >= 6 ? 'já conferida' : 'sem conferir') : 'sem ideia nenhuma' }); } return R.sort((a, b) => Math.abs(b.d) - Math.abs(a.d)); }
  getStats() { const T = this.trechos; return { modulo: 'CONSEQUÊNCIA', versao: VERSAO, bigO: 'O(1)', desligada: this.S.consequenciaOff === true, coragemDesligada: this.S.coragemOff === true, sessoes: this.sessoes, vistas: this.vistas, grupos: ['sentem', 'naoSentem', 'coragem'].map((nome, i) => ({ nome, ...this.grupos[i] })), coragem: NIVEIS.map((nivel, i) => ({ nivel, quadros: T[i].n, rendeu: +T[i].m.toFixed(3) })), erro: this.erro }; }
  relatorio() {
    const L = ['CONSEQUÊNCIA ' + VERSAO + ' · sessão ' + this.sessoes + (this.erro ? ' · erro: ' + this.erro : ''), 'mentes vistas ' + this.vistas + ', nasceram sabendo ' + this.herdaram + ', na média do povo ' + this.povoN]; ['sentem', 'não sentem', 'com coragem'].forEach((n, k) => { const G = this.grupos[k], m = x => (G.quadros ? (1000 * x / G.quadros).toFixed(1) : '-'); L.push(n + ' (' + G.quadros + ' quadros pensando), a cada 1000: ideias novas ' + m(G.novas) + ' (ligam duas coisas ' + m(G.ligam) + ') · copiou ' + m(G.copias) + ' (sem conferir ' + m(G.semConferir) + ') · refutou ' + m(G.refutou) + ' · testes ' + m(G.testes) + ' (certos ' + (G.testes ? Math.round(100 * G.certas / G.testes) : '-') + '%) · energia ' + m(G.energia) + ' · saúde ' + m(G.saude) + ' · parada ' + (G.olhados ? Math.round(100 * G.parados / G.olhados) : '-') + '%'); });
    { const V = this._corajosas(); L.push('coragem' + (this.S.coragemOff === true ? ' (desligada)' : '') + ' (nível: rendeu por quadro × quadros vividos × quantas agora): ' + this.trechos.map((t, i) => NIVEIS[i] + ': ' + (t.n ? t.m.toFixed(2) : '-') + ' × ' + t.n + ' × ' + V.filter(c => c === i).length).join(' · ')); }
    for (const x of this.gosto().slice(0, 6)) L.push((x.d > 0 ? 'aprenderam a ' : 'aprenderam a não ') + x.ato + ' quando: ' + x.quando + ' (' + x.d.toFixed(1) + ')'); const I = this.I; L.push('imaginação' + (this.S.imaginacaoOff === false ? '' : ' (desligada)') + ': ' + I.ideias + ' ideias, ' + I.rascunhos + ' rascunhos, ' + I.achou + ' ligam (' + I.avesso + ' pelo avesso, ' + I.virou + ' viraram pergunta) · de outros módulos, intactas ' + I.deFora + ' · ' + (I.ideias ? (I.ms / I.ideias).toFixed(2) : '-') + ' ms por ideia · sem tempo ' + I.semTempo); for (const x of this.leis) L.push('lei: ' + x); return L.join('\n');
  }
  _corajosas() { const W = this.S.world; return W && W.allEntities instanceof Map ? [...W.allEntities.values()].map(e => this.mentes.get(e)).filter(M => M && M.k).map(M => M.c) : []; }
  // ── a janela
  _el(t, c, ...f) { const e = document.createElement(t); if (c) e.className = c; for (const x of f) if (x !== null && x !== undefined && x !== '') e.append(x); return e; }
  _estilo() {
    if (this._css) return; this._css = document.createElement('style'); this._css.textContent = `
#cnsq{--fundo:#14201f;--laje:#1d2c2a;--linha:#3b504d;--luz:#eaf3f0;--fraca:#a9bdb8;--cor:#7fd1b9;position:fixed;inset:0;z-index:2147483000;overflow:auto;background:var(--fundo);color:var(--luz);font:18px/1.5 system-ui,Roboto,'Segoe UI',sans-serif;padding:1em 1em 5em;box-sizing:border-box;text-align:left}
#cnsq *{box-sizing:border-box}#cnsq>div{max-width:38em;margin:0 auto}#cnsq h2{font-size:1.4em;line-height:1.2;margin:0;font-weight:700;color:var(--luz);flex:1}#cnsq h3{font-size:1.08em;margin:1.8em 0 .4em;font-weight:700;color:var(--luz)}#cnsq p{margin:.5em 0;color:inherit;text-wrap:pretty}#cnsq .fraco{color:var(--fraca);font-size:.88em}
#cnsq .topo{display:flex;justify-content:space-between;align-items:center;gap:.7em}#cnsq button{margin:0;width:auto;font:inherit;font-weight:600;color:var(--luz);background:transparent;border:1.5px solid var(--fraca);border-radius:8px;padding:.45em 1em;cursor:pointer;min-height:2.7em}#cnsq button:focus-visible{outline:3px solid var(--cor);outline-offset:2px}#cnsq .bts{display:flex;flex-wrap:wrap;gap:.6em;margin-top:1.4em}
#cnsq .num{display:grid;grid-template-columns:1fr auto auto auto;gap:.35em 1.2em;margin-top:.7em;font-variant-numeric:tabular-nums}#cnsq .num>:not(:nth-child(4n+1)){text-align:right}#cnsq .num.tres{grid-template-columns:1fr auto auto}#cnsq .num.tres>:nth-child(n){text-align:right;color:inherit;font-weight:400}#cnsq .num.tres>:nth-child(3n+1){text-align:left}#cnsq .num>:nth-child(4n+2){color:var(--cor);font-weight:700}#cnsq ul{list-style:none;margin:.5em 0;padding:0}#cnsq li{padding:.5em 0;border-top:1px solid var(--linha)}#cnsq li:first-child{border-top:0}#cnsq .lei{font-family:ui-monospace,Menlo,monospace;font-size:.9em;overflow-wrap:anywhere}
#cnsq textarea{width:100%;min-height:9em;font:inherit;font-size:.8em;color:var(--luz);background:#0e1716;border:1.5px solid var(--linha);border-radius:8px;padding:.6em;margin-top:.8em}@media (pointer:coarse){#cnsq{font-size:34px}}`; document.head.appendChild(this._css);
  }
  abrir() { this._estilo(); this.fechar(); const T = this._tela = this._el('div'); T.id = 'cnsq'; T.setAttribute('role', 'dialog'); T.setAttribute('aria-label', 'Consequência'); const f = this._el('button', '', 'Fechar'); f.type = 'button'; f.onclick = () => this.fechar(); this._corpo = this._el('div'); T.append(this._el('div', '', this._el('div', 'topo', this._el('h2', '', 'Consequência'), f), this._corpo)); document.body.appendChild(T); this._visto = ''; this._apaga = false; this._ver = false; this._desenhar(); }
  fechar() { if (this._tela) this._tela.remove(); this._tela = null; }
  _desenhar() {
    const ass = [this.S.consequenciaOff === true, this._apaga, this._ver, this.erro, this.S.coragemOff === true, JSON.stringify(this.grupos), JSON.stringify(this._corajosas()), this.povoN].join('|'); if (!this._tela || ass === this._visto) return; this._visto = ass; const el = (...a) => this._el(...a), D = el('div'), off = this.S.consequenciaOff === true, bt = (x, f) => { const b = el('button', '', x); b.type = 'button'; b.onclick = () => { f(); this._visto = ''; this._desenhar(); }; return b; };
    D.append(el('p', '', off ? 'Desligado. Elas pensam como antes, e nada é contado.' : 'Cada criatura sente o que o próprio pensamento rendeu. ' + (this.S.imaginacaoOff === false ? 'Ela também confere cada ideia nas próprias lembranças antes de testar. ' : 'As ideias são só dela: ninguém escolhe por ela qual é boa. ') + 'Uma em cada quatro vive sem isto, e outra só sente, para a comparação. As outras procuram também a coragem que rende mais.')); const [A, B, C] = this.grupos, m = (G, x) => (G.quadros < 300 ? '–' : (1000 * x / G.quadros).toLocaleString('pt-BR', { maximumFractionDigits: 1 })), N = el('div', 'num', el('span', 'fraco', 'a cada 1000 quadros pensando'), el('span', '', 'coragem'), el('span', '', 'sentem'), el('span', 'fraco', 'não'));
    for (const [t, k] of [['ideias novas', 'novas'], ...(this.S.imaginacaoOff === false ? [['que ligam duas coisas', 'ligam']] : []), ['cópias da ideia de outra', 'copias'], ['cópias sem conferir', 'semConferir'], ['testes', 'testes'], ['ideias refutadas', 'refutou'], ['energia ganha pensando', 'energia']]) N.append(el('span', '', t), el('span', '', m(C, C[k])), el('span', '', m(A, A[k])), el('span', '', m(B, B[k]))); const pp = G => (G.olhados < 300 ? '–' : Math.round(100 * G.parados / G.olhados) + ' %'); N.append(el('span', '', 'quadros sem nada acontecer'), el('span', '', pp(C)), el('span', '', pp(A)), el('span', '', pp(B))); N.append(el('span', 'fraco', 'quadros contados'), el('span', '', C.quadros.toLocaleString('pt-BR')), el('span', '', A.quadros.toLocaleString('pt-BR')), el('span', 'fraco', B.quadros.toLocaleString('pt-BR'))); D.append(el('h3', '', 'Faz diferença?'), N); const V = this._corajosas(), NM = ['contida', 'como nasceu', 'um pouco ousada', 'ousada', 'bem ousada', 'muito ousada', 'a mais ousada'], K = el('div', 'num tres', el('span', 'fraco', 'coragem'), el('span', 'fraco', 'rendeu por quadro'), el('span', 'fraco', 'delas agora')); this.trechos.forEach((t, i) => K.append(el('span', '', NM[i]), el('span', '', t.n ? t.m.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) : '–'), el('span', '', String(V.filter(c => c === i).length)))); D.append(el('h3', '', 'A coragem delas'), el('p', '', this.S.coragemOff === true ? 'Desligada.' : 'Cada uma vive um trecho com uma coragem, e o povo lembra o que rendeu. O que rende mais sai mais vezes no sorteio.'), K);
    const J = this.gosto().slice(0, 6); D.append(el('h3', '', 'O que elas aprenderam')); if (J.length) { const U = el('ul'); for (const x of J) U.append(el('li', '', (x.d > 0 ? 'Vale a pena ' : 'Não vale a pena ') + x.ato + (x.quando === 'sem ideia nenhuma' ? ' quando não há ideia nenhuma.' : ' com: ' + x.quando + '.'))); D.append(U); } else D.append(el('p', 'fraco', 'Ainda é cedo. Cada criatura precisa de uns 200 quadros pensando.'));
    if (this.S.imaginacaoOff === false) D.append(el('h3', '', 'As últimas leis que elas acharam')); if (this.S.imaginacaoOff !== false) { /* sem imaginação não há lista de leis */ } else if (this.leis.length) { const U = el('ul'); for (const x of this.leis.slice(0, 6)) U.append(el('li', 'lei', x)); D.append(U, el('p', 'fraco', 'Cada uma liga duas coisas do mundo, pelas lembranças de quem a escreveu. Ela pode estar enganada: as outras ainda vão testar.')); } else D.append(el('p', 'fraco', 'Nenhuma ainda.'));
    D.append(el('div', 'bts', bt(off ? 'Ligar' : 'Desligar', () => { this.S.consequenciaOff = !off; }), bt(this._ver ? 'Esconder relatório' : 'Ver relatório', () => { this._ver = !this._ver; }), bt(this.S.coragemOff === true ? 'Ligar a coragem' : 'Desligar a coragem', () => { this.S.coragemOff = this.S.coragemOff !== true; }), this._apaga ? bt('Apagar mesmo', () => { this._apaga = false; this.apagar(); }) : bt('Apagar o que aprenderam', () => { this._apaga = true; }), this._apaga ? bt('Não apagar', () => { this._apaga = false; }) : null)); if (this._ver) { const a = el('textarea'); a.readOnly = true; a.value = this.relatorio(); D.append(a); } if (this.erro) D.append(el('p', 'fraco', 'Erro: ' + this.erro)); this._corpo.replaceChildren(D);
  }
  _ancorar() {   // ao lado do CLAUDE ou da PORTA; sem eles, um botão solto depois de 1 minuto
    if (typeof document === 'undefined' || !document.body || this.S.consequenciaBotaoOff === true || (this._btn && this._btn.isConnected && this._btn.dataset.solto !== '1')) return; let ref = null; for (const b of document.querySelectorAll('button')) { if (b === this._btn) continue; const t = b.textContent || ''; if (t.includes('✳️ CLAUDE')) { ref = b; break; } if (t.includes('🗝️ PORTA')) ref = b; }
    const novo = x => { const b = document.createElement('button'); b.textContent = x; b.title = 'Consequência: o que elas aprendem com o que pensam'; b.onclick = ev => { ev.stopPropagation(); this.abrir(); }; return b; }; if (ref && ref.parentNode) { if (this._btn) this._btn.remove(); const b = novo('🌱 APRENDE'); b.className = ref.className; ref.parentNode.insertBefore(b, ref.nextSibling); this._btn = b; return; }
    if (this._btn || ++this._nAnc < 60) return; const b = novo('🌱'); b.dataset.solto = '1'; b.style.cssText = 'position:fixed;left:6px;bottom:240px;z-index:99989;font-size:28px;padding:4px 10px;background:#14201f;color:#eaf3f0;border:1px solid #a9bdb8;border-radius:8px'; document.body.appendChild(b); this._btn = b;
  }

  bater() {
    this._ancorar(); if (this._tela) this._desenhar(); if (this.S.consequenciaOff === true) return; const W = this.S.world; if (!W || !(W.allEntities instanceof Map) || !W.allEntities.size) return; if (this._mundo !== W) { this._mundo = W; this._mae = new Map(); } const V = [...W.allEntities.values()].filter(e => e && e.mindPalace); if (V[0]) { this.vestir(V[0]); this.vestirCorpo(V[0]); } for (const id of this._mae.keys()) if (this._mae.size > 400 && !W.allEntities.has(id)) this._mae.delete(id); if (Date.now() - this._guardou > 20000) { this._guardou = Date.now(); this._guardar(V); }
  }
  ligar() { this._relogio = setInterval(() => { try { this.bater(); } catch (x) { this.erro = String(x && x.message).slice(0, 120); } }, 1000); return this; }
}

if (typeof window !== 'undefined' && !window.consequencia) { window.CONSEQUENCIA_Engine = CONSEQUENCIA_Engine; window.consequencia = new CONSEQUENCIA_Engine(window).ligar(); }
