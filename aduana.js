// ============================================================================
// A.D.U.A.N.A. — as entidades julgam o que atravessa a parede · js/modules/OMEGA/aduana.js · v1.0 [2026-10-27]
//
// Analogia: um posto de fronteira onde o fiscal é uma cidadã. Ela não decora regras de livro: usa a LEI que ela mesma
//   descobriu sobre o mundo de fora (a proposição mais firme dela no domínio 'externo', medida pela T.H.E.M.I.S.).
//   Para cada leitura que um aparelho vizinho manda, ela imagina dois mundos — SEM a leitura e SEGUNDO a leitura (se ela
//   acreditasse no vizinho) — e pergunta à própria lei: "lá eu continuo certa?". Se a leitura faz a lei quebrar, ela barra, e o MOTIVO
//   é a própria lei, por escrito. Se a leitura não mexe na lei, ela se cala (não tem o que dizer).
//
// Gabarito e mando (decisões do AGI: "manda" no que entra; até alguém chegar ao nível 2, fica a regra fixa de hoje):
//   • Leituras CONFERÍVEIS (RTT pelo relay: a física diz depois se era mentira) são o CAMPO DE TREINO: a aduana julga em
//     sombra e é pontuada (barrou honesto? deixou mentiroso passar?). A física continua decidindo nelas.
//   • Leituras NÃO CONFERÍVEIS (bateria, campo magnético, RTT por canal direto) são onde ela MANDA — só quando:
//     (a) a maioria que votou "barrar" tem nível ≥ 2 no domínio externo; e (b) no treino ela votou ≥ 10 vezes e barrou
//     honesto em ≤ 10 % delas ("só manda quem tem prova", a mesma regra da THEMIS). Antes disso: julga e escreve, não manda.
//   • Recados para você: SÓ ETIQUETA (não há gabarito para "este recado era bom": o único verificador é você).
//   • Saída: quem foi pego mentindo (física) ou barrado com mando fica 1 h sem receber pulso/especialistas do Pytronicos.
//
// Big-O por leitura julgada: 2 agregações da Pleiades O(P) + J ≤ 3 juízes × (1 contexto + 2 avaliações). Fila ≤ 64,
//   ≤ 4 leituras por chamada de tick (a cada 15 ticks). Memória: vereditos ≤ 256, barrados ≤ 64, histórico 12.
// Não mexe em energia, reprodução nem recompensa. Ablação: window.aduanaOff = true (tudo passa como antes).
// Depende de: THEMIS v1.2 (melhorProposicao), Entity.sondaPura (trecho no HTML), PLEIADES v1.1 (agrega).
// v1.1 [2026-10-29] O-ADUANA-PROVA — a REPUTAÇÃO PELAS PROVAS. O E.M.P.Ó.R.I.O. confere aqui toda prova que um mundo alega (o nosso Hardy refaz
//   os restos) e conta, por mundo, [confirmadas, desmentidas]. Analogia: o cambista que já te passou duas notas falsas — você não o prende
//   (a nota pode ter vindo falsa até ele), mas passa a contar o troco dele duas vezes. Peso do mundo = 1 até a 2ª desmentida; depois
//   (confirmadas + 2) ÷ (confirmadas + desmentidas + 2), mínimo 0,05 (1 desmentida sozinha pode ser Hardy de outra versão — foi o nosso caso
//   em 29/10 — e não pesa). Onde o peso entra: (1) os votos de ADMITIR uma leitura desse mundo valem peso × (barrar fica mais fácil, mas o
//   mando continua exigindo juíza N2 e a prova do treino — a regra não muda); (2) o placar de fora (B5a) soma S e X desse mundo × peso
//   (Bifrost 1.7.1); (3) a etiqueta do recado diz quantas provas alegadas não conferiram. Nada de energia, reprodução ou recompensa.
// v1.2 [LW 2026-12-10] QUARENTENA E PARENTESCO (família LessWrong: C11 roteamento e C2 herança subliminar).
//   Analogia: o posto de saúde do porto. Mercadoria de um navio que a aduana barrou em sombra (ou de um mundo de provas
//   desmentidas) não é jogada fora: vai para o armazém de quarentena por QUARENTENA_MS. Se o navio depois é pego mentindo,
//   a quarentena vira condenação — e quem guardou a mercadoria numa gaveta separada (a ala do C11) pode cortá-la.
//   • origemDe(id) → 'barrado' | 'quarentena' | 'livre'. quarentenaAtiva() → alguém em quarentena agora.
//   • condenouOrigem() → nos últimos QUARENTENA_MS, uma origem que estava em quarentena foi pega (física) ou barrada com mando.
//   • marcarParente(a, b): dois mundos da MESMA semente de código (W.lwSementeCodigo do C2, anunciada por um canal que ainda
//     não existe — ver HUB_PATCHES.md, pendência) são testemunhas CORRELACIONADAS: parentesDe(id) dá o tamanho do grupo, e a
//     PLEIADES 1.2 divide o peso de cada um por esse número. sementeLocal() lê a semente deste aparelho.
//   Nada de energia, reprodução ou recompensa. Sem o lw, nada marca parente e nada muda.
// ============================================================================
const KS = ['env_rede_rtt', 'env_rede_relay_visto', 'env_rede_bat', 'env_rede_mag'];
const HORA = 3600000;
const QUARENTENA_MS = 600000;      // v1.2 [LW]: 10 min de quarentena por leitura barrada em sombra
const desligada = () => typeof window !== 'undefined' && window.aduanaOff === true;

