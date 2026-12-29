// Baixa do IODA (Georgia Tech) as séries de hora em hora. Os dados NÃO vão para o repositório: são © Georgia Tech Research Corporation.
// node baixa.mjs <pasta> <de AAAA-MM-DD> <ate AAAA-MM-DD> <PAIS,PAIS,...>
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const [, , pasta, de, ate, lista] = process.argv; const H = 3600, t0 = Date.parse(de + 'T00:00:00Z') / 1000, t1 = Date.parse(ate + 'T00:00:00Z') / 1000;
fs.mkdirSync(pasta, { recursive: true });
const pega = u => { for (let k = 0; k < 4; k++) { try { return JSON.parse(execFileSync('curl', ['-s', '-m', '40', u], { maxBuffer: 1 << 26 })); } catch (e) { execFileSync('sleep', [String(2 ** k)]); } } throw new Error('falhou: ' + u); };
for (const pais of lista.split(',')) {
  const s = { pais, de, ate, passo: H, escuro: [], pulso: [] };
  for (const [nome, fonte] of [['escuro', 'merit-nt'], ['pulso', 'bgp']]) {
    const v = new Array((t1 - t0) / H).fill(null);
    for (let a = t0; a < t1; a += 60 * 24 * H) {
      const b = Math.min(t1, a + 60 * 24 * H), j = pega(`https://api.ioda.inetintel.cc.gatech.edu/v2/signals/raw/country/${pais}?from=${a}&until=${b}&datasource=${fonte}&maxPoints=1500`);
      const x = j.data?.flat?.()[0]; if (!x) continue; if (x.step !== H) throw new Error(`passo ${x.step} em ${pais} ${fonte}`);
      x.values.forEach((y, i) => { const p = (x.from - t0) / H + i; if (p >= 0 && p < v.length) v[p] = y; });
    }
    s[nome] = v;
  }
  fs.writeFileSync(path.join(pasta, pais + '.json'), JSON.stringify(s));
  console.log(pais, 'horas', s.escuro.length, 'vazias: escuridão', s.escuro.filter(x => x === null).length, 'pulso', s.pulso.filter(x => x === null).length);
}
