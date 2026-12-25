// O módulo aguenta um hub incompleto? Sem T.H.E.M.I.S., navalha, E.R.G.O. nem criaturas; depois com criaturas defeituosas; por fim com uma sonda que quebra.
// node siona/testes/hub_pelado.cjs   (precisa do Playwright)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict'), R = path.join(__dirname, '../..');
(async () => {
    const s = http.createServer((q, r) => { if (q.url === '/') { r.setHeader('content-type', 'text/html; charset=utf-8'); return r.end('<!doctype html><body>'); } try { r.setHeader('content-type', 'text/javascript'); r.end(fs.readFileSync(path.join(R, path.basename(path.dirname(q.url)), path.basename(q.url)))); } catch { r.statusCode = 404; r.end(); } }); await new Promise(k => s.listen(0, k));
    const b = await chromium.launch(), p = await b.newPage(), pagina = []; p.on('pageerror', e => pagina.push(String(e))); await p.goto(`http://localhost:${s.address().port}/`);
    const v = await p.evaluate(async () => {
        const real = Date.now.bind(Date), laco = [], o = {}; let salto = 0; Date.now = () => real() + salto; window.registerSimulationLoop = f => laco.push(f); await import('/siona/siona.js');
        const roda = n => { for (let i = 0; i < n; i++) { salto += 2100; laco.forEach(f => f()); } return siona.leitura(); };
        o.pelado = roda(300); o.criouCaderno = '__semFonte' in window;
        const M = new Map(), base = { health: 90, energy: 50, generation: 1, parentId: null, linhagem: 'S:1' }; window.world = { allEntities: M }; o.vazio = roda(60);
        window.provenAssertionsOrdered = new Map(); for (let i = 1; i < 7; i++) provenAssertionsOrdered.set(`env_x${i}|rel_gt|num_1`, { result: true, timestamp: i, entityId: 2 });
        M.set(1, null); M.set(2, { ...base, id: 2 }); M.set(3, { health: 1 }); M.set(4, { ...base, id: 4, health: NaN }); M.set(5, { ...base, id: 5, sondaPura: () => null }); M.set(6, { ...base, id: 6, sondaPura: () => [] }); o.defeituosas = roda(300);
        M.clear(); let quebrou = 0; const S = window.__semFonte = new Map([['env_a', { n: 1 }]]), g = window.ergoTypeProbe = () => {}; M.set(9, { ...base, id: 9, sondaPura() { quebrou++; throw new Error('sonda quebrada'); } }); o.quebrada = roda(400);
        o.quebrou = quebrou; o.devolveu = window.__semFonte === S && S.size === 1 && window.ergoTypeProbe === g; return o;
    });
    await b.close(); s.close(); const ok = m => console.log('  ok  ' + m);
    assert.ok(v.pelado.passos > 100); assert.equal(v.pelado.erros, 0, v.pelado.ultimoErro); assert.equal(v.criouCaderno, false); ok('hub pelado: roda, não erra e não cria nada no lugar das peças que faltam');
    assert.equal(v.vazio.erros, 0); assert.equal(v.defeituosas.erros, 0, v.defeituosas.ultimoErro); assert.equal(v.defeituosas.leis, 6); assert.equal(v.defeituosas.testes, 0); assert.ok(v.defeituosas.cegas >= 6); ok(`criaturas defeituosas: ${v.defeituosas.criaturas} com nome, 6 leis batizadas, sonda sem resposta conta como "fora do alcance", 0 erros`);
    assert.ok(v.quebrou > 0 && v.quebrada.erros > 0 && v.quebrada.passos > v.defeituosas.passos + 100); assert.ok(v.devolveu, 'não devolveu o caderno ou a tipagem'); ok(`sonda que quebra (${v.quebrou} vezes): o módulo conta o erro, segue andando e devolve o caderno e a tipagem do hub`);
    assert.deepEqual(pagina, []); ok('nenhum erro de página'); console.log('\n4 certos');
})().catch(e => { console.error(String(e.stack || e).split('\n').slice(0, 6).join('\n')); process.exit(1); });
