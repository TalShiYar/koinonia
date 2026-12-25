// Baixa preços mensais ou diários do Yahoo: fechamento, ajustado (com dividendos), dividendos e volume.
import { execFile } from 'node:child_process'; import fs from 'node:fs';
const pega = u => new Promise(k => execFile('curl', ['-s', '-m', '25', '--retry', '2', '-A', 'Mozilla/5.0', u], { maxBuffer: 1e8 }, (e, o) => k(e ? '' : o)));
export async function baixa(s, int = '1mo') {
  const j = await pega(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?period1=915148800&period2=${Math.floor(Date.now() / 1000)}&interval=${int}&events=div`);
  let r; try { r = JSON.parse(j).chart.result?.[0]; } catch { return null; } if (!r?.timestamp) return null;
  const q = r.indicators.quote[0], a = r.indicators.adjclose?.[0].adjclose || q.close, linhas = []; const div = Object.values(r.events?.dividends || {});
  r.timestamp.forEach((t, i) => { if (q.close[i] > 0 && a[i] > 0) linhas.push([new Date(t * 1e3 + 432e5).toISOString().slice(0, int === '1mo' ? 7 : 10), q.close[i], a[i], (q.volume[i] || 0) * q.close[i]]); });
  return { s, nome: r.meta.longName || r.meta.shortName || s, linhas, div: div.map(d => [new Date(d.date * 1e3).toISOString().slice(0, 7), d.amount]) };
}
export async function todos(lista, int, arq) {
  if (fs.existsSync(arq)) return JSON.parse(fs.readFileSync(arq)); const out = [], fila = [...new Set(lista)];
  await Promise.all(Array.from({ length: 8 }, async () => { while (fila.length) { const d = await baixa(fila.shift(), int); if (d) out.push(d); } }));
  out.sort((a, b) => a.s < b.s ? -1 : 1); fs.writeFileSync(arq, JSON.stringify(out)); return out;
}
