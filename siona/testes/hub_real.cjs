// A S.I.O.N.A. mexe em algo do hub? Roda a criatura (Entity) e o gerador VERDADEIROS do hub, com 5 leis plantadas: duas que a sonda alcança e três com
// sentidos que só existem no contexto do tique. Precisa do Playwright e do seu Pytronicos_1.html já com a linha SIONA-R1 (o hub não fica no repositório).
// As bibliotecas que o hub busca na internet vêm de uma pasta sua: npm i --prefix /tmp/libs d3 umap-js @tensorflow/tfjs
// HUB_LIBS=/tmp/libs/node_modules node siona/testes/hub_real.cjs <Pytronicos_1.html> [siona.js a testar] [passos]
const { chromium, devices } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict');
const R = path.join(__dirname, '../..'), [hub, modulo = path.join(R, 'siona/siona.js'), passos = 1700] = process.argv.slice(2);
const cdn = { 'd3.v7.min.js': 'd3/dist/d3.min.js', 'umap-js.min.js': 'umap-js/lib/umap-js.min.js', 'tf.min.js': '@tensorflow/tfjs/dist/tf.min.js' }, lib = process.env.HUB_LIBS || '';
const mapa = { 'siona.js': modulo, 'siona_nucleo.js': R + '/siona/siona_nucleo.js', 'themis.js': R + '/themis.js' };
(async () => {
    const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), m = u === '/' ? hub : mapa[path.basename(u)]; if (!m) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', u === '/' ? 'text/html; charset=utf-8' : 'text/javascript'); r.end(fs.readFileSync(m)); }); await new Promise(k => s.listen(0, '127.0.0.1', k));
    const b = await chromium.launch(), c = await b.newContext({ ...devices['Pixel 5'] }), p = await c.newPage(); p.on('dialog', d => d.dismiss().catch(() => {})); await c.route(u => !/^(http:\/\/localhost|blob:|data:)/.test(u.href), x => { const f = path.join(lib, cdn[path.basename(new URL(x.request().url()).pathname)] || '-'); return lib && fs.existsSync(f) ? x.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(f) }) : x.abort(); });
    await p.goto(`http://localhost:${s.address().port}/`, { waitUntil: 'domcontentloaded', timeout: 60000 }); await p.waitForFunction(() => window.siona && typeof Entity === 'function' && Object.keys(window.fullSymbolDictionary || {}).length > 200, null, { timeout: 60000 });
    const v = await p.evaluate(async passos => {
        const o = {}, SENTIDO = 'env_nunc_vizinho'; window.world = window.world || world; if (!window.themis) window.themis = new (await import('./js/modules/OMEGA/themis.js')).THEMIS_Engine();
        // módulos que faltam aqui viram dublês vazios, um a um, até a criatura nascer
        const furo = () => { const f = function () {}; return new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function* () {} : k === 'then' ? undefined : k === 'length' ? 0 : (k in t ? t[k] : (t[k] = furo())), apply: () => furo(), construct: () => furo() }); };
        for (let k = 0, dub = []; k < 60; k++) try { new Entity(0, 0, -5 - k); break; } catch (e) { const m = /(?:window\.)?([A-Za-z_$][\w$]*) is not (?:a constructor|defined|a function)/.exec(e.message); if (!m || dub.includes(m[1])) throw e; dub.push(m[1]); window[m[1]] = furo(); }
        const es = []; for (let i = 0; i < 6; i++) { const e = new Entity(10 * i, 0, entityIdCounter++, i > 3 ? es[0] : null); world.addEntity(e); es.push(e); }
        const N = { mediu: 0 }; window.navalha = { vazia: (k, e) => { if (e) N.mediu++; return false; }, tick() {}, ativa: () => false, frame: 0 };   // a regra do diário: com a criatura, a frase nova é medida
        const X = (a, r, z) => ['paren_l', a, 'op_plus', 'num_1', 'paren_r', r, z], leis = [X(SENTIDO, 'rel_gt', 'num_0'), X('env_rtt', 'rel_gt', 'num_0'), X('env_nuvem_up', 'rel_gt', 'num_0'), X('var_health', 'rel_gt', 'num_1'), X('var_energy', 'rel_lt', 'num_2')];
        leis.forEach((l, i) => recordProvenAssertion(es[i % es.length].id, l, true)); window.__semFonte = new Map(); for (const e of es) for (let k = 0; k < 60; k++) for (const d of ['sentidos', 'substrato']) themis.registrar(e.id, d, true, 1);
        let tipos = 0; window.ergoTypeProbe = (n, x) => { if (x === undefined) tipos++; }; const D0 = Date.now(), real = Date.now; let k = 0; Date.now = () => D0 + k; const f = tickCallbacks.filter(f => /ultPasso/.test(String(f)));
        for (let i = 0; i < passos; i++) { k += 2100; window.frameCount = (window.frameCount | 0) + 4; for (const x of f) x(); } Date.now = real;
        const S = window.__semFonte, l = siona.leitura(), sorteia = () => { let n = 0; for (let i = 0; i < 3000; i++) { let q = null; try { q = es[0].generateTypedSequence('number', 0, 3); } catch (_) {} if (Array.isArray(q) && q.flat(9).includes(SENTIDO)) n++; } return n; };
        o.versao = siona.versao; o.quadros = window.frameCount; o.anotados = [...S].map(([n, x]) => n + ' ' + x.n); o.calados = [...S].filter(([n, x]) => x.n >= 3 && n in window.fullSymbolDictionary).map(x => x[0]); o.tipos = tipos; o.navalhaMediu = N.mediu;
        o.frasesComNunc = sorteia(); S.clear(); o.semAnotacao = sorteia(); Object.assign(o, { testes: l.testes, cegas: l.cegas, votos: l.votos, leis: l.leis, erros: l.erros, ultimoErro: l.ultimoErro, cadeiras: l.cadeiras, msMax: +l.msMax.toFixed(1) }); return o;
    }, +passos);
    console.log(JSON.stringify(v, null, 1)); await b.close(); s.close();
    assert.deepEqual(v.calados, [], 'a S.I.O.N.A. calou sentidos do hub'); assert.deepEqual(v.anotados, []); assert.equal(v.tipos, 0, 'revogou tipos'); assert.equal(v.navalhaMediu, 0, 'fez a navalha medir'); assert.ok(v.frasesComNunc > 0); assert.equal(v.erros, 0, v.ultimoErro); assert.ok(v.testes > 0 && v.votos > 0); console.log('certo: não mexeu no hub');
})().catch(e => { console.error(String(e.stack || e).split('\n').slice(0, 6).join('\n')); process.exit(1); });
