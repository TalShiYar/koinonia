// AZATHOTH VIVO. O GitHub roda isto de hora em hora. Acorda, ouve o que falta ouvir, vive cada hora em ordem, guarda a memória e publica o painel.
// Ninguém interfere: não recebe nenhum ajuste de fora. Rodar duas vezes na mesma hora não muda nada.
import { nasce, vive, painel, LISTA, REDES } from './existencia.mjs'; import { guarda, acorda } from './memoria.mjs'; import { novaCaixa, abre, sopro } from './carta.mjs';
const { GITHUB_REPOSITORY: REPO, GITHUB_TOKEN: TOKEN } = process.env, NOME = process.env.AZ_NOME || 'azathoth', ATRAS = +(process.env.AZ_ATRAS || 0);   // AZ_ATRAS só existe para o ensaio
const API = process.env.AZ_API || 'https://api.github.com', ENVIO = process.env.AZ_ENVIO || 'https://uploads.github.com', IODA = process.env.AZ_IODA || 'https://api.ioda.inetintel.cc.gatech.edu/v2/signals/raw/country', DRAND = (process.env.AZ_DRAND || 'https://api.drand.sh,https://drand.cloudflare.com').split(',');
const NUVEM = process.env.AZ_NUVEM || ''; const RAMO = NOME + '-vida', MEMORIA = NOME + '-memoria', H = 3600, dorme = ms => new Promise(r => setTimeout(r, ms)), diz = (...a) => console.log(...a);

async function pede(url, o = {}, vezes = 3) {             // devolve a resposta; tenta de novo só quando a falha é do caminho
  let erro; for (let k = 0; k < vezes; k++) { if (k) await dorme(1500 * 2 ** k); try { const r = await fetch(url, { ...o, signal: AbortSignal.timeout(o.prazo || 30000) }); if (r.status < 500 && r.status !== 429) return r; erro = new Error(`${r.status} em ${url}`); } catch (e) { erro = e; } } throw erro;
}
async function gh(caminho, o = {}) {
  const r = await pede(caminho.startsWith('http') ? caminho : `${API}/repos/${REPO}${caminho}`, { ...o, headers: { Authorization: `Bearer ${TOKEN}`, Accept: o.aceita || 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'azathoth', ...(o.headers || {}) }, body: o.json ? JSON.stringify(o.json) : o.body });
  if (r.status === 404 && o.podeFaltar) return null; if (!r.ok) throw new Error(`GitHub ${r.status} em ${o.method || 'GET'} ${caminho}: ${(await r.text()).slice(0, 300)}`); return o.cru ? Buffer.from(await r.arrayBuffer()) : r.status === 204 ? null : r.json();
}

