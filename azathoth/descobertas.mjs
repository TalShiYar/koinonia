// AS DESCOBERTAS: um fato e sua prova. A régua está em REGUA_DESCOBERTAS.md e foi escrita antes de o painel existir.
export const REGUA = { antes: 30, minimo: 25, dias: 3, folga: 2, piso: { escuro: Math.log(1.15), pulso: Math.log(1.01) }, fica: 30 };
const med = a => { const b = a.filter(x => x !== null && x !== undefined).sort((p, q) => p - q), n = b.length; return n ? n % 2 ? b[n >> 1] : (b[n / 2 - 1] + b[n / 2]) / 2 : null; };
export const acaso = n => (n + 3) * (n + 2) * (n + 1) / 6;   // de quantas arrumações possíveis dos dias, só uma põe os 3 mais estranhos justamente no fim
export class Vigia {
  constructor(tipos) { this.tipos = tipos; this.d = tipos.map(() => ({ m: [], e: [] })); this.hoje = tipos.map(() => ({ v: [], e: [] })); this.abertas = {}; this.dias = 0; }
  // v: o que veio nesta hora (logaritmo ou null); esperado: o que ele tinha previsto 7 dias antes para esta hora. Devolve o que nasceu ou terminou hoje
  hora(v, esperado, quando) {
    this.tipos.forEach((_, s) => { if (v[s] !== null) this.hoje[s].v.push(v[s]); if (esperado?.[s] !== undefined && esperado[s] !== null) this.hoje[s].e.push(esperado[s]); });
    if (quando % 24 !== 23) return []; this.dias++; const R = REGUA, novas = [];
    this.tipos.forEach((tipo, s) => {
      const h = this.hoje[s], D = this.d[s], m = h.v.length >= 12 ? med(h.v) : null; D.m.push(m); D.e.push(med(h.e)); if (D.m.length > R.antes + R.dias) { D.m.shift(); D.e.shift(); } this.hoje[s] = { v: [], e: [] };
      const A = this.abertas[s];
      if (A) { A.durou++; const voltou = m !== null && Math.abs(m - A.ref) <= A.maior; if (voltou || A.durou >= R.fica) { A.fim = voltou ? 'voltou' : 'ficou'; delete this.abertas[s]; novas.push(A); } return; }
      const ult = D.m.slice(-R.dias), antes = D.m.slice(0, -R.dias).filter(x => x !== null); if (antes.length < R.minimo || ult.some(x => x === null)) return;
      const ref = med(antes), maior = Math.max(...antes.map(x => Math.abs(x - ref))), dif = ult.map(x => x - ref), alvo = Math.max(R.folga * maior, R.piso[tipo]);
      if (!(dif.every(x => x >= alvo) || dif.every(x => x <= -alvo))) return;
      const e = D.e[D.e.length - R.dias]; this.abertas[s] = { s, desde: quando - 24 * R.dias + 1, ref, maior, veio: med(ult) - ref, esperava: e === null || e === undefined ? null : e - ref, dias: antes.length, acaso: acaso(antes.length), durou: R.dias, fim: null }; novas.push(this.abertas[s]);
    });
    return novas;
  }
}
