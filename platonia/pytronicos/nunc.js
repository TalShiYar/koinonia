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
// Leitura no celular: botão "◷ Abrir N.U.N.C." no Painel Avançado do Administrador ou, numa linha no console:
//   nunc.abrir()   ·   nunc.leitura().txt
// Custo: O(1) por criatura por tique (anel de 6, 9 direções), O(N) uma vez por tique para achar as mortes.
//
// R2 [2026-12-22] — correções depois da 1ª sessão no hub de verdade (D-2026-12-22-02):
//   • os empurrões eram contados também durante a lavagem, e a exposição não → "empurrões por criatura·tique"
//     inflado (2,6 no SEM no tique 399, o que é impossível). Agora só conta fora da lavagem.
//   • a lavagem de 300 tiques valia também no começo da sessão (o tique da 1ª leitura raramente é 0). Agora
//     ela só vale depois de uma TROCA de condição, como dizia o comentário.
//   • P-NUNC-2: o t de Welch tratava como independentes milhares de janelas de 6 tiques que se sobrepõem e vêm
//     das mesmas ~15 criaturas → t exagerado ("CONTRÁRIA" com t = −2,79). Agora cada criatura vale UM voto:
//     a média do ΔE dela (≥ 18 medidas); veredito com ≥ 30 criaturas por braço. Declarado no PREREGISTRO.
//   • pergunta 3: o contexto das criaturas depende do vento estelar (sWX/sWY), que muda dentro do mesmo tique;
//     a assinatura da criatura não vê isso, e a sombra parou certo. O painel agora diz quanto pular os
//     repetidos pouparia NO MÁXIMO (ms por tique e % do tique).
//   • o botão saiu do canto da tela: fica no Painel Avançado do Administrador; o painel abre no topo e minimiza.
//   • "Está funcionando?": uma lista que mostra, em palavras, se cada peça está ligada.
// ============================================================================
(() => {
    if (typeof window === 'undefined' || window.nunc) return;
    const VERSAO = 'NUNC-R2';
    const CEL = 150, H = 6, PESO = 0.35, MIN_AMOSTRAS = 3, MARGEM = 0.002, TETO_N = 50, MAX_CHAVES = 30000;
    const SOMBRA_MIN = 500, BLOCO = 40, CONFERE_1_EM = 10, LAVAGEM = 300, FIXO_MS = 50;   // FIXO_MS: parte fixa do tique medida pelo C.E.N.S.O. (D-2026-12-15-03)
    const MIN_CRI = 18, CRIATURAS_P2 = 30, MORTES_P1 = 40, JANELA = 100;   // R2: uma criatura vota com ≥ 18 medidas; P-NUNC-2 com ≥ 30 criaturas por braço
    let tick = -1, condAnterior = null, marco = -1e9, ticksVistos = 0;   // marco: tique da última TROCA de condição; nada conta durante a LAVAGEM que vem depois dela
    const mapa = new Map();                       // chave → [n, média de ΔE/maxE]
    const ser = new Map();                        // id → { e, braco, rot, anel:[{t, k, E}], sentido:{t, v}, ultimoDE, dir, acc:{on:{n,s}, off:{n,s}}, movido }
    const braco = { COM: 'COM', SEM: 'SEM' };
    const est = () => ({ expo: 0, fome: 0, outras: 0, n: 0, s: 0, s2: 0, empurroes: 0, k: 0, ks: 0, ks2: 0 });   // k, ks, ks2: médias por criatura (das que já morreram)
    const janela = { ini: 0, emp: 0, ultima: null };   // empurrões nos últimos JANELA tiques (para o "Está funcionando?")
    const conta = () => tick - marco >= LAVAGEM;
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
            if (r) fechar(r);   // mesmo id, outro objeto: a criatura antiga vota antes de sair
            r = { e, braco: Math.random() < 0.5 ? braco.COM : braco.SEM, rot: 2 + Math.floor(Math.random() * 5), anel: [], sentido: null, ultimoDE: 0, dir: 0, acc: { on: { n: 0, s: 0 }, off: { n: 0, s: 0 } }, movido: -1 };
            ser.set(e.id, r);
        }
        return r;
    }
    // R2: a criatura que sai (morreu ou foi trocada) entrega a média do ΔE dela, um voto por condição
    function fechar(r) {
        for (const c of ['on', 'off']) { const a = r.acc[c]; if (a.n >= MIN_CRI) { const m = a.s / a.n, st = stats[c][r.braco]; st.k++; st.ks += m; st.ks2 += m * m; } a.n = 0; a.s = 0; }
    }
    const baseAqui = e => { const [cx, cy] = celula(e); return base(e, cx, cy, faixa(e)); };
    const giro = r => r.braco === braco.COM ? 0 : r.rot;   // o placebo enxerga o valor da direção d como sendo o da direção d + rot

    // ------------------------------------------------------------------ uma vez por tique: mortes e exposição
    function virarTique() {
        const t = window.frameCount | 0; if (t === tick) return; tick = t; ticksVistos++;
        const cond = window.nuncOff ? 'off' : 'on';
        if (cond !== condAnterior) { if (condAnterior !== null) { ev(`condição ${cond === 'off' ? 'ablação' : 'empurrão ligado'}: ${LAVAGEM} tiques de lavagem antes de contar`); marco = t; } condAnterior = cond; }
        if (t - janela.ini >= JANELA) {   // a cada 100 tiques: quantos empurrões houve e quanto durou o tique (C.E.N.S.O.)
            const fc = window.__frameCusto;
            if (janela.ini > 0) { janela.ultima = janela.emp; if (fc && janela.fcN != null && fc.n > janela.fcN) janela.msTique = (fc.somaMs - janela.fcS) / (fc.n - janela.fcN); }
            janela.ini = t; janela.emp = 0; if (fc) { janela.fcS = fc.somaMs; janela.fcN = fc.n; }
        }
        const vale = conta();
        let vivos = null; try { vivos = window.world?.getAllActiveEntities?.(); } catch (_) {}
        if (!vivos) return;
        const ids = new Set(); for (const e of vivos) { if (!e || e.id == null) continue; ids.add(e.id); const r = registro(e); if (vale) stats[cond][r.braco].expo++; }
        for (const [id, r] of ser) {
            if (ids.has(id)) continue;
            const e = r.e, fome = (e.energy ?? 1) <= 0 && e._fundida === undefined;
            if (vale) stats[cond][r.braco][fome ? 'fome' : 'outras']++;
            fechar(r); ser.delete(id);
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
            const vale = conta(); r.movido = t;
            if (velho && t - velho.t >= H) { r.anel.shift(); const dE = E - velho.E; gravar(velho.k, dE); r.ultimoDE = dE; if (vale) { const s = stats[cond][r.braco]; s.n++; s.s += dE; s.s2 += dE * dE; r.acc[cond].n++; r.acc[cond].s += dE; } }
            // 2) o empurrão
            let nx = x, ny = y; const d0 = direcao(x, y), b = baseAqui(e);
            if (!window.nuncOff) {
                const tb = tabela(b, d0, giro(r));
                if (tb.melhor >= 0 && tb.melhor !== d0 && (tb.pedida === null || tb.mv > tb.pedida + MARGEM)) {
                    const m = Math.max(0.3, Math.hypot(x || 0, y || 0)), [vx, vy] = VET[tb.melhor];
                    nx = (1 - PESO) * (x || 0) + PESO * vx * m; ny = (1 - PESO) * (y || 0) + PESO * vy * m; janela.emp++;
                    if (vale) stats[cond][r.braco].empurroes++;   // R2: na lavagem a exposição não conta, então o empurrão também não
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
        // R2: o máximo que pular as repetições pouparia, mesmo que fosse seguro (todas as repetidas, custo médio de uma chamada)
        economia() {
            const rodadas = Math.max(1, this.chamadas - (this.pulos - this.conferidasNoSalto)), msChamada = this.msCtx / rodadas, tq = Math.max(1, ticksVistos);
            const fc = window.__frameCusto, msTique = janela.msTique ?? (fc && fc.n ? fc.somaMs / fc.n : null), max = (this.repetidas / tq) * msChamada;
            return { msChamada, msCtxTique: this.msCtx / tq, maxPoupado: max, msTique, pct: msTique ? 100 * max / msTique : null };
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
    // P-NUNC-2 (R2): cada criatura vale UM voto — a média do ΔE dela. Entram as que já saíram e as vivas com ≥ MIN_CRI medidas.
    function porCriatura(c, b) {
        const st = stats[c][b]; let k = st.k, s = st.ks, s2 = st.ks2;
        for (const r of ser.values()) { if (r.braco !== b) continue; const a = r.acc[c]; if (a.n >= MIN_CRI) { const m = a.s / a.n; k++; s += m; s2 += m * m; } }
        return { k, media: k ? s / k : 0, varr: k > 1 ? Math.max(0, (s2 - s * s / k) / (k - 1)) : 0 };
    }
    function comparar(c) {
        const a = stats[c].COM, b = stats[c].SEM, r = x => x.expo ? x.fome / x.expo : 0;
        const zF = a.expo && b.expo && (a.fome + b.fome) ? (r(b) - r(a)) / Math.sqrt(a.fome / a.expo ** 2 + b.fome / b.expo ** 2 || 1e-12) : 0;   // > 0: COM morre menos
        const A = porCriatura(c, 'COM'), B = porCriatura(c, 'SEM');
        const tE = A.k > 1 && B.k > 1 ? (A.media - B.media) / Math.sqrt(A.varr / A.k + B.varr / B.k || 1e-12) : 0;                                  // > 0: COM ganha mais energia
        return { zFome: zF, tEnergia: tE, fomeCOM: a.fome, fomeSEM: b.fome, taxaCOM: r(a), taxaSEM: r(b), dECOM: A.media, dESEM: B.media, kCOM: A.k, kSEM: B.k,
                 nCOM: a.n, nSEM: b.n, expoCOM: a.expo, expoSEM: b.expo, empCOM: a.empurroes, empSEM: b.empurroes };
    }
    const veredito = c => {
        const x = comparar(c);
        const p1 = x.fomeCOM >= MORTES_P1 && x.fomeSEM >= MORTES_P1 ? (x.zFome >= 2 ? 'CONFIRMADA' : x.zFome <= -2 ? 'CONTRÁRIA' : 'NULA') : `aguardando (${x.fomeCOM}/${x.fomeSEM} de ${MORTES_P1} mortes)`;
        const p2 = x.kCOM >= CRIATURAS_P2 && x.kSEM >= CRIATURAS_P2 ? (x.tEnergia >= 2 ? 'CONFIRMADA' : x.tEnergia <= -2 ? 'CONTRÁRIA' : 'NULA') : `aguardando (${x.kCOM}/${x.kSEM} de ${CRIATURAS_P2} criaturas)`;
        return { ...x, p1, p2 };
    };
    // "Está funcionando?": cada peça olhada nos últimos 10 tiques
    function saude() {
        let vivas = 0, leram = 0, moveram = 0;
        for (const r of ser.values()) { vivas++; if (r.sentido && r.sentido.t >= tick - 10) leram++; if (r.movido >= tick - 10) moveram++; }
        return { vivas, leram, moveram, contexto: salto.instalado, empurroes: janela.ultima ?? janela.emp, janelaCheia: janela.ultima != null, valendo: conta(), lavagemFalta: Math.max(0, LAVAGEM - (tick - marco)) };
    }
    function leitura() {
        const on = veredito('on'), off = veredito('off'), m = salto.medir(), g = salto.economia(), h = saude(), f = (x, d = 2) => Number(x).toFixed(d);
        const rep = salto.chamadas ? f(100 * salto.repetidas / salto.chamadas, 1) : '0';
        const txt = `NUNC ${VERSAO} t${tick} · ${ser.size} criaturas (${[...ser.values()].filter(r => r.braco === 'COM').length} COM) · mapa ${mapa.size} chaves`
            + ` | P-NUNC-1 ${on.p1} (fome COM ${on.fomeCOM}/${on.expoCOM} SEM ${on.fomeSEM}/${on.expoSEM}, z ${f(on.zFome, 1)})`
            + ` · P-NUNC-2 ${on.p2} (ΔE por criatura COM ${f(on.dECOM * 100, 3)}% [${on.kCOM}] SEM ${f(on.dESEM * 100, 3)}% [${on.kSEM}], t ${f(on.tEnergia, 1)})`
            + ` | ablação: fome z ${f(off.zFome, 1)}, ΔE t ${f(off.tEnergia, 1)} [${off.kCOM}/${off.kSEM}]`
            + ` | pergunta 3: ${salto.fase}, ${salto.chamadas} chamadas, ${salto.repetidas} repetidas (${rep}%), ${salto.iguais} idênticas, ${salto.diferentes} diferentes`
            + `, contexto ${f(g.msCtxTique, 1)} ms/tique, pular pouparia ≤ ${f(g.maxPoupado, 1)} ms` + (g.pct != null ? ` (${f(g.pct, 1)}% de um tique de ${f(g.msTique, 0)} ms)` : '')
            + (m ? `, ABAB ${f(m.msB, 0)}→${f(m.msA, 0)} ms (t ${f(m.t, 1)})` : '') + (salto.motivo ? ` — ${salto.motivo}` : '');
        return { txt, on, off, saude: h,
                 pergunta3: { fase: salto.fase, chamadas: salto.chamadas, repetidas: salto.repetidas, iguais: salto.iguais, diferentes: salto.diferentes, chavesQueMudam: salto.topDif(), msEmContexto: salto.msCtx, economia: g, medida: m },
                 eventos: eventos.slice(-10), toString() { return txt; } };
    }

    // ------------------------------------------------------------------ painel (celular)
    const ui = { btn: null, caixa: null, corpo: null, pre: null, min: null, timer: null };
    const LS = { get(k) { try { return JSON.parse(localStorage.getItem('nunc.' + k)); } catch (_) { return null; } }, set(k, v) { try { localStorage.setItem('nunc.' + k, JSON.stringify(v)); } catch (_) {} } };
    function copiarTexto(t) {
        const plano = () => { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.append(a); a.select(); try { document.execCommand('copy'); } catch (_) {} a.remove(); };
        try { navigator.clipboard.writeText(t).then(() => ev('leitura copiada'), () => { plano(); ev('leitura copiada'); }); } catch (_) { plano(); ev('leitura copiada'); }
    }
    const botaozinho = (txt, fn, title) => {
        const x = document.createElement('button'); x.textContent = txt; if (title) x.title = title;
        Object.assign(x.style, { marginRight: '6px', marginBottom: '4px', padding: '6px 8px', borderRadius: '6px', border: '1px solid #3a3d4a', background: '#1d1e26', color: '#e6e4f0', font: '12px system-ui', cursor: 'pointer' });
        x.onclick = e => { e.stopPropagation(); fn(); pintar(); }; return x;
    };
    function montarCaixa() {
        if (ui.caixa || typeof document === 'undefined' || !document.body) return;
        // abre no TOPO (a barra de módulos e o O-53 ficam embaixo) e minimiza para uma linha
        const c = document.createElement('div'); c.id = 'nuncPainel';
        Object.assign(c.style, { position: 'fixed', top: '6px', left: '6px', right: '6px', maxWidth: '760px', margin: '0 auto', maxHeight: '62vh', zIndex: 10160, display: 'none', flexDirection: 'column', background: 'rgba(13,14,18,.97)', color: '#e6e4f0', border: '1px solid #8391ff', borderRadius: '8px', boxShadow: '0 0 14px rgba(131,145,255,.35)', font: '12px/1.45 ui-monospace,monospace' });
        const hd = document.createElement('div'); Object.assign(hd.style, { display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 8px', borderBottom: '1px solid #2a2d3a', fontWeight: 'bold', color: '#a9b4ff' });
        const tit = document.createElement('span'); tit.textContent = '◷ N.U.N.C. — o sentido da Platônia'; tit.style.flex = '1';
        const corpo = document.createElement('div'); Object.assign(corpo.style, { overflow: 'auto', padding: '8px 10px' });
        const min = botaozinho('▁', () => { const fechado = corpo.style.display === 'none'; corpo.style.display = fechado ? 'block' : 'none'; min.textContent = fechado ? '▁' : '▢'; }, 'minimizar / abrir');
        min.style.marginBottom = '0'; const x = botaozinho('✕', fecharPainel, 'fechar'); x.style.marginBottom = '0'; x.style.marginRight = '0';
        hd.append(tit, min, x);
        const top = document.createElement('div'); top.style.marginBottom = '6px';
        top.append(
            botaozinho('empurrão: liga/desliga', () => { window.nuncOff = !window.nuncOff; ev('nuncOff = ' + !!window.nuncOff); }),
            botaozinho('salto: liga/desliga', () => { window.nuncSaltoOff = !window.nuncSaltoOff; ev('nuncSaltoOff = ' + !!window.nuncSaltoOff); }),
            botaozinho('copiar leitura', () => copiarTexto(JSON.stringify(leitura(), null, 1))));
        const pre = document.createElement('pre'); pre.style.whiteSpace = 'pre-wrap'; pre.style.margin = '0';
        corpo.append(top, pre); c.append(hd, corpo); document.body.append(c);
        Object.assign(ui, { caixa: c, corpo, pre, min });
    }
    function abrirPainel() { montarCaixa(); if (!ui.caixa) return; ui.caixa.style.display = 'flex'; ui.corpo.style.display = 'block'; ui.min.textContent = '▁'; clearInterval(ui.timer); pintar(); ui.timer = setInterval(pintar, 1000); }
    function fecharPainel() { if (ui.caixa) ui.caixa.style.display = 'none'; clearInterval(ui.timer); }
    const alternar = () => (ui.caixa && ui.caixa.style.display !== 'none') ? fecharPainel() : abrirPainel();

    // o botão: no Painel Avançado do Administrador, logo abaixo do Caderno de TO-DO (junto do H.B. Monitor).
    // Se esse painel não existir, um botão pequeno que se arrasta e lembra onde foi deixado.
    function ancoraDoPainel() {
        const todo = document.getElementById('devBacklogBadge'); if (todo) return todo;
        return [...document.querySelectorAll('button')].find(b => /Abrir H\.B\. Monitor/.test(b.textContent || '')) || null;
    }
    function botao(tentativa) {
        if (ui.btn || typeof document === 'undefined' || !document.body) return;
        const ancora = ancoraDoPainel();
        if (ancora && ancora.parentNode) {
            const b = document.createElement('button'); b.id = 'nuncBotao'; b.type = 'button'; b.textContent = '◷ Abrir N.U.N.C. (Platônia)'; b.title = 'o sentido que veio da Platônia: está funcionando? o que os dados dizem';
            b.style.cssText = 'display:block; width:100%; margin-bottom:10px; background:#0b0d1f; border:1px solid #8391ff; color:#a9b4ff; padding:8px 12px; border-radius:4px; font-family:monospace; font-size:13px; font-weight:bold; cursor:pointer; box-shadow:0 0 10px rgba(131,145,255,.35);';
            b.onclick = alternar; ancora.parentNode.insertBefore(b, ancora.nextSibling); ui.btn = b; return;
        }
        if (tentativa < 15) return;   // espera o painel do hub aparecer por ~15 s antes de usar o botão que flutua
        const b = document.createElement('button'); b.id = 'nuncBotao'; b.type = 'button'; b.textContent = '◷'; b.title = 'N.U.N.C. (arraste para mudar de lugar)';
        const pos = LS.get('pos') || { x: 8, y: Math.round(innerHeight * 0.45) };
        Object.assign(b.style, { position: 'fixed', left: pos.x + 'px', top: pos.y + 'px', zIndex: 10159, width: '38px', height: '38px', borderRadius: '50%', border: '1px solid #8391ff', background: '#0b0d1f', color: '#a9b4ff', font: '700 18px system-ui', opacity: '0.8', touchAction: 'none', padding: '0' });
        let ini = null, arrastou = false;
        b.addEventListener('pointerdown', e => { ini = { x: e.clientX, y: e.clientY, l: b.offsetLeft, t: b.offsetTop }; arrastou = false; try { b.setPointerCapture(e.pointerId); } catch (_) {} });
        b.addEventListener('pointermove', e => { if (!ini) return; const dx = e.clientX - ini.x, dy = e.clientY - ini.y; if (!arrastou && Math.hypot(dx, dy) < 6) return; arrastou = true;
            b.style.left = Math.max(0, Math.min(innerWidth - 40, ini.l + dx)) + 'px'; b.style.top = Math.max(0, Math.min(innerHeight - 40, ini.t + dy)) + 'px'; });
        b.addEventListener('pointerup', () => { if (!ini) return; ini = null; if (arrastou) LS.set('pos', { x: b.offsetLeft, y: b.offsetTop }); else alternar(); });
        document.body.append(b); ui.btn = b;
    }

    const barra = (a, b) => { const n = Math.max(0, Math.min(10, Math.floor(10 * a / b))); return '█'.repeat(n) + '░'.repeat(10 - n) + ` ${a}/${b}`; };
    const item = (ok, txt) => (ok ? '✓ ' : '· ') + txt;
    function pintar() {
        if (!ui.pre) return;
        const L = leitura(), on = L.on, off = L.off, q = L.pergunta3, m = q.medida, g = q.economia, h = L.saude, f = (x, d = 2) => Number(x).toFixed(d);
        const vento = salto.chavesDif.has('sWX') || salto.chavesDif.has('sWY');
        const p3 = g.pct == null ? null : g.pct < 2 ? `resposta até agora: há desperdício, mas pequeno demais para mudar o limite de ~23 criaturas` : `resposta até agora: pular pouparia ${f(g.pct, 1)}% do tique — vale estudar`;
        ui.pre.textContent = [
            `tique ${tick} · ${ser.size} criaturas · ${VERSAO}`,
            '', '— Está funcionando? —',
            item(true, `módulo ${VERSAO} carregado`),
            item(h.leram > 0, h.leram > 0 ? `sentido: ${h.leram} de ${h.vivas} criaturas leram o sentido nos últimos 10 tiques` : 'sentido: nenhuma criatura leu ainda (o trecho NUNC-3 do patch está no hub?)'),
            item(h.moveram > 0, h.moveram > 0 ? `movimento: ${h.moveram} de ${h.vivas} passaram pelo empurrão nos últimos 10 tiques` : 'movimento: ninguém passou pelo empurrão ainda (o trecho NUNC-4 está no hub?)'),
            item(mapa.size > 0, `memória de lugares: ${mapa.size} lugares conhecidos`),
            window.nuncOff ? '· empurrão DESLIGADO à mão (ablação)' : item(h.empurroes > 0, `empurrões: ${h.empurroes} ${h.janelaCheia ? 'nos últimos 100 tiques' : 'até agora nesta janela de 100 tiques'}`),
            item(h.contexto, h.contexto ? 'pergunta 3: medindo o contexto das criaturas' : 'pergunta 3: Entity ainda não apareceu'),
            h.valendo ? item(true, 'contagem valendo') : `· lavagem depois da troca de condição: a contagem volta em ${h.lavagemFalta} tiques`,
            '', '— P-NUNC-1: menos mortes por fome em COM —',
            `mortes por fome  COM ${barra(on.fomeCOM, MORTES_P1)}`, `                 SEM ${barra(on.fomeSEM, MORTES_P1)}`,
            `COM ${on.fomeCOM} em ${on.expoCOM} criatura·tiques (${f(on.taxaCOM * 1000, 3)} por mil) · SEM ${on.fomeSEM} em ${on.expoSEM} (${f(on.taxaSEM * 1000, 3)} por mil)`,
            `z = ${f(on.zFome, 2)} (positivo = COM morre menos) → ${on.p1}`,
            '— P-NUNC-2: mais energia em COM (cada criatura, um voto) —',
            `criaturas com ≥ ${MIN_CRI} medidas  COM ${barra(on.kCOM, CRIATURAS_P2)}`, `                            SEM ${barra(on.kSEM, CRIATURAS_P2)}`,
            `ΔE médio por criatura em 6 tiques: COM ${f(on.dECOM * 100, 3)}% · SEM ${f(on.dESEM * 100, 3)}% · t = ${f(on.tEnergia, 2)} → ${on.p2}`,
            `(${on.nCOM}/${on.nSEM} medidas ao todo) · empurrões por criatura·tique: COM ${f(on.empCOM / Math.max(1, on.expoCOM), 3)} · SEM (placebo) ${f(on.empSEM / Math.max(1, on.expoSEM), 3)}`,
            '— ablação (empurrão desligado: as diferenças devem sumir) —',
            `fome COM ${off.fomeCOM} · SEM ${off.fomeSEM} · z ${f(off.zFome, 2)} · ΔE t ${f(off.tEnergia, 2)} (${off.kCOM}/${off.kSEM} criaturas)`,
            '', '— pergunta 3: o tempo é desperdício? —',
            `${q.chamadas} contextos pedidos · ${q.repetidas} repetidos no mesmo tique sem a criatura mudar (${q.chamadas ? f(100 * q.repetidas / q.chamadas, 1) : 0}%) · ${q.iguais} idênticos, ${q.diferentes} diferentes`,
            q.diferentes ? `chaves que mudam: ${q.chavesQueMudam}${vento ? ' — o vento estelar muda dentro do tique: o contexto depende do mundo, não só da criatura, e pular é inseguro' : ' — o contexto depende de algo que a assinatura da criatura não vê: pular é inseguro'}` : null,
            `montar contextos custa ${f(g.msCtxTique, 1)} ms por tique; pular TODAS as repetições pouparia no máximo ${f(g.maxPoupado, 1)} ms${g.pct != null ? ` (${f(g.pct, 1)}% de um tique de ${f(g.msTique, 0)} ms)` : ''}`,
            p3,
            `fase do salto: ${q.fase}${salto.motivo ? ' — ' + salto.motivo : ''}`,
            m ? `ABAB ${m.pares} pares: tique ${f(m.msB, 1)} ms sem salto → ${f(m.msA, 1)} ms com salto (ganho ${f(m.ganhoMs, 1)} ms, t ${f(m.t, 1)}) · cabem ~${m.cabeSem} → ~${m.cabeCom} criaturas` : (q.fase === 'sombra' ? `ABAB começa com ${SOMBRA_MIN} repetições idênticas (faltam ${Math.max(0, SOMBRA_MIN - q.iguais)})` : null),
            '', '— eventos —', ...L.eventos
        ].filter(x => x != null).join('\n');
    }

    // ------------------------------------------------------------------ instalação
    window.nunc = {
        versao: VERSAO, mover, senseNunc, leitura, comparar: veredito, abrir: abrirPainel, fechar: fecharPainel,
        bracoDe: e => registro(e).braco,
        get mapa() { return mapa; }, get salto() { return salto; },
        reiniciarEstatistica() { for (const c of ['on', 'off']) for (const b of ['COM', 'SEM']) stats[c][b] = est(); for (const r of ser.values()) r.acc = { on: { n: 0, s: 0 }, off: { n: 0, s: 0 } }; ev('estatística zerada'); }
    };
    let tentativa = 0; const tentar = () => { salto.instalar(); botao(tentativa); };
    tentar(); const iv = setInterval(() => { tentativa++; tentar(); if ((salto.instalado && ui.btn) || tentativa > 60) clearInterval(iv); }, 1000);
    console.log(`%c◷ N.U.N.C. ${VERSAO} instalado — o sentido da Platônia em metade das criaturas (nunc.abrir())`, 'color:#8391ff;font-weight:bold');
})();
