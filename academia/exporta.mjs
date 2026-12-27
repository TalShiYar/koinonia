// node exporta.mjs <escada|surpresa> saida.json — o que o rival recebe (TODAS as medições de treino) e a banca
import fs from 'fs'; const { ciencias } = await import(process.argv[2] === 'surpresa' ? './surpresa.mjs' : './dados.mjs');
const cs = ciencias(); for (const C of cs) for (const r of [...C.treino, ...C.cega]) if (!(r.y > 0) || !Number.isFinite(r.y)) throw Error(C.id + ' medição inválida');
for (const C of cs) for (const x of C.grade) if (!(C.verdade(x) > 0)) throw Error(C.id + ' banca inválida ' + x);
fs.writeFileSync(process.argv[3], JSON.stringify(cs.map(C => ({ id: C.id, tol: C.tol, piso: C.piso, treino: C.treino, cega: C.cega, grade: C.grade, v: C.grade.map(C.verdade) })))); console.log(cs.map(C => `${C.id}: ${C.treino.length} medições, ${C.cega.length} cegas, banca ${C.grade.length}`).join('\n'));
