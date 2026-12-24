// ============================================================================
// S.I.O.N.A. · a língua do DNS (RFC 1035, com EDNS do RFC 6891 e motivo de bloqueio do RFC 8914) · v1.0.0 [2026-12-24]
// Só o necessário: ler UMA pergunta, montar respostas A/TXT/vazias, dizer POR QUE algo foi bloqueado, e envelhecer o TTL de
// uma resposta guardada. O que vem de fora passa inteiro, sem ser reescrito. Nada aqui usa rede.
// ============================================================================
const enc = new TextEncoder(), dec = new TextDecoder();
export const TIPO = { A: 1, CNAME: 5, SOA: 6, TXT: 16, AAAA: 28, OPT: 41, ANY: 255 };
export const RC = { OK: 0, FORMATO: 1, FALHA: 2, NAO_EXISTE: 3, NAO_SEI_FAZER: 4, RECUSADO: 5 };

export function lerPergunta(u) {
    if (u.length < 17) return null; const d = new DataView(u.buffer, u.byteOffset, u.byteLength);
    const id = d.getUint16(0), fl = d.getUint16(2); if (fl & 0x8000 || d.getUint16(4) !== 1) return null;
    const p = []; let i = 12, tam = 0;
    while (i < u.length && u[i]) { const n = u[i]; if (n > 63 || i + 1 + n >= u.length || (tam += n + 1) > 254) return null; p.push(dec.decode(u.subarray(i + 1, i + 1 + n))); i += n + 1; }
    if (i + 5 > u.length) return null;
    const tipo = d.getUint16(i + 1), classe = d.getUint16(i + 3), fim = i + 5; let edns = null, j = fim;
    for (let k = d.getUint16(6) + d.getUint16(8) + d.getUint16(10); k > 0 && j < u.length; k--) {     // procura o OPT entre os adicionais
        const e = pulaNome(u, j); if (e < 0 || e + 10 > u.length) break;
        const t = d.getUint16(e); if (t === TIPO.OPT) edns = { tam: Math.max(512, d.getUint16(e + 2)), DO: !!(d.getUint32(e + 4) & 0x8000) };
        j = e + 10 + d.getUint16(e + 8);
    }
    return { id, rd: (fl >> 8) & 1, op: (fl >> 11) & 15, nome: p.join('.').toLowerCase(), tipo, classe, fim, edns, bruto: u };
}
function pulaNome(u, i) { while (i < u.length) { const n = u[i]; if (n === 0) return i + 1; if (n >= 192) return i + 2; i += n + 1; } return -1; }