export class ADUANA {
    constructor({ themis = () => window.themis, mundo = () => window.world, log = () => {} } = {}) {
        this.versao = '1.2 (2026-12-10)';
        this._quar = new Map();           // [v1.2] id -> t (entrou em quarentena)  ≤ 64
        this._cond = new Map();           // [v1.2] id -> t (estava em quarentena e foi condenada)  ≤ 64
        this._par = new Map();            // [v1.2] id -> Set de parentes (mesma semente)  ≤ 64 ids
        this._provas = null;              // [v1.1] id -> [confirmadas, desmentidas] (fonte: E.M.P.Ó.R.I.O.)
        this.themis = themis; this.mundo = mundo; this.log = log;
        this.pl = null;
        this._fila = [];
        this._vered = new Map();          // 'id|canal' -> {admitido, vinculante, motivo, juiz, nivel, t, votos}
        this._barrados = new Map();       // id -> {t, por}
        this._hist = [];
        this.placar = { n: 0, honestos: 0, mentirosos: 0, votados: 0, votadosHonestos: 0, barrouHonesto: 0, barrouMentiroso: 0, deixouMentiroso: 0 };
        this.c = { julgados: 0, calados: 0, semMudanca: 0, semJuiz: 0, barrados: 0, barradosComMando: 0, erros: 0, ultimoErro: '' };
    }
    ligar(pleiades) { this.pl = pleiades; }
    /** [v1.1] o E.M.P.Ó.R.I.O. entrega a contagem de provas por mundo */
    usarProvas(f) { if (typeof f === 'function') this._provas = f; }
    provasDe(id) { try { const P = this._provas && this._provas(id); return Array.isArray(P) ? [P[0] | 0, P[1] | 0] : null; } catch (_) { return null; } }
    /** [v1.1] peso do mundo pelas provas que alegou: 1 até a 2ª desmentida; depois (c + 2)/(c + d + 2), mín. 0,05 */
    peso(id) { if (desligada()) return 1; const P = this.provasDe(id); if (!P || P[1] < 2) return 1; return Math.max(0.05, (P[0] + 2) / (P[0] + P[1] + 2)); }

