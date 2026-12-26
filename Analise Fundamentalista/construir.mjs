// node construir.mjs : junta molde.html + motor.mjs + dados + lacre em index.html, um arquivo só, que abre até sem rede.
import fs from 'node:fs'; import * as M from './motor.mjs';
const aqui = f => new URL(f, import.meta.url), le = f => fs.readFileSync(aqui(f), 'utf8'), seguro = s => s.replace(/</g, '\\u003c'), D = JSON.parse(le('./dados/balancos.json')), nome = fs.readdirSync(aqui('./palpites')).filter(f => f.endsWith('.json')).sort()[0], lacre = le('./palpites/' + nome), sha = le('./palpites/' + nome.replace('.json', '.sha256')).split(' ')[0];
const motor = le('./motor.mjs'), nomes = Object.keys(M);
const A = M.acervo(D); let e = M.inicio(D); while (e.passo < M.PASSOS.length && !M.PASSOS[e.passo].mexido) e = M.passo(A, e); const porque = {}, top = {}; // o porquê de cada palpite e o que mais pesa para cada criatura
for (const q of ['A', 'B']) { const g = e.agora[q]; g.linhas.forEach((i, a) => { (porque[D.empresas[D.empresa[i]][0]] ||= {})[q] = g.porque[a].map(([j, c, r]) => [j, c > 0 ? 1 : -1, Math.round(50 * (r + 1))]); }); top[q] = g.sabe.flat().map(w => w.map((v, j) => [j, v]).filter(([j]) => !M.SENTIDOS[j].mudo).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, 3).map(([j, v]) => [j, v > 0 ? 1 : -1])); }
const l = JSON.parse(lacre), falta = l.palpites.filter(p => ['A', 'B'].some(q => p[q] !== null && !porque[p.cnpj]?.[q])); if (falta.length) throw new Error('sem porquê: ' + falta.length);
const extra = { lacre, sha, resultado: JSON.parse(le('./resultado.json')), codigos: JSON.parse(le('./dados/codigos.json')), porque, top };
const html = le('./molde.html').replace('/*DADOS*/', () => seguro(JSON.stringify(D))).replace('/*EXTRA*/', () => seguro(JSON.stringify(extra))).replace('/*MOTOR*/', () => '\n' + motor.replace(/^export /gm, '') + `\nreturn{${nomes.join(',')}};\n`);
fs.writeFileSync(aqui('./index.html'), html); console.log('index.html', Math.round(html.length / 1024), 'KB;', nomes.length, 'peças do motor');