/** perg: o que lerPergunta devolveu. resp: [{tipo, ttl, dados}] sobre o próprio nome perguntado. motivo: texto que explica um bloqueio. */
export function responder(perg, rcode, resp = [], { aa = false, motivo = null, limite = 65535, ttlNeg = 30 } = {}) {
    const q = perg.bruto.subarray(12, perg.fim), partes = [], cab = new Uint8Array(12), d = new DataView(cab.buffer);
    let n = 12 + q.length, na = 0, cortado = false; const op = perg.edns ? montaOpt(motivo) : null, folga = op ? op.length : 0;
    const soa = !resp.length && (rcode === 0 || rcode === 3) ? montaSoa(ttlNeg) : null;
    for (const r of resp) { const h = new Uint8Array(12 + r.dados.length), v = new DataView(h.buffer); v.setUint16(0, 0xc00c); v.setUint16(2, r.tipo); v.setUint16(4, 1); v.setUint32(6, r.ttl); v.setUint16(10, r.dados.length); h.set(r.dados, 12); if (n + h.length + folga > limite) { cortado = true; break; } partes.push(h); n += h.length; na++; }
    d.setUint16(0, perg.id); d.setUint16(2, 0x8080 | (aa ? 0x0400 : 0) | (cortado ? 0x0200 : 0) | (perg.op << 11) | (perg.rd << 8) | rcode);
    d.setUint16(4, 1); d.setUint16(6, na); if (soa && n + soa.length + folga <= limite) { partes.push(soa); n += soa.length; d.setUint16(8, 1); } if (op) { partes.push(op); d.setUint16(10, 1); }
    const s = new Uint8Array(n + folga); s.set(cab); s.set(q, 12); let i = 12 + q.length; for (const p of partes) { s.set(p, i); i += p.length; } return s;
}
// Extended DNS Error 15 ("Blocked") com o motivo por extenso: o DNS explica a recusa em vez de só recusar.
function montaOpt(motivo) {
    let m = motivo ? enc.encode(motivo).slice(0, 180) : null; while (m && m.length && (m[m.length - 1] & 0xc0) === 0x80) m = m.slice(0, -1); if (m && m.length && m[m.length - 1] >= 0xc0) m = m.slice(0, -1);
    const o = new Uint8Array(11 + (m ? 6 + m.length : 0)), v = new DataView(o.buffer); v.setUint16(1, TIPO.OPT); v.setUint16(3, 1232); v.setUint16(9, o.length - 11);
    if (m) { v.setUint16(11, 15); v.setUint16(13, 2 + m.length); v.setUint16(15, 15); o.set(m, 17); } return o;
}
const nomeFio = n => { const p = n.split('.').filter(Boolean).map(x => enc.encode(x)), u = new Uint8Array(p.reduce((s, x) => s + x.length + 1, 1)); let i = 0; for (const x of p) { u[i] = x.length; u.set(x, i + 1); i += x.length + 1; } return u; };
function montaSoa(ttl) {                                       // diz por quanto tempo o "não existe" pode ser lembrado
    const z = nomeFio('siona.internal'), r = nomeFio('operador.siona.internal'), L = z.length + r.length + 20, u = new Uint8Array(z.length + 10 + L), v = new DataView(u.buffer); let i = z.length; u.set(z);
    v.setUint16(i, TIPO.SOA); v.setUint16(i + 2, 1); v.setUint32(i + 4, ttl); v.setUint16(i + 8, L); i += 10; u.set(z, i); u.set(r, i + z.length); i += z.length + r.length; for (const x of [1, 600, 300, 3600, ttl]) { v.setUint32(i, x); i += 4; } return u;
}
export const dadosA = ip => Uint8Array.from(ip.split('.').map(Number));
export function dadosTXT(linha) { const b = enc.encode(linha), p = []; for (let i = 0; i < b.length || i === 0;) { let f = Math.min(b.length, i + 255); while (f < b.length && (b[f] & 0xc0) === 0x80) f--; p.push(b.subarray(i, f)); i = f; if (!b.length) break; } const u = new Uint8Array(p.reduce((s, x) => s + x.length + 1, 0)); let i = 0; for (const x of p) { u[i] = x.length; u.set(x, i + 1); i += x.length + 1; } return u; }

/** Onde estão os TTLs de uma resposta (para guardá-la e devolvê-la já envelhecida). null = resposta torta: não guarde. */
export function ttls(u) {
    if (u.length < 12) return null; const d = new DataView(u.buffer, u.byteOffset, u.byteLength), pos = []; let i = 12, min = Infinity;
    for (let q = d.getUint16(4); q > 0; q--) { i = pulaNome(u, i); if (i < 0) return null; i += 4; }
    for (let n = d.getUint16(6) + d.getUint16(8) + d.getUint16(10); n > 0; n--) { i = pulaNome(u, i); if (i < 0 || i + 10 > u.length) return null; if (d.getUint16(i) !== TIPO.OPT) { const t = d.getUint32(i + 4); pos.push(i + 4); if (t < min) min = t; } i += 10 + d.getUint16(i + 8); if (i > u.length) return null; }
    return { pos, min: min === Infinity ? 0 : min, rcode: d.getUint16(2) & 15 };
}
export function envelhecer(u, pos, segundos, id) { const c = u.slice(), d = new DataView(c.buffer); d.setUint16(0, id); for (const p of pos) d.setUint32(p, Math.max(1, d.getUint32(p) - segundos)); return c; }
export const daZona = (nome, zona) => nome === zona || nome.endsWith('.' + zona);
