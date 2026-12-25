// Um hub de brinquedo: criaturas que nascem, morrem, descobrem leis e votam. Serve para testar; NÃO é o hub real.
import { Colonia, Conselho, Ouvido, dominioDe } from '../siona_nucleo.js';
export const acaso = s => { let a = s >>> 0; const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; r.um = v => v[Math.floor(r() * v.length)]; r.int = (a, b) => a + Math.floor(r() * (b - a + 1)); return r; };
const V = { var_energy: 'E', var_stamina: 'S', var_health: 'H', var_neighborCount: 'nC', env_meme_x: 'Λ_mm', env_rede_rtt: 'Ω_rtt', var_lab_fis_m: 'm', var_lab_fis_a: 'a', phen_storm: 'φ_st', env_pop: 'P' };
export function expr(r) { const k = Object.keys(V), t = () => r() < 0.7 ? r.um(k) : String(r.int(0, 20)); const c = ['(', t(), r.um(['+', '-', '×']), t(), ')', r.um(['>', '<', '=']), t()]; return { chaves: c, l: c.map(x => V[x] || x).join(' ') }; }
export function hubToy(semente, minutos = 180, t0 = Date.UTC(2026, 11, 24)) {
    const r = acaso(semente), col = new Colonia(), viva = [], ref = []; let id = 0, t = t0;
    const nasce = mae => { const x = { k: `s${semente}#${id++}`, g: mae ? mae.g + 1 : 1, e: 0.4 + r() * 0.5, mae: mae && mae.k, esp: r() < 0.4 ? r.um(['sentidos', 'substrato', 'externo']) : '' }; viva.push(x); col.viu(x.k, x, t); };
    col.lugar('relay', 'wss://koinonia.exemplo.workers.dev/pytronicos', true, t0 - 864e5); col.lugar('platonia', 'https://exemplo.github.io/koinonia/platonia/', true, t0 - 5 * 864e5); col.lugar('notebook', 'http://192.168.0.12:7700/', false, t0 - 3 * 864e5);
    for (let i = 0; i < 8; i++) nasce(null);
    for (let m = 0; m < minutos; m++) {
        t += 60e3;
        for (const x of viva) { x.e = Math.min(1, Math.max(0.02, x.e + (r() - 0.5) * 0.12)); col.viu(x.k, x, t); }
        if (viva.length > 3 && r() < 0.06) col.morreu(viva.splice(r.int(0, viva.length - 1), 1)[0].k, t);
        if (viva.length < 12 && r() < 0.07) nasce(r() < 0.8 ? r.um(viva) : null);
        if (r() < 0.12) { const x = expr(r), a = r.um(viva); if (r() < 0.45) col.lei(x.l, dominioDe(x.chaves), col.porChave.get(a.k).p, r.int(1, 4), t); else ref.push({ d: dominioDe(x.chaves), l: x.l }); }
        const leis = [...col.V.values()]; if (leis.length) { for (let i = 0; i < 2; i++) { const v = r.um(leis); v._q ??= 0.4 + r() * 0.6; col.testou(v.n, r() < v._q); } const d = r.um(leis).d, c = leis.filter(v => v.d === d); if (m % 5 === 0) col.eleger(d, r() < 0.5 ? viva.slice(0, r.int(2, 5)).map(() => ({ lei: r.um(c).n, peso: 0.5 + r() * 0.5 })) : [], t); }
        if (r() < 0.15) { const n = r.um([...col.C.values()]); col.usar(n.n + '.criatura', 1, t); }
        if (m % 10 === 0) col.esmaecer(t);
    }
    return { col, ref, t, viva };
}
