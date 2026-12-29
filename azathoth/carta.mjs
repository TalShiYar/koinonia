// AS CARTAS DO CELULAR. Chegam trancadas, só ele abre, ele usa e esquece. Nada do que dizem pode aparecer fora daqui.
// O perigo não é só ler a carta. O código, os dados e a semente dele são públicos: quem refizer a vida dele veria em que horas algo de fora mexeu, e isso daria os horários do dono.
// Por isso ele é empurrado em TODA hora, com ou sem carta, por um segredo que só ele guarda. A carta muda para onde o empurrão vai, nunca se ele existe nem o tamanho dele.
import { webcrypto, createHash, createHmac, createCipheriv, randomBytes } from 'node:crypto';
const S = webcrypto.subtle, CURVA = { name: 'ECDH', namedCurve: 'P-256' }, b64 = u => Buffer.from(u).toString('base64url'), un = s => Buffer.from(String(s), 'base64url');
export const TEXTO = 320, SELO = 65 + 12 + TEXTO + 16;     // toda carta tem o mesmo tamanho: chave de uma vez só, número de uma vez só, texto cifrado e lacre
export async function novaCaixa() { const k = await S.generateKey(CURVA, true, ['deriveBits']); return { dele: b64(await S.exportKey('pkcs8', k.privateKey)), dada: b64(await S.exportKey('raw', k.publicKey)), senha: b64(randomBytes(32)), segredo: b64(randomBytes(32)), recibo: '' }; }
export const porta = c => ({ chave: c.dada, caixa: createHash('sha256').update(c.senha).digest('hex') });   // o que o painel mostra: com isto se escreve para ele, e não se lê nada
export async function abre(c, cartas) {                    // devolve os textos que abriram. Papel em branco (a caixa sempre manda 48 folhas) e carta estragada somem calados
  const dele = await S.importKey('pkcs8', un(c.dele), CURVA, false, ['deriveBits']), textos = [];
  for (const x of cartas) try {
    const u = un(x); if (u.length !== SELO) continue; const dela = u.subarray(0, 65), bits = await S.deriveBits({ name: 'ECDH', public: await S.importKey('raw', dela, CURVA, false, []) }, dele, 256);
    const k = await S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: dela, info: Buffer.concat([Buffer.from('azathoth-carta-1'), un(c.dada)]) }, await S.importKey('raw', bits, 'HKDF', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    textos.push(Buffer.from(await S.decrypt({ name: 'AES-GCM', iv: u.subarray(65, 77), additionalData: Buffer.from(porta(c).caixa) }, k, u.subarray(77))));
  } catch { /* não era para ele */ }
  return textos;
}
export function sopro(c, hora, textos = []) {              // um sorteador que só ele pode refazer: segredo + hora + o que as cartas dizem
  const h = createHmac('sha256', un(c.segredo)).update(`hora ${hora}\n`); for (const t of textos) h.update(createHash('sha256').update(t).digest());
  const fio = createCipheriv('aes-256-ctr', h.digest(), Buffer.alloc(16)); let buf = Buffer.alloc(0), i = 0;
  return () => { if (i >= buf.length) { buf = fio.update(Buffer.alloc(4096)); i = 0; } i += 4; return buf.readUInt32LE(i - 4) / 4294967296; };
}
