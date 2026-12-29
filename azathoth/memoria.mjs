// A memória entre uma hora e outra. Guarda tudo, número por número, e acorda exatamente igual.
import v8 from 'node:v8'; import { gzipSync, gunzipSync } from 'node:zlib'; import { createHash } from 'node:crypto';
import { Mente, Caos, Leitura } from './motor.mjs'; import { Azathoth } from './vida.mjs'; import { Vigia } from './descobertas.mjs';
const mundosDe = M => { const S = new Set(); for (const a of M.alvos) { a.mundos.forEach(m => S.add(m)); a.fila.forEach(f => f.w.forEach(m => S.add(m))); } return S; };
export function guarda(E) {
  for (const M of [E.Z.mente, E.Z.gemeo]) for (const m of mundosDe(M)) if (m.morto) m.cheia = m.seca = m.caos = null;   // mundo devorado não precisa mais de corpo
  const corpo = gzipSync(v8.serialize(E), { level: 4 }); return Buffer.concat([createHash('sha256').update(corpo).digest(), corpo]);
}
export function acorda(buf) {
  const corpo = buf.subarray(32); if (!createHash('sha256').update(corpo).digest().equals(buf.subarray(0, 32))) throw new Error('memória corrompida');
  const E = v8.deserialize(gunzipSync(corpo)), veste = (o, C) => { if (o) Object.setPrototypeOf(o, C.prototype); };
  veste(E.Z, Azathoth); veste(E.vigia, Vigia); for (const M of [E.Z.mente, E.Z.gemeo]) { veste(M, Mente); for (const m of mundosDe(M)) { veste(m.caos, Caos); veste(m.cheia, Leitura); veste(m.seca, Leitura); } }
  return E;
}
