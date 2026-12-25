// ============================================================================
// S.I.O.N.A. — Sistema de Identidades Ocultas e Nomes Animados · núcleo · v1.0.0 [2026-12-24]
//
// O que é: a parte comum do DNS do Pytronicos. Roda igual no hub (navegador), no computador (Node ≥ 20) e no Worker.
//   Aqui não há rede, tela nem relógio próprio: quem chama passa a hora. Por isso tudo é testável no Node.
//
// Analogia: a cidade que não está no mapa. A senha não abre um portão: ela diz EM QUE CIDADE você chega.
//   Senha certa → a sua cidade. Senha errada → outra cidade, também com ruas, gente e leis. Nenhum guarda diz "errado".
//
// Quatro peças:
//   1. MUNDO     a senha vira duas chaves (uma assina, outra abre). O id do mundo é o hash da chave que assina.
//   2. ENVELOPE  o mapa inteiro vai num envelope de tamanho fixo que só a chave do mundo abre (ECIES P-256 + AES-GCM).
//                O servidor nunca vê a senha nem nomes, e nem sabe QUAL nome foi consultado: a consulta é feita no aparelho.
//   3. COLÔNIA   os nomes vivos: nascem, são usados, disputam cadeira por voto, esmaecem e morrem, sempre com motivo escrito.
//   4. ESPELHO   o gerador do mundo falso. Usa as MESMAS funções de motivo e de nome do mundo real, os números sorteados dos
//                números reais e, no lugar das leis provadas, as hipóteses que as próprias criaturas REFUTARAM.
//
// Limites (medidos ou conhecidos): ver RELATORIO e LEIA-ME. O principal: o espelho engana quem não tem com o que comparar.
// ============================================================================
export const VERSAO = '1.0.0';
export const ZONA = 'siona.internal';                 // .internal é reservado pela ICANN para uso privado: nunca existirá na internet
export const ITER = 600000;                           // PBKDF2-HMAC-SHA256, o número recomendado pela OWASP
export const TAM = { mapa: 32768, rastro: 8192, avisos: 8192 };   // tamanho fixo do conteúdo: o tamanho não conta nada a ninguém
export const SOBRA = 1 + 65 + 12 + 16;                // versão + chave efêmera + iv + selo do GCM

