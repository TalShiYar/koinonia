// EMBAIXADA · a porta por onde o Claude entra no mundo, durante uma visita que o dono abriu no celular.
//
//   celular (embaixador.js)  →  POST /passo: o que o boneco vê e ouve, em texto   →  D1, tabela visita
//   conversa com o Claude    →  lê e escreve no D1 pelo conector da Cloudflare    →  D1, tabela ordem
//   celular                  ←  as ordens que ainda não cumpriu                   ←
//
// Quem entra: só quem tem a NUVEM_CHAVE. Ela não fica aqui: a pergunta "esta chave vale?" vai ao Worker da N.U.V.E.M. por ligação interna (NUVEM).
// Depois de aceita, a visita anda com uma senha sorteada que só vale para ela, guardada em SHA-256. Uma visita por vez, no máximo 60 minutos.
// Tudo o que passou por aqui é apagado quando uma visita nova começa ou no horário marcado, 24 horas depois.
// Ligações: DB (D1 "embaixada", esquema.sql) · NUVEM (service binding → nuvem). Nenhum segredo é guardado neste Worker.
const VERSAO = '1.0.0', TETO = 24000, DURA = 60 * 60000, GUARDA = 24 * 3600000;
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET,POST,OPTIONS', 'access-control-allow-headers': 'content-type,x-nuvem-chave', 'cache-control': 'no-store' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, 'content-type': 'application/json; charset=utf-8' } });
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), sha = async t => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))), sorteia = n => hex(crypto.getRandomValues(new Uint8Array(n)));

async function limpar(env, agora) { await env.DB.batch(['ordem', 'volta'].map(t => env.DB.prepare(`DELETE FROM ${t} WHERE visita IN (SELECT id FROM visita WHERE criada < ?1)`).bind(agora - GUARDA)).concat(env.DB.prepare('DELETE FROM visita WHERE criada < ?1').bind(agora - GUARDA))); }

async function chaveVale(env, chave) {   // só vale se a N.U.V.E.M. tem chave configurada E aceitou esta
  if (!chave || chave.length > 300) return false; const r = await env.NUVEM.fetch('https://nuvem/estado', { headers: { 'x-nuvem-chave': chave } }); if (r.status !== 200) return false; const j = await r.json().catch(() => null); return !!j && j.ok === true && j.chave === true;
}

async function voltas(env, id, v, agora) {
  const L = (Array.isArray(v) ? v : []).slice(0, 10).filter(x => x && typeof x === 'object' && typeof x.t === 'string'); if (!L.length) return [];
  return L.map(x => env.DB.prepare('INSERT INTO volta (visita, ordem, quem, texto, quando) VALUES (?1, ?2, ?3, ?4, ?5)').bind(id, Number.isSafeInteger(x.n) ? x.n : null, x.de === 'dono' ? 'dono' : 'hub', x.t.slice(0, 600), agora));
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url); if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS }); if (req.method === 'GET') return u.pathname === '/' ? json({ ok: true, modulo: 'EMBAIXADA', versao: VERSAO }) : json({ ok: false, erro: 'rota' }, 404); if (req.method !== 'POST') return json({ ok: false, erro: 'método' }, 405);
    const texto = await req.text(); if (texto.length > TETO) return json({ ok: false, erro: 'grande demais' }, 413); let b; try { b = JSON.parse(texto); } catch { return json({ ok: false, erro: 'não é JSON' }, 400); } if (!b || typeof b !== 'object' || b.v !== 1) return json({ ok: false, erro: 'versão' }, 400); const agora = Date.now();
    if (u.pathname === '/entrar') {
      if (!await chaveVale(env, req.headers.get('x-nuvem-chave') || '')) return json({ ok: false, erro: 'chave' }, 401); await limpar(env, agora); const id = sorteia(8), senha = sorteia(24);
      await env.DB.batch([env.DB.prepare('UPDATE visita SET fim = ?1 WHERE fim IS NULL').bind(agora), env.DB.prepare('INSERT INTO visita (id, senha, criada, vista) VALUES (?1, ?2, ?3, ?3)').bind(id, await sha(senha), agora)]); return json({ ok: true, visita: id, senha });
    }
    if (u.pathname !== '/passo' && u.pathname !== '/sair') return json({ ok: false, erro: 'rota' }, 404); if (typeof b.visita !== 'string' || typeof b.senha !== 'string' || b.visita.length > 40 || b.senha.length > 80) return json({ ok: false, erro: 'visita' }, 400);
    const V = await env.DB.prepare('SELECT id, senha, criada, fim, olhou FROM visita WHERE id = ?1').bind(b.visita).first(); if (!V || V.senha !== await sha(b.senha)) return json({ ok: false, erro: 'visita' }, 401); if (V.fim || agora - V.criada > DURA) return json({ ok: false, erro: 'a visita terminou' }, 410);
    if (u.pathname === '/sair') { await env.DB.batch([...await voltas(env, V.id, b.voltas, agora), env.DB.prepare('UPDATE visita SET fim = ?1 WHERE id = ?2').bind(agora, V.id)]); return json({ ok: true }); }
    const ate = Number.isSafeInteger(b.ate) ? b.ate : 0, ve = b.ve && typeof b.ve === 'object' ? JSON.stringify(b.ve) : null, R = await env.DB.batch([...await voltas(env, V.id, b.voltas, agora), env.DB.prepare('UPDATE visita SET vista = ?1, ve = COALESCE(?2, ve), passos = passos + 1 WHERE id = ?3').bind(agora, ve, V.id), env.DB.prepare('SELECT n, texto FROM ordem WHERE visita = ?1 AND n > ?2 ORDER BY n LIMIT 10').bind(V.id, ate)]);
    const ordens = []; for (const o of R[R.length - 1].results || []) { let c = null; try { c = JSON.parse(o.texto); } catch { /* ordem estragada: o hub recusa e conta */ } ordens.push({ n: o.n, o: c }); } return json({ ok: true, ordens, olhou: V.olhou ? Math.max(1, Math.round((agora - V.olhou) / 1000)) : 0 });
  },
  async scheduled(ev, env) { await limpar(env, Date.now()); },
};
