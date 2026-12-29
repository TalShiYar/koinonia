// AZATHOTH, o motor. Sem dependências: roda no Node (GitHub) e no navegador. O desenho está em DESENHO.md.
// Três peças: Caos (a matéria do pensamento), Mente (mundos que ecoam séries e preveem) e Azathoth (o conselho, a fome e a morte).
export const DEGRAUS = [1, 6, 24, 168];
const VOLTA = 336;                                    // horas guardadas de cada série
export function sorteador(s) { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
const lim = (x, a) => x > a ? a : x < -a ? -a : x;

// ───────────── O CAOS. Três formas, cada uma com um gêmeo calmo: a mesma conta com um único número mudado. Nenhum sorteio enquanto roda.
export const FORMAS = {
  fervura: { caos: { g: 3.5 }, calmo: { g: 0.6 } },            // rede que ferve sozinha
  beira: { caos: { alvo: 0.03 }, calmo: { alvo: -0.5 } },      // rede que ajusta a própria fervura para ficar na beira da desordem
  tempestade: { caos: { F: 8 }, calmo: { F: 0.6 } },           // anel de Lorenz (1996), um tempo atmosférico de brinquedo
};
export class Caos {
  constructor(forma, tipo, N, nIn, rnd) {
    this.forma = forma; this.par = FORMAS[forma][tipo]; this.N = N; this.h = new Float64Array(N); this.v = new Float64Array(N); this.t = new Float64Array(N); this.u = new Float64Array(N);
    this.W = Float64Array.from({ length: N * N }, () => normal(rnd) / Math.sqrt(N)); this.I = Float64Array.from({ length: N * nIn }, () => (2 * rnd() - 1)); this.nIn = nIn;
    this.g = this.par.g ?? 1; this.lam = 0; this.n = 0; let s = 0;
    for (let i = 0; i < N; i++) { this.h[i] = 0.5 * normal(rnd); this.v[i] = normal(rnd); s += this.v[i] ** 2; } s = Math.sqrt(s); for (let i = 0; i < N; i++) this.v[i] /= s;
    this.saida = new Float64Array(N); this.mv = new Float64Array(N); this.nv = new Float64Array(N); this.nh = new Float64Array(N);
  }
  passo(x) {                                            // x: entradas já normalizadas. Mede também o expoente de Lyapunov (quanto uma diferença mínima cresce por hora)
    const { N, h, v, W, I, nIn, t, u } = this; let cresce;
    if (this.forma === 'tempestade') {
      cresce = 0; const F = this.par.F, dt = 0.05;
      const der = (y, k, i) => (y[(i + 1) % N] - y[(i + N - 2) % N]) * y[(i + N - 1) % N] - y[i] + F + k[i];
      const k = u; for (let i = 0; i < N; i++) { let s = 0; for (let j = 0; j < nIn; j++) s += I[i * nIn + j] * x[j]; k[i] = s; }
      for (let r = 0; r < 4; r++) {                     // 4 passos de Runge-Kutta 2 por hora, no estado e na diferença
        const m = t; for (let i = 0; i < N; i++) m[i] = h[i] + dt / 2 * der(h, k, i);
        const { mv, nv, nh } = this;
        const dl = (y, z, i) => (z[(i + 1) % N] - z[(i + N - 2) % N]) * y[(i + N - 1) % N] + (y[(i + 1) % N] - y[(i + N - 2) % N]) * z[(i + N - 1) % N] - z[i];
        for (let i = 0; i < N; i++) mv[i] = v[i] + dt / 2 * dl(h, v, i);
        for (let i = 0; i < N; i++) { nh[i] = lim(h[i] + dt * der(m, k, i), 40); nv[i] = v[i] + dt * dl(m, mv, i); }
        h.set(nh); v.set(nv);
      }
      let s = 0; for (let i = 0; i < N; i++) s += v[i] * v[i]; s = Math.sqrt(s); cresce = Math.log(s + 1e-300); for (let i = 0; i < N; i++) { v[i] /= s; this.saida[i] = lim((h[i] - 2.3 * (F > 1 ? 1 : 0)) / 3.6, 3); }
    } else {
      const g = this.g; let s = 0;
      for (let i = 0; i < N; i++) { let a = 0, b = 0; for (let j = 0; j < N; j++) { const w = W[i * N + j]; a += w * h[j]; b += w * v[j]; } let e = 0; for (let j = 0; j < nIn; j++) e += I[i * nIn + j] * x[j]; const y = Math.tanh(g * a + 0.4 * e); t[i] = y; u[i] = (1 - y * y) * g * b; s += u[i] ** 2; }
      s = Math.sqrt(s) + 1e-300; cresce = Math.log(s); for (let i = 0; i < N; i++) { h[i] = t[i]; v[i] = u[i] / s; this.saida[i] = h[i]; }
      if (this.par.alvo !== undefined) { this.med = (this.med ?? 0) * 0.98 + 0.02 * cresce; this.g = Math.min(6, Math.max(0.05, this.g * Math.exp(0.02 * (this.par.alvo - this.med)))); }
    }
    this.n++; if (this.n > 200) this.lam += (cresce - this.lam) / (this.n - 200);
    return this.saida;
  }
}

// ───────────── A LEITURA: mínimos quadrados que se atualizam a cada hora e esquecem devagar.
export class Leitura {
  constructor(D, crista, esquece) { this.D = D; this.w = new Float64Array(D); this.P = new Float64Array(D * D); for (let i = 0; i < D; i++) this.P[i * D + i] = 1 / crista; this.f = esquece; this.k = new Float64Array(D); this.max = 1 / crista; }
  diz(x) { let s = 0; const w = this.w; for (let i = 0; i < this.D; i++) s += w[i] * x[i]; return s; }
  aprende(x, y) {
    const { D, P, k, w, f } = this; let den = f; for (let i = 0; i < D; i++) { let s = 0; for (let j = 0, b = i * D; j < D; j++) s += P[b + j] * x[j]; k[i] = s; den += s * x[i]; }
    const e = (y - this.diz(x)) / den; let tr = 0; for (let i = 0; i < D; i++) { w[i] += k[i] * e; const q = k[i] / den; for (let j = 0, b = i * D; j < D; j++) P[b + j] = P[b + j] - q * k[j]; tr += P[i * D + i]; }
    if (tr / D < this.max) for (let i = 0; i < P.length; i++) P[i] /= f;
  }
}

// ───────────── A MENTE. ops: { forma, tipo:'caos'|'calmo'|'nenhum', N, porAlvo, semente }
const BASE = 19, K_ESC = 3, EMPURRAO = 1e-6;
export class Mente {
  constructor(nSeries, ops = {}) {
    const o = this.o = { forma: 'fervura', tipo: 'caos', N: 24, porAlvo: 2, crista: 200, cristaC: 20, portao: 40, esquece: 0.9995, frio: 30, freio: 1, meia: 0.997, provaH: 336, forca: 1, ideiasDoCaos: false, semente: 1, ...ops };
    this.S = nSeries; this.x = Array.from({ length: nSeries }, () => new Float64Array(VOLTA)); this.media = new Float64Array(nSeries); this.esc1 = new Float64Array(nSeries).fill(0); this.n = 0; this.nascidos = 0; this.devorados = 0;
    this.alvos = []; for (let s = 0; s < nSeries; s++) for (const h of DEGRAUS) this.alvos.push({ s, h, err: new Float64Array(4).fill(1), sc: 0, fila: [], mundos: [], pesos: [0], eMente: 0, eSimples: 0 });
  }
  ve(s, atras) { return this.x[s][(this.n - 1 - atras + 10 * VOLTA) % VOLTA]; }
  empurra(r) { for (const a of this.alvos) for (const m of a.mundos) if (m.caos) for (let i = 0; i < m.caos.N; i++) m.caos.h[i] += EMPURRAO * (2 * r() - 1); }   // um toque de um milionésimo: não estraga conta nenhuma, e o caos faz dele outra vida
  ideia(a) {                                            // um mundo novo: a quem escuta e como é por dentro. Na prova, o k-ésimo mundo de cada alvo é igual para ele e para o gêmeo; na vida (ideiasDoCaos) a proposta sai da órbita do mundo mais velho
    const { o, S } = this, esc = [], velho = a.mundos[0]?.caos, grao = o.ideiasDoCaos && velho ? Math.floor((Math.abs(velho.saida[0]) * 1e6 % 1) * 2 ** 31) : 0, r = sorteador(Math.imul(o.semente * 1009 + a.s * 131 + a.h, 2654435761) + (a.k = (a.k | 0) + 1) * 7919 + grao); while (esc.length < Math.min(K_ESC, S - 1)) { const j = Math.floor(r() * S); if (j !== a.s && !esc.includes(j)) esc.push(j); }
    this.nascidos++; const N = o.tipo === 'nenhum' ? 0 : o.N, sr = sorteador(Math.floor(r() * 2 ** 31));
    return { esc, N, caos: N ? new Caos(o.forma, o.tipo, N, 1 + esc.length, sr) : null, cheia: N ? new Leitura(BASE + N, o.cristaC, o.esquece) : null, seca: new Leitura(BASE, o.crista, o.esquece), dose: 0.5, eC: 0, eS: 0, erro: 0, erroS: 0, idade: 0, ouve: 0 };
  }
  // Uma hora. v: valores (já em logaritmo), null onde a fonte se calou. Devolve o que venceu nesta hora: [{alvo, eMente, eSimples, y}]
  hora(v, quando) {
    const { S, o } = this, vencidos = [], real = v.map(z => z !== null && Number.isFinite(z));
    const p1 = []; if (this.n) for (let s = 0; s < S; s++) p1.push(this.alvos[s * DEGRAUS.length].prev ?? this.ve(s, 0));
    const ant = this.n; this.n++;
    for (let s = 0; s < S; s++) {                        // buraco: o que ele sonhou ocupa o lugar do que não veio
      const novo = real[s] ? v[s] : ant ? p1[s] : 0, velho = ant ? this.x[s][(ant - 1) % VOLTA] : novo; this.x[s][(this.n - 1) % VOLTA] = novo;
      this.media[s] = ant ? this.media[s] + (novo - this.media[s]) / Math.min(this.n, 168) : novo; if (real[s] && ant) this.esc1[s] += (Math.abs(novo - velho) - this.esc1[s]) / Math.min(this.n, 336);
    }
    if (this.n < 172) return vencidos;
    const hd = 2 * Math.PI / 24, sd = 2 * Math.PI / 168;
    for (const a of this.alvos) {
      const { s, h } = a;
      while (a.fila.length && a.fila[0].t + h <= this.n) {   // confere o que foi prometido há h horas
        const f = a.fila.shift(); if (!real[s] || f.t + h !== this.n) continue; const z = v[s];
        for (let i = 0; i < 4; i++) a.err[i] = a.err[i] * o.meia + (1 - o.meia) * Math.min(Math.abs(z - f.p[i]), 6 * (a.sc || 1e9)); const eS0 = Math.abs(z - f.S); a.nc = (a.nc | 0) + 1; a.sc = a.sc ? a.sc + (Math.min(eS0, 6 * a.sc) - a.sc) / Math.min(a.nc, 336) : eS0 + 1e-9;
        const y = lim((z - f.S) / f.sc, 4), eS = Math.min(Math.abs(z - f.S) / f.sc, 5), eM = Math.min(Math.abs(z - f.S - f.r * f.sc) / f.sc, 5);
        f.w.forEach((m, i) => { if (m.morto) return; const d = f.d[i]; m.seca.aprende(f.b[i], y); if (m.cheia) { m.cheia.aprende(f.c[i], y); m.eC = m.eC * o.meia + Math.min(Math.abs(y - d.c), 5) * (1 - o.meia); m.eS = m.eS * o.meia + Math.min(Math.abs(y - d.s), 5) * (1 - o.meia); m.dose = Math.min(0.95, Math.max(0.05, 1 / (1 + Math.exp(o.portao * (m.eC - m.eS))))); }
          const e = Math.min(Math.abs(y - d.r), 5); m.nc = (m.nc | 0) + 1; m.ouve = m.ouve * o.meia + (1 - o.meia) * (Math.min(Math.abs(y - d.surdo), 5) - Math.min(Math.abs(y - d.s), 5)); const pz = 1 / Math.min(m.nc, 1 / (1 - o.meia)); m.erro += (e - m.erro) * pz; m.erroS += (Math.min(Math.abs(y), 5) - m.erroS) * pz; });
        vencidos.push({ a, eM, eS, f });
      }
      while (a.mundos.length < o.porAlvo) a.mundos.push(this.ideia(a));
      const L = Math.ceil(h / 24) * 24, p = [this.ve(s, 0), this.ve(s, L - h), this.ve(s, 168 - h), this.media[s]]; let i0 = 0; for (let i = 1; i < 4; i++) if (a.err[i] < a.err[i0]) i0 = i;
      const Sp = p[i0], sc = a.sc || this.esc1[s] * Math.sqrt(h) + 1e-9, c = z => lim(z / sc, 4), tt = quando + h, f = { t: this.n, p, S: Sp, sc, b: [], c: [], d: [], w: [], r: 0 };
      const pw = [1]; let tot = 1;
      for (const m of a.mundos) {
        m.idade++; const b = new Float64Array(BASE); b[0] = c(p[0] - Sp); b[1] = c(p[1] - Sp); b[2] = c(p[2] - Sp); b[3] = c(p[3] - Sp); b[4] = c(p[0] - this.ve(s, 1)); b[5] = c(p[0] - this.ve(s, 24));
        m.esc.forEach((j, i) => { const q = this.esc1[j] + 1e-9; b[6 + i] = lim((this.ve(j, 0) - this.ve(j, 1)) / q / 2, 3); b[9 + i] = lim((this.ve(j, 0) - this.ve(j, 24)) / q / 6, 3); });
        b[12] = Math.sin(hd * tt); b[13] = Math.cos(hd * tt); b[14] = Math.sin(2 * hd * tt); b[15] = Math.cos(2 * hd * tt); b[16] = Math.sin(sd * tt); b[17] = Math.cos(sd * tt); b[18] = 1; for (let i = 12; i < 19; i++) b[i] *= 0.5;
        const rs = lim(m.seca.diz(b), 4); let r = rs, rc = rs, cc = null, so = 0; for (let i = 6; i < 12; i++) so += m.seca.w[i] * b[i];
        if (m.caos) { const en = [lim((p[0] - this.media[s]) / (6 * this.esc1[s] + 1e-9), 3)]; m.esc.forEach(j => en.push(lim((this.ve(j, 0) - this.media[j]) / (6 * this.esc1[j] + 1e-9), 3))); const q = m.caos.passo(en); cc = new Float64Array(BASE + m.N); cc.set(b); for (let i = 0; i < m.N; i++) cc[BASE + i] = o.forca * q[i]; rc = lim(m.cheia.diz(cc), 4); r = m.dose * rc + (1 - m.dose) * rs; }
        f.b.push(b); f.c.push(cc); f.d.push({ s: rs, c: rc, r, surdo: lim(rs - so, 4) }); f.w.push(m); const w = m.nc > 24 ? Math.exp(o.frio * (m.erroS - m.erro) - o.freio) : 0.02; pw.push(w); tot += w;
      }
      f.r = 0; f.d.forEach((d, i) => { f.r += pw[i + 1] / tot * d.r; }); a.pesos = pw.map(z => z / tot); a.prev = Sp + f.r * sc; a.f = f; a.fila.push(f);
      if (this.n % 24 === (s * 4 + h) % 24) {             // uma vez por dia: o pior mundo provado, se não vence o palpite simples, é devorado
        let pior = null; for (const m of a.mundos) if (m.nc > o.provaH && m.erro > m.erroS * 1.0 && (!pior || m.erro - m.erroS > pior.erro - pior.erroS)) pior = m;
        if (pior && this.podeCriar !== false) { pior.morto = true; a.mundos.splice(a.mundos.indexOf(pior), 1); this.devorados++; }
      }
    }
    return vencidos;
  }
  lyapunov() { const L = []; for (const a of this.alvos) for (const m of a.mundos) if (m.caos && m.caos.n > 400) L.push(m.caos.lam); return L; }
  dose() { let s = 0, n = 0; for (const a of this.alvos) for (const m of a.mundos) if (m.caos && m.nc > 24) { s += m.dose; n++; } return n ? s / n : 0; }
}
