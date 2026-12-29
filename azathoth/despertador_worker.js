// O segundo despertador do Azathoth: um Worker da Cloudflare, sem endereço público, que toca duas vezes por hora (minutos 52 e 12).
// Só olha o painel público. Se ele já viveu a última hora, não faz nada; se está atrasado, pede ao GitHub que rode "Azathoth" no ramo main.
// Não muda nada nele: é o mesmo botão "Run workflow". Rodar duas vezes na mesma hora também não muda nada.
// Precisa de um segredo, GITHUB_CHAVE: chave do GitHub só deste repositório, só com "Actions: Read and write". Com ela não se lê a memória dele nem se mexe no código.
const REPO = 'TalShiYar/koinonia', PAINEL = `https://raw.githubusercontent.com/${REPO}/azathoth-vida/painel.json`, API = `https://api.github.com/repos/${REPO}/actions/workflows/azathoth.yml`;
export const devida = ms => Math.floor(ms / 3600e3 - 47 / 60) - 1;   // a última hora que ele já deveria ter vivido (a mesma conta do minuto 47)
export async function toca(env, agora = Date.now(), pede = fetch) {
  const r = await pede(PAINEL + '?t=' + agora, { cache: 'no-store', signal: AbortSignal.timeout(15e3) }); if (!r.ok) throw new Error('painel ' + r.status);
  const { hora } = await r.json(), falta = devida(agora) - hora; if (!Number.isInteger(hora)) throw new Error('painel sem hora'); if (falta <= 0) return 'em dia';
  if (!env.GITHUB_CHAVE) return `atrasado ${falta} h, mas falta o segredo GITHUB_CHAVE`;
  const cab = { authorization: 'Bearer ' + env.GITHUB_CHAVE.trim(), accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28', 'user-agent': 'azathoth-despertador' };
  const d = await pede(API + '/dispatches', { method: 'POST', headers: { ...cab, 'content-type': 'application/json' }, body: '{"ref":"main"}', signal: AbortSignal.timeout(15e3) });
  if (!d.ok) throw new Error(`o GitHub recusou: ${d.status}` + (d.status === 401 ? ' (chave errada ou vencida)' : d.status === 403 || d.status === 404 ? ' (a chave não alcança as Actions deste repositório)' : '')); return `acordei: faltavam ${falta} h`;
}
export default { async scheduled(_, env) { console.log(await toca(env)); } };
