// O motor dos trimestres nos Estados Unidos: o motor_tri.mjs (citado no segundo lacre do Brasil) com duas trocas feitas na hora de carregar: o motor é o motor_eua.mjs, e a prova de cada ano é em 30 de setembro, não em 26 de dezembro.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const troca = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('motor_tri.mjs mudou: não achei ' + a); return s.replace(a, () => b); }, pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'tri-')), arq = path.join(pasta, 'motor_tri_eua.mjs');
fs.writeFileSync(arq, troca(troca(fs.readFileSync(new URL('./motor_tri.mjs', import.meta.url), 'utf8'), "'./motor.mjs'", JSON.stringify(new URL('./motor_eua.mjs', import.meta.url).href)), 'M.dia(ano, 12, 27)', 'M.dia(ano, 10, 1)'));
const T = await import(pathToFileURL(arq).href); fs.rmSync(pasta, { recursive: true });
export default T;