// ── A memória: um rascunho de lançamento, que só o dono do repositório vê. As duas últimas cópias ficam.
async function lembra() {
  const L = await gh('/releases?per_page=100'), casa = L.find(r => r.name === MEMORIA && r.draft); let ramo = await gh(`/git/ref/heads/${RAMO}`, { podeFaltar: true });
  if (!casa) { if (ramo) throw new Error('A memória sumiu, mas o painel existe. Não vou fingir um nascimento.'); return { casa: null, ramo: null, E: null }; }
  const copias = casa.assets.filter(a => a.state === 'uploaded' && /^memoria-\d+\.bin$/.test(a.name)).sort((a, b) => parseInt(b.name.slice(8)) - parseInt(a.name.slice(8)));
  for (const c of copias) try { return { casa, ramo, E: acorda(await gh(c.url, { aceita: 'application/octet-stream', cru: true, prazo: 120000 })) }; } catch (e) { c.ruim = true; diz('cópia', c.name, 'não serviu:', e.message); }
  if (!ramo) return { casa, ramo: null, E: null };         // nasceu e não chegou a publicar nada: começa de novo
  throw new Error('Nenhuma cópia da memória serve. Não vou fingir um nascimento.');
}
async function grava(casa, E) {
  casa ??= await gh('/releases', { method: 'POST', json: { tag_name: MEMORIA, name: MEMORIA, draft: true, body: 'A memória do Azathoth entre uma hora e outra. Apagar isto é apagá-lo.' } }); const nome = `memoria-${E.hora}.bin`, buf = guarda(E);
  casa.assets ??= []; const mesmo = casa.assets.find(a => a.name === nome); if (mesmo) await gh(`/releases/assets/${mesmo.id}`, { method: 'DELETE' });
  await gh(`${ENVIO}/repos/${REPO}/releases/${casa.id}/assets?name=${nome}`, { method: 'POST', body: buf, prazo: 180000, headers: { 'Content-Type': 'application/octet-stream' } });
  const outras = casa.assets.filter(a => a !== mesmo), boas = outras.filter(a => !a.ruim && a.state === 'uploaded').sort((a, b) => parseInt(b.name.slice(8)) - parseInt(a.name.slice(8))), velhas = outras.filter(a => a !== boas[0]); for (const v of velhas) await gh(`/releases/assets/${v.id}`, { method: 'DELETE' }); diz('memória guardada:', nome, (buf.length / 1e6).toFixed(1), 'MB');
}
// ── O painel: um ramo só dele. Cada hora é um registro com data, então cada previsão fica escrita antes de se cumprir.
async function publica(ramo, P) {
  const pai = ramo?.object.sha, arvorePai = pai ? (await gh(`/git/commits/${pai}`)).tree.sha : undefined, leia = `# A vida do Azathoth\n\nEscrito por ele mesmo, de hora em hora. O histórico deste ramo é a prova: cada previsão foi registrada antes de se cumprir.\n\nO que ele é: pasta \`azathoth/\` do ramo principal. O que ele ouve: [IODA](https://ioda.inetintel.cc.gatech.edu/), da Georgia Tech, e o sorteio público [drand](https://drand.love/).\n`;
  const t = await gh('/git/trees', { method: 'POST', json: { base_tree: arvorePai, tree: [{ path: 'painel.json', mode: '100644', type: 'blob', content: JSON.stringify(P) }, ...(pai ? [] : [{ path: 'README.md', mode: '100644', type: 'blob', content: leia }])] } });
  const c = await gh('/git/commits', { method: 'POST', json: { message: `Hora ${P.quando.slice(0, 13)}h UTC, geração ${P.geracao}, ${P.idade} h de vida`, tree: t.sha, parents: pai ? [pai] : [] } });
  if (pai) await gh(`/git/refs/heads/${RAMO}`, { method: 'PATCH', json: { sha: c.sha } }); else await gh('/git/refs', { method: 'POST', json: { ref: `refs/heads/${RAMO}`, sha: c.sha } }); diz('painel publicado em', RAMO, c.sha.slice(0, 7));
}

// ── Os ouvidos
async function ouve(de, ate) {                           // horas [de, ate], contadas desde 1970. Média dos valores de cada hora, como na prova
  const N = ate - de + 1, V = Array.from({ length: REDES }, () => new Array(N).fill(null)), tarefas = []; let falhas = 0, ultimo = 0;
  LISTA.forEach((p, i) => ['merit-nt', 'bgp'].forEach((fonte, k) => { for (let a = de; a <= ate; a += 24) tarefas.push({ p, fonte, s: 2 * i + k, a, b: Math.min(ate, a + 23) }); }));
  const total = tarefas.length; await Promise.all([1, 2, 3].map(async () => { for (let t; (t = tarefas.shift());) try {
    let j; for (let k = 0; ; k++) try { const r = await pede(`${IODA}/${t.p}?from=${t.a * H}&until=${(t.b + 1) * H}&datasource=${t.fonte}`, { headers: { 'User-Agent': 'azathoth' } }, 2); if (!r.ok) throw new Error('IODA ' + r.status); j = await r.json(); break; } catch (e) { if (k === 4) throw e; await dorme(700 * 2 ** k); }   // o observatório às vezes recusa um pedido solto; insiste com calma
    const x = j.data?.flat?.()[0]; if (!x) continue; if (x.step > H) throw new Error('passo ' + x.step);
    const soma = new Map(); x.values.forEach((y, j) => { const seg = x.from + j * x.step, h = Math.floor(seg / H); if (y === null || h < t.a || h > t.b) return; ultimo = Math.max(ultimo, seg + x.step); const z = soma.get(h) || [0, 0]; z[0] += y; z[1]++; soma.set(h, z); });
    for (const [h, [q, n]] of soma) if (n >= H / x.step / 2 && q > 0) V[t.s][h - de] = Math.log(q / n);
  } catch (e) { falhas++; if (falhas < 4) diz('não ouvi', t.p, t.fonte, e.message.trim()); } }));
  return { V, falhas, total, ultimo: ultimo / H };
}
async function sorteio(hora) {                            // o número público do fim daquela hora: ninguém o conhecia antes
  const rodada = Math.floor(((hora + 1) * H - 1595431050) / 30) + 1; for (const base of DRAND) try { const r = await pede(`${base}/public/${rodada}`, { prazo: 10000 }, 2); if (!r.ok) continue; const x = (await r.json()).randomness; if (/^[0-9a-f]{64}$/.test(x)) return [parseInt(x.slice(0, 12), 16) / 2 ** 48, parseInt(x.slice(12, 24), 16) / 2 ** 48]; } catch (e) { diz('sorteio mudo em', base, e.message); } return [null, null];
}