const enc = new TextEncoder(), dec = new TextDecoder();
const S = () => globalThis.crypto.subtle;
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const junta = (...p) => { const n = p.reduce((s, a) => s + a.length, 0), r = new Uint8Array(n); let i = 0; for (const a of p) { r.set(a, i); i += a.length; } return r; };
export function b64(u8) { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
export const unb64 = s => Uint8Array.from(atob(String(s).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
export const sha = async b => new Uint8Array(await S().digest('SHA-256', typeof b === 'string' ? enc.encode(b) : b));

// ------------------------------------------------------------------ 1. MUNDO: da senha às chaves
async function hkdf(ikm, info, n, sal = new Uint8Array(0)) {
    const k = await S().importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
    return new Uint8Array(await S().deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: sal, info: enc.encode(info) }, k, n * 8));
}
const ORDEM = 0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551n;
const PK8 = Uint8Array.from('3041020100301306072a8648ce3d020106082a8648ce3d030107042730250201010420'.match(/../g).map(h => parseInt(h, 16)));
// 48 bytes → número em [1, ordem) → chave P-256. O navegador, o Node e o Worker calculam a chave pública sozinhos a partir daí.
async function chaveP256(semente48, algo, usos) {
    let v = 0n; for (const x of semente48) v = (v << 8n) | BigInt(x);
    v = v % (ORDEM - 1n) + 1n;
    const d = new Uint8Array(32); for (let i = 31; i >= 0; i--) { d[i] = Number(v & 255n); v >>= 8n; }
    const p8 = junta(PK8, d), alg = { name: algo, namedCurve: 'P-256' };
    const j = await S().exportKey('jwk', await S().importKey('pkcs8', p8, alg, true, usos));
    return { priv: await S().importKey('pkcs8', p8, alg, false, usos), pub: junta(new Uint8Array([4]), unb64(j.x), unb64(j.y)) };
}
/** "https://Siona.Exemplo.workers.dev/qualquer" → "siona.exemplo.workers.dev": o endereço entra no sal, então é preciso escrevê-lo igual em todo lugar. */
export const casaDe = u => { const t = String(u || '').trim(); return new URL(/^https?:\/\//i.test(t) ? t : 'https://' + t).host.toLowerCase(); };
export const idDe = async pubA => b64(await sha(pubA)).slice(0, 22);

// Selo: 3 figuras. Serve para VOCÊ perceber que digitou errado (chance de um engano passar: 1 em 32 768) sem que o programa precise dizer "errado".
const FIG = ['🌵', '🔱', '🌙', '🔥', '🐙', '🗝️', '🌊', '🍄', '🦉', '⚓', '🌻', '🎲', '🐝', '🧭', '🌋', '🎻', '🦀', '🪁', '🍇', '🛶', '🐢', '🧊', '🌽', '🪶', '🦋', '🏺', '🍋', '🎈', '🐌', '🪵', '🌈', '🧲'];

/** A senha entra aqui e não sai: devolve chaves não exportáveis, o id público, o selo e a senha-de-porta para o Chrome. Demora de propósito. */
export async function abrirMundo(senha, endereco, iter = ITER) {
    const s = String(senha).normalize('NFC').trim(); if (!s) throw new Error('senha vazia');
    const casa = casaDe(endereco);
    const k = await S().importKey('raw', enc.encode(s), 'PBKDF2', false, ['deriveBits']);
    const base = new Uint8Array(await S().deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('siona/1|' + casa), iterations: iter }, k, 256));
    const A = await chaveP256(await hkdf(base, 'assina', 48), 'ECDSA', ['sign']);
    const C = await chaveP256(await hkdf(base, 'abre', 48), 'ECDH', ['deriveBits']);
    const f = await hkdf(base, 'selo', 3), porta = b64(await hkdf(base, 'porta', 18));
    base.fill(0);
    return { casa, id: await idDe(A.pub), selo: [...f].map(x => FIG[x & 31]).join(' '), porta, privA: A.priv, privC: C.priv, pubA: b64(A.pub), pubC: b64(C.pub) };
}

/** Conversa com o servidor. Um pedido "simples" (texto puro): o navegador não precisa perguntar antes, e gasta-se metade da cota. */
export async function falar(m, op, extra = {}, buscar = globalThis.fetch.bind(globalThis), base = null) {
    const r = await buscar((base || 'https://' + m.casa) + '/m', { method: 'POST', body: await pedir(m, op, extra), headers: { 'content-type': 'text/plain' } });
    const j = await r.json(); if (j.erro) throw Object.assign(new Error(j.erro), { agora: j.agora }); return j;
}
/** Lê e abre um envelope. null = vazio ou nada mudou. */
export async function lerSlot(m, slot, tenho, buscar, base) {
    const j = await falar(m, 'ler', { slot, tenho }, buscar, base); if (j.vazio || j.igual) return { ...j, obj: null };
    return { versao: j.versao, em: j.em, obj: await abrir(m, slot, j.versao, unb64(j.dados)) };
}

// ------------------------------------------------------------------ pedido assinado (uma só forma para todas as operações)
const textoPedido = (p, hash) => ['SIONA1', p.id, p.op, p.slot || '', p.em, p.nc, hash].join('|');
export async function pedir(m, op, extra = {}, agora = Date.now()) {
    const { slot = '', ...corpo } = extra, c = JSON.stringify(corpo);
    const p = { v: 1, id: m.id, pa: m.pubA, pc: m.pubC, op, slot, em: agora, nc: b64(crypto.getRandomValues(new Uint8Array(9))), c };
    p.ass = b64(new Uint8Array(await S().sign({ name: 'ECDSA', hash: 'SHA-256' }, m.privA, enc.encode(textoPedido(p, b64(await sha(c)))))));
    return JSON.stringify(p);
}
/** '' = pedido bem formado e assinado pela chave cujo hash é o id. NÃO diz se o mundo é o verdadeiro. */
export async function conferirPedido(p, agora, folga = 600000) {
    if (!p || p.v !== 1 || ['id', 'pa', 'pc', 'op', 'slot', 'nc', 'c', 'ass'].some(k => typeof p[k] !== 'string') || !Number.isFinite(p.em)) return 'formato';
    if (Math.abs(agora - p.em) > folga) return 'relogio';
    const pa = unb64(p.pa), pc = unb64(p.pc);
    if (pa.length !== 65 || pc.length !== 65 || await idDe(pa) !== p.id) return 'formato';
    const k = await S().importKey('raw', pa, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    return await S().verify({ name: 'ECDSA', hash: 'SHA-256' }, k, unb64(p.ass), enc.encode(textoPedido(p, b64(await sha(p.c))))) ? '' : 'assinatura';
}

// ------------------------------------------------------------------ 2. ENVELOPE de tamanho fixo
const correr = async (u8, T) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(T)).arrayBuffer());
async function chaveEnvelope(bits, efPub, pubC) {
    const k = await hkdf(new Uint8Array(bits), 'envelope', 44, junta(efPub, pubC));
    return { k: await S().importKey('raw', k.subarray(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']), iv: k.subarray(32) };
}
const rotulo = (id, slot, versao) => enc.encode(`siona/1|${id}|${slot}|${versao}`);
/** semente (48 bytes) só é usada pelo Worker no espelho: o mesmo espelho lido duas vezes dá o MESMO envelope, como acontece com o verdadeiro. */
export async function selar(pubC64, id, slot, versao, obj, semente = null) {
    const pubC = unb64(pubC64), z = await correr(enc.encode(JSON.stringify(obj)), new CompressionStream('gzip')), T = TAM[slot];
    if (z.length + 4 > T) throw new RangeError(`cheio: ${z.length} de ${T} bytes`);
    const claro = new Uint8Array(T); new DataView(claro.buffer).setUint32(0, z.length); claro.set(z, 4);
    const ef = await chaveP256(semente || crypto.getRandomValues(new Uint8Array(48)), 'ECDH', ['deriveBits']);
    const pub = await S().importKey('raw', pubC, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const E = await chaveEnvelope(await S().deriveBits({ name: 'ECDH', public: pub }, ef.priv, 256), ef.pub, pubC);
    const c = new Uint8Array(await S().encrypt({ name: 'AES-GCM', iv: E.iv, additionalData: rotulo(id, slot, versao) }, E.k, claro));
    return junta(new Uint8Array([1]), ef.pub, E.iv, c);
}
export async function abrir(m, slot, versao, dados) {
    if (dados[0] !== 1 || dados.length !== TAM[slot] + SOBRA) throw new Error('envelope estranho');
    const efPub = dados.slice(1, 66), pub = await S().importKey('raw', efPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const E = await chaveEnvelope(await S().deriveBits({ name: 'ECDH', public: pub }, m.privC, 256), efPub, unb64(m.pubC));
    const claro = new Uint8Array(await S().decrypt({ name: 'AES-GCM', iv: dados.slice(66, 78), additionalData: rotulo(m.id, slot, versao) }, E.k, dados.slice(78)));
    const n = new DataView(claro.buffer).getUint32(0);
    return JSON.parse(dec.decode(await correr(claro.slice(4, 4 + n), new DecompressionStream('gzip'))));
}

// ÂNCORA (opcional): palavra sorteada que só os SEUS aparelhos guardam. Com ela, o aparelho percebe se o servidor trocou o mapa.
// Sem ela, o campo `mac` é só um punhado de letras, igual ao do espelho: por isso ele não denuncia o espelho a ninguém.
export const novaAncora = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return [...crypto.getRandomValues(new Uint8Array(20))].map((x, i) => (i && i % 5 === 0 ? '-' : '') + A[x & 31]).join(''); };
async function macDe(ancora, id, versao, mundo) {
    const { mac, ...resto } = mundo, k = await S().importKey('raw', await hkdf(enc.encode(ancora.toUpperCase().replace(/[^A-Z2-9]/g, '')), 'ancora|' + id, 32), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    return b64(new Uint8Array(await S().sign('HMAC', k, enc.encode(versao + '|' + JSON.stringify(resto))))).slice(0, 22);
}
export async function ancorar(mundo, ancora, id, versao) { mundo.mac = ancora ? await macDe(ancora, id, versao, mundo) : b64(crypto.getRandomValues(new Uint8Array(16))); return mundo; }
export const ancoraConfere = async (mundo, ancora, id, versao) => mundo.mac === await macDe(ancora, id, versao, mundo);

// ------------------------------------------------------------------ acaso forte e reproduzível (AES-CTR sobre zeros)
export async function fluxo(chave16, bloco, n = 256) {
    const k = await S().importKey('raw', chave16, 'AES-CTR', false, ['encrypt']), ctr = new Uint8Array(16); new DataView(ctr.buffer).setUint32(0, bloco >>> 0); new DataView(ctr.buffer).setUint32(4, Math.floor(bloco / 2 ** 32));
    const z = new DataView(await S().encrypt({ name: 'AES-CTR', counter: ctr, length: 32 }, k, new Uint8Array(n * 4))); let i = 0;
    const r = () => z.getUint32((i++ % n) * 4) / 4294967296;
    r.um = v => v[Math.floor(r() * v.length)]; r.int = (a, b) => a + Math.floor(r() * (b - a + 1));
    return r;
}

// ------------------------------------------------------------------ nomes
const SIL = []; for (const c of ['b', 'd', 'f', 'g', 'j', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'z', 'lh', 'nh']) for (const v of 'aeiou') SIL.push(c + v);
const FEIO = /put|foda|fode|pica|cuz|bund|rola|viad|merd|peni|vagi|caga|pinto|teta|puni/;
const ULT = w => /(?:lh|nh|[bdfgjlmnprstvz])[aeiou]$/.exec(w)?.[0] || 'na';
/** A filha começa com a última sílaba da mãe: zarimo → moluve → vedano. A linhagem se ouve. */
export function cunhar(r, nomeDaMae = null) {
    for (let t = 0; t < 20; t++) { const w = (nomeDaMae ? ULT(nomeDaMae) : r.um(SIL)) + r.um(SIL) + r.um(SIL); if (!FEIO.test(w)) return w; }
    return 'siona';
}
const acasoDe = semente => { let a = semente >>> 0; const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; r.um = v => v[Math.floor(r() * v.length)]; return r; };
const fnv = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } h ^= h >>> 16; h = Math.imul(h, 0x45d9f3b); return (h ^ (h >>> 16)) >>> 0; };

export const DOMINIOS = ['sentidos', 'rede', 'mercado', 'fisica', 'geologia', 'astronomia', 'terra', 'ecologia', 'modelagem', 'quimica', 'estatistica', 'substrato', 'cultura', 'estrutura', 'fenomenos', 'anima', 'aritmetica', 'externo'];
/** A mesma divisão de assuntos da T.H.E.M.I.S. (classificaChave), por maioria das variáveis da lei. */
export function dominioDe(chaves) {
    const V = new Map(), LAB = { fis: 3, geo: 4, ast: 5, ter: 6, eco: 7, mod: 8, qui: 9, est: 10 };
    for (const k of chaves || []) {
        if (typeof k !== 'string') continue; let d = -1;
        if (/^var_(net|gate)_/.test(k)) d = 1; else if (k.startsWith('var_mkt_')) d = 2; else if (k.startsWith('var_lab_')) d = LAB[k.slice(8, 11)] ?? -1;
        else if (k.startsWith('var_test_')) d = 16; else if (k.startsWith('var_anima_')) d = 15; else if (k.startsWith('phen_')) d = 14;
        else if (/^env_(ponte|rede)_/.test(k)) d = 17; else if (/^env_(meme|noosphere|legado)/.test(k)) d = 12; else if (/^env_(cause|eigen|topos|pop)/.test(k)) d = 13;
        else if (k.startsWith('env_')) d = 11; else if (k.startsWith('var_')) d = 0;
        if (d >= 0) V.set(d, (V.get(d) || 0) + 1);
    }
    let m = 16, n = 0; for (const [d, c] of V) if (c > n) { m = d; n = c; }   // sem variável do mundo: matemática pura → aritmetica
    return DOMINIOS[m];
}
export const rotuloValido = n => /^[a-z0-9]([a-z0-9-]{0,40}[a-z0-9])?$/.test(n);

// ------------------------------------------------------------------ os MOTIVOS (usados pelo mundo real e pelo espelho: a mesma frase, a mesma letra)
const pc = x => Math.round(x * 100) + '%';
const idade = ms => ms < 5400e3 ? Math.max(1, Math.round(ms / 60e3)) + ' min' : ms < 129600e3 ? Math.round(ms / 3600e3) + ' h' : Math.round(ms / 86400e3) + ' dias';
export const MOTIVO = {
    nasceu: (mae, g) => mae ? `herdei "${ULT(mae)}" de ${mae}; geração ${g}` : `fundadora: ninguém me deu nome, geração ${g}`,
    lembrada: (n, ms) => `morreu, mas o nome fica: chamada ${n}× · última há ${idade(ms)}`,
    esquecida: ms => `ninguém chamou por ${idade(ms)}`,
    provada: (a, h) => `${a} descobriu; provada ${h}×`,
    candidata: (ok, n) => `não vence a cadeira: verdadeira em ${ok} de ${n} testes`,
    voto: (v, t, p, ok, n) => `${v} de ${t} juízas (peso ${p.toFixed(1)}); na eleição, verdadeira em ${ok} de ${n} testes`,
    semQuorum: (ok, n) => `sem quórum de juízas; na última eleição ficou por provas: ${ok} de ${n} testes`,
    metronomo: (n, s, cv) => `chama de ${s} em ${s} s com variação de ${pc(cv)} (${n} vezes): relógio, não gente`,
    teimoso: (n, f) => `falhou ${f} de ${n} vezes e continua insistindo`,
    guloso: (n, q) => `sozinho é ${pc(q)} de todas as chamadas (${n})`,
    manual: () => 'decisão do operador'
};

// ------------------------------------------------------------------ 3. COLÔNIA: os nomes vivos
export const REGRA = { MAX_C: 96, MAX_V: 48, MEIA_C: 6 * 3600e3, MEIA_V: 72 * 3600e3, MORRE: 0.1, HISTERESE: 1.1, QUORUM: 2 };
const wilson = (ok, n) => { if (!n) return 0; const p = ok / n, z = 1.64, d = 1 + z * z / n; return (p + z * z / (2 * n) - z * Math.sqrt((p * (1 - p) + z * z / (4 * n)) / n)) / d; };
/** Escopo: um hub. Memória: ≤ 96 criaturas + 48 leis. Toda operação é O(1), fora esmaecer/exportar/eleger, O(nomes). */
export class Colonia {
    constructor() { this.C = new Map(); this.V = new Map(); this.porChave = new Map(); this.lugares = new Map(); this.bloqueios = new Map(); this.eventos = []; this.cadeiras = new Map(); }
    _ev(t, txt) { this.eventos.push({ t, txt }); if (this.eventos.length > 40) this.eventos.shift(); }
    _livre(w) { let n = w, k = 2; const usados = new Set([...this.C.values()].map(c => c.p)); while (usados.has(n)) n = w + k++; return n; }

    /** chave = linhagem#id (estável na sessão). Devolve o registro; na primeira vez, a criatura nasce com nome. */
    viu(chave, d, t) {
        let c = this.porChave.get(chave);
        if (!c) {
            const mae = d.mae ? this.porChave.get(d.mae) : null, p = this._livre(cunhar(acasoDe(fnv(chave)), mae && mae.p)), asc = mae ? mae.n.split('.').slice(0, 2) : [];
            c = { n: [p, ...asc].join('.'), p, g: d.g || 1, nasc: t, s: 1, u: 0, ult: t, viva: 1, esp: '', e: 0, por: MOTIVO.nasceu(mae && mae.p, d.g || 1), chave };
            this.porChave.set(chave, c); this.C.set(c.n, c); this._ev(t, `${c.p} nasceu: ${c.por}`);
        }
        c.viva = 1; c.e = clamp(Math.round(d.e * 100), 0, 100); if (d.esp) c.esp = d.esp; c.g = d.g || c.g; c.visto = t;
        return c;
    }
    morreu(chave, t) { const c = this.porChave.get(chave); if (!c || !c.viva) return; c.viva = 0; c.e = 0; c.ult = Math.max(c.ult, t); c.por = MOTIVO.lembrada(c.u, 0); this._ev(t, `${c.p} morreu; o nome fica enquanto alguém chamar`); }

    /** Uma lei provada ganha nome próprio tirado do texto: o mesmo texto dá sempre o mesmo nome, em qualquer aparelho. */
    lei(texto, dominio, autora, provas, t, chaves = null) {
        const n = `${cunhar(acasoDe(fnv(texto)))}.${dominio}`; let v = this.V.get(n);
        if (!v) { v = { n, d: dominio, l: texto.slice(0, 160), a: autora, nasc: t, s: 1, u: 0, ult: t, ok: 0, nt: 0, c: 0, por: MOTIVO.provada(autora, provas) }; this.V.set(n, v); this._ev(t, `${autora} batizou uma lei: ${n}`); }
        if (chaves) v.chaves = chaves; v.pv = provas;
        return v;
    }
    testou(nome, certo) { const v = this.V.get(nome); if (!v) return; if (v.nt >= 400) { v.nt = v.nt >> 1; v.ok = v.ok >> 1; } v.nt++; if (certo) v.ok++; if (!v.c && v.nt >= 4) v.por = MOTIVO.candidata(v.ok, v.nt); }

    /** votos: [{quem, lei, peso}]. A cadeira do assunto muda só se a desafiante passar a dona em 10%. */
    eleger(dominio, votos, t) {
        const cand = [...this.V.values()].filter(v => v.d === dominio); if (!cand.length) return null;
        const dona = cand.find(v => v.c), soma = new Map(); let peso = 0; const val = votos.filter(v => v.peso > 0 && this.V.get(v.lei)?.d === dominio);
        for (const v of val) { const s = soma.get(v.lei) || { p: 0, n: 0 }; s.p += v.peso; s.n++; soma.set(v.lei, s); peso += v.peso; }
        let nova, por; const quorum = val.length >= REGRA.QUORUM;
        if (quorum) {
            const [n, s] = [...soma].sort((a, b) => b[1].p - a[1].p)[0]; nova = this.V.get(n);
            if (dona && dona !== nova && s.p < (soma.get(dona.n)?.p || 0) * REGRA.HISTERESE) nova = dona;
            const q = soma.get(nova.n) || { p: 0, n: 0 }; por = MOTIVO.voto(q.n, val.length, q.p, nova.ok, nova.nt);
        } else {
            nova = cand.slice().sort((a, b) => wilson(b.ok, b.nt) - wilson(a.ok, a.nt) || (b.pv || 0) - (a.pv || 0))[0];
            if (dona && dona !== nova && wilson(nova.ok, nova.nt) < wilson(dona.ok, dona.nt) * REGRA.HISTERESE) nova = dona;
            por = MOTIVO.semQuorum(nova.ok, nova.nt);
        }
        if (dona !== nova) { if (dona) { dona.c = 0; dona.por = MOTIVO.candidata(dona.ok, dona.nt); } nova.c = 1; this._ev(t, `${dominio}.verdade agora responde ${nova.n}: ${por}`); }
        nova.por = por; return { nova: nova.n, por, quorum, peso };
    }
    usar(nome, peso, t) { const r = this.achar(nome)?.r; if (!r || r.s === undefined) return false; this._esm(r, r.nt === undefined ? REGRA.MEIA_C : REGRA.MEIA_V, t); r.s = Math.min(20, r.s + peso); if (peso >= 1) r.u++; r.ult = t; return true; }
    _esm(r, meia, t) { const dt = t - (r.te ?? r.nasc); if (dt > 0) { r.s *= Math.pow(0.5, dt / meia); r.te = t; } }

    /** O tempo passa. Viva não some; morta e lei somem quando ninguém chama; acima do teto, sai a mais fraca. */
    esmaecer(t) {
        for (const c of this.C.values()) { this._esm(c, REGRA.MEIA_C, t); if (c.viva) c.s = Math.max(c.s, 0.5); else c.por = MOTIVO.lembrada(c.u, t - c.ult); }
        for (const v of this.V.values()) { this._esm(v, REGRA.MEIA_V, t); if (v.c) v.s = Math.max(v.s, 0.5); }
        const tira = (M, max) => { const f = [...M.values()].filter(r => !(r.viva || r.c)).sort((a, b) => a.s - b.s); for (const r of f) if (r.s < REGRA.MORRE || M.size > max) { M.delete(r.n); if (r.chave) this.porChave.delete(r.chave); this._ev(t, `${r.n} sumiu: ${MOTIVO.esquecida(t - r.ult)}`); } };
        tira(this.C, REGRA.MAX_C); tira(this.V, REGRA.MAX_V);
    }
    lugar(n, u, publico, t) { if (!rotuloValido(n)) throw new Error('nome de lugar: só letras minúsculas sem acento, números e hífen'); if (u && !/^(https?|wss?):\/\/[^\s]+$/i.test(u)) throw new Error('endereço precisa começar com http, https, ws ou wss'); this.lugares.set(n, u ? { n, u, p: publico ? 1 : 0, em: t } : { n, u: '', p: 0, em: t, x: 1 }); }
    bloquear(h, a, por, t, sim = true) { this.bloqueios.set(h, sim ? { h, a, por, em: t } : { h, a, por, em: t, x: 1 }); }

    /** Resolve "relay.lugar", "moluve.zarimo.criatura", "rede.verdade", "bufa.rede.verdade" (com ou sem .siona.internal). O(1). */
    achar(nome) { return acharEm(this, nome); }

    exportar(t) {
        const Cs = [...this.C.values()].sort((a, b) => b.viva - a.viva || b.s - a.s).slice(0, REGRA.MAX_C), Vs = [...this.V.values()].sort((a, b) => b.c - a.c || b.s - a.s).slice(0, REGRA.MAX_V), k = x => +x.toFixed(2);
        return {
            v: 1, em: t, lugares: [...this.lugares.values()], bloqueios: [...this.bloqueios.values()].slice(-64),
            criaturas: Cs.map(c => ({ n: c.n, g: c.g, viva: c.viva, e: c.e, esp: c.esp, nasc: c.nasc, s: k(c.s), u: c.u, ult: c.ult, por: c.por })),
            verdades: Vs.map(v => ({ n: v.n, d: v.d, l: v.l, a: v.a, nasc: v.nasc, s: k(v.s), u: v.u, ult: v.ult, ok: v.ok, nt: v.nt, c: v.c, por: v.por }))
        };
    }
    /** Junta um mapa vindo de fora (sessão anterior, outro aparelho). O que é mais novo vence; nada daqui é apagado. */
    importar(m, t) {
        const novo = (M, r) => { const a = M.get(r.n ?? r.h); if (!a || r.em > a.em) M.set(r.n ?? r.h, { ...r }); };
        for (const l of m.lugares || []) novo(this.lugares, l); for (const b of m.bloqueios || []) novo(this.bloqueios, b);
        const recente = t - m.em < 900e3;
        for (const c of m.criaturas || []) if (!this.C.has(c.n)) { const viva = c.viva && recente ? 1 : 0; this.C.set(c.n, { ...c, p: c.n.split('.')[0], viva, te: m.em, por: viva ? c.por : MOTIVO.lembrada(c.u, t - c.ult) }); }
        for (const v of m.verdades || []) { const a = this.V.get(v.n); if (!a) this.V.set(v.n, { ...v, te: m.em, c: v.c && ![...this.V.values()].some(x => x.d === v.d && x.c) ? 1 : 0 }); else if (v.nt > a.nt) { a.ok = v.ok; a.nt = v.nt; } }
    }
}
/** Procura num mapa solto (o que o computador lê) ou numa Colônia. */
export function acharEm(m, nome) {
    const q = String(nome).toLowerCase().replace(/\.$/, '').replace(new RegExp('\\.?' + ZONA.replace('.', '\\.') + '$'), ''), i = q.lastIndexOf('.'), tipo = q.slice(i + 1), r = i < 0 ? '' : q.slice(0, i);
    const pega = (M, n, c = 'n') => (M instanceof Map ? M.get(n) : (M || []).find(x => x[c] === n)) || null, todos = M => (M instanceof Map ? [...M.values()] : M || []);
    if (tipo === 'lugar') { const l = pega(m.lugares, r); return l && !l.x ? { tipo, r: l } : null; }
    if (tipo === 'criatura') { const C = m.C || m.criaturas, c = pega(C, r) || (r.includes('.') ? null : todos(C).find(x => x.n.split('.')[0] === r)); return c ? { tipo, r: c } : null; }
    if (tipo === 'verdade') { const V = m.V || m.verdades, v = r.includes('.') ? pega(V, r) : todos(V).find(x => x.d === r && x.c); return v ? { tipo, r: v } : null; }
    if (tipo === 'porque') { const b = pega(m.bloqueios, r, 'h'); return b && !b.x ? { tipo, r: b } : null; }
    return null;
}
/** O que o DNS responde em TXT, uma linha por fato. */
export function fatos({ tipo, r }) {
    if (tipo === 'lugar') return ['url=' + r.u];
    if (tipo === 'criatura') { const a = r.n.split('.'); return [`quem=${a[0]}`, `mae=${a[1] || 'nenhuma'}`, `geracao=${r.g}`, r.viva ? `viva=sim energia=${r.e}%` : 'viva=nao', ...(r.esp ? ['sabe=' + r.esp] : []), 'motivo=' + r.por]; }
    if (tipo === 'verdade') return ['lei=' + r.l, 'autora=' + r.a, `testes=${r.ok}/${r.nt}`, 'motivo=' + r.por];
    return ['bloqueado=' + r.h, 'sugerido-por=' + r.a, 'motivo=' + r.por];
}
/** TTL = vida: quanto mais viva a coisa, mais tempo a resposta vale. */
export const ttlDe = ({ tipo, r }) => tipo === 'lugar' ? 300 : tipo === 'criatura' ? (r.viva ? clamp(Math.round(r.e * 3), 15, 300) : 15) : tipo === 'verdade' ? clamp(Math.round(r.s * 120), 30, 1200) : 60;

/** Está bloqueado? Vale para o domínio e tudo abaixo dele. O(partes do nome). */
export function bloqueado(tem, host) { const p = host.toLowerCase().replace(/\.$/, '').split('.'); for (let i = 0; i < p.length - 1; i++) { const h = p.slice(i).join('.'); if (tem(h)) return h; } return null; }
/** O servidor guarda só este hash da porta; ele também é o sal dos bloqueios. */
export const hashPorta = async porta => b64(await sha('porta|' + porta));
export const hashBloqueio = async (sal, h) => b64(await sha(`${sal}|${h}`)).slice(0, 16);

// ------------------------------------------------------------------ CONSELHO: as criaturas SUGEREM bloqueios na internet normal; só o operador aprova
const INTOCAVEL = /(^|\.)(internal|localhost|local|workers\.dev|github\.io|github\.com|githubusercontent\.com|cloudflare\.com|cloudflare-dns\.com|gov\.br|one\.one)$|^[\d.:\[\]]+$/;
export const OLHARES = ['metronomo', 'teimoso', 'guloso'];
export class Conselho {
    constructor() { this.pend = new Map(); this.negados = new Map(); this.olhar = new Map(); }
    /** O jeito de olhar é herdado da mãe; 1 em 10 nasce olhando diferente. */
    olharDe(chave, mae) { let o = this.olhar.get(chave); if (!o) { const r = acasoDe(fnv('olhar|' + chave)); o = mae && this.olhar.has(mae) && r() > 0.1 ? this.olhar.get(mae) : r.um(OLHARES); if (this.olhar.size >= 400) this.olhar.delete(this.olhar.keys().next().value); this.olhar.set(chave, o); } return o; }
    /** sinais: [{h, n, f, cv, s}] = host, chamadas, falhas, variação do intervalo, intervalo em s. A criatura só fala do que mediu. */
    ouvir(quem, chave, olhar, sinais, colonia, t) {
        if (this.pend.size >= 8) return null; const total = sinais.reduce((a, x) => a + x.n, 0), donos = [...colonia.lugares.values()].map(l => { try { return new URL(l.u).hostname; } catch { return ''; } });
        for (const x of sinais) {
            if (INTOCAVEL.test(x.h) || donos.includes(x.h) || this.pend.has(x.h) || t - (this.negados.get(x.h) || -1e15) < 30 * 86400e3) continue;
            const b = colonia.bloqueios.get(x.h); if (b && !b.x) continue; let por = null;
            if (olhar === 'metronomo' && x.n >= 8 && x.cv < 0.15) por = MOTIVO.metronomo(x.n, Math.round(x.s), x.cv);
            else if (olhar === 'teimoso' && x.n >= 8 && x.f / x.n >= 0.8) por = MOTIVO.teimoso(x.n, x.f);
            else if (olhar === 'guloso' && x.n >= 30 && total >= 60 && x.n / total > 0.4) por = MOTIVO.guloso(x.n, x.n / total);
            if (por) { const s = { h: x.h, quem, chave, por, em: t }; this.pend.set(x.h, s); return s; }
        }
        return null;
    }
    /** Devolve quem sugeriu, para a T.H.E.M.I.S. saber se ela acertou. */
    decidir(h, sim, colonia, t) { const s = this.pend.get(h); if (!s) return null; this.pend.delete(h); if (sim) colonia.bloquear(h, s.quem, s.por, t); else this.negados.set(h, t); return s; }
}
/** Conta chamadas por host sem guardar histórico: só os últimos 12 horários de cada um. */
export class Ouvido {
    constructor(max = 256) { this.H = new Map(); this.max = max; }
    chamou(h, t, falhou = false) { let x = this.H.get(h); if (!x) { if (this.H.size >= this.max) this.H.delete(this.H.keys().next().value); x = { n: 0, f: 0, t: [] }; this.H.set(h, x); } if (x.t.length && t - x.t[x.t.length - 1] < 1000) return; x.n++; if (falhou) x.f++; x.t.push(t); if (x.t.length > 12) x.t.shift(); }
    sinais(k = 40) { return [...this.H].map(([h, x]) => { const d = x.t.slice(1).map((v, i) => v - x.t[i]), m = d.reduce((a, b) => a + b, 0) / (d.length || 1), v = d.reduce((a, b) => a + (b - m) ** 2, 0) / (d.length || 1); return { h, n: x.n, f: x.f, cv: d.length >= 7 ? +(Math.sqrt(v) / (m || 1)).toFixed(3) : 9, s: +(m / 1000).toFixed(1) }; }).sort((a, b) => b.n - a.n).slice(0, k); }
}

// ------------------------------------------------------------------ 4. ESPELHO
// FIGURINO: o que o hub entrega ao servidor, em claro, para costurar mundos falsos. Nada nele é segredo: contagens, números arredondados sem
// dono, lugares que já são públicos e leis FALSAS (as que as criaturas refutaram). Nenhuma lei provada entra (o teste confere).
const amostra = (v, f, n = 32) => { const p = Math.max(1, Math.floor(v.length / n)); return v.filter((_, i) => i % p === 0).slice(0, n).map(f); };
export function figurino(m, refutadas, t) {
    const provadas = new Set(m.verdades.map(v => v.l)), vivas = m.criaturas.filter(c => c.viva), idas = m.criaturas.filter(c => !c.viva), L = m.lugares.filter(l => !l.x), B = m.bloqueios.filter(b => !b.x), h = ms => +Math.max(0.02, ms / 3600e3).toFixed(2), cad = m.verdades.filter(v => v.c), dia = Math.floor(Math.min(t, ...L.map(l => l.em)) / 864e5);
    return {
        v: 1, vivas: vivas.length, idas: idas.length, leis: m.verdades.length, bloq: B.length, casa: L.filter(l => !l.p).length, dia, ini: Math.floor(Math.min(t, ...m.criaturas.map(c => c.nasc)) / 6e5) * 6e5, pub: L.filter(l => l.p).map(l => ({ n: l.n, u: l.u, em: l.em })),
        viv: amostra(vivas, c => [h(t - c.nasc), c.e, c.u]), mor: amostra(idas, c => [h(t - c.nasc), c.u]), fund: m.criaturas.length ? +(m.criaturas.filter(c => !c.n.includes('.')).length / m.criaturas.length).toFixed(2) : 0.4, esp: amostra(m.criaturas, c => c.esp),
        lei: amostra(m.verdades, v => [h(t - v.nasc), v.nt, +(v.nt ? v.ok / v.nt : 0).toFixed(2), v.u]), dom: cad.length ? +(cad.length / new Set(m.verdades.map(v => v.d)).size).toFixed(2) : 0, quor: cad.length ? +(cad.filter(v => /juízas \(peso/.test(v.por)).length / cad.length).toFixed(2) : 0,
        ref: refutadas.filter(r => !provadas.has(r.l)).slice(0, 80).map(r => ({ d: r.d, l: String(r.l).slice(0, 160) }))
    };
}
const FIG0 = { v: 1, vivas: 9, idas: 8, leis: 8, bloq: 1, casa: 1, dia: 20811, ini: 0, pub: [{ n: 'relay', u: 'wss://koinonia.caio-marciahelena.workers.dev/pytronicos' }, { n: 'platonia', u: 'https://talshiyar.github.io/koinonia/platonia/' }], viv: [[0.3, 60, 0], [0.9, 45, 1], [2, 78, 1], [0.6, 33, 0]], mor: [[0.4, 0], [1.2, 1]], fund: 0.4, esp: ['', '', 'sentidos', 'substrato'], lei: [[0.5, 6, 0.8, 0], [2, 20, 0.7, 1], [5, 41, 0.95, 1]], dom: 0.9, quor: 0.5, ref: [] };
const VARS = { sentidos: ['E', 'S', 'H', 'nC', 'mC', 'R'], substrato: ['Λ_estB', 'Ω_rtt', 'T_env'], externo: ['Ω_rede', 'Ω_ponte_up'], fisica: ['F', 'm', 'a', 'v'], aritmetica: ['7', '3', '12', '5'] };
const leiFalsa = r => { const d = r.um(Object.keys(VARS)), V = VARS[d], t = () => r() < 0.6 ? r.um(V) : String(r.int(0, 20)); return { d, l: `( ${t()} ${r.um(['+', '-', '×'])} ${t()} ) ${r.um(['>', '<', '='])} ${t()}` }; };
const COMUNS = ['doubleclick.net', 'google-analytics.com', 'googletagmanager.com', 'graph.facebook.com', 'app-measurement.com', 'scorecardresearch.com', 'adnxs.com', 'criteo.com', 'hotjar.com', 'taboola.com', 'outbrain.com', 'appsflyer.com'];

/** Um mundo inteiro que nunca existiu. Vive em tempo ABSOLUTO: voltar com a mesma senha errada leva ao mesmo lugar, com as mesmas datas de
 *  nascimento, só que mais velho. Mães, filhas, usos e testes seguem as regras da Colônia. versao só mexe no que oscila (energia). O(nomes). */
export async function espelhar(chave32, versao, em, fig) {
    const F = { ...FIG0, ...(fig || {}) }, H = 3600e3, t = em, k = chave32.subarray(0, 16), k2 = chave32.subarray(16, 32), cen = await fluxo(k2, 0, 2048), osc = await fluxo(k2, 1 + versao, 1024), cache = new Map();
    const j = x => Math.max(0, Math.round(x * (0.85 + 0.3 * cen()))), um = (v, d) => v && v.length ? v : d, VIV = um(F.viv, FIG0.viv), MOR = um(F.mor, FIG0.mor), LEI = um(F.lei, FIG0.lei);
    // Casas: cada uma abriga uma criatura por vez; 1 em cada 6 períodos ela fica vazia (a população sobe e desce, como a de verdade).
    const casas = Math.max(2, Math.round(j(F.vivas) / 0.84)), T0 = Math.min(t - 60e3, F.ini + Math.round((cen() - 0.5) * 12e5)), dura = [], fase = []; for (let i = 0; i < casas; i++) { const L = Math.max(0.1, cen.um(VIV)[0] * (2.1 + 1.8 * cen())) * H; dura.push(L); fase.push(cen() * L); }
    const quando = (i, x) => Math.floor((x + fase[i]) / dura[i]);
    // T0: a hora em que este mundo começou. Quem já estava lá é fundadora e nasceu em T0; antes disso não havia ninguém.
    const quem = async (i, g) => {
        const c = i + '|' + g; let o = cache.get(c); if (o) return o; const r = await fluxo(k, 1 + i + g * 4096, 48), n0 = Math.round(g * dura[i] - fase[i]), fim = Math.round(n0 + dura[i]), nasc = Math.max(n0, T0), v = r() < 0.16;
        o = { r, i, nasc, fim, vazia: fim <= T0 || (v && n0 > T0), pri: r.um(SIL), meio: r.um(SIL), ult: r.um(SIL), so: r() < F.fund * 0.35 || n0 <= T0, m: r.int(0, casas - 1), esp: r.um(um(F.esp, [''])), tom: r(), q: r() }; cache.set(c, o); return o;
    };
    const viviaEm = async (x, ini) => { for (let d = 0; d < casas; d++) { const i = (ini + d) % casas, o = await quem(i, quando(i, x)); if (!o.vazia) return o; } return null; };
    const maeDe = async o => { if (o.mae === undefined) { o.mae = null; if (!o.so) { const m = await viviaEm(o.nasc - 1, o.m); if (m && m !== o && m.nasc < o.nasc) o.mae = m; } } return o.mae; };
    const curto = async o => { if (!o.p) { const m = await maeDe(o), a = m ? m.ult : o.pri; o.p = FEIO.test(a + o.meio + o.ult) ? a + 'lu' + o.ult : a + o.meio + o.ult; } return o.p; };
    const usos = (o, ate, taxa) => { const u = Math.max(0, Math.floor(taxa * (ate - o.nasc) + o.q * 0.999)); const em1 = n => Math.round(Math.max(o.nasc, o.nasc + (n - o.q * 0.999) / taxa)); return { u, ult: u ? em1(u) : o.nasc, soma: M => { let s = 0; for (let n = Math.max(1, u - 40); n <= u; n++) s += Math.pow(0.5, (t - em1(n)) / M); return s; } }; };
    const pessoa = async o => {
        const m = await maeDe(o), a = m && await maeDe(m), nomes = [await curto(o), m && await curto(m), a && await curto(a)].filter(Boolean); let g = 1, x = o; while (g < 9 && (x = await maeDe(x))) g++;
        const viva = o.fim > t, x1 = viva ? VIV[Math.floor(o.tom * VIV.length)] : MOR[Math.floor(o.tom * MOR.length)], taxa = Math.max(1e-12, (viva ? x1[2] : x1[1]) / (x1[0] * H)), us = usos(o, t, taxa), ult = viva ? us.ult : Math.max(us.u ? us.ult : 0, o.fim);   // nome de morta continua sendo chamado
        const s = clamp(us.soma(REGRA.MEIA_C) + Math.pow(0.5, (t - o.nasc) / REGRA.MEIA_C), viva ? 0.5 : 0, 20);
        return { n: nomes.join('.'), g, viva: viva ? 1 : 0, e: viva ? clamp(x1[1] + osc.int(-9, 9), 1, 100) : 0, esp: o.esp, nasc: o.nasc, s: +s.toFixed(2), u: us.u, ult, por: viva ? MOTIVO.nasceu(nomes[1] || null, g) : MOTIVO.lembrada(us.u, t - ult) };
    };
    const criaturas = [], ja = new Set(), poe = async o => { if (!o || o.vazia || ja.has(o)) return false; ja.add(o); const c = await pessoa(o); c.s = Math.max(c.s, 0.11); criaturas.push(c); return true; };
    for (let i = 0; i < casas; i++) await poe(await quem(i, quando(i, t)));
    const vivas = criaturas.length, teto = j(F.idas), verdades = [], assunto = new Map(), nl = j(F.leis), pool = F.ref.length >= 6 ? F.ref : null;
    for (let i = 0; i < nl * 3 && verdades.length < nl; i++) {
        const lc = await fluxo(k2, 2 ** 46 + i, 8), x1 = lc.um(LEI), L = Math.max(0.2, x1[0] * (1.6 + 1.4 * lc())) * H, f = lc() * L, g = Math.floor((t + f) / L), r = await fluxo(k, 2 ** 45 + i + g * 4096, 48), nasc = Math.max(T0 + 60e3, Math.round(g * L - f)), x = pool && i < pool.length * 2 ? r.um(pool) : leiFalsa(r), n = `${cunhar(acasoDe(fnv(x.l)))}.${x.d}`;
        if (verdades.some(v => v.n === n)) continue;
        const A = t - nasc, idd = x1[0] * H, nt = Math.floor(x1[1] * A / idd), ok = Math.round(nt * x1[2]), q = r(), us = usos({ nasc, q: q * 0.6 }, t, Math.max(1e-12, x1[3] / idd)), au = await viviaEm(nasc, r.int(0, casas - 1)), a = au ? await curto(au) : cunhar(r); if (au) await poe(au); const s = us.soma(REGRA.MEIA_V) + Math.pow(0.5, A / REGRA.MEIA_V);
        const v = { n, d: x.d, l: x.l, a, nasc, s: +clamp(s, 0.1, 20).toFixed(2), u: us.u, ult: us.ult, ok, nt, c: 0, por: nt >= 4 ? MOTIVO.candidata(ok, nt) : MOTIVO.provada(a, r.int(1, 4)) }; v.q = q; verdades.push(v);
        const d = assunto.get(x.d); if (!d || wilson(ok, nt) > wilson(d.ok, d.nt)) assunto.set(x.d, v);
    }
    for (const v of assunto.values()) { if ((await fluxo(k2, 2 ** 48 + fnv(v.d), 4))() > F.dom) continue; const n = osc.int(2, 5), q = osc.int(Math.ceil(n / 2), n), z = Math.min(v.nt, osc.int(0, 3)), nt = v.nt - z, ok = Math.min(nt, v.ok); v.c = 1; v.s = Math.max(0.5, v.s); v.por = v.q < F.quor ? MOTIVO.voto(q, n, q * (0.5 + osc() * 0.5), ok, nt) : MOTIVO.semQuorum(ok, nt); }
    for (const v of verdades) delete v.q; verdades.sort((a, b) => b.c - a.c || b.s - a.s);
    const maes = async () => { for (const o of ja) await poe(await maeDe(o)); }; await maes();       // toda mãe citada está no mapa (viva ou lembrada), como no mundo real
    const antes = []; for (let i = 0; i < casas; i++) for (let g = 1; g < 12; g++) antes.push(await quem(i, quando(i, t) - g)); antes.sort((a, b) => b.fim - a.fim);
    for (const o of antes) { if (criaturas.length >= vivas + teto) break; await poe(o); await maes(); }
    criaturas.sort((a, b) => b.viva - a.viva || b.s - a.s);

    const fx = await fluxo(k2, 2 ** 47, 256), d0 = F.dia * 864e5, data = () => Math.min(T0, Math.round(d0 + fx() * 864e5)), lugares = F.pub.map(l => { const d = data(); return { n: l.n, u: l.u, p: 1, em: Number.isFinite(l.em) ? l.em : d }; }), nomesCasa = ['notebook', 'hub', 'oficina', 'cofre', 'arquivo', 'reserva'];
    for (let i = 0; i < F.casa && nomesCasa.length; i++) lugares.push({ n: nomesCasa.splice(fx.int(0, nomesCasa.length - 1), 1)[0], u: `http://192.168.${fx.int(0, 1)}.${fx.int(2, 60)}:${fx.um([7700, 8080, 8000, 3000])}/`, p: 0, em: data() });
    const bloqueios = [], livres = COMUNS.slice(); for (let i = 0; i < F.bloq && livres.length; i++) { const h = livres.splice(fx.int(0, livres.length - 1), 1)[0], n = fx.int(8, 40); bloqueios.push({ h, a: cunhar(fx), por: fx() < 0.6 ? MOTIVO.metronomo(n, fx.int(5, 60), fx() * 0.14) : MOTIVO.teimoso(n, Math.ceil(n * (0.8 + fx() * 0.2))), em: data() }); }
    return { v: 1, em: t, lugares, bloqueios, criaturas, verdades, mac: b64(Uint8Array.from({ length: 16 }, () => osc.int(0, 255))) };
}