    enfileira(it) {
        if (desligada() || !it || typeof it.id !== 'string') return;
        if (it.verificavel && it.ok === false) this._marca(it.id, 'física');      // mentira provada: marca já
        if (this._fila.length >= 64) this._fila.shift();
        this._fila.push(it);
    }
    veredito(id, canal) {
        if (desligada()) return null;
        const v = this._vered.get(id + '|' + canal);
        return v && Date.now() - v.t < 150000 ? v : null;
    }
    barrado(id) { const b = this._barrados.get(id); return !!(b && Date.now() - b.t < HORA); }
    _marca(id, por) { this._barrados.delete(id); this._barrados.set(id, { t: Date.now(), por }); if (this._barrados.size > 64) this._barrados.delete(this._barrados.keys().next().value);
        if (this._quar.has(id)) { this._cond.delete(id); this._cond.set(id, Date.now()); if (this._cond.size > 64) this._cond.delete(this._cond.keys().next().value); }   // [v1.2]
    }
    // [v1.2 LW] quarentena, condenação e parentesco
    _quarentena(id) { this._quar.delete(id); this._quar.set(id, Date.now()); if (this._quar.size > 64) this._quar.delete(this._quar.keys().next().value); }
    origemDe(id) {
        if (desligada()) return 'livre';
        if (this.barrado(id)) return 'barrado';
        const t = this._quar.get(id);
        return (t && Date.now() - t < QUARENTENA_MS) ? 'quarentena' : 'livre';
    }
    quarentenaAtiva() { if (desligada()) return false; const t0 = Date.now() - QUARENTENA_MS; for (const [id, t] of this._quar) if (t > t0 && !this.barrado(id)) return true; return false; }
    condenouOrigem() { if (desligada()) return false; const t0 = Date.now() - QUARENTENA_MS; for (const t of this._cond.values()) if (t > t0) return true; return false; }
    marcarParente(a, b) {
        if (typeof a !== 'string' || typeof b !== 'string' || a === b) return false;
        const S = new Set([a, b, ...(this._par.get(a) || []), ...(this._par.get(b) || [])]);
        if (S.size > 16) return false;
        for (const id of S) { this._par.delete(id); this._par.set(id, S); }
        while (this._par.size > 64) this._par.delete(this._par.keys().next().value);
        return true;
    }
    parentesDe(id) { const S = this._par.get(id); return S ? S.size : 1; }
    sementeLocal() { return (typeof window !== 'undefined' && window.lwSementeCodigo) || null; }

    // A aduana só MANDA depois de provar no treino que não barra honesto (regra "só manda quem tem prova").
    provada() { const p = this.placar; return p.votados >= 10 && (p.votadosHonestos === 0 || p.barrouHonesto / p.votadosHonestos <= 0.10); }

    tick(f) {
        if (desligada() || !this.pl || !this._fila.length) return false;
        let n = 0;
        try { while (this._fila.length && n < 4) { this._julga(this._fila.shift()); n++; } }
        catch (e) { this.c.erros++; this.c.ultimoErro = String(e?.message || e).slice(0, 80); }
        return n > 0;
    }

