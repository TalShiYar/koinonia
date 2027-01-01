import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const AQUI = path.dirname(new URL(import.meta.url).pathname);
export function mundo(seed = 1) {
  const LS = new Map();
  globalThis.window = globalThis; globalThis.localStorage = { getItem: k => LS.has(k) ? LS.get(k) : null, setItem: (k, v) => LS.set(k, String(v)), removeItem: k => LS.delete(k) };
  globalThis.addEventListener = () => {}; globalThis.Worker = class { constructor() { throw new Error('sem worker'); } };
  let t = seed >>> 0; Math.random = () => { t = (t + 0x6D2B79F5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  globalThis.world = { allEntities: new Map() }; globalThis.addGlobalLog = () => {};
  return LS;
}
export async function carregar(arq, extra, tag = '') {
  const src = fs.readFileSync(arq, 'utf8') + '\nexport { ' + extra.join(', ') + ' };\n'; const out = path.join(AQUI, '_' + path.basename(arq, '.js') + tag + '.mjs'); fs.writeFileSync(out, src);
  return import(pathToFileURL(out).href + '?x=' + Date.now() + Math.random());
}
export async function museu(alxArq = path.join(AQUI, 'alx_orig.js')) {
  const M = await carregar(alxArq, ['__alxOficina', '_numKeys', '_hn'], '_h');
  const A = new M.ALEXANDRIA(); const OPS = M.__alxOficina({});
  A._of = { pedir: async (op, args) => OPS[op](args || {}) };
  return { A, M, OPS };
}
// ── dados sintéticos das salas que dependem da rede ──
export function blocosBitcoin(n, t0 = 1798000000, h0 = 930000, r = Math.random) { const B = {}; let t = t0; for (let i = 0; i < n; i++) { B[h0 + i] = Math.round(t); t += -600 * Math.log(1 - r()); } return B; }
export function pulsoSintetico(A, r = Math.random) {
  const fim = Math.floor(1798000000000 / 3600000) * 3600000, raw = { t: fim, wiki: {}, radar: {} }, L = ['ja', 'zh', 'id', 'hi', 'ar', 'ru', 'de', 'fr', 'es', 'pt'], pico = [12, 13, 13, 15, 19, 17, 19, 19, 21, 23];
  const P = ['BR', 'US', 'GB', 'DE', 'IN', 'JP', 'CN', 'NG', 'AU', 'AE'], pp = [23, 1, 19, 18, 16, 11, 13, 20, 9, 17];
  const serie = (pk, am) => { const s = []; for (let i = 24 * 14; i > 0; i--) { const t = fim - i * 3600000, h = new Date(t).getUTCHours(), x = Math.cos(2 * Math.PI * (h - pk) / 24); s.push([t, 1000 * (1 + am * (x + 0.25 * Math.cos(4 * Math.PI * (h - pk) / 24)) + 0.08 * (r() + r() + r() - 1.5))]); } return s; };
  L.forEach((c, i) => { raw.wiki[c] = serie(pico[i], 0.5); }); P.forEach((c, i) => { raw.radar[c] = serie(pp[i], 0.45); });
  A._raw.pulso = raw; A._montarPulso(); return raw;
}
