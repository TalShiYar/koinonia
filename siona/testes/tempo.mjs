// O relógio denuncia o espelho? Lê o mundo do dono e mundos falsos, alternados, e compara os tempos. AUC 0,50 = não dá para saber.
// SIONA_BASE=http://127.0.0.1:8799 node siona/testes/tempo.mjs [N]
import { abrirMundo, falar, selar, b64 } from '../siona_nucleo.js';
const base = process.env.SIONA_BASE, N = +(process.argv[2] || 200), casa = 'siona.teste.internal', D = await abrirMundo('Senha_De_Teste_Nao_Usar', casa, 2000), F = []; for (let i = 0; i < 6; i++) F.push(await abrirMundo('palpite' + i, casa, 2000));
const mede = async m => { const t = performance.now(); await falar(m, 'ler', { slot: 'mapa' }, undefined, base); return performance.now() - t; }; for (let i = 0; i < 30; i++) for (const m of [D, ...F]) await mede(m);
const a = [], b = []; for (let i = 0; i < N; i++) { if (i % 2) { a.push(await mede(D)); b.push(await mede(F[i % 6])); } else { b.push(await mede(F[i % 6])); a.push(await mede(D)); } }
let s = 0; for (const x of a) for (const y of b) s += x > y ? 1 : x === y ? 0.5 : 0; const q = v => v.slice().sort((x, y) => x - y)[v.length >> 1].toFixed(2); console.log(`mediana: dono ${q(a)} ms · espelho ${q(b)} ms · AUC ${(s / a.length / b.length).toFixed(3)} (${N} leituras de cada)`);
// Gravar também: a primeira gravação de um intruso novo contra uma gravação do dono.
const grava = async m => { const v = (await falar(m, 'ler', { slot: 'mapa' }, undefined, base)).versao || 0, dados = b64(await selar(m.pubC, m.id, 'mapa', v + 1, { v: 1 })), t = performance.now(), r = await falar(m, 'gravar', { slot: 'mapa', base: v, dados }, undefined, base); if (!r.ok) throw new Error('gravar: ' + JSON.stringify(r)); return performance.now() - t; };
const n = Math.max(20, Math.floor(N / 3)), c = [], d = []; for (let i = 0; i < n; i++) { const novo = await abrirMundo('novo' + i, casa, 2000); if (i % 2) { c.push(await grava(D)); d.push(await grava(novo)); } else { d.push(await grava(novo)); c.push(await grava(D)); } }
s = 0; for (const x of c) for (const y of d) s += x > y ? 1 : x === y ? 0.5 : 0; console.log(`gravar: dono ${q(c)} ms · 1ª vez do intruso ${q(d)} ms · AUC ${(s / c.length / d.length).toFixed(3)} (${n} de cada)`);