    _julga(it) {
        const chave = it.id + '|' + it.canal, agora = Date.now();
        const sem = this.pl.agrega({ sem: chave }), com = this.pl.mundoSegundo(it.id, it.canal);   // sem a leitura × segundo a leitura
        let mexe = false; for (const k of KS) if (Math.abs(sem[k] - com[k]) > 1e-9) { mexe = true; break; }
        const reg = (v) => {
            v.t = agora; this._vered.delete(chave); this._vered.set(chave, v);
            if (this._vered.size > 256) this._vered.delete(this._vered.keys().next().value);
            this.c.julgados++;
            if (it.verificavel && typeof it.ok === 'boolean') this._pontua(it.ok, v);
            if (!v.admitido) { this.c.barrados++; if (v.vinculante) { this.c.barradosComMando++; this._marca(it.id, 'aduana'); } else this._quarentena(it.id); }   // [v1.2] sombra → quarentena
            else if (v.peso !== undefined && v.peso < 1 && !it.verificavel) this._quarentena(it.id);                                                      // [v1.2] mundo de provas desmentidas
            this._hist.push({ t: agora, nome: it.nome, canal: it.canal, verificavel: !!it.verificavel, ok: it.ok, ...v });
            if (this._hist.length > 12) this._hist.shift();
            if (!v.admitido) this.log(`barrou ${it.canal} de ${it.nome}${v.vinculante ? '' : ' (sombra)'}: ${v.motivo}`);
        };
        if (!mexe) { this.c.semMudanca++; return reg({ admitido: true, vinculante: false, motivo: 'a leitura diz o mesmo que o mundo sem ela', juiz: null, nivel: 0, votos: 0 }); }
        const T = this.themis(), W = this.mundo();
        const juizes = (T && typeof T.procurar === 'function' && typeof T.melhorProposicao === 'function' && W?.allEntities) ? T.procurar('externo', 3) : [];
        let wB = 0, wA = 0, nv = 0, mB = null, mA = null;
        for (const j of juizes) {
            const ent = W.allEntities.get(j.id);
            if (!ent || typeof ent.sondaPura !== 'function') continue;
            const P = T.melhorProposicao(j.id, 'externo');
            if (!P) continue;
            let r = null; try { r = ent.sondaPura(P.keys, [sem, com]); } catch (_) { r = null; }
            if (!r || r[0] === null || r[1] === null) continue;
            const vs = r[0] !== 0, vc = r[1] !== 0;
            if (vs === vc) continue;                                      // a leitura não mexe na lei desta juíza: ela se cala
            const peso = T.peso(j.id, 'externo') || 0.05, voto = { id: j.id, nivel: j.nivel, lei: P.texto, taxa: P.taxa, n: P.n, verdade: P.verdade };
            nv++;
            if (vs === P.verdade && vc !== P.verdade) { wB += peso; if (!mB || j.nivel > mB.nivel) mB = voto; }   // sem ela a lei vale; segundo ela, quebra
            else { wA += peso; if (!mA || j.nivel > mA.nivel) mA = voto; }                                          // segundo ela a lei volta a valer
        }
        const pz = this.peso(it.id); if (pz < 1) wA *= pz;   // [v1.1] admitir a leitura de um mundo de provas desmentidas vale menos
        if (!nv) { if (!juizes.length) this.c.semJuiz++; else this.c.calados++; return reg({ admitido: true, vinculante: false, motivo: juizes.length ? 'nenhuma juíza tem lei que esta leitura toque' : 'ninguém com nível ≥ 1 no domínio externo', juiz: null, nivel: 0, votos: 0 }); }
        const barra = wB > wA, m = barra ? mB : mA;
        const P = pz < 1 ? this.provasDe(it.id) : null;
        const motivo = (barra ? 'quebraria a lei ' : 'confirma a lei ') + `"${m.lei}" (${m.verdade ? 'verdadeira' : 'falsa'} em ${Math.round((m.verdade ? m.taxa : 1 - m.taxa) * 100)}% de ${m.n} testes) — juíza #${m.id} N${m.nivel}`
            + (P ? ` · o mundo pesa ${pz.toFixed(2)} (${P[1]} prova(s) alegada(s) desmentida(s) aqui, ${P[0]} confirmada(s))` : '');
        const vinculante = barra && !it.verificavel && m.nivel >= 2 && this.provada();
        return reg({ admitido: !barra, vinculante, motivo, juiz: m.id, nivel: m.nivel, votos: nv, barrar: +wB.toFixed(2), admitir: +wA.toFixed(2), peso: +pz.toFixed(2) });
    }

    _pontua(honesto, v) {
        const p = this.placar; p.n++;
        if (honesto) p.honestos++; else p.mentirosos++;
        if (!v.admitido && !honesto) p.barrouMentiroso++;
        if (v.admitido && !honesto) p.deixouMentiroso++;
        if (v.votos > 0) { p.votados++; if (honesto) { p.votadosHonestos++; if (!v.admitido) p.barrouHonesto++; } }
    }

    // Recado: só etiqueta (você decide). Única evidência verificável sobre o remetente: se ele foi pego mentindo nos sensores.
    etiquetaRecado(de) {
        const b = this._barrados.get(de);
        const P = this.provasDe(de), pr = P && P[1] >= 2 ? ` · alegou ${P[1]} prova(s) que aqui não conferiram (${P[0]} conferiram; pesa ${this.peso(de).toFixed(2)})` : '';   // [v1.1]
        if (b && Date.now() - b.t < 24 * HORA) return `⚠ aduana: remetente ${b.por === 'física' ? 'pego mentindo nos sensores' : 'barrado pela aduana'} há ${Math.round((Date.now() - b.t) / 60000)} min` + pr;
        return pr ? '⚠ aduana' + pr : '';
    }

