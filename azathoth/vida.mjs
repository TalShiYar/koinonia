// AZATHOTH, a vida: um conselho de quatro decide onde apostar, a aposta alimenta ou fere, e a fome mata.
import { Mente, DEGRAUS } from './motor.mjs';
export const CONSELHO = ['acertar', 'florescer', 'durar', 'limite'];
export const VIDA = {
  folego: 336,          // horas de vida com a barriga cheia: 14 dias. Também é o máximo que ele guarda
  ganho: 100,           // horas de vida por unidade de vantagem média (medida em erros do palpite simples, dividida por todos os alvos)
  dor: 1.25,            // errar custa mais do que acertar rende
  meia: 0.5,            // venceu só o palpite simples, e não o gêmeo: meia porção
  criar: 0.02, devorar: 0.01,   // criar um mundo custa o dobro do que devorá-lo rende (em horas, por alvo do universo dele)
  piso: 0.08, aprende: 4,     // nenhum conselheiro fica com menos de 8 % da voz
};
const nota = (x, a) => x > a ? 1 : x < -a ? -1 : x / a;
export class Azathoth {
  constructor(nSeries, ops = {}) { this.S = nSeries; this.redes = nSeries - (ops.sorteios ?? 2);   // as últimas séries são o sorteio do mundo, que nunca se cala
    this.ops = ops; this.vida = { ...VIDA, ...(ops.vida || {}) }; this.tumulos = []; this.geracao = 0; this.horaTotal = 0; this.nasce(); }
  nasce() {
    this.geracao++; const semente = (this.ops.semente ?? 1) * 1000 + this.geracao, o = { ...(this.ops.mente || {}), semente };
    this.mente = new Mente(this.S, { ...o, tipo: this.ops.tipo ?? 'caos' }); this.gemeo = new Mente(this.S, { ...o, tipo: 'calmo' });
    this.energia = this.vida.folego; this.idade = 0; this.fome = 0; this.voz = [0.25, 0.25, 0.25, 0.25]; this.comeu = 0; this.sofreu = 0; this.apostas = 0; this.calados = 0; this.vistos = [0, 0];
    this.fe = this.mente.alvos.map(() => ({ n: 0, m: 0, q: 0 })); this.sonhos = { horas: 0, melhor: 0, pior: 0 }; this.ultimo = new Array(this.S).fill(null); this.mudo = new Array(this.S).fill(0);
  }
  // Os quatro votos sobre um alvo, cada um entre −1 (cala) e +1 (aposta)
  votos(i) {
    const f = this.fe[i], a = this.mente.alvos[i]; if (f.n < 24) return null;
    const dp = Math.sqrt(Math.max(1e-9, f.q - f.m * f.m)), ind = Math.max(1, Math.min(f.n, 336) / Math.max(1, a.h / 3)), erroP = dp / Math.sqrt(ind); let ouve = 0, np = 0; a.mundos.forEach((m, k) => { const p = a.pesos[k + 1] || 0; ouve += p * (m.ouve || 0); np += p; });
    const cheio = this.energia / this.vida.folego;
    return [nota(f.m - 0.01, 0.05),                         // acertar: tenho vencido aqui?
      nota(np > 0.05 ? ouve - 0.002 : -0.02, 0.02),         // florescer: aqui os mundos se ouvem?
      nota(f.m - (1.2 - cheio) * 0.1 * dp, 0.05),           // durar: com esta fome, vale o risco?
      nota(f.m / erroP - 2, 1)];                            // limite: tenho provas, ou é sorte?
  }
  hora(v, quando) {
    this.horaTotal++; this.idade++; const V = this.vida, A = this.mente.alvos, nA = A.length, diario = { quando, apostas: 0, comida: 0 };
    const antes = this.mente.nascidos, antesD = this.mente.devorados, sonhado = A.filter(a => a.h === 1).map(a => a.prev), veio = v.map(z => z !== null && Number.isFinite(z));
    const rG = this.gemeo.hora(v, quando), rM = this.mente.hora(v, quando), ouvido = veio.slice(0, this.redes).filter(Boolean).length / this.redes; const tw = new Map(rG.map(z => [this.gemeo.alvos.indexOf(z.a) * 1e6 + z.f.t, z.eM]));
    this.sonhos.horas += 1 - ouvido;                      // série calada: ele segue com o que sonha. Quando ela volta, o sonho é conferido contra o palpite "continua como estava"
    veio.forEach((ok, s) => { if (!ok) { this.mudo[s]++; return; } if (this.mudo[s] && sonhado[s] !== undefined && this.ultimo[s] !== null && Math.abs(v[s] - this.ultimo[s]) > 1e-9) { if (Math.abs(v[s] - sonhado[s]) < Math.abs(v[s] - this.ultimo[s])) this.sonhos.melhor++; else this.sonhos.pior++; } this.mudo[s] = 0; this.ultimo[s] = v[s]; });
    this.venceu = rM;                                      // o que se cumpriu nesta hora (o painel lê e apaga)
    let G = 0, T = 0; const paga = [0, 0, 0, 0]; let nv = 0;
    for (const { a, eM, eS, f } of rM) {
      const i = A.indexOf(a), g = eS - eM, F = this.fe[i], p = f.aposta; F.n++; const w = 1 / Math.min(F.n, 336); F.m += (g - F.m) * w; F.q += (g * g - F.q) * w;
      if (!p) continue; for (let k = 0; k < 4; k++) paga[k] += p.votos[k] * g; nv++;
      if (p.fichas > 0) { G += p.fichas * g; T += p.fichas * (eS - (tw.get(i * 1e6 + f.t) ?? eS)); this.ao?.(a, g, p.fichas); }
    }
    if (nv) { let s = 0; this.voz = this.voz.map((z, k) => z * Math.exp(V.aprende * paga[k] / nv)); s = this.voz.reduce((a, b) => a + b, 0); this.voz = this.voz.map(z => V.piso + (1 - 4 * V.piso) * z / s); }
    const x = V.ganho * G / nA, prato = x > 0 ? x * (G > T ? 1 : V.meia) : x * V.dor; if (prato > 0) this.comeu += prato; else this.sofreu -= prato;
    diario.comida = prato + V.devorar * 48 / nA * (this.mente.devorados - antesD) - V.criar * 48 / nA * (this.idade > 200 ? this.mente.nascidos - antes : 0);
    this.energia = Math.min(V.folego, this.energia + diario.comida - ouvido);   // a fome anda na medida do que ele ouve: silêncio total, fome nenhuma
    A.forEach((a, i) => { if (!a.f || a.f.t !== this.mente.n) return; const votos = this.votos(i); if (!votos) return; let s = 0; for (let k = 0; k < 4; k++) s += this.voz[k] * votos[k]; a.f.aposta = { votos, fichas: Math.max(0, s) }; this.vistos[0]++; if (s > 0) { this.vistos[1]++; diario.apostas++; } });
    if (this.energia <= 0) { this.tumulos.push({ geracao: this.geracao, horas: this.idade, morreu: quando, comeu: this.comeu, sofreu: this.sofreu, voz: this.voz.slice() }); diario.morreu = true; this.nasce(); }
    return diario;
  }
}
