// ============================================================================
// N.U.N.C. — o sentido que veio da Platônia            js/modules/OMEGA/nunc.js — [2026-12-22]
//
// O que é: na Platônia, os Nuncs não sentem o tempo passar; eles só veem estados e as RELAÇÕES entre eles.
//   Aqui isso vira um sentido: uma memória COMPARTILHADA e SEM ORDEM de lugares. A chave é
//   (célula de 150 px × faixa de energia × direção); o valor é quanto a energia mudou 6 tiques depois de passar
//   ali naquela direção. Ninguém guarda "o que aconteceu antes": guarda-se a relação lugar → consequência.
//
// Quem ganha: metade das criaturas, sorteada na primeira vez que o módulo a vê (braço COM). A outra metade
//   (braço SEM) recebe um PLACEBO do mesmo tamanho: a MESMA tabela da mesma célula, com as direções giradas
//   (2 a 6 oitavos, fixo por criatura). Mesmo custo, mesma quantidade de empurrões, informação errada.
//   (Uma 1ª versão usava uma célula deslocada: na bancada, o SEM recebia 10× menos empurrões — trocado.)
//
// O que faz no mundo:
//   • mover(e, x, y) — empurrão leve (peso 0,35) para a direção que historicamente deu mais energia naquela
//     célula/faixa (≥ 3 amostras e margem mínima). window.nuncOff = true desliga o empurrão nas DUAS metades
//     (a memória continua sendo gravada) — é a ablação.
//   • senseNunc(e) — env_nunc_visto (quanto a célula é conhecida), env_nunc_vizinho (a consequência conhecida
//     da direção em que ela está indo), env_nunc_ritmo (a própria variação de energia em 6 tiques); e os Ω_.
//
// Pergunta 3 da Platônia ("o tempo é desperdício?"): embrulha Entity.prototype.buildEvaluationContext.
//   SOMBRA: conta as chamadas repetidas (mesma criatura, mesmo tique, mesmo estado próprio) e confere, pela
//   impressão digital, se o contexto recalculado saiu IDÊNTICO ao anterior. Só depois de ≥ 500 repetições
//   100% idênticas o salto entra, em blocos ABAB de 40 tiques (A pula, B não pula), medindo o custo do frame
//   (__frameCusto) em cada bloco e projetando quantas criaturas cabem nos 300 ms. Uma diferença que seja,
//   em sombra ou na conferência por amostra durante o salto, desliga o salto e diz quais chaves mudaram.
//   window.nuncSaltoOff = true desliga o salto (a sombra continua).
//
// Pré-registro (platonia/PREREGISTRO.md): P-NUNC-1 menos mortes por fome em COM (z ≥ 2 com ≥ 40 mortes por
//   braço); P-NUNC-2 ΔE médio em 6 tiques maior em COM (t ≥ 2 com ≥ 2000 amostras por braço). Com nuncOff as
//   diferenças devem sumir.
//
// Leitura no celular: botão "◷ NUNC" (painel) ou, numa linha no console: nunc.leitura()
// Custo: O(1) por criatura por tique (anel de 6, 9 direções), O(N) uma vez por tique para achar as mortes.
// ============================================================================
(() => {
    if (typeof window === 'undefined' || window.nunc) return;
    const VERSAO = 'NUNC-R1';
    const CEL = 150, H = 6, PESO = 0.35, MIN_AMOSTRAS = 3, MARGEM = 0.002, TETO_N = 50, MAX_CHAVES = 30000;
    const SOMBRA_MIN = 500, BLOCO = 40, CONFERE_1_EM = 10, LAVAGEM = 300, FIXO_MS = 50;   // FIXO_MS: parte fixa do tique medida pelo C.E.N.S.O. (D-2026-12-15-03)
    let tick = -1, condAnterior = null, marco = 0;   // marco: tique da última troca de condição; nada conta durante a LAVAGEM
    const mapa = new Map();                       // chave → [n, média de ΔE/maxE]
    const ser = new Map();                        // id → { e, braco, rot, anel:[{t, k, E}], sentido:{t, v}, ultimoDE, dir }
    const braco = { COM: 'COM', SEM: 'SEM' };
    const est = () => ({ expo: 0, fome: 0, outras: 0, n: 0, s: 0, s2: 0, empurroes: 0 });
    const stats = { on: { COM: est(), SEM: est() }, off: { COM: est(), SEM: est() } };
    const eventos = [];
    const ev = txt => { eventos.push(`t${tick} ${txt}`); if (eventos.length > 30) eventos.shift(); };

    // ------------------------------------------------------------------ chaves
    const direcao = (x, y) => { const m = Math.hypot(x || 0, y || 0); if (!(m > 0.15)) return 0; return 1 + (Math.round(Math.atan2(y, x) / (Math.PI / 4)) + 8) % 8; };
    const VET = [[0, 0]]; for (let d = 0; d < 8; d++) VET.push([Math.cos(d * Math.PI / 4), Math.sin(d * Math.PI / 4)]);
    const faixa = e => ((e.energy || 0) / (e.maxEnergy || 200)) < 0.5 ? 0 : 1;
    const base = (e, cx, cy, fx) => `${e.currentUniverse ?? 0}|${cx}|${cy}|${fx}|`;
    const celula = e => [Math.floor((e.worldX || 0) / CEL), Math.floor((e.worldY || 0) / CEL)];
    function gravar(k, dE) {
        let v = mapa.get(k);
        if (!v) { if (mapa.size >= MAX_CHAVES) { const velha = mapa.keys().next().value; mapa.delete(velha); } v = [0, 0]; mapa.set(k, v); }
        else { mapa.delete(k); mapa.set(k, v); }   // a mais usada vai para o fim (a primeira do Map é a mais esquecida)
        v[0] = Math.min(TETO_N, v[0] + 1); v[1] += (dE - v[1]) / v[0];
    }
    // a tabela das 9 direções de uma célula: [melhor direção, média dela, amostras totais, média da direção pedida]
    const rotular = (d, rot) => d === 0 || !rot ? d : 1 + (d - 1 + rot) % 8;
    function tabela(b, dPedida, rot = 0) {
        let melhor = -1, mv = -Infinity, total = 0, pedida = null;
        for (let d = 0; d < 9; d++) { const v = mapa.get(b + rotular(d, rot)); if (!v) continue; total += v[0]; if (d === dPedida) pedida = v[0] >= MIN_AMOSTRAS ? v[1] : null; if (v[0] >= MIN_AMOSTRAS && v[1] > mv) { mv = v[1]; melhor = d; } }
        return { melhor, mv, total, pedida };
    }
    function registro(e) {
        let r = ser.get(e.id);
        if (!r || r.e !== e) {
            r = { e, braco: Math.random() < 0.5 ? braco.COM : braco.SEM, rot: 2 + Math.floor(Math.random() * 5), anel: [], sentido: null, ultimoDE: 0, dir: 0 };
            ser.set(e.id, r);
        }
        return r;
    }
    const baseAqui = e => { const [cx, cy] = celula(e); return base(e, cx, cy, faixa(e)); };
    const giro = r => r.braco === braco.COM ? 0 : r.rot;   // o placebo enxerga o valor da direção d como sendo o da direção d + rot

    // ------------------------------------------------------------------ uma vez por tique: mortes e exposição
    function virarTique() {
        const t = window.frameCount | 0; if (t === tick) return; tick = t;
        const cond = window.nuncOff ? 'off' : 'on';
        if (cond !== condAnterior) { if (condAnterior !== null) ev(`condição ${cond === 'off' ? 'ablação' : 'empurrão ligado'}: ${LAVAGEM} tiques de lavagem antes de contar`); condAnterior = cond; marco = t; }
        const conta = t - marco >= LAVAGEM || marco === 0;
        let vivos = null; try { vivos = window.world?.getAllActiveEntities?.(); } catch (_) {}
        if (!vivos) return;
        const ids = new Set(); for (const e of vivos) { if (!e || e.id == null) continue; ids.add(e.id); const r = registro(e); if (conta) stats[cond][r.braco].expo++; }
        for (const [id, r] of ser) {
            if (ids.has(id)) continue;
            const e = r.e, fome = (e.energy ?? 1) <= 0 && e._fundida === undefined;
            if (conta) stats[cond][r.braco][fome ? 'fome' : 'outras']++; ser.delete(id);
        }
        if (salto.ativo) salto.blocoTique();
    }

    // ------------------------------------------------------------------ o empurrão (chamado no movimento de cada criatura)
    function mover(e, x, y) {
        try {
            if (!e || e.id == null) return [x, y];
            virarTique();
            const r = registro(e), t = tick, cond = window.nuncOff ? 'off' : 'on', E = (e.energy || 0) / (e.maxEnergy || 200);
            // 1) o que aconteceu 6 tiques depois de passar onde passou (o anel guarda só 6: sem história além disso)
            const velho = r.anel.length ? r.anel[0] : null;
            if (velho && t - velho.t >= H) { r.anel.shift(); const dE = E - velho.E; gravar(velho.k, dE); r.ultimoDE = dE; if (t - marco >= LAVAGEM || marco === 0) { const s = stats[cond][r.braco]; s.n++; s.s += dE; s.s2 += dE * dE; } }
            // 2) o empurrão
            let nx = x, ny = y; const d0 = direcao(x, y), b = baseAqui(e);
            if (!window.nuncOff) {
                const tb = tabela(b, d0, giro(r));
                if (tb.melhor >= 0 && tb.melhor !== d0 && (tb.pedida === null || tb.mv > tb.pedida + MARGEM)) {
                    const m = Math.max(0.3, Math.hypot(x || 0, y || 0)), [vx, vy] = VET[tb.melhor];
                    nx = (1 - PESO) * (x || 0) + PESO * vx * m; ny = (1 - PESO) * (y || 0) + PESO * vy * m; stats[cond][r.braco].empurroes++;
                }
            }
            // 3) grava a passagem com a direção que de fato vai ser usada (a chave real, nunca a do placebo)
            r.dir = direcao(nx, ny); r.anel.push({ t, k: b + r.dir, E }); if (r.anel.length > H + 2) r.anel.shift();
            return [nx, ny];
        } catch (_) { return [x, y]; }
    }

    // ------------------------------------------------------------------ o sentido (contexto da criatura)
    const ZERO = { env_nunc_visto: 0, env_nunc_vizinho: 0, env_nunc_ritmo: 0, 'Ω_nunc_visto': 0, 'Ω_nunc_vizinho': 0, 'Ω_nunc_ritmo': 0 };
    function senseNunc(e) {
        try {
            if (!e || e.id == null) return ZERO;
            virarTique(); const r = registro(e);
            if (r.sentido && r.sentido.t === tick) return r.sentido.v;
            // visto: quanto a célula é conhecida (igual nos dois braços) · vizinho: a consequência conhecida da direção em que ela vai
            // (COM: verdadeira; SEM: a de outra direção) · ritmo: a própria variação de energia em 6 tiques (igual nos dois braços)
            const tb = tabela(baseAqui(e), r.dir, giro(r)), visto = Math.min(1, tb.total / 30), viz = tb.pedida !== null ? Math.tanh(tb.pedida * 20) : 0, rit = Math.tanh(r.ultimoDE * 20);
            const v = { env_nunc_visto: visto, env_nunc_vizinho: viz, env_nunc_ritmo: rit, 'Ω_nunc_visto': visto, 'Ω_nunc_vizinho': viz, 'Ω_nunc_ritmo': rit };
            r.sentido = { t: tick, v }; return v;
        } catch (_) { return ZERO; }
    }

    // ------------------------------------------------------------------ pergunta 3: só onde muda
    const impressao = o => { let s = ''; for (const k in o) { const v = o[k]; s += k + ':' + (typeof v === 'number' ? v : (v && typeof v === 'object') ? JSON.stringify(v) : String(v)) + ';'; } return s; };
    const assinatura = e => `${e.energy}|${e.health}|${e.worldX}|${e.worldY}|${e.age}|${e.currentUniverse}`;
    const salto = {
        instalado: false, ativo: false, fase: 'sombra', chamadas: 0, repetidas: 0, iguais: 0, diferentes: 0, chavesDif: new Map(), msCtx: 0, pulos: 0, conferidasNoSalto: 0, motivo: '',
        cache: new Map(),   // id → { t, sig, ctx }
        blocos: [], bloco: null,
        instalar() {
            if (this.instalado) return true; const P = window.Entity?.prototype; if (!P || typeof P.buildEvaluationContext !== 'function') return false;
            const orig = P.buildEvaluationContext, S = this;
            P.buildEvaluationContext = function nuncCtx(...a) {
                if (a.length || this == null || this.id == null) return orig.apply(this, a);
                S.chamadas++;
                const c = S.cache.get(this.id), sig = assinatura(this), t = window.frameCount | 0, rep = c && c.t === t && c.sig === sig;
                if (rep) S.repetidas++;
                const pular = rep && S.fase === 'abab' && S.bloco && S.bloco.pula && !window.nuncSaltoOff;
                if (pular && (S.pulos % CONFERE_1_EM)) { S.pulos++; return Object.assign({}, c.ctx); }
                const t0 = performance.now(), res = orig.apply(this, a); S.msCtx += performance.now() - t0;
                try {
                    if (res && typeof res === 'object') {
                        // a impressão digital só é tirada quando há repetição (o caso comum não paga nada além da cópia rasa)
                        if (rep) { if (impressao(res) === impressao(c.ctx)) S.iguais++; else { S.diferentes++; S.anotarDif(c.ctx, res); } if (pular) { S.pulos++; S.conferidasNoSalto++; } }
                        S.cache.set(this.id, { t, sig, ctx: Object.assign({}, res) });
                        if (S.cache.size > 400) S.cache.delete(S.cache.keys().next().value);
                        S.avaliar();
                    }
                } catch (_) {}
                return res;
            };
            this.instalado = true; ev('pergunta 3: sombra ligada no contexto das criaturas'); return true;
        },
        anotarDif(a, b) { for (const k in b) { const x = a[k], y = b[k]; if (x !== y && !(typeof x === 'object' && JSON.stringify(x) === JSON.stringify(y))) this.chavesDif.set(k, (this.chavesDif.get(k) || 0) + 1); } },
        avaliar() {
            if (this.diferentes > 0 && this.fase !== 'parado') { this.fase = 'parado'; this.ativo = false; this.bloco = null; this.motivo = `o contexto mudou ${this.diferentes}× sem a criatura mudar: ${this.topDif()}`; ev('pergunta 3: salto proibido — ' + this.motivo); return; }
            if (this.fase === 'sombra' && this.iguais >= SOMBRA_MIN) { this.fase = 'abab'; this.ativo = true; ev(`pergunta 3: ${this.iguais} repetições idênticas — começa o ABAB`); }
        },
        topDif() { return [...this.chavesDif].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, n]) => `${k} (${n})`).join(', ') || '—'; },
        blocoTique() {
            const fc = window.__frameCusto || { somaMs: 0, n: 0 }, pop = (() => { try { return window.world?.getAllActiveEntities?.().length || 0; } catch (_) { return 0; } })();
            if (!this.bloco) { this.bloco = { pula: this.blocos.length % 2 === 0, ini: tick, ms0: fc.somaMs, n0: fc.n, pop: 0, ticks: 0, fome0: this.fomeTotal() }; }
            this.bloco.pop += pop; this.bloco.ticks++;
            if (tick - this.bloco.ini >= BLOCO) {
                const b = this.bloco, n = fc.n - b.n0; if (n > 0) this.blocos.push({ pula: b.pula, ms: (fc.somaMs - b.ms0) / n, pop: b.pop / b.ticks, fome: this.fomeTotal() - b.fome0, ticks: b.ticks });
                if (this.blocos.length > 200) this.blocos.splice(0, 2);
                this.bloco = null;
                const m = this.medir(); if (m && m.pares >= 10 && m.fomeA >= 30 && m.fomeZ >= 3.5) { /* olha a cada bloco: limiar alto para não disparar por acaso */ this.fase = 'parado'; this.ativo = false; this.motivo = `o bloco que pula teve mais mortes por fome (z = ${m.fomeZ.toFixed(1)})`; ev('pergunta 3: salto desligado — ' + this.motivo); }
            }
        },
        fomeTotal() { return stats.on.COM.fome + stats.on.SEM.fome + stats.off.COM.fome + stats.off.SEM.fome; },
        medir() {
            const A = this.blocos.filter(b => b.pula), B = this.blocos.filter(b => !b.pula), pares = Math.min(A.length, B.length); if (!pares) return null;
            const d = []; for (let i = 0; i < this.blocos.length - 1; i += 2) if (this.blocos[i].pula && !this.blocos[i + 1].pula) d.push(this.blocos[i + 1].ms - this.blocos[i].ms);
            const md = d.reduce((a, b) => a + b, 0) / (d.length || 1), sd = Math.sqrt(d.reduce((a, b) => a + (b - md) ** 2, 0) / Math.max(1, d.length - 1)), t = d.length > 1 && sd > 0 ? md / (sd / Math.sqrt(d.length)) : 0;
            const media = (L, k) => L.reduce((a, b) => a + b[k], 0) / L.length, msA = media(A, 'ms'), msB = media(B, 'ms'), pA = media(A, 'pop'), pB = media(B, 'pop');
            const fA = A.reduce((a, b) => a + b.fome, 0), fB = B.reduce((a, b) => a + b.fome, 0), tA = A.reduce((a, b) => a + b.ticks * b.pop, 0), tB = B.reduce((a, b) => a + b.ticks * b.pop, 0);
            const fomeZ = (fA + fB) > 0 && tA > 0 && tB > 0 ? (fA / tA - fB / tB) / Math.sqrt(fA / tA ** 2 + fB / tB ** 2 || 1e-12) : 0;
            const porCriatura = (ms, pop) => pop > 0 ? Math.max(0.5, (ms - FIXO_MS) / pop) : 37, cB = porCriatura(msB, pB), cA = porCriatura(msA, pA);
            return { pares, msA, msB, ganhoMs: md, t, popA: pA, popB: pB, porCriaturaSem: cB, porCriaturaCom: cA, cabeSem: Math.floor((300 - FIXO_MS) / cB), cabeCom: Math.floor((300 - FIXO_MS) / cA), tique23Sem: FIXO_MS + 23 * cB, tique23Com: FIXO_MS + 23 * cA, fomeZ, fomeA: fA, fomeB: fB };
        }
    };

    // ------------------------------------------------------------------ estatística
    function comparar(c) {
        const a = stats[c].COM, b = stats[c].SEM, r = x => x.expo ? x.fome / x.expo : 0;
        const zF = a.expo && b.expo && (a.fome + b.fome) ? (r(b) - r(a)) / Math.sqrt(a.fome / a.expo ** 2 + b.fome / b.expo ** 2 || 1e-12) : 0;   // > 0: COM morre menos
        const m = x => x.n ? x.s / x.n : 0, v = x => x.n > 1 ? (x.s2 - x.s * x.s / x.n) / (x.n - 1) : 0;
        const tE = a.n > 1 && b.n > 1 ? (m(a) - m(b)) / Math.sqrt(v(a) / a.n + v(b) / b.n || 1e-12) : 0;          // > 0: COM ganha mais energia
        return { zFome: zF, tEnergia: tE, fomeCOM: a.fome, fomeSEM: b.fome, taxaCOM: r(a), taxaSEM: r(b), dECOM: m(a), dESEM: m(b), nCOM: a.n, nSEM: b.n, expoCOM: a.expo, expoSEM: b.expo, empCOM: a.empurroes, empSEM: b.empurroes };
    }
    const veredito = c => {
        const x = comparar(c), p1 = x.fomeCOM >= 40 && x.fomeSEM >= 40 ? (x.zFome >= 2 ? 'CONFIRMADA' : x.zFome <= -2 ? 'CONTRÁRIA' : 'NULA') : `aguardando (${x.fomeCOM}/${x.fomeSEM} de 40 mortes)`;
        const p2 = x.nCOM >= 2000 && x.nSEM >= 2000 ? (x.tEnergia >= 2 ? 'CONFIRMADA' : x.tEnergia <= -2 ? 'CONTRÁRIA' : 'NULA') : `aguardando (${x.nCOM}/${x.nSEM} de 2000)`;
        return { ...x, p1, p2 };
    };
    function leitura() {
        const on = veredito('on'), off = veredito('off'), m = salto.medir(), f = (x, d = 2) => Number(x).toFixed(d);
        const txt = `NUNC ${VERSAO} t${tick} · ${ser.size} criaturas (${[...ser.values()].filter(r => r.braco === 'COM').length} COM) · mapa ${mapa.size} chaves`
            + ` | P-NUNC-1 ${on.p1} (fome COM ${on.fomeCOM} SEM ${on.fomeSEM}, z ${f(on.zFome, 1)}) · P-NUNC-2 ${on.p2} (ΔE COM ${f(on.dECOM * 100)}% SEM ${f(on.dESEM * 100)}%, t ${f(on.tEnergia, 1)})`
            + ` | ablação: fome z ${f(off.zFome, 1)}, ΔE t ${f(off.tEnergia, 1)}`
            + ` | pergunta 3: ${salto.fase}, ${salto.chamadas} chamadas, ${salto.repetidas} repetidas (${salto.chamadas ? f(100 * salto.repetidas / salto.chamadas, 1) : 0}%), ${salto.iguais} idênticas, ${salto.diferentes} diferentes`
            + (m ? `, frame ${f(m.msB, 0)}→${f(m.msA, 0)} ms (t ${f(m.t, 1)}), cabem ~${m.cabeSem}→${m.cabeCom}` : '') + (salto.motivo ? ` — ${salto.motivo}` : '');
        return { txt, on, off, pergunta3: { fase: salto.fase, chamadas: salto.chamadas, repetidas: salto.repetidas, iguais: salto.iguais, diferentes: salto.diferentes, chavesQueMudam: salto.topDif(), msEmContexto: salto.msCtx, medida: m }, eventos: eventos.slice(-10), toString() { return txt; } };
    }

    // ------------------------------------------------------------------ painel (celular)
    const ui = { btn: null, caixa: null, pre: null, timer: null };
    function painel() {
        if (ui.btn || typeof document === 'undefined' || !document.body) return;
        const b = document.createElement('button'); b.textContent = '◷ NUNC'; b.title = 'N.U.N.C. — o sentido que veio da Platônia';
        Object.assign(b.style, { position: 'fixed', right: '8px', bottom: '56px', zIndex: 99998, font: '600 12px system-ui', padding: '6px 10px', borderRadius: '14px', border: '1px solid #3a3d4a', background: '#14151c', color: '#e6e4f0', opacity: '0.85' });
        const c = document.createElement('div'); Object.assign(c.style, { position: 'fixed', left: '6px', right: '6px', bottom: '96px', maxHeight: '60vh', overflow: 'auto', zIndex: 99999, background: 'rgba(13,14,18,.96)', color: '#e6e4f0', border: '1px solid #3a3d4a', borderRadius: '10px', padding: '10px', display: 'none', font: '12px/1.45 ui-monospace,monospace' });
        const top = document.createElement('div'); top.style.marginBottom = '6px';
        const bt = (txt, fn) => { const x = document.createElement('button'); x.textContent = txt; Object.assign(x.style, { marginRight: '6px', marginBottom: '4px', padding: '6px 8px', borderRadius: '8px', border: '1px solid #3a3d4a', background: '#1d1e26', color: '#e6e4f0', font: '12px system-ui' }); x.onclick = () => { fn(); pintar(); }; return x; };
        top.append(bt('empurrão: liga/desliga', () => { window.nuncOff = !window.nuncOff; ev('nuncOff = ' + !!window.nuncOff); }), bt('salto: liga/desliga', () => { window.nuncSaltoOff = !window.nuncSaltoOff; ev('nuncSaltoOff = ' + !!window.nuncSaltoOff); }), bt('copiar leitura', () => { try { navigator.clipboard.writeText(JSON.stringify(leitura(), null, 1)); } catch (_) {} }), bt('fechar', () => { c.style.display = 'none'; clearInterval(ui.timer); }));
        const pre = document.createElement('pre'); pre.style.whiteSpace = 'pre-wrap'; pre.style.margin = '0';
        c.append(top, pre); document.body.append(b, c); ui.btn = b; ui.caixa = c; ui.pre = pre;
        b.onclick = () => { const abrir = c.style.display === 'none'; c.style.display = abrir ? 'block' : 'none'; clearInterval(ui.timer); if (abrir) { pintar(); ui.timer = setInterval(pintar, 1000); } };
    }
    function pintar() {
        if (!ui.pre) return; const L = leitura(), on = L.on, off = L.off, q = L.pergunta3, m = q.medida, f = (x, d = 2) => Number(x).toFixed(d);
        ui.pre.textContent = [
            `N.U.N.C. ${VERSAO} · tique ${tick} · ${ser.size} criaturas · mapa de lugares: ${mapa.size} chaves`,
            `empurrão ${window.nuncOff ? 'DESLIGADO (ablação)' : 'ligado'} · salto da pergunta 3 ${window.nuncSaltoOff ? 'desligado à mão' : 'permitido'}`,
            '', '— P-NUNC-1: menos mortes por fome em COM —',
            `COM ${on.fomeCOM} mortes em ${on.expoCOM} criatura·tiques (${f(on.taxaCOM * 1000, 3)} por mil) · SEM ${on.fomeSEM} em ${on.expoSEM} (${f(on.taxaSEM * 1000, 3)} por mil)`,
            `z = ${f(on.zFome, 2)} (positivo = COM morre menos) → ${on.p1}`,
            '— P-NUNC-2: mais energia em 6 tiques em COM —',
            `ΔE médio COM ${f(on.dECOM * 100, 3)}% (${on.nCOM}) · SEM ${f(on.dESEM * 100, 3)}% (${on.nSEM}) · t = ${f(on.tEnergia, 2)} → ${on.p2}`,
            `empurrões por criatura·tique: COM ${f(on.empCOM / Math.max(1, on.expoCOM), 3)} · SEM (placebo) ${f(on.empSEM / Math.max(1, on.expoSEM), 3)} (se o COM vai para lugares de tabela mais contrastada, recebe mais: efeito do tratamento)`,
            '— ablação (com empurrão desligado as diferenças devem sumir) —',
            `fome COM ${off.fomeCOM} · SEM ${off.fomeSEM} · z ${f(off.zFome, 2)} · ΔE t ${f(off.tEnergia, 2)} (${off.nCOM}/${off.nSEM} amostras)`,
            '', '— pergunta 3: o tempo é desperdício? —',
            `fase: ${q.fase}${salto.motivo ? ' — ' + salto.motivo : ''}`,
            `${q.chamadas} contextos pedidos · ${q.repetidas} repetidos no mesmo tique sem a criatura mudar (${q.chamadas ? f(100 * q.repetidas / q.chamadas, 1) : 0}%)`,
            `conferidos: ${q.iguais} idênticos · ${q.diferentes} diferentes${q.diferentes ? ' · chaves que mudam: ' + q.chavesQueMudam : ''} · ${f(q.msEmContexto / Math.max(1, tick), 1)} ms por tique gastos montando contextos`,
            m ? `ABAB ${m.pares} pares: tique ${f(m.msB, 1)} ms sem salto → ${f(m.msA, 1)} ms com salto (ganho ${f(m.ganhoMs, 1)} ms, t ${f(m.t, 1)})\ncusto por criatura ${f(m.porCriaturaSem, 1)} → ${f(m.porCriaturaCom, 1)} ms · no orçamento de 300 ms cabem ~${m.cabeSem} → ~${m.cabeCom} · com 23 criaturas o tique ficaria em ~${f(m.tique23Sem, 0)} → ~${f(m.tique23Com, 0)} ms` : (q.fase === 'sombra' ? `ABAB começa com ${SOMBRA_MIN} repetições idênticas (faltam ${Math.max(0, SOMBRA_MIN - q.iguais)})` : ''),
            '', '— eventos —', ...L.eventos
        ].join('\n');
    }

    // ------------------------------------------------------------------ instalação
    window.nunc = {
        versao: VERSAO, mover, senseNunc, leitura, comparar: veredito,
        bracoDe: e => registro(e).braco,
        get mapa() { return mapa; }, get salto() { return salto; },
        reiniciarEstatistica() { for (const c of ['on', 'off']) for (const b of ['COM', 'SEM']) stats[c][b] = est(); ev('estatística zerada'); }
    };
    const tentar = () => { salto.instalar(); painel(); };
    tentar(); let n = 0; const iv = setInterval(() => { tentar(); if ((salto.instalado && ui.btn) || ++n > 60) clearInterval(iv); }, 1000);
    console.log(`%c◷ N.U.N.C. ${VERSAO} instalado — o sentido da Platônia em metade das criaturas (nunc.leitura())`, 'color:#8391ff;font-weight:bold');
})();