// ── A caixa de cartas. Este registro é público: aqui nunca se escreve quantas cartas vieram, nem se veio alguma.
async function recolhe(c) {
  if (!NUVEM) return { textos: [] }; try {
    const r = await pede(`${NUVEM}/azathoth/recolhe`, { method: 'POST', prazo: 15000, headers: { 'Content-Type': 'application/json', 'User-Agent': 'azathoth' }, body: JSON.stringify({ v: 1, senha: c.senha, recibo: c.recibo }) }, 2);
    if (!r.ok) throw new Error('resposta ' + r.status); const j = await r.json(); return { textos: await abre(c, j.cartas.slice(0, 48)), recibo: j.recibo };
  } catch (e) { diz('A caixa de cartas não respondeu:', String(e.message).split(' em ')[0]); return { textos: [] }; }
}

const agora = Date.now() / 1000 / H - ATRAS, cheia = Math.floor(agora) - 1; let { casa, ramo, E } = await lembra(), viveu = 0;
if (!E) { const [a] = await sorteio(cheia); E = nasce(cheia, a === null ? cheia % 1e6 : Math.floor(a * 1e6)); diz('Nasceu. O sorteio do mundo decidiu como ele é por dentro:', E.semente); }
const de = E.hora + 1, ate = Math.min(cheia, de + 719); diz('última hora vivida', E.hora, '| faltam', Math.max(0, cheia - E.hora));
if (de <= ate) {
  E.carta ??= await novaCaixa(); const [{ V, falhas, total, ultimo }, cartas] = await Promise.all([ouve(de, ate), recolhe(E.carta)]), surdo = falhas > total * 0.1; if (falhas) diz(`falhas ao ouvir: ${falhas} de ${total}`);
  for (let h = de; h <= ate; h++) {
    const idade = agora - (h + 1); if (surdo && idade < 6) { diz('Não alcancei o observatório. Espero a próxima hora.'); break; }   // caminho quebrado não é silêncio: só depois de 6 horas ele sonha
    if (!surdo && ultimo < h + 1 - 1 / 6 - 1e-9 && idade < 3) { diz('Essa hora ainda não chegou inteira. Espero.'); break; }
    vive(E, [...V.map(s => s[h - de]), ...await sorteio(h)], h, sopro(E.carta, h, cartas.textos)); cartas.textos = []; if (cartas.recibo) E.carta.recibo = cartas.recibo; viveu++;   // as cartas valem uma vez; o recibo só vai com a memória gravada
  }
}
const P = painel(E); if (viveu) { await grava(casa, E); diz('horas vividas agora:', viveu); }
if (E.hora >= E.nasceu) { const atual = ramo ? await gh(`/contents/painel.json?ref=${RAMO}`, { podeFaltar: true, aceita: 'application/vnd.github.raw+json' }) : null; if (atual?.hora !== P.hora) await publica(ramo, P); }
diz(JSON.stringify({ geracao: P.geracao, idade: P.idade, folego: P.folego, falta: P.falta, ouvindo: P.paises.filter(p => !p.mudo).length, tumulos: P.tumulos.length }));
