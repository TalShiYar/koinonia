import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [, , kern, arq] = process.argv;
const { BaseMM } = await import(kern);
const b = new BaseMM(); let erroLeitura = null;
try { b.ler(fs.readFileSync(arq, 'utf8')); } catch (e) { erroLeitura = e.message; }
const meus = new Set(); if (!erroLeitura) for (const [r] of b.verificarTudo().falhas) meus.add(r);
let out = ''; try { out = execFileSync('./knife/bin/metamath-knife', ['--verify', arq], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { out = (e.stdout || '') + (e.stderr || ''); }
out = out.replace(/\x1b\[[0-9;]*m/g, '');
const L = out.split('\n'), deles = new Set();
for (let i = 0; i < L.length; i++) { if (/-->\s+\S+:\d+:\d+/.test(L[i])) { for (let j = i + 1; j < i + 4 && j < L.length; j++) { const m = L[j].match(/([A-Za-z0-9._-]+) \$[pae](\s|$)/); if (m) { deles.add(m[1]); break; } } } }
const muts = JSON.parse(fs.readFileSync(arq + '.json', 'utf8'));
const porTipo = {}; for (const [k, lab] of muts) { porTipo[k] ??= { n: 0, meu: 0, knife: 0 }; porTipo[k].n++; if (meus.has(lab)) porTipo[k].meu++; if (deles.has(lab)) porTipo[k].knife++; }
const soMeu = [...meus].filter(x => !deles.has(x)), soDeles = [...deles].filter(x => !meus.has(x));
console.log(JSON.stringify({ arq, erroLeitura, meus: meus.size, knife: deles.size, iguais: soMeu.length === 0 && soDeles.length === 0, soMeu: soMeu.slice(0, 10), soKnife: soDeles.slice(0, 10), porTipo }));