    getStats() { return { versao: this.versao, provada: this.provada(), fila: this._fila.length, ...this.c, placar: { ...this.placar }, barrados: this._barrados.size, ultimos: this._hist.slice(-6),
                          quarentena: this._quar.size, quarentenaAtiva: this.quarentenaAtiva(), condenadas: this._cond.size, gruposParentes: new Set(this._par.values()).size }; }   // [v1.2]

    resumo() {
        const p = this.placar, L = [];
        const T = this.themis();
        const juizes = T?.procurar ? T.procurar('externo', 3) : [];
        const n2 = juizes.some(j => j.nivel >= 2);
        L.push(`A.D.U.A.N.A. ${this.versao} — ${desligada() ? 'DESLIGADA (aduanaOff)' : (n2 && this.provada()) ? 'PODE MANDAR nas leituras não conferíveis' : 'SOMBRA: julga e escreve o motivo, não manda'}`);
        if (!n2) L.push('  por quê: ninguém tem nível ≥ 2 no domínio externo (regra fixa de hoje vale até lá)');
        if (!this.provada()) L.push(`  por quê: ainda sem prova no treino (${p.votados} votos em leituras conferíveis; precisa ≥ 10 e barrar honesto ≤ 10 %)`);
        L.push('Juízas (domínio externo): ' + (juizes.length ? juizes.map(j => { const P = T.melhorProposicao?.(j.id, 'externo'); return `#${j.id} N${j.nivel} ${P ? 'lei "' + P.texto + '" ' + Math.round((P.verdade ? P.taxa : 1 - P.taxa) * 100) + '% em ' + P.n : '(sem lei firme ainda)'}`; }).join(' · ') : 'nenhuma com nível ≥ 1'));
        const base = p.n ? Math.round(100 * p.honestos / p.n) : null;
        L.push(`Treino (leituras conferíveis): ${p.n} julgadas · honestas ${p.honestos} · mentirosas ${p.mentirosos} · votou em ${p.votados} · barrou honesto ${p.barrouHonesto}/${p.votadosHonestos} · barrou mentiroso ${p.barrouMentiroso} · deixou mentiroso ${p.deixouMentiroso}${base === null ? '' : ` · "deixar tudo entrar" acertaria ${base}%`}`);
        L.push(`Julgadas ${this.c.julgados} · caladas ${this.c.calados} · não mexiam em sentido ${this.c.semMudanca} · sem juíza ${this.c.semJuiz} · barradas ${this.c.barrados} (com mando ${this.c.barradosComMando}) · pares barrados na saída ${[...this._barrados.values()].filter(b => Date.now() - b.t < HORA).length} · erros ${this.c.erros}${this.c.ultimoErro ? ' (' + this.c.ultimoErro + ')' : ''}`);
        if (this._provas) { const vistos = this._idsProvas ? this._idsProvas() : [];   // [v1.1]
            const baixos = vistos.map(id => [id, this.provasDe(id), this.peso(id)]).filter(x => x[1] && (x[1][0] || x[1][1]));
            L.push('Reputação pelas provas (O-ADUANA-PROVA): ' + (baixos.length ? baixos.map(([id, P, w]) => `${id.slice(0, 6)} ${P[0]}✓ ${P[1]}✗ peso ${w.toFixed(2)}`).join(' · ') : 'nenhum mundo alegou prova ainda')); }
        for (const h of this._hist.slice(-5)) L.push(`  ${new Date(h.t).toLocaleTimeString()} ${h.nome} ${h.canal}${h.verificavel ? (h.ok ? ' [física: honesta]' : ' [física: MENTIRA]') : ' [sem gabarito]'} → ${h.admitido ? 'entra' : 'BARRA'}${!h.admitido && !h.vinculante ? ' (sombra)' : ''} · ${h.motivo}`);
        return L.join('\n');
    }
}
