// ./js/modules/OMEGA/alexandria.js
// ════════════════════════════════════════════════════════════════════════════════════════════════════════
//  A.L.E.X.A.N.D.R.I.A. — o museu das salas (28/10/2026) · v1.0.0
// ════════════════════════════════════════════════════════════════════════════════════════════════════════
//  ANALOGIA
//   No Museu de Alexandria, cada sala guardava um céu diferente: numa, Eratóstenes media a Terra pela sombra de um poço;
//   noutra, os astrônomos copiavam as tábuas de Babilônia; noutra, Herófilo abria corpos. Ninguém sabia tudo — mas todos
//   podiam visitar todas as salas. Aqui, cada SALA é um pedaço do mundo digital (ou da matemática pura) que ninguém pôs
//   nas criaturas. Uma sala por era fica aberta para elas; o Hardy (R.A.M.A.N.U.J.A.N. v1.5) julga o que elas acharem
//   contra a parte da sala que elas NUNCA viram.
//
//  DECISÃO DO OPERADOR (28/10): "quero que me entregue todos" — os 6 setores, os 5 problemas em aberto e os 5 impossíveis, e
//   expandir a atenção humana (tendências e mercados de previsão, com a Cloudflare do operador).
//
//  A LÍNGUA: três variáveis novas e GENÉRICAS — oA, oB (o que se vê) e oV (o que é verdade) — cujo sentido muda com a sala da
//   era (como o tR/tV muda com a fonte da natureza). Uma lei "oV = P(oA, oB)" é julgada contra a sala em que foi colhida.
//
//  AS SALAS (oA · oB → oV)                                                           de onde vêm os dados
//   pulso      hora UTC · língua/país (0–19) → acima da média do dia?                Wikimedia (visualizações por hora, 10 línguas,
//                                                                                   14 dias) + Cloudflare Radar por país (gateway)
//   prever     anomalia desta hora ×10 · hora UTC → a próxima hora sobe?             os mesmos dados (o "pulso 1 hora à frente")
//   atencao    dias desde o pico · posição no ranking → ainda ≥ metade do pico?      Wikimedia: mais vistos de pt/en + dia a dia
//   mercados   probabilidade do mercado (%) · dias até resolver → resolveu SIM?      Manifold, Kalshi, Polymarket (foto agora,
//                                                                                   resolução depois: o futuro é a régua)
//   bitcoin    intervalo entre blocos (min) · hora UTC → bloco real ou relógio?      mempool.space
//   automatos  regra (0–255) · λ (quantos 1 na regra) → comportamento complexo?      as 256 regras elementares (Oficina)
//   zeta       espaçamento ×10 entre zeros da zeta · altura → zero real ou acaso?    zeros calculados aqui (Riemann–Siegel)
//   codigo     comprimento do nome · partes do nome → nome frequente no código?      o próprio HTML do Pytronicos (lei da abreviação)
//   mandelbrot x ×100 · y ×100 → o ponto está no conjunto?                           calculado aqui (Oficina)
//   collatz    n · k → o caminho de n cai abaixo de n em até k passos?               calculado aqui (Oficina)
//   placebo    byte · byte seguinte → saída do SHA-256 ou acaso?                     IMPOSSÍVEL POR CONSTRUÇÃO: lei que passar aqui
//                                                                                   é FALSA DESCOBERTA (mede a régua do Hardy)
//   regra30    janela de 8 bits · bit seguinte → coluna da regra 30 ou acaso?        Oficina (problema em aberto: prêmios de Wolfram)
//   luz        distância (centenas de km) · tempo de ida e volta (ms) → medida real  latência até 20 regiões públicas da nuvem
//              ou embaralhada?                                                       (a lei esperada: "oV = (oB > oA)" = a luz na fibra)
//   decifra    número nosso · o mesmo número em algarismos de outro mundo → par      algarismos permutados por era (afim = decifrável;
//              certo?                                                                aleatório = sem dicionário)
//   ramsey     vértice i · vértice j → cor da aresta                                 a lei É uma coloração; o Hardy confere EXATAMENTE
//                                                                                   o maior n sem K3/K4/K5 de uma cor (R(5,5): 43 é humano;
//                                                                                   44 seria matemática nova)
//
//  O QUE MAIS RODA AQUI
//   MÁQUINAS   simulador de máquinas de Turing de 2 símbolos: os campeões BB(2)=6, BB(3)=21, BB(4)=107 e BB(5)=47.176.870 rodam até
//              parar (confere o simulador) e uma caçada aleatória mostra o zoológico (param · ciclo · indecisas) por número de estados.
//   CASTOR     (no Hardy) o maior número que uma frase fechada delas diz, por tamanho: o Busy Beaver da língua delas.
//   MODES      novidade, mudança, complexidade e ecologia das leis por sessão (adaptado de Dolson et al. 2019): a evolução é aberta?
//   AUDITOR    a cada 900 ticks, uma lei de número de uma criatura é avaliada pelo avaliador do mundo E pelo do Hardy com os mesmos
//              números: divergência = um bug do universo (ou física própria), com o caso exato.
//   RADAR      (gateway da Cloudflare do operador, opcional) domínios em alta e tráfego por país; o token mora no Worker, nunca aqui.
//
//  RÉGUA: cada sala separa seus dados em VISTOS (3/5) e GUARDADOS (2/5) por GRUPO (dia, artigo, regra-equivalente, região...),
//   e o Hardy julga com erro padrão jackknife por grupo. SALA_COMPROVADA = z ≥ 3, acerto equilibrado ≥ 55%, cobertura ≥ 90% nos
//   dois. Referência glass-box por sala: a melhor lei de um corte só ("oV = (oA < c)"), conferida nos guardados.
//  REDE: educada como o Portolano — 1 toque a cada 30 s, só com a aba visível, GET sem credencial, prazos de renovação por sala.
//  BIG_O: tick O(1) fora das janelas; amostra O(1) (cache ≤ 1024); montagem de sala O(n log n), n ≤ 6000, só quando chega dado;
//         Oficina em Worker (dorme ocioso).
//  CAIXA_MARK: 'ALEXANDRIA'. GLASS_BOX: getStats() O(1), diario(), painel 🏛 abaixo do R.A.M.A.N.U.J.A.N.
//  v1.0.1 (28/10, 1ª sessão no celular): o ERATOSTHENES chama o tick a cada 30 frames num quadro fixo (t ≡ 12 mod 30), então
//   "t % 30 === 0" nunca era verdade — nenhuma era abria, auditor e MODES nunca rodavam. Agora: tempo decorrido desde a última vez.
//   Rede: a coleta EM ANDAMENTO tem prioridade (antes, 6 coletas revezando = cada uma andava 1 passo a cada 3 min); o pulso monta a sala
//   a cada série que chega; o bitcoin monta a cada 5 páginas e fecha a coleta em 10 (continua na hora seguinte).
//  v1.2.0 (29/10) — CURIOSIDADE POR PROGRESSO DESDE O COMEÇO (Fase 3 do plano). O 1º placar mostrou 4 eras, todas NOVIDADE, cada uma
//   encerrada pelo tédio: a sala nunca vista vinha SEMPRE primeiro, e com 14 delas a curiosidade só escolheria depois de ~56 mil ticks.
//   Agora a nunca vista entra no mesmo sorteio de Thompson com o prior (0,5 degrau por era, variância grande): costuma ganhar de uma sala
//   que não ensina (0 degrau), mas perde para uma que está ensinando. Analogia: o turista que visita tudo × o pesquisador que volta ao
//   laboratório onde o experimento está dando resultado — e às vezes ainda arrisca uma porta nova. Pré-registro H-PROGRESSO no diário.
//  v1.1.0 (28/10) — AS BRECHAS 3, 6 e 10 (D-2026-10-28-12; operador: "me entregar todas as brechas que falta")
//   B3  A CURIOSIDADE ESCOLHE A SALA. Antes: rodízio por relógio (6000 ticks ≈ 33–77 min; numa sessão de 10–30 min elas viam UMA sala,
//       escolhida pelo relógio). Agora: PROGRESSO DE APRENDIZAGEM (Oudeyer, Kaplan & Hafner 2007) — vence a sala onde as leis delas mais
//       BATERAM RECORDE (z nos guardados; Ramsey: K3 + 10·K4 + 100·K5) por era, com memória que esquece 30% por era; escolha por amostragem
//       de Thompson (Gamma). Nem a sala resolvida (sem recorde novo) nem a impossível (nunca bate). TÉDIO: depois de 2000 ticks, 2000 ticks
//       sem recorde novo encerram a era (a sala que ensina fica; a que não ensina sai). CONTROLES: placebo (SHA-256) e regra 30 entram por
//       SORTEIO (1/12 cada), com era inteira e sem tédio — senão o H-PLACEBO perderia o controle. Sala nunca vista vem primeiro.
//       O QUADRO DE DESEJOS (Passo 4 de 26/10: "tudo que as entidades desejarem, mas que me informem"): cada escolha, o motivo e as 3
//       melhores médias ficam no diário ("O que elas quiseram ver"). Ablação: window.alexandriaCuriosidadeOff = true (rodízio antigo).
//   B6  A FÍSICA DELAS. O auditor compara leis inteiras (1 a cada 900 ticks): pouco para virar sala. Agora há SONDAS: "tN op y" (op entre
//       + − < > × ÷ % // = ≠, tN 2–30, y 0–9 — só algarismo: um número montado com + mudaria dentro do campo) avaliadas pelo mundo de uma
//       criatura e pelo Hardy. Sala 'fisica': oA = operador (0 + · 1 − · 2 < · 3 > · 4 × · 5 ÷ · 6 % · 7 // · 8 = · 9 ≠), oB = distância
//       ao centro do campo de quiralidade mais perto em décimos do raio (30 = longe/nenhum), oV = o mundo DISCORDOU da matemática.
//       A sala só abre com ≥ 10 discordâncias e ≥ 10 concordâncias (metade/metade na amostra, como todas). O que se espera achar (se o
//       hub for o que o código diz): "dentro do campo, + e − trocam, e < e > também" — "oV = (oA < 4) and (oB < 10)". Lei achada nessa sala
//       é a lei da física DELAS, descoberta por elas. Lote de 4 sondas a cada 30 ticks, com freio próprio (lote > 6 ms → intervalo dobra).
//   B10 O CONSULTOR DE EVENTOS. Sobre as fotos dos mercados de previsão: a probabilidade do consultor = calibração por faixa do próprio
//       mercado aprendida SÓ com o que resolveu ANTES da foto (walk-forward; encolhida para o preço com peso 20), e — se houver uma lei
//       SALA_COMPROVADA na sala de mercados — a lei delas como testemunha (logit + logit(acerto), contada só em fotos tiradas DEPOIS do juízo).
//       Placar = pontuação logarítmica contra o próprio mercado, jackknife por fonte·dia; VENCE com z ≥ 3 e ≥ 200 mercados. O consultor só
//       FALA (ficha dos mercados abertos) quando vence; antes disso, a ficha diz "em prova". H-MERCADO continua: esperado NÃO vencer.
//  v1.1.1 (29/10) — o 1º placar no celular: (1) o freio das sondas da física era absoluto (lote > 6 ms → dobra) e no aparelho de 2 GB, com tick de
//   ~900 ms, travou no teto (1 lote a cada 480 ticks: 42 sondas em ~7800 ticks). Agora o limite é relativo ao tick (2% de UM tick, mín. 6 ms) e o
//   lote tem 8 sondas (o custo é quase todo o contexto, montado 1× por lote). (2) Manifold: a lista de abertos é a dos mercados RECÉM-CRIADOS, quase
//   todos em 50% sem nenhuma aposta (as 6 primeiras fotos da ficha estavam assim) — foto só com ≥ 5 apostadores; fotos antigas em 50% exato e sem
//   título saem. (3) Diagnóstico das discordâncias (auditor e sondas): tipo do valor do mundo e quais operadores da lei estão REDEFINIDOS pelo
//   substrateCompiler naquele instante — o 1º caso do auditor foi "mundo 'true'" (texto, não booleano).
//  ABLAÇÃO: window.alexandriaOff = true (nenhuma sala aberta, nenhuma coleta; o que já está guardado fica).
// ════════════════════════════════════════════════════════════════════════════════════════════════════════

// [R7 2026-11-09] salas cujos dados ou regra mudam (gabarito novo a cada era, cifra nova a cada sessão, medidas ao vivo): a "melhor lei" vem do
// R.A.M.A.N.U.J.A.N. (o melhor juízo de SEMPRE) e a referência é a de AGORA — compará-las seria maçã com laranja (ex.: plantio, lei |oA−69| de
// um gabarito antigo × régua oA < 22 do gabarito atual). Nessas, o aviso "abaixo da régua" não aparece.
// [R8 2026-11-09] de que série do pulso vem a "atividade humana" de cada região da nuvem (o país do Radar; onde não há, a série do mesmo fuso —
// aproximação declarada: eu-west-1 → GB, eu-north-1/eu-south-1 → DE, af-south-1 → NG, ap-northeast-2 → JP, ap-southeast-1/ap-east-1 → wiki zh, ca-central-1 → US)
const ALX_REG_PULSO = { 'us-east-1': 'US', 'us-east-2': 'US', 'us-west-1': 'US', 'us-west-2': 'US', 'ca-central-1': 'US', 'sa-east-1': 'BR', 'eu-west-1': 'GB', 'eu-west-2': 'GB', 'eu-west-3': 'fr',
  'eu-central-1': 'DE', 'eu-north-1': 'DE', 'eu-south-1': 'DE', 'me-south-1': 'AE', 'af-south-1': 'NG', 'ap-south-1': 'IN', 'ap-southeast-1': 'zh', 'ap-southeast-2': 'AU', 'ap-northeast-1': 'JP', 'ap-northeast-2': 'JP', 'ap-east-1': 'zh' };
// [NOMEADO-R1] país de cada região da nuvem (onde o servidor está; a rota passa por outros países, que ficam para o degrau 4)
const ALX_REG_PAIS = { 'us-east-1': 'US', 'us-east-2': 'US', 'us-west-1': 'US', 'us-west-2': 'US', 'ca-central-1': 'CA', 'sa-east-1': 'BR', 'eu-west-1': 'IE', 'eu-west-2': 'GB',
  'eu-west-3': 'FR', 'eu-central-1': 'DE', 'eu-north-1': 'SE', 'eu-south-1': 'IT', 'me-south-1': 'BH', 'af-south-1': 'ZA', 'ap-south-1': 'IN', 'ap-southeast-1': 'SG',
  'ap-southeast-2': 'AU', 'ap-northeast-1': 'JP', 'ap-northeast-2': 'KR', 'ap-east-1': 'HK' };
const ALX_NOM_FOLGA = 2 * 3600000;   // ± 2 h em volta da interrupção
// [R8] ressonâncias conhecidas no espectro de dois múons (massa em GeV): a régua do "teste de Lederman" (redescoberta, nunca descoberta)
const ALX_RESSONANCIAS = [['J/ψ', 3.097, 1974], ['ψ(2S)', 3.686, 1974], ['Υ(1S)', 9.460, 1977], ['Υ(2S)', 10.023, 1977], ['Υ(3S)', 10.355, 1977], ['Z', 91.19, 1983]];
const ALX_REGUA_MUDA = new Set(['cripto_paridade', 'cripto_aes', 'cripto_sha', 'memoria', 'pulsofila', 'plantio', 'decifra', 'luz', 'transito', 'pulso', 'prever', 'bitcoin', 'mercados', 'fisica', 'atencao']);
// 1.6.0 (22/11, PORQUE-R1): O MECANISMO de cada piora de rota. Cada medida de região já fazia 3 pedidos seguidos ao mesmo servidor: o 1º paga a
//   ABERTURA da conexão (DNS + TCP + TLS), o 2º e o 3º reaproveitam a conexão; a mínima é o CAMINHO (distância e rota); o que passa da mínima é FILA
//   (congestionamento). O 1º tempo era jogado fora — agora fica em luz[i][4]. Cada evento de rota (_rotaMudou, SENTINELA, TOMOGRAFIA) ganha o carimbo
//   do mecanismo de cada região que piorou: 'caminho' (o piso subiu ≥ 30%: rota mais longa, desvio), 'fila' (piso igual e a fila cresceu), 'abertura'
//   (piso igual e abrir a conexão ficou caro: DNS/aperto de mão), 'misto' ou 'sem base' (< 3 medidas anteriores com o 1º tempo).
//   Analogia: o médico separa febre de infecção de febre de calor medindo coisas diferentes no mesmo paciente. Leitura: alexandria.porque().
//   Só mede; nenhuma criatura muda. Ablação: window.alxPorqueOff = true (não carimba; o 1º tempo continua guardado).
// 1.7.0 (22/11, NOMEADO-R1): o PORQUÊ COM NOME (degrau 3 de docs/O_PORQUE_DA_INTERNET.md). A cada 6 h, pelo gateway do operador (v5), busca as
//   interrupções que a Cloudflare anotou nos últimos 7 dias (países, redes, início/fim e a CAUSA: cabo cortado, falta de energia, ordem de governo,
//   clima…) e as anomalias de tráfego detectadas. Cada piora de rota guardada (rota sozinha, aparelho, saída, mundo) é CASADA com elas: mesmo
//   país (o país da região da nuvem; para aparelho/saída, o país da casa) e o instante do evento dentro da interrupção (± 2 h).
//   PLACEBO: o mesmo evento deslocado 1, 2 e 3 dias para trás — uma interrupção longa (dias) casa com qualquer coisa; se o casamento real
//   não passa do placebo, não há "porquê" nenhum, só coincidência. Só mede (nenhuma criatura recebe nada ainda). Leitura: alexandria.porque().
//   Ablação: window.alxNomeadoOff = true.
const ALX_VERSAO = '1.7.3';   // 1.7.3 (01/01/2027, LAUREA-R1): 85 em 100 conjecturas de sala passam pela L.Á.U.R.E.A. (moldes que vêm de outras salas); a tabela confere nos dados de hoje a lei provada com outros dados; o Bitcoin tapa os buracos entre uma visita e outra
  //   // 1.7.2 (01/12, CERNE-A2b): meta.divisao — uma sala montada de fora pode pedir a MESMA divisão vistos/guardados de outra (hash da outra + grupo). A sala alta com a própria divisão caiu em 8 grupos vistos × 2 guardados (o Z falhava só por ter < 3 grupos guardados); com a do colisor, 5 × 5 · 1.7.1 (01/12, CERNE-A2): sala 'colisor_alto' = o colisor só a partir do índice 80 (≈ 32 GeV). Na sala inteira o acerto equilibrado divide um pico pequeno por todo o excesso do espectro (o Z: 3 de 26 caixas → 0,546, inalcançável); na sala alta o Z escrito à mão passa (0,963 / 0,750). Linhas montadas pelo C.E.R.N.E. 1.3.4 · 1.5.0 →   // 1.5.0 (20/11, CONF-R1): SALA POR LINHAGEM — a C.O.N.F.L.U.Ê.N.C.I.A. dá a cada família do braço TROCA a sua
// sala, trocada dentro da vida (o muro "era de 6000 ticks × vida de centenas" caiu para elas); o braço SALÃO segue com a sala da era, como antes.
// amostra/olhar/conjectura/regua passam a receber a criatura; pacote(id)/assinatura(id) servem a sala pedida; linhas/guardadas servem o exame.
// [1.4.2]   // 1.4.2 (13/11 19h): fila humana — sala humana nunca aberta vem antes do sorteio no fim da era
// [1.4.1]   // 1.4.1 (13/11 16h50): sala 'duas' (aposta × aposta, risco × retorno)
// [1.4.0]   // 1.4.0 (13/11, P.R.O.T.Á.G.O.R.A.S.): 6 salas humanas + teoria por linha (r[4]) em prever e mercados; o Hardy rebaixa quem não bate a teoria
// [v1.3.1 →]   // 1.3.1 (R9): nas eras reservadas, 80% das conjecturas da sala são induzidas   // 1.3.0 (R8, 03/11): indução pelo que elas viram (colisor, plantio, HiggsML)
const ALX_ERA_TICKS = 6000, ALX_JANELA = 40, ALX_CICLO_MS = 30000, ALX_FOLGA_MS = 20000, ALX_TIMEOUT_MS = 20000;
const ALX_LS = 'alexandria_v1', ALX_DB = 'pytronicos_alexandria', ALX_GW = 'alexandria.gateway';
const ALX_DIA = 86400000, ALX_H = 3600000;
const ALX_MIN_LINHAS = 60;          // linhas mínimas para uma sala abrir
const ALX_MERC_HORIZ = 30 * 24 * 3600 * 1000;   // [R23] foto de mercado só de quem fecha em ≤ 30 dias
const ALX_LUZ_DESISTE = 3;                     // [R23] região que falhou 3 vezes sai do sorteio da luz (a lista guarda até quem não responde)
const ALX_LUZ_SESSAO = 60;          // medições de latência por sessão (no máximo)
const ALX_EXTRAS = 6;     // [OLHO 17/11] até 6 números extras por linha (oC…oH), guardados em r[5]; r[4] = teoria humana ou null
const ALX_P_INDUZ = 0.5;   // [R8] fração das conjecturas das salas "induz" que parte de um oV verdadeiro já visto por uma criatura
const ALX_ERA_MIN = 2000, ALX_TEDIO = 2000, ALX_P_CTRL = 1 / 12;   // [v1.1 B3] era mínima · ticks sem recorde até o tédio · chance de cada controle
// [v1.3 TH-R1] curiosidade por domínio: só as salas com par claro no T.H.E.M.I.S. (sala → domínio das criaturas); as outras seguem só pelos recordes
const ALX_SALA_DOMINIO = { fisica: 'fisica', mercados: 'mercado', luz: 'rede', transito: 'rede', fora_amanha: 'externo', fora_dentro: 'externo', fora_real: 'externo' };   // [J.A.N.E.L.A.] + exterior   // [R23]
const ALX_THEMIS_PESO = 0.25, ALX_THEMIS_TETO = 1;   // degraus de bônus por nível ganho pelas cidadãs na última época (600 ticks) · teto = 1 degrau de recorde
const ALX_FIS_OPS = ['op_plus', 'op_minus', 'rel_lt', 'rel_gt', 'op_times', 'op_div', 'op_mod', 'op_intdiv', 'rel_eq', 'rel_neq'];   // [v1.1 B6] oA = índice
const ALX_FIS_NOME = ['+', '−', '<', '>', '×', '÷', '%', '//', '=', '≠'];
const ALX_FIS_LOTE = 8, ALX_FIS_MAX = 2000;   // [v1.1.1] 4 → 8                          // sondas por lote · linhas guardadas
const ALX_CONS_K = 20, ALX_CONS_MIN = 200, ALX_CONS_BASE = 100;      // [v1.1 B10] peso do preço na calibração · mercados para veredito · histórico mínimo
// [v1.1.1] quais operadores da lei estão redefinidos agora pelo substrateCompiler (a "física" do mundo que o Hardy não tem)
const _redefinidos = keys => { try { const SC = typeof window !== 'undefined' ? window.substrateCompiler : null; if (!SC || typeof SC.getRedefinedOperatorEvaluator !== 'function') return null;
  return [...new Set(keys.filter(k => typeof k === 'string' && /^(op_|rel_)/.test(k)))].filter(k => { try { return !!SC.getRedefinedOperatorEvaluator(k); } catch (_) { return false; } }); } catch (_) { return null; } };
// [v1.1 B3] amostra Gamma(k, 1) (Marsaglia & Tsang 2000) para a amostragem de Thompson
const _gama = k => { if (k < 1) return _gama(k + 1) * Math.pow(Math.random() || 1e-12, 1 / k); const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d);
  for (;;) { let x, v; do { const u1 = Math.random() || 1e-12, u2 = Math.random(); x = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2); v = 1 + c * x; } while (v <= 0);
    v = v * v * v; const u = Math.random(); if (u < 1 - 0.0331 * x ** 4 || Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v; } };

const _h32 = s => { let a = 0x811c9dc5 | 0; for (let i = 0; i < s.length; i++) a = Math.imul(a ^ s.charCodeAt(i), 0x01000193); return (a >>> 0).toString(36); };
const _hn = s => parseInt(_h32(String(s)), 36);
const _ls = { get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} } };
const _mark = (m = 'ALEXANDRIA') => { if (typeof window !== 'undefined' && typeof window._bbMark === 'function') window._bbMark(m); };
const _dataLocal = () => { try { return new Date().toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' }).slice(0, 16); } catch (_) { return new Date().toISOString().slice(0, 16).replace('T', ' '); } };
const _rad = x => x * Math.PI / 180;
const _km = (a, b, c, d) => { const s = Math.sin(_rad(c - a) / 2) ** 2 + Math.cos(_rad(a)) * Math.cos(_rad(c)) * Math.sin(_rad(d - b) / 2) ** 2; return 12742 * Math.asin(Math.min(1, Math.sqrt(s))); };
const _ymdh = t => { const d = new Date(t); const p = n => String(n).padStart(2, '0'); return d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + p(d.getUTCHours()); };
const _ymd = t => _ymdh(t).slice(0, 8);

// línguas do pulso (de leste para oeste; o fuso é só glass-box: as criaturas veem o índice, não o fuso)
const ALX_LINGUAS = [{ c: 'ja', f: 9 }, { c: 'zh', f: 8 }, { c: 'id', f: 7 }, { c: 'hi', f: 5.5 }, { c: 'ar', f: 3 }, { c: 'ru', f: 3 }, { c: 'de', f: 1 }, { c: 'fr', f: 1 }, { c: 'es', f: 1 }, { c: 'pt', f: -3 }];
const ALX_PAISES = ['JP', 'IN', 'AE', 'DE', 'GB', 'NG', 'BR', 'US', 'MX', 'AU'];   // Radar (índices 10–19 no pulso)
// regiões públicas da nuvem com endereço de "ping" (latência); cidade aproximada do centro de dados
const ALX_REGIOES = [
  ['us-east-1', 39.04, -77.49], ['us-east-2', 39.96, -83.0], ['us-west-1', 37.35, -121.96], ['us-west-2', 45.84, -119.7], ['ca-central-1', 45.5, -73.57],
  ['sa-east-1', -23.55, -46.63], ['eu-west-1', 53.35, -6.26], ['eu-west-2', 51.51, -0.13], ['eu-west-3', 48.86, 2.35], ['eu-central-1', 50.11, 8.68],
  ['eu-north-1', 59.33, 18.07], ['eu-south-1', 45.46, 9.19], ['me-south-1', 26.07, 50.56], ['af-south-1', -33.92, 18.42], ['ap-south-1', 19.08, 72.88],
  ['ap-southeast-1', 1.35, 103.82], ['ap-southeast-2', -33.87, 151.21], ['ap-northeast-1', 35.68, 139.69], ['ap-northeast-2', 37.57, 126.98], ['ap-east-1', 22.32, 114.17]];
// casa aproximada pelo fuso do aparelho (só para a distância da sala "luz"; fica neste aparelho)
const ALX_FUSOS = { 'America/Sao_Paulo': [-23.55, -46.63], 'America/Bahia': [-12.97, -38.5], 'America/Fortaleza': [-3.73, -38.52], 'America/Recife': [-8.05, -34.9], 'America/Belem': [-1.46, -48.5],
  'America/Manaus': [-3.12, -60.02], 'America/Cuiaba': [-15.6, -56.1], 'America/Campo_Grande': [-20.44, -54.65], 'America/Porto_Velho': [-8.76, -63.9], 'America/Rio_Branco': [-9.97, -67.8],
  'America/Argentina/Buenos_Aires': [-34.6, -58.38], 'America/Santiago': [-33.45, -70.67], 'America/Lima': [-12.05, -77.04], 'America/Bogota': [4.71, -74.07], 'America/Mexico_City': [19.43, -99.13],
  'America/New_York': [40.71, -74.0], 'America/Chicago': [41.88, -87.63], 'America/Denver': [39.74, -104.99], 'America/Los_Angeles': [34.05, -118.24], 'America/Toronto': [43.65, -79.38],
  'Europe/Lisbon': [38.72, -9.14], 'Europe/London': [51.51, -0.13], 'Europe/Madrid': [40.42, -3.7], 'Europe/Paris': [48.86, 2.35], 'Europe/Berlin': [52.52, 13.4], 'Europe/Rome': [41.9, 12.5],
  'Europe/Moscow': [55.76, 37.62], 'Africa/Lagos': [6.52, 3.38], 'Africa/Johannesburg': [-26.2, 28.05], 'Africa/Cairo': [30.04, 31.24], 'Asia/Dubai': [25.2, 55.27], 'Asia/Kolkata': [22.57, 88.36],
  'Asia/Shanghai': [31.23, 121.47], 'Asia/Tokyo': [35.68, 139.69], 'Asia/Seoul': [37.57, 126.98], 'Asia/Singapore': [1.35, 103.82], 'Asia/Jakarta': [-6.2, 106.85], 'Australia/Sydney': [-33.87, 151.21] };
const ALX_RAMSEY_HUMANO = { 3: 5, 4: 17, 5: 42 };   // R(3,3)=6 · R(4,4)=18 · R(5,5) ≥ 43 (Exoo, 1989; ≤ 46 desde 2024)

// número → símbolos da língua delas (só algarismos e operações): 24 = (4 × 6), 37 = ((4 × 9) + 1)
function _numKeys(n) {
  n = Math.round(n);
  if (n < 0) return ['paren_l', 'op_minus', ..._numKeys(-n), 'paren_r'];
  if (n <= 9) return ['num_' + n];
  for (let d = 9; d >= 2; d--) if (n % d === 0 && n / d > 1) return ['paren_l', 'num_' + d, 'op_times', ..._numKeys(n / d), 'paren_r'];
  const r = n % 9; return ['paren_l', ..._numKeys(n - r), 'op_plus', 'num_' + r, 'paren_r'];
}
// ════════════════════════════════════════════════════════════════════════════════════════════════════════
//  OFICINA — Worker de cálculo do A.L.E.X.A.N.D.R.I.A. (serializado com toString; dorme quando ocioso)
//  Tudo aqui é matemática fechada: nada de rede, nada de DOM. Cada op devolve dados prontos para virar sala.
// ════════════════════════════════════════════════════════════════════════════════════════════════════════
function __alxOficina(self) {
  'use strict';
  function rng(seed) { let t = seed >>> 0; return () => { t = (t + 0x6D2B79F5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }

  // ── ZETA: zeros de ζ(1/2 + it) pela fórmula de Riemann–Siegel (Z(t) real; troca de sinal = zero), 10 < t ≤ T ──
  const theta = t => t / 2 * Math.log(t / (2 * Math.PI)) - t / 2 - Math.PI / 8 + 1 / (48 * t) + 7 / (5760 * t * t * t);
  function Z(t) {
    const a = Math.sqrt(t / (2 * Math.PI)), N = Math.floor(a), th = theta(t); let s = 0;
    for (let n = 1; n <= N; n++) s += Math.cos(th - t * Math.log(n)) / Math.sqrt(n);
    let p = a - N, c = Math.cos(2 * Math.PI * p); if (Math.abs(c) < 1e-7) { p += 1e-6; c = Math.cos(2 * Math.PI * p); }
    const C0 = Math.cos(2 * Math.PI * (p * p - p - 1 / 16)) / c;
    return 2 * s + ((N - 1) % 2 === 0 ? 1 : -1) * Math.pow(t / (2 * Math.PI), -0.25) * C0;
  }
  function zeta({ T = 3000 } = {}) {
    const zs = []; let t = 10, z0 = Z(t);
    while (t < T) {
      const h = Math.min(0.05, (2 * Math.PI / Math.log(t / (2 * Math.PI))) / 16), t1 = t + h, z1 = Z(t1);
      if ((z0 < 0) !== (z1 < 0)) { let lo = t, hi = t1, flo = z0; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, fm = Z(m); if ((fm < 0) === (flo < 0)) { lo = m; flo = fm; } else hi = m; } zs.push((lo + hi) / 2); }
      t = t1; z0 = z1;
    }
    const esperado = theta(T) / Math.PI + 1, sp = [];
    for (let i = 0; i + 1 < zs.length; i++) { const g = zs[i]; sp.push({ s: (zs[i + 1] - g) * Math.log(g / (2 * Math.PI)) / (2 * Math.PI), t: g, i }); }
    return { zeros: zs.length, esperado: +esperado.toFixed(1), primeiros: zs.slice(0, 5).map(x => +x.toFixed(6)), espacamentos: sp };
  }

  // ── AUTÔMATOS: as 256 regras elementares, classe pelo comportamento (uniforme · periódico · complexo) ──
  function lz76(b) { // complexidade de Lempel–Ziv (Kaspar–Schuster) de uma sequência de bits
    const n = b.length; if (n < 2) return n; let c = 1, l = 1, i = 0, k = 1, kmax = 1;
    for (;;) { if (b[i + k - 1] === b[l + k - 1]) { k++; if (l + k > n) { c++; break; } } else { if (k > kmax) kmax = k; i++; if (i === l) { c++; l += kmax; if (l + 1 > n) break; i = 0; k = 1; kmax = 1; } else k = 1; } }
    return c;
  }
  function classeRegra(r, seed) {
    const W = 101, T = 220, R = rng(seed), rows = []; let a = new Uint8Array(W);
    for (let i = 0; i < W; i++) a[i] = R() < 0.5 ? 1 : 0;
    for (let t = 0; t < T; t++) { rows.push(a); const b = new Uint8Array(W); for (let i = 0; i < W; i++) { const v = (a[(i + W - 1) % W] << 2) | (a[i] << 1) | a[(i + 1) % W]; b[i] = (r >> v) & 1; } a = b; }
    const last = rows[T - 1]; let todos = true; for (let i = 1; i < W; i++) if (last[i] !== last[0]) { todos = false; break; }
    if (todos) return 1;
    for (let p = 1; p <= 40; p++) { const q = rows[T - 1 - p]; for (let s = -4; s <= 4; s++) { let ig = true; for (let i = 0; i < W; i++) if (last[i] !== q[(i + s + W) % W]) { ig = false; break; } if (ig) return 2; } }
    const bits = []; for (let t = T - 64; t < T; t++) for (let i = 0; i < W; i++) bits.push(rows[t][i]);
    const c = lz76(bits) * Math.log2(bits.length) / bits.length;
    return c > 0.5 ? 3 : 2;
  }
  const espelho = r => { let m = 0; for (let v = 0; v < 8; v++) { const w = ((v & 1) << 2) | (v & 2) | ((v >> 2) & 1); if ((r >> v) & 1) m |= 1 << w; } return m; };
  const compl = r => { let m = 0; for (let v = 0; v < 8; v++) if (!((r >> (7 - v)) & 1)) m |= 1 << v; return m; };
  function automatos() {
    const out = [];
    for (let r = 0; r < 256; r++) {
      const cs = [classeRegra(r, 101), classeRegra(r, 202), classeRegra(r, 303)].sort();
      const classe = cs[1], pop = (r.toString(2).match(/1/g) || []).length;
      const eq = Math.min(r, espelho(r), compl(r), espelho(compl(r)));
      out.push({ r, classe, pop, eq });
    }
    return { regras: out };
  }

  // ── MANDELBROT: pontos (x, y) dentro/fora e estimativa da área (contagem com teste exato da cardioide e do bulbo 2) ──
  function dentro(x, y, it) {
    const q = (x - 0.25) * (x - 0.25) + y * y;
    if (q * (q + (x - 0.25)) <= 0.25 * y * y || (x + 1) * (x + 1) + y * y <= 0.0625) return true;
    let a = 0, b = 0; for (let i = 0; i < it; i++) { const a2 = a * a, b2 = b * b; if (a2 + b2 > 4) return false; b = 2 * a * b + y; a = a2 - b2 + x; } return true;
  }
  function mandelbrot({ passo = 0.025, it = 500, nx = 500, ny = 250, itA = 1000 } = {}) {
    const pts = [];
    for (let x = -2; x <= 0.5 + 1e-9; x += passo) for (let y = 0; y <= 1.2 + 1e-9; y += passo) pts.push({ x: Math.round(x * 100), y: Math.round(y * 100), v: dentro(x, y, it) });
    // área: grade de nx × ny centros de célula na metade de cima [−2, 0,5] × [0, 1,25]; ×2 pela simetria
    const dx = 2.5 / nx, dy = 1.25 / ny; let c = 0;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (dentro(-2 + (i + 0.5) * dx, (j + 0.5) * dy, itA)) c++;
    const area = 2 * c * dx * dy, erro = 2 * dx * dy * Math.sqrt(c);   // grosso: o erro real de borda é maior (escolha declarada)
    return { pontos: pts, area: +area.toFixed(4), celulas: nx * ny, iteracoes: itA };
  }

  // ── REGRA 30: a coluna do meio, a partir de uma célula (um dos geradores de acaso mais famosos; prêmios de Wolfram, 2019) ──
  function regra30({ T = 4200 } = {}) {
    const W = 2 * T + 3; let a = new Uint8Array(W); a[T + 1] = 1; const col = new Uint8Array(T);
    for (let t = 0; t < T; t++) { col[t] = a[T + 1]; const b = new Uint8Array(W); const lo = Math.max(1, T + 1 - t - 1), hi = Math.min(W - 2, T + 1 + t + 1); for (let i = lo; i <= hi; i++) { const v = (a[i - 1] << 2) | (a[i] << 1) | a[i + 1]; b[i] = (30 >> v) & 1; } a = b; }
    let uns = 0; for (let t = 0; t < T; t++) uns += col[t];
    return { bits: Array.from(col), uns, T };
  }

  // ── COLLATZ: tempo de parada σ(n) (passos até ficar abaixo de n) e recorde de tempo total até N ──
  function sigma(n) { let x = n, s = 0; while (x >= n) { x = (x % 2 === 0) ? x / 2 : 3 * x + 1; s++; if (s > 5000) return -1; } return s; }
  function total(n) { let x = n, s = 0; while (x !== 1) { x = (x % 2 === 0) ? x / 2 : 3 * x + 1; s++; if (s > 100000) return -1; } return s; }
  function collatz({ ranges = [[2, 3000], [100000, 103000]], N = 200000 } = {}) {
    const linhas = [];
    for (const [lo, hi] of ranges) for (let n = lo; n < hi; n++) linhas.push({ n, s: sigma(n) });
    let rec = { n: 1, passos: 0 }; for (let n = 2; n <= N; n++) { const t = total(n); if (t > rec.passos) rec = { n, passos: t }; }
    return { linhas, recorde: rec, N };
  }

  // ── MÁQUINAS DE TURING (2 símbolos): simulador, campeões conhecidos e caçada aleatória com 2 decisores ──
  // notação padrão: "1RB1LC_1RC1RB_..." (estado A lendo 0, lendo 1; '1RH' / '1RZ' / '---' = para)
  function parseTM(s) {
    const st = s.split('_'), n = st.length, t = [];
    for (const q of st) for (let k = 0; k < 2; k++) { const x = q.substr(3 * k, 3); if (x === '---' || x[2] === 'H' || x[2] === 'Z') t.push({ w: 1, m: 1, s: -1 }); else t.push({ w: +x[0], m: x[1] === 'R' ? 1 : -1, s: x.charCodeAt(2) - 65 }); }
    return { n, t };
  }
  const textoTM = M => { const L = []; for (let q = 0; q < M.n; q++) { let s = ''; for (let k = 0; k < 2; k++) { const x = M.t[2 * q + k]; s += x.s < 0 ? '1RH' : x.w + (x.m > 0 ? 'R' : 'L') + String.fromCharCode(65 + x.s); } L.push(s); } return L.join('_'); };
  function rodar(M, lim, ciclo) {
    const TAM = 1 << 18, tape = new Uint8Array(TAM); let h = TAM >> 1, q = 0, passos = 0, uns = 0, lo = h, hi = h;
    // decisor de CICLO exato (Brent): hash incremental da fita + posição + estado; confere a fita inteira só quando o hash bate
    const P = 1000003, B = 131; let H = 0; const pw = ciclo ? new Float64Array(0) : null;
    let marca = null, marcaPasso = 0, pot = 1;
    const hashPos = i => (i * 2654435761) % P;
    while (passos < lim) {
      const k = 2 * q + tape[h], x = M.t[k];
      if (x.s < 0) { if (tape[h] === 0) uns++; tape[h] = 1; passos++; return { r: 'PARA', passos, uns }; }
      if (tape[h] !== x.w) { if (ciclo) H = (H + (x.w ? 1 : -1) * hashPos(h) + P) % P; uns += x.w ? 1 : -1; tape[h] = x.w; }
      h += x.m; q = x.s; passos++;
      if (h < lo) lo = h; if (h > hi) hi = h;
      if (h <= 0 || h >= TAM - 1) return { r: 'FITA', passos, uns };
      if (ciclo) {
        if (marca && marca.H === H && marca.h === h && marca.q === q && marca.lo === lo && marca.hi === hi) {
          let ig = true; for (let i = lo; i <= hi; i++) if (marca.f[i - lo] !== tape[i]) { ig = false; break; }
          if (ig) return { r: 'CICLO', passos, uns, periodo: passos - marcaPasso };
        }
        if (passos === pot) { pot *= 2; marca = { H, h, q, lo, hi, f: tape.slice(lo, hi + 1) }; marcaPasso = passos; }
      }
    }
    return { r: 'INDECISO', passos, uns, largura: hi - lo + 1 };
  }
  const CAMPEOES = [
    { n: 2, tm: '1RB1LB_1LA1RH', passos: 6, uns: 4 },
    { n: 3, tm: '1RB1RH_1LB0RC_1LC1LA', passos: 21, uns: 5 },
    { n: 4, tm: '1RB1LB_1LA0LC_1RH1LD_1RD0RA', passos: 107, uns: 13 },
    { n: 5, tm: '1RB1LC_1RC1RB_1RD0LE_1LA1LD_1RH0LA', passos: 47176870, uns: 4098 },
  ];
  function campeoes() { return CAMPEOES.map(c => { const r = rodar(parseTM(c.tm), 6e7, false); return Object.assign({}, c, { obtido: r, confere: r.r === 'PARA' && r.passos === c.passos && r.uns === c.uns }); }); }
  function cacar({ n, quantas = 2000, lim = 20000, seed = 1 }) {
    const R = rng(seed), zoo = { PARA: 0, CICLO: 0, INDECISO: 0, FITA: 0 }; let rec = null; const indecisas = [];
    for (let k = 0; k < quantas; k++) {
      const t = [], halt = Math.floor(R() * 2 * n);
      for (let i = 0; i < 2 * n; i++) t.push(i === halt ? { w: 1, m: 1, s: -1 } : { w: R() < 0.5 ? 1 : 0, m: R() < 0.5 ? 1 : -1, s: Math.floor(R() * n) });
      const M = { n, t }, r = rodar(M, lim, true); zoo[r.r]++;
      if (r.r === 'PARA' && (!rec || r.passos > rec.passos)) rec = { tm: textoTM(M), passos: r.passos, uns: r.uns };
      if (r.r === 'INDECISO' && indecisas.length < 12) indecisas.push({ tm: textoTM(M), largura: r.largura });
    }
    return { n, quantas, lim, zoo, recorde: rec, indecisas };
  }

  // ── CÓDIGO: identificadores do próprio código (comprimento, partes, frequência) ──
  const PR = new Set('break case catch class const continue debugger default delete do else export extends false finally for function if import in instanceof let new null return super switch this throw true try typeof var void while with yield async await of static get set undefined NaN Infinity'.split(' '));
  function codigo({ texto }) {
    const f = new Map(); const re = /[A-Za-z_$][A-Za-z0-9_$]*/g; let m;
    while ((m = re.exec(texto))) { const w = m[0]; if (w.length < 2 || PR.has(w)) continue; f.set(w, (f.get(w) || 0) + 1); }
    const L = [...f.entries()].map(([w, c]) => ({ w, c, len: w.length, partes: (w.match(/[A-Z]+[a-z0-9]*|[a-z0-9]+/g) || [w]).length }));
    return { ids: L.length, tokens: L.reduce((s, x) => s + x.c, 0), lista: L };
  }

  const OPS = { zeta, automatos, mandelbrot, regra30, collatz, campeoes, cacar, codigo };
  self.onmessage = e => { const { id, op, args } = e.data || {}; let res = null, err = null; try { if (!OPS[op]) throw new Error('op ' + op); res = OPS[op](args || {}); } catch (x) { err = String(x && x.message || x); } self.postMessage({ id, res, err }); };
  return OPS;
}

// ── a Oficina vive num Worker (nasce quando há conta a fazer, dorme 20 s depois) ──
class _OficinaAlx {
  constructor() { this.w = null; this.seq = 0; this.esp = new Map(); this.falha = null; this._t = null; }
  _iniciar() {
    if (this.w) return;
    const url = URL.createObjectURL(new Blob(['(' + __alxOficina.toString() + ')(self);'], { type: 'text/javascript' }));
    this.w = new Worker(url); setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 5000);
    this.w.onmessage = e => { const { id, res, err } = e.data || {}; const p = this.esp.get(id); if (!p) return; this.esp.delete(id); clearTimeout(p.t); err ? p.no(new Error(err)) : p.ok(res); this._dormir(); };
    this.w.onerror = e => { this.falha = 'worker: ' + (e.message || 'erro'); for (const p of this.esp.values()) { clearTimeout(p.t); p.no(new Error(this.falha)); } this.esp.clear(); try { this.w.terminate(); } catch (_) {} this.w = null; };
  }
  _dormir() { clearTimeout(this._t); this._t = setTimeout(() => { if (!this.esp.size && this.w) { try { this.w.terminate(); } catch (_) {} this.w = null; } }, 20000); }
  pedir(op, args, ms = 180000) {
    this._iniciar(); const id = ++this.seq;
    return new Promise((ok, no) => { const t = setTimeout(() => { this.esp.delete(id); no(new Error('tempo esgotado')); }, ms); this.esp.set(id, { ok, no, t }); this.w.postMessage({ id, op, args }); });
  }
}
// ── IndexedDB: os dados de rede colhidos (pulso, atenção, mercados, blocos) sobrevivem entre sessões ──
const _idb = {
  db: null,
  
    // [R31] o IndexedDB deste aparelho às vezes NUNCA responde (nem sucesso, nem erro): tudo tem prazo de 4 s e, sem banco, o dado vai para o localStorage (≤ 1,5 MB por sala)
  _prazo(p, ms, v) { return Promise.race([p, new Promise(ok => setTimeout(() => ok(v), ms))]); },
  abrir() { if (this.db) return this.db; this.db = this._prazo(new Promise(ok => { try { if (typeof indexedDB === 'undefined') return ok(null); const rq = indexedDB.open(ALX_DB, 1); rq.onupgradeneeded = () => { const d = rq.result; if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv'); }; rq.onsuccess = () => ok(rq.result); rq.onerror = () => ok(null); rq.onblocked = () => ok(null); } catch (_) { ok(null); } }), 4000, null)
      .then(d => { try { window.__alxBanco = d ? 'IndexedDB' : 'localStorage (o IndexedDB não respondeu em 4 s)'; } catch (_) {} return d; }); return this.db; },
  async get(k) { const d = await this.abrir(); let v = null;
    if (d) v = await this._prazo(new Promise(ok => { try { const rq = d.transaction('kv', 'readonly').objectStore('kv').get(k); rq.onsuccess = () => ok(rq.result ?? null); rq.onerror = () => ok(null); } catch (_) { ok(null); } }), 4000, null);
    if (v == null) { try { const s = localStorage.getItem('alx_raw_' + k); if (s) v = JSON.parse(s); } catch (_) {} }
    return v; },
  async put(k, v) { const d = await this.abrir(); let feito = false;
    if (d) feito = await this._prazo(new Promise(ok => { try { const tx = d.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = () => ok(true); tx.onerror = () => ok(false); tx.onabort = () => ok(false); } catch (_) { ok(false); } }), 4000, false);
    if (!feito) { try { const s = JSON.stringify(v); if (s.length < 1.5e6) { localStorage.setItem('alx_raw_' + k, s); feito = true; } } catch (_) {} }
    return feito; }
};
const _pmSim = m => { try { const o = typeof m.outcomes === 'string' ? JSON.parse(m.outcomes) : m.outcomes, p = typeof m.outcomePrices === 'string' ? JSON.parse(m.outcomePrices) : m.outcomePrices; const i = (o || []).findIndex(x => /^yes$/i.test(String(x))); return i >= 0 && p && Number.isFinite(+p[i]) ? +p[i] : null; } catch (_) { return null; } };
const _rngA = seed => { let t = seed >>> 0; return () => { t = (t + 0x6D2B79F5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };

export class ALEXANDRIA {
  constructor() {
    this.versao = ALX_VERSAO;
    this._m = this._carregar();
    this._of = new _OficinaAlx();
    this._ev = []; this._statsCache = null; this._tick = 0; this._t0 = Date.now(); this._ult = 0; this._ocupado = false;
    this._cache = new Map(); this._sala = null; this._eraInicio = 0; this._uEra = -1e9; this._uAud = -1e9; this._uModes = -1e9;   // [1.0.1] cadência por tempo decorrido
    this._uDeg = 0; this._uFis = -1e9; this._fisPasso = 30; this._fisMontou = 0; this._cons = null;   // [v1.1] B3 último recorde · B6 sondas · B10 consultor
    this._raw = { pulso: null, atencao: null, mercados: null, bitcoin: null }; this._col = {};
    this._luzSessao = 0; this._jobs = ['campeoes', 'zeta', 'automatos', 'mandelbrot', 'regra30', 'collatz', 'codigo', 'sha', 'decifra', 'cripto_paridade', 'cripto_aes', 'cripto_sha']; this._jobAtivo = false; this._tmUlt = Date.now();
    this._extra = {};   // glass-box por sala (área do Mandelbrot, zeros contados, recorde de Collatz, calibração dos mercados, luz...)
    this._salas = new Map(); for (const s of this._definirSalas()) this._salas.set(s.id, s);
    this._salas.get('ramsey').dados = { vistos: [], guardados: [], iV: [], iF: [], n: 0 }; this._salas.get('ramsey').sig = 'ramsey:0';
    this._ui = null;
    if (typeof window !== 'undefined') window.alexandria = this;
    this._restaurar();
    if (this._m.luz.length) this._montarLuz();
    if (this._m.fisica.rows.length) this._montarFisica();   // [v1.1 B6]
    try { this._injetarUI(); } catch (_) {}
    try { window.addEventListener('pagehide', () => this._salvar()); } catch (_) {}
    this._evento('MUSEU', 'o museu abriu: ' + this._salas.size + ' salas; as de matemática ficam prontas em segundos (Oficina), as do mundo digital chegam pela rede, 1 toque a cada 30 s');
  }

  // ════════ memória (localStorage, pequena) ════════
  _carregar() {
    let m = null; try { m = JSON.parse(_ls.get(ALX_LS) || 'null'); } catch (_) { m = null; }
    if (!m || m.v !== 1) m = { v: 1, sessoes: 0 };
    m.sessoes = (m.sessoes | 0) + 1;
    for (const [k, d] of Object.entries({ eras: {}, colheu: {}, toque: {}, ramsey: {}, luz: [], tm: { zoo: {}, recordes: {}, campeoes: null, cacadas: 0 }, modes: null, auditor: { testes: 0, iguais: 0, divergencias: [] }, radar: null, fontes: {}, falsas: 0,
      lp: {}, escolhas: [], fisica: { rows: [], sondas: 0, div: 0, erros: 0, porOp: {}, casos: [] } })) if (m[k] === undefined) m[k] = d;   // [v1.1] B3 · B6
    return m;
  }
  _salvar() {
    // [R4 2026-11-08] a ERA ATRAVESSA SESSÕES: uma era dura 6000 ticks e, a ~1,2 tick/s no celular, uma sessão de 20–30 min tem ~1500.
    // Antes cada sessão recomeçava a escolha em t = 12 ("antes: início"), nenhuma era terminava e o H-PROGRESSO não tinha como ser testado.
    this._m.eraViva = this._sala ? { sala: this._sala, decorrido: Math.max(0, this._tick - this._eraInicio), semRecorde: Math.max(0, this._tick - this._uDeg) } : (this._m.eraViva || null);
    if (this._m.luz.length > 600) this._m.luz.splice(0, this._m.luz.length - 600); _ls.set(ALX_LS, JSON.stringify(this._m)); this._salvoT = Date.now(); }
  _gateway() { const g = _ls.get(ALX_GW); return g && /^https:\/\//.test(g) ? g.replace(/\/+$/, '') : null; }
  async _restaurar() {
    for (const k of ['pulso', 'atencao', 'mercados', 'bitcoin']) {
      const v = await _idb.get(k); if (!v) continue;
      this._raw[k] = v;
      try { if (k === 'pulso') this._montarPulso(); else if (k === 'atencao') this._montarAtencao(); else if (k === 'mercados') this._montarMercados(); else this._montarBitcoin(); } catch (_) {}
    }
    this._restaurado = true;   // [R27]
  }

  // ════════ AS SALAS ════════
  _definirSalas() {
    const A = 'var_obs_a', B = 'var_obs_b', L = 'paren_l', R = 'paren_r', N = _numKeys;
    const op = (x, o, y) => [L, ...x, o, ...y, R], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const ate = (a, b, p = 1) => { const o = []; for (let x = a; x <= b; x += p) o.push(x); return o; };
    const LT = ['rel_lt', 'rel_gt'], TODAS = ['rel_lt', 'rel_gt', 'rel_eq', 'rel_neq'];
    const bit = (x, k) => op(op(x, 'op_intdiv', N(1 << k)), 'op_mod', N(2));
    return [
      { id: 'pulso', nome: 'o pulso da humanidade', A: 'hora UTC (0–23)', B: 'língua (0–9: ja zh id hi ar ru de fr es pt) ou país do Radar (10–19)', V: 'acima da média do dia daquela série', grupo: 'dia', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op(op([A], 'op_plus', N(rnd(1, 23))), 'op_mod', N(24)), op(op([A], 'op_plus', [B]), 'op_mod', N(24)), op(op([A], 'op_minus', [B]), 'op_mod', N(24))], consts: ate(0, 23), rels: LT }) },
      { id: 'prever', nome: 'o pulso uma hora à frente', A: 'anomalia desta hora ×10 (vs a mesma hora nos outros dias)', B: 'hora UTC', V: 'a próxima hora sobe (anomalia maior)', grupo: 'dia', modo: 'classe', teoria: true, teoriaNome: 'regressão à média (Galton)',   // [v1.4 PROTÁGORAS]
        formas: () => ({ termos: [[A], [B], op([A], 'op_plus', N(rnd(1, 9)))], consts: ate(-9, 9).concat(ate(0, 23)), rels: LT }) },
      { id: 'atencao', nome: 'a atenção humana', A: 'dias desde o dia do pico (−3 a 10)', B: 'posição no ranking do dia do pico (1–15)', V: 'ainda tem ≥ metade das visitas do pico', grupo: 'artigo', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op([A], 'op_plus', [B])], consts: ate(-3, 15), rels: LT }) },
      { id: 'mercados', nome: 'os mercados de previsão', A: 'probabilidade do mercado na foto (%)', B: 'dias entre a foto e a resolução', V: 'resolveu SIM', grupo: 'fonte·dia da foto', modo: 'classe', teoria: true, teoriaNome: 'o preço do mercado',   // [v1.4 PROTÁGORAS]
        formas: () => ({ termos: [[A], [B], op([A], 'op_minus', [B])], consts: ate(5, 95, 5), rels: LT }) },
      { id: 'bitcoin', nome: 'o relógio do Bitcoin', A: 'intervalo até o bloco (min, 1 casa)', B: 'hora UTC do bloco', V: 'bloco real (falso = relógio de 10 min com tremor)', grupo: 'dia', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op([A], 'op_minus', N(10))], consts: ate(1, 30), rels: LT }) },
      { id: 'automatos', nome: 'o universo computacional', A: 'regra (0–255)', B: 'λ = quantos 1 na tabela da regra (0–8)', V: 'comportamento complexo (classe 3/4)', grupo: 'regra equivalente', modo: 'classe',
        formas: () => ({ termos: [[A], [B], bit([A], rnd(0, 7)), op([A], 'op_mod', N(1 << rnd(1, 6)))], consts: ate(0, 8), rels: TODAS }) },
      { id: 'zeta', nome: 'a música dos primos', A: 'espaçamento normalizado ×10 entre zeros vizinhos da zeta', B: 'altura do zero ÷ 100', V: 'zero real (falso = espaçamento ao acaso, Poisson)', grupo: 'bloco de 40 zeros', modo: 'classe',
        formas: () => ({ termos: [[A], [B]], consts: ate(0, 30), rels: LT }) },
      { id: 'codigo', nome: 'o próprio código', A: 'comprimento do nome', B: 'partes do nome (camelCase/_)', V: 'nome mais frequente que a mediana', grupo: 'nome', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op([A], 'op_plus', [B])], consts: ate(1, 25), rels: LT }) },
      { id: 'mandelbrot', nome: 'o conjunto de Mandelbrot', A: 'x × 100', B: 'y × 100 (metade de cima)', V: 'o ponto está no conjunto', grupo: 'bloco 0,25 × 0,25', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op(op([A], 'op_times', [A]), 'op_plus', op([B], 'op_times', [B])), op(op(op([A], 'op_plus', N(100)), 'op_times', op([A], 'op_plus', N(100))), 'op_plus', op([B], 'op_times', [B])), op(op(op([A], 'op_plus', N(25)), 'op_times', op([A], 'op_plus', N(25))), 'op_plus', op([B], 'op_times', [B]))], consts: [25, 50, 75, 100, 625, 2500, 5625, 10000, 40000], rels: LT }) },
      { id: 'collatz', nome: 'o problema de Collatz', A: 'n', B: 'k (1, 3, 6 ou 8)', V: 'o caminho de n cai abaixo de n em até k passos', grupo: 'centena de n', modo: 'classe',
        formas: () => ({ termos: [[B], op([A], 'op_mod', N(1 << rnd(1, 5)))], consts: ate(0, 31), rels: TODAS }) },
      { id: 'placebo', nome: 'o placebo (SHA-256)', A: 'um byte', B: 'o byte seguinte', V: 'saída do SHA-256 (falso = acaso do aparelho)', grupo: 'bloco de 64 bytes', modo: 'classe', placebo: true,
        formas: () => ({ termos: [[A], [B], op([A], 'op_mod', N(rnd(2, 9))), op([A], 'op_plus', [B])], consts: ate(0, 255, 15), rels: TODAS }) },
      { id: 'regra30', nome: 'a regra 30', A: 'janela de 8 bits da coluna do meio', B: 'o bit seguinte', V: 'coluna da regra 30 (falso = moeda)', grupo: 'bloco de 64 passos', modo: 'classe', aberto: true,
        formas: () => ({ termos: [[A], [B], bit([A], rnd(0, 7)), op([A], 'op_mod', N(1 << rnd(1, 7)))], consts: ate(0, 9), rels: TODAS }) },
      { id: 'luz', nome: 'a velocidade da luz pela internet', A: 'distância até a região (centenas de km)', B: 'menor ida e volta medida (ms)', V: 'medida real (falso = tempo de outra região)', grupo: 'região', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op([A], 'op_times', N(rnd(2, 3))), op([B], 'op_times', N(rnd(2, 3)))], consts: ate(0, 9), rels: LT, pares: true }) },
      { id: 'transito', nome: 'o trânsito da internet', A: 'hora do aparelho (0–23)', B: 'região da nuvem (0–19)', V: 'a fila desta medida passa da fila típica da região', grupo: 'região·dia', modo: 'classe',   // [R23]
        formas: () => ({ termos: [[A], [B], op(op([A], 'op_plus', N(rnd(1, 23))), 'op_mod', N(24)), op([A], 'op_intdiv', N(rnd(2, 6)))], consts: ate(0, 23), rels: TODAS }) },
      // [R8 2026-11-09] CONEXÃO A (pulso → trânsito): as duas salas não trocavam sinal. Aqui a fila de cada medida é posta ao lado da atividade
      // humana no DESTINO àquela hora (o perfil de 24 h que a sala do pulso mediu para o país da região), não da hora do aparelho.
      { id: 'pulsofila', nome: 'o pulso no trânsito', A: 'atividade humana no destino àquela hora (0 = madrugada deles … 9 = pico deles; do pulso)', B: 'região da nuvem (0–19)', V: 'a fila desta medida passa da fila típica da região', grupo: 'região·dia', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op([A], 'op_plus', [B]), op([A], 'op_intdiv', N(rnd(2, 4)))], consts: ate(0, 19), rels: TODAS }) },
      { id: 'decifra', nome: 'decifrar sem dicionário', A: 'um número (0–999) na nossa escrita', B: 'um número na escrita de outro mundo', V: 'é o mesmo número', grupo: 'faixa de 25 números', modo: 'classe',
        formas: () => ({ termos: [op([A], 'op_mod', N(10)), op([B], 'op_mod', N(10)), op(op(op(op([A], 'op_mod', N(10)), 'op_times', N(rnd(1, 9))), 'op_plus', N(rnd(0, 9))), 'op_mod', N(10)), op(op([A], 'op_intdiv', N(10)), 'op_mod', N(10)), op(op([B], 'op_intdiv', N(10)), 'op_mod', N(10))], consts: ate(0, 9), rels: ['rel_eq', 'rel_neq'], pares: true }) },
      { id: 'fisica', nome: 'a física delas', A: 'operador (0 + · 1 − · 2 < · 3 > · 4 × · 5 ÷ · 6 % · 7 // · 8 = · 9 ≠)', B: 'distância ao campo de quiralidade mais perto (décimos do raio; 30 = longe)', V: 'o mundo discordou da matemática nesse cálculo', grupo: 'sessão·lote de 600 ticks', modo: 'classe',   // [v1.1 B6]
        formas: () => ({ termos: [[A], [B], op([A], 'op_mod', N(rnd(2, 5))), op([A], 'op_intdiv', N(2))], consts: ate(0, 30), rels: TODAS }) },
      // [CERNE 02/11] as linhas destas três vêm do C.E.R.N.E. (montarExterna): o colisor (CMS), o plantio (controle de sinal: achar não paga) e o
      // HiggsML (nível B, preparado no PC). O compositor sabe escrever "perto de um ponto" (|oA − c|), como o círculo do Mandelbrot; QUAL ponto, não.
      { id: 'colisor', induz: true, nome: 'o colisor (CMS: dois múons)', A: 'massa dos dois múons em escala log (a = 20·log2(M / 2 GeV), 0–116)', B: 'mesmo sinal de carga (1) ou oposto (0)', V: 'a caixa (massa, sinal, lote) tem mais eventos que o fundo liso prevê (z > 2)', grupo: 'lote de runs do detector', modo: 'classe',
        formas: () => ({ termos: [[A], [B], ['func_abs', L, A, 'op_minus', ...N(rnd(0, 116)), R]], consts: ate(0, 116), rels: TODAS }) },
      // [1.7.1 CERNE-A2] degrau A2: o mesmo colisor, só as massas altas (índice ≥ 80, ≈ 32 GeV; corte decidido ANTES de olhar, D-2026-12-01-03).
      // Mesmas colunas, mesmos lotes; as constantes do compositor ficam na faixa da sala. Linhas: C.E.R.N.E. (montarExterna).
      // [CRI-R1 2026-12-02] a ESCADA CRIPTOGRÁFICA (oficina_cripto.js): salas de CONTROLE com gabarito por degrau (teto de acerto e n necessário em
      // meta.cripto e no relatório). O degrau anda uma posição por sessão (window.oficinaCriptoDegrau = {sala: i} fixa). Algoritmos reais (§8.1).
      { id: 'cripto_paridade', nome: 'paridade escondida (LPN)', A: 'byte alto da entrada', B: 'byte baixo da entrada', V: 'paridade dos bits escolhidos por um segredo da era, com ruído τ (o degrau)', grupo: 'bloco de 60 linhas', modo: 'classe', controle: true,
        formas: () => ({ termos: [[A], [B], op(op([A], 'op_intdiv', N([1, 2, 4, 8, 16, 32, 64, 128][rnd(0, 7)])), 'op_mod', N(2)), op(op([B], 'op_intdiv', N([1, 2, 4, 8, 16, 32, 64, 128][rnd(0, 7)])), 'op_mod', N(2))], consts: ate(0, 1), rels: TODAS }) },
      { id: 'cripto_aes', nome: 'o AES em escala (um bit da cifra)', A: 'byte alto do texto', B: 'byte baixo do texto', V: 'o bit j da cifra SR(n,2,2,4) com a chave da era (n = o degrau)', grupo: 'faixa de 16 valores de oA', modo: 'classe', controle: true,
        formas: () => ({ termos: [[A], [B], op([A], 'op_mod', N(rnd(2, 16))), op([B], 'op_mod', N(rnd(2, 16)))], consts: ate(0, 255, 15), rels: TODAS }) },
      { id: 'cripto_sha', nome: 'o SHA-256 em escala (um bit do resumo)', A: 'byte alto da entrada', B: '6 bits baixos da entrada', V: 'o bit j do SHA-256 com r rodadas (r = o degrau; 64 = o inteiro)', grupo: 'faixa de 16 valores de oA', modo: 'classe', controle: true,
        formas: () => ({ termos: [[A], [B], op([A], 'op_mod', N(rnd(2, 16))), op([B], 'op_mod', N(rnd(2, 16)))], consts: ate(0, 255, 15), rels: TODAS }) },
      { id: 'colisor_alto', induz: true, nome: 'o colisor alto (CMS: dois múons, ≥ 32 GeV)', A: 'massa dos dois múons em escala log (a = 20·log2(M / 2 GeV), 80–116)', B: 'mesmo sinal de carga (1) ou oposto (0)', V: 'a caixa (massa, sinal, lote) tem mais eventos que o fundo liso prevê (z > 2)', grupo: 'lote de runs do detector', modo: 'classe',
        formas: () => ({ termos: [[A], [B], ['func_abs', L, A, 'op_minus', ...N(rnd(80, 116)), R]], consts: ate(80, 116), rels: TODAS }) },
      { id: 'plantio', induz: true, nome: 'o plantio (sinal escondido de propósito)', A: 'um número (0–116)', B: 'um bit', V: 'a regra escondida (o gabarito é revelado no fim da era)', grupo: 'bloco', modo: 'classe', plantio: true, controle: true,
        formas: () => ({ termos: [[A], [B], ['func_abs', L, A, 'op_minus', ...N(rnd(0, 116)), R]], consts: ate(0, 116), rels: TODAS }) },
      { id: 'higgs', induz: true, nome: 'o HiggsML (ATLAS, simulação)', A: 'massa MMC ÷ 2,5 GeV (0–120)', B: 'pt do candidato ÷ 10 GeV (0–30)', V: 'evento da simulação (falso = inventado)', grupo: 'bloco de 1000 eventos', modo: 'classe',
        formas: () => ({ termos: [[A], [B], ['func_abs', L, A, 'op_minus', ...N(rnd(0, 120)), R], op([A], 'op_minus', [B])], consts: ate(0, 120), rels: LT }) },
      // [v1.4 2026-11-13] P.R.O.T.Á.G.O.R.A.S. — as salas HUMANAS. Linhas montadas no protagoras.js (montarExterna), cada uma com a previsão da
      // melhor teoria humana em r[4] (escolhida nos VISTOS). O Hardy (R.A.M.A.N.U.J.A.N.) só confirma SALA_COMPROVADA se, nos GUARDADOS, o acerto
      // equilibrado da lei passar o da teoria com z ≥ 3 (jackknife por grupo); senão ABAIXO_DA_TEORIA (não paga, não vira palavra).
      { id: 'escolha', humana: true, teoria: true, nome: 'como as pessoas escolhem (ganhos)', A: 'quantia CERTA em % do prêmio da aposta (1–99)', B: 'chance de ganhar o prêmio (%)', V: 'a maioria das pessoas preferiu arriscar', grupo: 'problema', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op([B], 'op_minus', [A]), op([A], 'op_minus', [B])], consts: ate(-40, 99), rels: LT, pares: true }) },
      { id: 'perda', humana: true, teoria: true, nome: 'como as pessoas escolhem (perdas)', A: 'perda CERTA em % da perda possível da aposta (1–99)', B: 'chance de perder (%)', V: 'a maioria das pessoas preferiu arriscar', grupo: 'problema', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op([B], 'op_minus', [A]), op([A], 'op_minus', [B])], consts: ate(-40, 99), rels: LT, pares: true }) },
      { id: 'aposta', humana: true, teoria: true, nome: 'como as pessoas escolhem (geral)', A: 'onde a quantia certa fica entre o pior e o melhor da aposta (0 = no pior, 100 = no melhor)', B: 'chance do melhor resultado (%)', V: 'a maioria das pessoas preferiu arriscar', grupo: 'problema', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op([B], 'op_minus', [A]), op([A], 'op_minus', [B])], consts: ate(-40, 99), rels: LT, pares: true }) },
      { id: 'duas', humana: true, teoria: true, nome: 'como as pessoas escolhem (aposta × aposta)', A: 'quanto B ganha a mais que A em média (% do maior valor em jogo, −100 a 100)', B: 'quanto B é mais arriscada que A (desvio-padrão, % do maior valor em jogo)', V: 'a maioria das pessoas escolheu B', grupo: 'problema', modo: 'classe',   // [v1.4.1]
        formas: () => ({ termos: [[A], [B], op([A], 'op_minus', [B]), op([A], 'op_plus', [B]), op([A], 'op_minus', op([B], 'op_intdiv', N(rnd(2, 5))))], consts: ate(-60, 60), rels: LT, pares: true }) },
      { id: 'experiencia', humana: true, teoria: true, nome: 'aprender pelo resultado', A: 'onde a quantia certa fica entre o pior e o melhor da aposta (0–100)', B: 'chance do melhor resultado (%)', V: 'vendo o resultado de cada rodada, mais gente passou para a aposta', grupo: 'problema', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op([B], 'op_minus', [A]), op([A], 'op_minus', [B])], consts: ate(-40, 99), rels: LT, pares: true }) },
      { id: 'memoria', humana: true, teoria: true, nome: 'a memória humana (Anki)', A: 'dias desde a última revisão do cartão (até 400)', B: 'quantas revisões o cartão já teve (até 30)', V: 'a pessoa lembrou', grupo: 'pessoa ou janela', modo: 'classe',
        formas: () => ({ termos: [[A], [B], op([A], 'op_intdiv', [B]), op([A], 'op_minus', op([B], 'op_times', N(rnd(1, 9))))], consts: ate(0, 60).concat([90, 120, 180, 365]), rels: LT }) },
      { id: 'sinapse', humana: true, teoria: true, nome: 'a sinapse de laboratório', A: 'Δt + 100 (ms; acima de 100 = o neurônio de antes disparou primeiro)', B: 'força inicial da conexão (0 se não houver)', V: 'a conexão ficou mais forte', grupo: 'bloco de 5 pontos', modo: 'classe',
        formas: () => ({ termos: [[A], [B], ['func_abs', L, A, 'op_minus', ...N(100), R]], consts: ate(0, 200, 5), rels: LT }) },
      // [J.A.N.E.L.A. 2026-11-18] O EXTERIOR COM ESTRUTURA. Linhas montadas no janela.js (retratos de 1 min do próprio aparelho e do dono,
      // guardados entre sessões); grupo = bloco de 6 h. fora_amanha e fora_dentro têm teoria a bater em r[4] = PERSISTÊNCIA.
      { id: 'fora_amanha', teoria: true, nome: 'lá fora: a bateria daqui a 15 min', A: 'bateria do aparelho (%)', B: 'hora local (0–23)', V: 'em 15 min a bateria estará MAIS BAIXA', grupo: 'bloco de 6 h', modo: 'classe',
        formas: () => ({ termos: [[A], [B]], consts: ate(0, 100), rels: LT }) },
      { id: 'fora_dentro', teoria: true, nome: 'lá fora mexe aqui dentro: o ritmo do mundo', A: 'bateria do aparelho (%)', B: 'hora local (0–23)', V: 'em 15 min o tick do hub estará mais lento que a mediana', grupo: 'bloco de 6 h', modo: 'classe',
        formas: () => ({ termos: [[A], [B]], consts: ate(0, 100), rels: LT }) },
      { id: 'fora_real', nome: 'lá fora: real ou inventado', A: 'variação da bateria em 15 min (pontos)', B: 'hora local (0–23)', V: 'o trio aconteceu de verdade (falso = cada número de um momento diferente)', grupo: 'bloco de 6 h', modo: 'classe',
        formas: () => ({ termos: [[A], [B]], consts: ate(-20, 30), rels: LT }) },
      // [CUN-R1 2026-12-08] a BANCADA da hiperpolação (cunha.js, P3): a sala da DIMENSÃO ESCONDIDA e a gêmea placebo. Linhas: C.U.N.H.A. (montarExterna,
      // semente fixa, 1200 linhas em ordem de tempo, grupo = bloco de 10 linhas). Na escondida um regime oculto oZ troca a cada 20–60 linhas e
      // inverte a regra (oZ = 0: oV = oA > oB · oZ = 1: oV = oA < oB): nenhuma lei de oA e oB passa de ~55% (a régua da bancada). Na placebo oZ é
      // sorteado POR LINHA: nenhum eixo pode ajudar. Ambas são controle (era inteira, sem tédio, fora da linhagem) e valem UMA vaga de controle no
      // sorteio (bancada: true), para não roubar eras das outras. Ablação: window.salaEscondidaOff = true (a C.U.N.H.A. não monta as linhas → as salas não abrem).
      // [CUN-R2 2026-12-08] FASE 2: quando a C.U.N.H.A. instala um eixo (meta.eixo), a coluna oC entra nas formas — o próprio oC e a diferença
      // virada pelo eixo, (oA − oB)·(1 − 2·oC). A gêmea placebo recebe a MESMA receita (controle). eraTicks 2000: a bancada é controle (era
      // inteira) e com 6000 ticks ela tomava ~1/3 de uma sessão de celular. Ablação: window.cunhaBancadaOff = true (sem rota de famílias).
      { id: 'escondida', bancada: true, eraTicks: 2000, nome: 'a dimensão escondida (bancada)', A: 'um número (0–99)', B: 'outro número (0–99, ≠ oA)', V: 'oA > oB num regime, oA < oB no outro (o regime não é mostrado)', grupo: 'bloco de 10 linhas', modo: 'classe', controle: true,
        formas: () => ({ termos: this._termosBancada('escondida', A, B, op, N), consts: ate(-20, 20), rels: LT, pares: true }) },
      { id: 'escondida_placebo', bancada: true, eraTicks: 2000, nome: 'a dimensão escondida — PLACEBO', A: 'um número (0–99)', B: 'outro número (0–99, ≠ oA)', V: 'oA > oB ou oA < oB, sorteado linha a linha (falso eixo)', grupo: 'bloco de 10 linhas', modo: 'classe', controle: true, placebo: true,
        formas: () => ({ termos: this._termosBancada('escondida_placebo', A, B, op, N), consts: ate(-20, 20), rels: LT, pares: true }) },
      { id: 'ramsey', nome: 'Ramsey R(k,k)', A: 'vértice i', B: 'vértice j', V: 'cor da aresta {i, j}', grupo: '—', modo: 'ramsey', formas: null },
    ].map(s => Object.assign({ dados: null, sig: s.id + ':0', ref: null, meta: {} }, s));
  }
  /** [CUN-R2] termos da bancada: sem eixo instalado, os de sempre; com eixo (meta.eixo), + oC e (oA − oB)·(1 − 2·oC). O(1). */
  _termosBancada(id, A, B, op, N) {
    const T = [[A], [B], op([A], 'op_minus', [B])], S = this._salas && this._salas.get(id);
    if (S && S.meta && S.meta.eixo) { const C = 'var_obs_c'; T.push([C], op(op([A], 'op_minus', [B]), 'op_times', op(N(1), 'op_minus', op(N(2), 'op_times', [C])))); }
    return T;
  }
  // linhas {a, b, v, g} → vistos (3/5) e guardados (2/5) POR GRUPO; referência de um corte só
  _montar(id, linhas, meta = {}) {
    const S = this._salas.get(id); if (!S) return;
    let V = [], G = [];
    // [CRI-R1 2026-12-02] divisão EXATA por grupo (brainstorm §4.4, F-R12-DIVISAO): os grupos distintos são embaralhados por uma permutação com
    // chave (ordem do hash) e os primeiros round(0,6·n) são vistos — com 10 grupos sai 6 × 4 SEMPRE (a moeda por grupo deixava ≤ 2 guardados em
    // ~17% das salas de 10 grupos pela binomial; 103 de 2000 salas sintéticas na fumaça, 5,2%). Um recorte (meta.divisao = outra sala) herda o MAPA daquela sala grupo a grupo; grupo que ela não tem cai na moeda.
    // Ablação: window.alexandriaDivisaoMoeda = true (a regra 1.7.2: moeda por grupo, 3/5).
    const _dk = (meta && typeof meta.divisao === 'string') ? meta.divisao : id, _moeda = g => _hn(_dk + '#' + g) % 5 < 3;
    let _vis = _moeda;
    if (!(typeof window !== 'undefined' && window.alexandriaDivisaoMoeda === true)) {
      const pai = _dk !== id ? this._salas.get(_dk) : null;
      if (pai && pai._mapaDiv) { const Mp = pai._mapaDiv; _vis = g => (Mp.has(String(g)) ? Mp.get(String(g)) : _moeda(g)); }
      else { const gs = [...new Set(linhas.map(x => String(x.g)))].sort((p, q) => (_hn(_dk + '#p#' + p) - _hn(_dk + '#p#' + q)) || (p < q ? -1 : p > q ? 1 : 0)), kv = Math.round(0.6 * gs.length), Mp = new Map();
        gs.forEach((g, k) => Mp.set(g, k < kv)); _vis = g => Mp.get(String(g)) === true; S._mapaDiv = Mp; }
    }
    for (const x of linhas) { if (!Number.isFinite(x.a) || !Number.isFinite(x.b)) continue; const row = [x.a, x.b, x.v ? 1 : 0, String(x.g)]; const temT = x.t !== undefined && x.t !== null, ex = Array.isArray(x.x) && x.x.length ? x.x.slice(0, ALX_EXTRAS).map(v => Number.isFinite(v) ? v : null) : null; if (temT || ex) row.push(temT ? (x.t ? 1 : 0) : null); if (ex) row.push(ex); (_vis(x.g) ? V : G).push(row); }   // [1.7.2] meta.divisao   // [v1.4] r[4] = a melhor teoria humana (null = sem teoria) · [OLHO 17/11] r[5] = números extras (oC…oH)
    const corta = (L, k) => L.length <= k ? L : L.filter((r, i) => _hn(id + ':' + i) % L.length < k);
    V = corta(V, 6000); G = corta(G, 4000);
    const iV = [], iF = []; V.forEach((r, i) => (r[2] ? iV : iF).push(i));
    const antes = S.sig;
    S.dados = { vistos: V, guardados: G, iV, iF, n: V.length + G.length }; S.sig = id + ':' + S.dados.n + ':' + _h32(JSON.stringify(V.slice(0, 20)));
    S.meta = meta; S.ref = this._referencia(V, G);
    if (this._sala === id && antes !== S.sig) this._cache.clear();
    this._evento('SALA', S.nome + ': ' + S.dados.n + ' linhas (' + V.length + ' vistas · ' + G.length + ' guardadas)' + (S.ref ? ' · referência ' + S.ref.lei + ' ' + Math.round(100 * S.ref.E) + '% / ' + Math.round(100 * S.ref.H) + '%' : ''));
  }
  // a melhor lei de um corte só, "oV = (oA < c)" / "(oA > c)" / idem em oB, nos vistos; conferida nos guardados. O(n log n).
  _referencia(V, G) {
    let best = null;
    for (const f of [0, 1]) {
      const ord = V.map((r, i) => i).sort((p, q) => V[p][f] - V[q][f]), P = V.reduce((s, r) => s + r[2], 0), Nn = V.length - P; if (!P || !Nn) return null;
      let pos = 0;
      for (let i = 0; i < ord.length; i++) {
        if (i > 0 && V[ord[i]][f] !== V[ord[i - 1]][f]) {
          const c = V[ord[i]][f], neg = i - pos, lt = (pos / P + (Nn - neg) / Nn) / 2, gt = ((P - pos) / P + neg / Nn) / 2;
          if (!best || lt > best.E) best = { f, c, sinal: '<', E: lt }; if (gt > best.E) best = { f, c, sinal: '>', E: gt };
        }
        pos += V[ord[i]][2];
      }
    }
    if (!best) return null;
    const pr = r => best.sinal === '<' ? r[best.f] < best.c : r[best.f] >= best.c;
    let tp = 0, p = 0, tn = 0, q = 0; for (const r of G) { if (r[2]) { p++; if (pr(r)) tp++; } else { q++; if (!pr(r)) tn++; } }
    const H = p && q ? (tp / p + tn / q) / 2 : null;
    return { lei: 'oV = (' + (best.f ? 'oB' : 'oA') + (best.sinal === '<' ? ' < ' : ' ≥ ') + best.c + ')', E: +best.E.toFixed(4), H: H === null ? null : +H.toFixed(4) };
  }

  // ════════ API (R.A.M.A.N.U.J.A.N. e ERATOSTHENES) ════════
  ativo() { return (typeof window === 'undefined' || window.alexandriaOff !== true) && !!this._sala && this._salas.has(this._sala); }
  salaAtual() { return this.ativo() ? this._salas.get(this._sala) : null; }
  assinatura(id) { if (id) { const S = this.ativo() ? this._salas.get(id) : null; return S && S.dados ? S.sig : '0'; } const S = this.salaAtual(); return S ? S.sig : '0'; }   // [CONF-R1] + id
  // ════════ [CONF-R1 2026-11-20] SALA POR LINHAGEM (C.O.N.F.L.U.Ê.N.C.I.A.) ════════
  // ANALOGIA: o museu tinha UMA sala aberta por era (2000–6000 ticks) e a criatura vive centenas: nenhuma via a sala mudar. Agora cada família
  // do braço TROCA recebe a SUA sala e a troca a cada ~meia vida; as do braço SALÃO seguem na sala da era (são a testemunha). Quem decide a
  // sala da família é a C.O.N.F.L.U.Ê.N.C.I.A.; aqui só se serve a sala certa a cada criatura. Sem ela (ou window.confluenciaOff): a da era. O(1).
  salaDe(ent) {
    const G = this.salaAtual(); if (!G) return null;
    if (!ent || typeof window === 'undefined') return G;
    // [CUN-R2 2026-12-08] 1 família em 16 vai para a escondida e 1 em 16 para a placebo (quem decide é a C.U.N.H.A.; pausa nas eras do C.E.R.N.E.).
    // Antes as leis da bancada só vinham na era dela (0 juízos do Hardy no aparelho). Ablação: window.cunhaBancadaOff = true.
    try { const Bc = window.cunha && typeof window.cunha.salaDaBancada === 'function' ? window.cunha.salaDaBancada(ent) : null; if (Bc && Bc !== G.id) { const S = this._salas.get(Bc); if (S && S.dados && S.modo === 'classe' && S.dados.n >= ALX_MIN_LINHAS) return S; } } catch (_) {}
    if (window.confluenciaOff === true) return G;
    let id = null; try { const C = window.confluencia; id = C && typeof C.salaDaFamilia === 'function' ? C.salaDaFamilia(ent) : null; } catch (_) { id = null; }
    if (!id || id === G.id) return G;
    const S = this._salas.get(id); return S && S.dados && S.modo === 'classe' && S.dados.n >= ALX_MIN_LINHAS ? S : G;
  }
  assinaturaDe(ent) { const S = this.salaDe(ent); return S ? S.sig : '0'; }
  /** [CONF-R1] as salas que uma linhagem pode ter: prontas, de classe, sem controle (placebo, regra 30, plantio) e sem as do C.E.R.N.E. (colisor,
   *  plantio, HiggsML: as eras dele são reservadas e medidas por era). Ramsey fica fora (a lei é uma coloração, não "oV = P(oA, oB)"). O(salas). */
  salasParaLinhagem() {
    if (!this.ativo()) return [];
    return [...this._salas.values()].filter(s => s.dados && s.modo === 'classe' && s.dados.n >= ALX_MIN_LINHAS && !s.placebo && !s.aberto && !s.controle && !s.induz
      && s.dados.iV.length >= 5 && s.dados.iF.length >= 5 && s.dados.guardados.length >= 20).map(s => s.id);
  }
  nomeDaSala(id) { const S = this._salas.get(id); return S ? S.nome : String(id); }
  /** [CONF-R1] EXAME: n linhas dos VISTOS de uma sala qualquer (metade verdadeiras, metade falsas), por semente. Não conta como "olhado". O(n). */
  linhas(id, n, seed) {
    const S = this._salas.get(id); if (!S || !S.dados || S.modo === 'ramsey' || !(n > 0)) return [];
    const D = S.dados, out = [], k = Math.min(64, n | 0);
    for (let i = 0; i < k; i++) {
      const quer = (i & 1) === 0; let I = quer ? D.iV : D.iF; if (!I.length) I = quer ? D.iF : D.iV; if (!I.length) break;
      const row = D.vistos[I[_hn('e' + seed + ':' + i + S.sig) % I.length]], r = { oA: row[0], oB: row[1], oV: row[2] === 1 };
      if (row.length > 5 && Array.isArray(row[5])) r.x = row[5];
      out.push(r);
    }
    return out;
  }
  /** [CONF-R1] EXAME: até k linhas dos GUARDADOS (o que ninguém viu) como {v: [oA, oB, oC…], y}, por semente. O(k). */
  guardadas(id, k, seed) {
    const S = this._salas.get(id); if (!S || !S.dados || S.modo === 'ramsey') return [];
    const G = S.dados.guardados, out = [], m = Math.min(k | 0, G.length);
    for (let i = 0; i < m; i++) {
      const row = G[G.length <= k ? i : _hn('g' + seed + ':' + i + S.sig) % G.length], v = [row[0], row[1]];
      if (row.length > 5 && Array.isArray(row[5])) for (let j = 0; j < row[5].length && j < 6; j++) v.push(Number.isFinite(row[5][j]) ? row[5][j] : NaN);
      out.push({ v, y: row[2] === 1 });
    }
    return out;
  }
  /** o que o Hardy precisa para julgar "oV = P(oA, oB)" contra a sala da era · [CONF-R1] pacote(id): contra a sala pedida (a de quem colheu) */
  pacote(id) { const S = id ? (this.ativo() ? this._salas.get(id) : null) : this.salaAtual(); if (!S || !S.dados) return null; return { id: S.id, modo: S.modo, placebo: !!S.placebo, aberto: !!S.aberto, plantio: !!S.plantio, teoria: !!S.teoria && !(typeof window !== 'undefined' && window.protagorasReguaOff === true), vistos: S.dados.vistos, guardados: S.dados.guardados }; }   // [v1.4] + teoria (o Hardy faz o duelo)   // [CERNE 02/11] + plantio
  /** [CERNE 02/11] linhas {a, b, v, g} vindas de fora (C.E.R.N.E.) para uma sala DEFINIDA aqui; mesma divisão vistos/guardados por grupo. false = sala inexistente. */
  montarExterna(id, linhas, meta = {}) { if (!this._salas.has(id) || !Array.isArray(linhas)) return false; this._montar(id, linhas, meta); return true; }
  /** oA, oB, oV para a criatura, fixos por janela de 40 ticks; metade verdadeiros, metade falsos. O(1) (cache ≤ 1024). */
  amostra(ent, tick) {
    if (!this.ativo() || !ent || !Number.isFinite(ent.id)) return null;
    const S = this.salaDe(ent); if (!S) return null;   // [CONF-R1] a sala DESTA criatura (a da linhagem no braço TROCA; a da era no SALÃO)
    const w = Math.floor((tick | 0) / ALX_JANELA), ck = ent.id + ':' + w + (S.id === this._sala ? '' : ':' + S.sig);
    let r = this._cache.get(ck); if (r) return r;
    const h = _hn('x' + ck + S.sig), h2 = _hn('y' + ck);
    if (S.modo === 'ramsey') {
      const i = h % 45; let j = h2 % 45; if (j === i) j = (j + 1) % 45; const a = Math.min(i, j), b = Math.max(i, j), rec = this._ramseyMelhor();
      let v = (a + b) % 2 === 0;
      if (rec && typeof window !== 'undefined' && window.ramanujan && typeof window.ramanujan.preverSala === 'function') { const p = window.ramanujan.preverSala(rec.keys, a, b); if (p === true || p === false) v = p; }
      r = { oA: a, oB: b, oV: v };
    } else {
      const D = S.dados, quer = ((h >>> 3) & 1) === 0; let I = quer ? D.iV : D.iF; if (!I.length) I = quer ? D.iF : D.iV; if (!I.length) return null;
      const row = D.vistos[I[h2 % I.length]]; r = { oA: row[0], oB: row[1], oV: row[2] === 1 }; if (row.length > 5 && Array.isArray(row[5])) r.x = row[5];   // [OLHO 17/11]
    }
    if (r.oV && S.induz && S.modo !== 'ramsey') { const P = this._pos && this._pos.sig === S.sig ? this._pos : (this._pos = { sig: S.sig, L: [] }); if (P.L.length >= 256) P.L.shift(); P.L.push([r.oA, r.oB]); }   // [R8] o que elas VIRAM de verdadeiro (só vistos)
    if (S.modo !== 'ramsey' && typeof window !== 'undefined' && window.abducao && typeof window.abducao.viu === 'function') { try { window.abducao.viu(ent, r, S.sig, ck); } catch (_) {} }   // [ABD-R1] o órgão lembra o que ESTA criatura viu (1 caso por janela)
    if (this._cache.size >= 1024) this._cache.delete(this._cache.keys().next().value);
    this._cache.set(ck, r);
    return r;
  }
  /** [ABD-R1 2026-11-17] OLHAR: n linhas dos VISTOS (metade verdadeiras, metade falsas), pedidas pelo órgão A.B.D.U.Ç.Ã.O. de uma criatura e pagas
   *  por ela. Os GUARDADOS nunca saem daqui (o Hardy continua julgando no nunca visto). O(n), n ≤ 64. */
  olhar(ent, n, tick) {
    if (!this.ativo() || !ent || !Number.isFinite(ent.id) || !(n > 0)) return [];
    const S = this.salaDe(ent); if (!S || S.modo === 'ramsey' || !S.dados) return [];   // [CONF-R1] a sala desta criatura
    const D = S.dados, out = [], k = Math.min(64, n | 0);
    for (let i = 0; i < k; i++) {
      const quer = (i & 1) === 0; let I = quer ? D.iV : D.iF; if (!I.length) I = quer ? D.iF : D.iV; if (!I.length) break;
      const row = D.vistos[I[_hn('o' + ent.id + ':' + (tick | 0) + ':' + i + S.sig) % I.length]], r = { oA: row[0], oB: row[1], oV: row[2] === 1 };
      if (row.length > 5 && Array.isArray(row[5])) r.x = row[5];
      out.push(r);
    }
    this._olhados = (this._olhados | 0) + out.length;
    return out;
  }
  /** [OLHO 17/11] o que cada número da sala aberta quer dizer: oA, oB e os extras oC…oH (nomes vindos de quem montou a sala) */
  colunas() {
    const S = this.salaAtual(); if (!S) return [];
    const ex = (S.meta && Array.isArray(S.meta.extras)) ? S.meta.extras : [];
    return ['oA = ' + S.A, 'oB = ' + S.B, ...ex.map((n, i) => 'o' + 'CDEFGH'[i] + ' = ' + n)];
  }
  /** conjectura para a sala da era: "oV = ( termo REL constante )" com os termos típicos da sala (o compositor sabe a forma; não sabe a lei) */
  conjectura(ent) {
    const S = ent ? this.salaDe(ent) : this.salaAtual(); if (!S) return null;   // [CONF-R1] com a criatura: a sala dela
    // [LAUREA-R1 2027-01-01] 85 em 100 conjecturas de sala passam pela L.Á.U.R.E.A.: um molde que já formou outra sala, ou a campeã desta sala com um pedaço a mais.
    if (ent && typeof window !== 'undefined' && window.laurea && typeof window.laurea.propor === 'function') { let c = null; try { c = window.laurea.propor(ent, S); } catch (_) { c = null; } if (Array.isArray(c) && c.length) return c; }
    const pred = S.modo === 'ramsey' ? this._predRamsey() : this._predGenerico(S);
    const lei = pred ? ['var_obs_v', 'rel_eq', 'paren_l', ...pred, 'paren_r'] : null;
    if (lei && typeof window !== 'undefined' && window.cerne && typeof window.cerne.noCemiterio === 'function' && window.cerne.noCemiterio(lei)) return null;   // [CERNE 02/11] o museu não repete lei que caiu
    return lei;
  }
    // [R8] INDUÇÃO PELO QUE ELAS VIRAM: nas salas "induz", metade das conjecturas põe a janela onde uma criatura VIU um oV verdadeiro (oA e oB
  // de uma amostra que o museu já mostrou; os guardados seguem cegos). Antes a constante era sorteada em 0–116 (~1 em 18 mil na janela do J/ψ).
  // Pedaço 0 do CMS: conjecturas que passariam no Hardy 1,1% → 27,9%; com oV embaralhado, 0 de 4000. O compositor não sabe a lei: sabe onde elas viram algo.
  _induzir(S) {
    if (!S.induz || (typeof window !== 'undefined' && window.alexandriaInducaoOff === true)) return null;
    const P = this._pos; if (!P || P.sig !== S.sig || P.L.length < 5 || Math.random() >= (this._reservada ? 0.8 : ALX_P_INDUZ)) return null;
    const pk = a => a[Math.floor(Math.random() * a.length)], N = _numKeys, L = 'paren_l', R = 'paren_r';
    const [a0, b0] = pk(P.L), w = 1 + Math.floor(Math.random() * 4), jan = (a, ww) => ['func_abs', L, 'var_obs_a', 'op_minus', ...N(a), R, 'rel_lt', ...N(ww)], x = Math.random();
    this._ind = (this._ind | 0) + 1;
    if (x < 0.55) return jan(a0, w);
    if (x < 0.8) return [L, ...jan(a0, w), R, 'op_and', L, 'var_obs_b', 'rel_eq', ...N(b0), R];
    if (x < 0.9) { const [a2] = pk(P.L); return [L, ...jan(a0, w), R, 'op_or', L, ...jan(a2, 1 + Math.floor(Math.random() * 4)), R]; }
    return Math.random() < 0.5 ? ['var_obs_a', 'rel_lt', ...N(a0 + w)] : ['var_obs_a', 'rel_gt', ...N(Math.max(0, a0 - w))];
  }
  _predGenerico(S) {
    { const I = this._induzir(S); if (I) return I; }   // [R8]
    const F = S.formas(), pk = a => a[Math.floor(Math.random() * a.length)], REL = F.rels || ['rel_lt', 'rel_gt'];
    const atomo = () => (F.pares && Math.random() < 0.5) ? [...pk(F.termos), pk(REL), ...pk(F.termos)] : [...pk(F.termos), pk(REL), ..._numKeys(pk(F.consts))];
    return Math.random() < 0.25 ? ['paren_l', ...atomo(), 'paren_r', Math.random() < 0.5 ? 'op_or' : 'op_and', 'paren_l', ...atomo(), 'paren_r'] : atomo();
  }
  // Ramsey: colorações CIRCULANTES (a cor só depende de |i − j|): resto de |i − j| ou de |i − j|², e "|i − j| é um quadrado módulo p" (com Σ).
  // O compositor sabe escrever "é quadrado módulo p"; QUAL p funciona (5 para K3, 17 para K4, 37 para K5) é o Hardy que confere.
  _predRamsey() {
    const L = 'paren_l', R = 'paren_r', N = _numKeys, P = [5, 13, 17, 29, 37, 41, 43][Math.floor(Math.random() * 7)], D = ['func_abs', L, 'var_obs_a', 'op_minus', 'var_obs_b', R];
    const x = Math.random();
    if (x < 0.4) return ['func_soma', L, 'var_laco_k', ',', ...N(P), ',', L, L, 'var_laco_k', 'op_times', 'var_laco_k', R, 'op_mod', ...N(P), 'rel_eq', L, ...D, 'op_mod', ...N(P), R, R, R, 'rel_gt', 'num_0'];
    const c = Math.floor(Math.random() * P), REL = ['rel_lt', 'rel_gt'][Math.floor(Math.random() * 2)];
    if (x < 0.7) return [L, ...D, 'op_mod', ...N(P), R, REL, ...N(c)];
    return [L, L, ...D, 'op_times', ...D, R, 'op_mod', ...N(P), R, REL, ...N(c)];
  }
  /** o Hardy julgou uma coloração: guarda o recorde por k (cada recorde é um teorema: R(k,k) > n) */
  notaRamsey(r) {
    if (!r || !r.ramsey) return;
    for (const k of [3, 4, 5]) {
      const n = r.ramsey[k] | 0, rec = this._m.ramsey[k];
      if (n > (rec ? rec.n : 0)) {
        this._m.ramsey[k] = { n, lei: r.texto, keys: r.keys, autor: r.autor, quando: _dataLocal() };
        const hum = ALX_RAMSEY_HUMANO[k];
        this._evento('RAMSEY', '🎨 coloração de ' + n + ' vértices sem K' + k + ' de uma cor só → R(' + k + ',' + k + ') > ' + n + ' (' + (n > hum ? 'ALÉM DO RECORDE HUMANO (' + hum + ') — conferir de novo!' : n === hum ? 'igual ao melhor humano' : 'o melhor humano é ' + hum) + '): ' + r.texto);
      }
    }
    this._salvar();
  }
  _ramseyMelhor() { const R = this._m.ramsey; for (const k of [5, 4, 3]) if (R[k] && Array.isArray(R[k].keys)) return R[k]; return null; }

  // ════════ TICK (chamado pelo ERATOSTHENES, todo tick) ════════
  tick(t) {
    if (typeof window !== 'undefined' && window.alexandriaOff === true) return;
    this._tick = t | 0; const agora = Date.now();
    const passou = (u, k) => this._tick - this[u] >= k || this._tick < this[u];   // [1.0.1] não depende de o tick cair num múltiplo
    if (passou('_uEra', 30)) { this._uEra = this._tick; this._era(this._tick); }
    this._rede(agora);
    this._oficina(agora);
    if (passou('_uAud', 900)) { this._uAud = this._tick; try { this._auditar(); } catch (_) {} }
    if (passou('_uFis', this._fisPasso)) { this._uFis = this._tick; try { this._sondarFisica(); } catch (_) {} }   // [v1.1 B6]
    if (passou('_uModes', 3000)) { this._uModes = this._tick; try { this._modes(); } catch (_) {} try { if (this._raw.mercados) this._cons = this._consultor(); } catch (_) {} }   // [v1.1 B10] a lei delas pode ter chegado
    if (!this._salvoT || agora - this._salvoT > 30000) { _mark(); this._salvar(); this._statsCache = null; if (this._ui && this._ui.open) this._render(); }
  }
    /** [v1.3 TH-R1] bônus de curiosidade: o T.H.E.M.I.S. diz se, na última época, as criaturas SUBIRAM de nível no domínio que esta sala espelha. Só soma (nunca
   *  tira), entra no mesmo Thompson dos recordes (shape + bônus) e some sem dado. Ablação: window.alexandriaThemisOff = true. O(1). */
  _progressoThemis(id) {
    if (typeof window === 'undefined' || window.alexandriaThemisOff === true) return 0;
    const dom = ALX_SALA_DOMINIO[id]; if (!dom) return 0;
    let p = null; try { p = window.themis && window.themis.progressoDominio ? window.themis.progressoDominio(dom) : null; } catch (_) {}
    const b = p && Number.isFinite(p.deltaNivelTotal) && p.deltaNivelTotal > 0 ? Math.min(ALX_THEMIS_TETO, ALX_THEMIS_PESO * p.deltaNivelTotal) : 0;
    (this._thUlt || (this._thUlt = {}))[id] = +b.toFixed(3);
    return b;
  }
  _era(t) {
    const prontas = [...this._salas.values()].filter(s => s.dados && (s.modo === 'ramsey' || s.dados.n >= ALX_MIN_LINHAS));
    if (!prontas.length) { this._sala = null; return; }
    // [R4] retoma a era da sessão anterior (até 120 ticks esperando a sala ficar pronta; senão escolhe de novo). Ablação: window.alexandriaEraPorSessao = true
    if (!this._sala && this._m.eraViva && !(typeof window !== 'undefined' && window.alexandriaEraPorSessao === true)) {
      const V = this._m.eraViva, Sv = prontas.find(s => s.id === V.sala);
      if (Sv && V.decorrido < (Sv.eraTicks || ALX_ERA_TICKS)) {   // [CUN-R2] a bancada dura 2000
        this._sala = Sv.id; this._eraInicio = t - V.decorrido; this._uDeg = t - Math.min(V.semRecorde, V.decorrido); this._cache.clear(); this._m.eraViva = null;
        this._evento('ERA', '🏛 a era continua da sessão anterior: ' + Sv.nome + ' (' + V.decorrido + ' de ' + (Sv.eraTicks || ALX_ERA_TICKS) + ' ticks)');
        return;
      }
      if (!Sv && t < (/^(plantio|colisor|higgs|fora_|escondida)/.test(V.sala) || ['escolha', 'perda', 'aposta', 'duas', 'experiencia', 'memoria', 'sinapse'].includes(V.sala) ? 900 : 120)) return;   // [REC-R1 18/11] sala montada de fora (C.E.R.N.E., P.R.O.T.Á.G.O.R.A.S., J.A.N.E.L.A.) demora a ficar pronta depois da recarga: espera até 900 ticks (antes: 120 → a era do plantio era cortada)
      this._m.eraViva = null;
    }
    const cur = this._sala && this._salas.get(this._sala), curOff = typeof window !== 'undefined' && window.alexandriaCuriosidadeOff === true;
    let fim = 'era completa';
    if (cur && t >= this._eraInicio) {
      const dur = t - this._eraInicio, ctrl = cur.placebo || cur.aberto || cur.controle;   // [CERNE 02/11] + plantio (controle: era inteira, sem tédio)
      // [v1.1 B3] TÉDIO: sala que não bate recorde há ALX_TEDIO ticks sai antes (controles nunca: a exposição deles é fixa)
      const tedio = !curOff && !ctrl && dur >= ALX_ERA_MIN && t - Math.max(this._eraInicio, this._uDeg) >= ALX_TEDIO;
      if (dur < (cur.eraTicks || ALX_ERA_TICKS) && !tedio) return;   // [CUN-R2] eraTicks por sala (a bancada: 2000)
      if (tedio) fim = 'tédio: ' + (t - Math.max(this._eraInicio, this._uDeg)) + ' ticks sem recorde';
    }
    const E = this._m.eras, LP = this._m.lp, pk = A => A[Math.floor(Math.random() * A.length)];
    let S, motivo, top = null;
    if (curOff) {   // rodízio antigo (ablação)
      const min = Math.min(...prontas.map(s => E[s.id] | 0)); let cand = prontas.filter(s => (E[s.id] | 0) === min && s.id !== this._sala); if (!cand.length) cand = prontas;
      S = pk(cand); motivo = 'RODÍZIO (curiosidade desligada)';
    } else {
      const ctrl = prontas.filter(s => s.placebo || s.aberto || s.controle), resto = prontas.filter(s => !s.placebo && !s.aberto && !s.controle);   // [CERNE 02/11] + plantio
      const novas = resto.filter(s => s.id !== this._sala && !(LP[s.id] && LP[s.id].eras > 0));
      // [R6] ERA RESERVADA: o C.E.R.N.E. pode pedir o colisor ou o plantio antes do sorteio (a 1ª de cada sessão e 1 em cada 3)
      const _res = (typeof window !== 'undefined' && window.cerne && typeof window.cerne.eraReservada === 'function') ? window.cerne.eraReservada(prontas.map(s => s.id), this._sala) : null, _SR = _res ? prontas.find(s => s.id === _res) : null;
      // [1.4.2] FILA HUMANA: sala humana pronta e nunca aberta vem antes do sorteio (só ao fim de uma era: o controle em curso não é cortado).
      // Antes: eras de 6000 ticks × sessões de ~1000 ticks → as salas do P.R.O.T.Á.G.O.R.A.S. esperavam dezenas de sessões (eras 0). Ablação: window.alexandriaHumanaOff = true
      const _hum = (typeof window !== 'undefined' && window.alexandriaHumanaOff === true) ? [] : resto.filter(s => s.humana && s.id !== this._sala && !((E[s.id] | 0) > 0));
      if (_SR) { S = _SR; motivo = 'RESERVADA (C.E.R.N.E.)'; }
      else if (_hum.length) { S = pk(_hum); motivo = 'HUMANA (P.R.O.T.Á.G.O.R.A.S.: sala de gente nunca aberta)'; }
      else if (ctrl.length && Math.random() < ALX_P_CTRL * (ctrl.filter(s => !s.bancada).length + (ctrl.some(s => s.bancada) ? 1 : 0))) { const _cb = ctrl.filter(s => !s.bancada), _bb = ctrl.filter(s => s.bancada); S = (_bb.length && Math.random() < 1 / (_cb.length + 1)) || !_cb.length ? pk(_bb) : pk(_cb); motivo = 'CONTROLE (sorteio)'; }   // [CUN-R1] a bancada (2 salas) vale UMA vaga
      else if (!resto.length) { S = pk(prontas); motivo = 'SORTEIO'; }
      else {   // Thompson: degraus por era ~ Poisson(λ), λ ~ Gamma(0,5 + degraus, 1 + eras) — a curiosidade pode FICAR onde está aprendendo
        // [v1.2 Fase 3] a sala nunca vista entra NO MESMO sorteio, com o prior (0,5 degrau por era, variância grande = otimismo diante do
        // desconhecido) — antes ela vinha SEMPRE primeiro: com 14 salas novas, ~56 mil ticks de NOVIDADE antes de a curiosidade escolher.
        const A = resto.map(s => { const L = LP[s.id] || { deg: 0, eras: 0 }, th = this._progressoThemis(s.id); return { s, lam: _gama(0.5 + L.deg + th) / (1 + L.eras), media: (0.5 + L.deg + th) / (1 + L.eras) }; }).sort((a, b) => b.lam - a.lam);   // [v1.3 TH-R1] + bônus do Themis
        S = A[0].s; motivo = novas.includes(S) ? 'CURIOSIDADE (nunca vista)' : 'CURIOSIDADE'; top = A.slice(0, 3).map(a => a.s.id + ' ' + a.media.toFixed(2));
      }
    }
    { const L = LP[S.id] || (LP[S.id] = { rec: null, deg: 0, eras: 0 }); L.deg *= 0.7; L.eras = 0.7 * L.eras + 1; }   // memória que esquece 30% por era
    this._reservada = String(motivo).indexOf('RESERVADA') === 0;   // [R9] o R.A.M.A.N.U.J.A.N. e a indução leem isto
    const fica = S.id === this._sala;
    this._sala = S.id; this._eraInicio = t; this._uDeg = t; E[S.id] = (E[S.id] | 0) + 1; this._cache.clear();
    this._m.escolhas.push({ quando: _dataLocal(), tick: t, sala: S.id, motivo, top, fim: cur ? fim : 'início' }); if (this._m.escolhas.length > 30) this._m.escolhas.splice(0, this._m.escolhas.length - 30);
    this._evento('ERA', '🏛 ' + (fica ? 'a sala continua: ' : 'a sala aberta agora é ') + S.nome + ' — escolha: ' + motivo + (top ? ' [' + top.join(' · ') + ' recordes/era]' : '') + (cur ? ' (' + fim + ')' : '') + ' — oA = ' + S.A + ' · oB = ' + S.B + ' · oV = ' + S.V + ' (ninguém diz a lei)');
  }
  /** [v1.1 B3] o Hardy julgou uma lei de sala: recorde novo (z nos guardados; Ramsey: K3 + 10·K4 + 100·K5) = 1 degrau de progresso. O(1). */
    // ════════ [R35] Fase 1, item 1 — a RÉGUA GRADUADA ════════
  // Os quantis 10/30/50/70/90% de oA e de oB nas linhas VISTAS da sala aberta. A criatura (gerador do hub, R34 H23) escolhe o termo, a relação e
  // a marca: a régua dá a ESCALA (o tamanho dos números da sala), nunca o corte nem a direção. O placebo recebe as mesmas réguas: se ele
  // "aprender", a régua está vazando a resposta (H-LINGUA-PLACEBO). Ablação: window.reguaOff = true.
  _quantis(S) {
    const C = this._qc instanceof Map ? this._qc : (this._qc = new Map());   // [CONF-R1] uma régua por sala (várias abertas ao mesmo tempo); teto 24
    if (C.has(S.sig)) return C.get(S.sig);
    const V = (S.dados && S.dados.vistos) || []; if (V.length < 20) return null;
    const q = j => { const o = V.map(r => r[j]).filter(Number.isFinite).sort((a, b) => a - b); return o.length ? [0.1, 0.3, 0.5, 0.7, 0.9].map(p => Math.round(o[Math.min(o.length - 1, Math.floor(p * o.length))])) : null; };
    const Q = { var_obs_a: q(0), var_obs_b: q(1) }; if (C.size >= 24) C.delete(C.keys().next().value); C.set(S.sig, Q); return Q;
  }
  regua(ent) {
    if (typeof window !== 'undefined' && window.reguaOff === true) return null;
    const S = ent ? this.salaDe(ent) : this.salaAtual(); if (!S || S.modo === 'ramsey') return null;   // [CONF-R1] com a criatura: a sala dela
    const Q = this._quantis(S); if (!Q) return null;
    const termos = ['var_obs_a', 'var_obs_b'].filter(t => Q[t] && Q[t].length); if (!termos.length) return null;
    const pk = a => a[Math.floor(Math.random() * a.length)], t = pk(termos), lei = ['var_obs_v', 'rel_eq', 'paren_l', t, pk(['rel_lt', 'rel_gt']), ..._numKeys(pk(Q[t])), 'paren_r'];
    const R = this._regua || (this._regua = { set: new Set(), propostas: 0 }); R.propostas++; R.set.add(lei.join('|')); if (R.set.size > 4000) R.set.delete(R.set.values().next().value);
    return lei;
  }
  // ════════ [R35] Fase 5 — a internet como laboratório ════════
  // PONTE com a P.O.L.I.S.: dois sentidos da internet real para as criaturas (env_rede_fila = mediana, entre as regiões medidas nos últimos 15 min,
  // da fila de agora ÷ fila típica da região; env_rede_casa = a última mínima até a região da casa, ms). Cache de 5 s: O(1) por chamada.
  senseRede() {
    const agora = Date.now(); if (this._sr && agora - this._sr.t < 5000) return this._sr.v;
    const F = this._filaUlt || {}, q = []; for (const k in F) if (agora - F[k][0] < 15 * 60000 && Number.isFinite(F[k][1])) q.push(F[k][1]);
    q.sort((a, b) => a - b); const fila = q.length ? +q[q.length >> 1].toFixed(3) : 0;
    let casa = 0; const hc = this._regCasa, L = this._m.luz || []; if (hc) for (let i = L.length - 1; i >= 0; i--) if (L[i][0] === hc) { casa = L[i][1]; break; }
    const v = { env_rede_fila: fila, env_rede_casa: casa, 'Ω_rede_fila': fila, 'Ω_rede_casa': casa };
    this._sr = { t: agora, v }; return v;
  }
  // PREVISÃO DE FILA julgada pelo mundo: a cada medida de uma região, (1) a aposta anterior para ela é julgada por esta medida e (2) a dona da melhor
  // lei da sala do trânsito aposta se a PRÓXIMA medida desta região passa da fila típica. O preguiçoso aposta na classe mais comum da região.
  // Ninguém planta a resposta. Ablação: window.alexandriaApostaOff = true.
  _apostaFila(r) {
    const S = this._m.luz.filter(s => s[0] === r && Number.isFinite(s[3])); if (S.length < 4) return;
    let piso = Infinity; for (const s of S) if (s[1] < piso) piso = s[1];
    const filas = S.map(s => s[3] - piso), ant = filas.slice(0, -1), o = ant.slice().sort((a, b) => a - b), tip = o[o.length >> 1], ag = filas[filas.length - 1], acima = ag > tip;
    (this._filaUlt || (this._filaUlt = {}))[r] = [Date.now(), tip > 0 ? ag / tip : (ag > 0 ? 2 : 1)];
    if (typeof window !== 'undefined' && window.alexandriaApostaOff === true) return;
    const A = this._m.apostas || (this._m.apostas = { lei: [0, 0], preg: [0, 0], semLei: 0, abertas: {}, dona: null });
    const P = A.abertas[r];
    if (P) { if (P.lei !== null) { A.lei[1]++; if (P.lei === acima) A.lei[0]++; } A.preg[1]++; if (P.preg === acima) A.preg[0]++; delete A.abertas[r]; }
    let up = 0; for (const x of ant) if (x > tip) up++;
    const idx = ALX_REGIOES.findIndex(q => q[0] === r), L = this._leiTransito(); let pl = null;
    if (L && idx >= 0 && typeof window !== 'undefined' && window.ramanujan && typeof window.ramanujan.preverSala === 'function') { const v = window.ramanujan.preverSala(L.keys, new Date().getHours(), idx); if (v === true || v === false) pl = v; }
    if (pl === null) A.semLei++; else A.dona = L.autor;
    A.abertas[r] = { lei: pl, preg: up * 2 > ant.length, t: Date.now() };
  }
  _leiTransito() {
    const agora = Date.now(); if (this._lt && agora - this._lt.t < 60000) return this._lt.v;
    const R = typeof window !== 'undefined' ? window.ramanujan : null, J = R && R._m && R._m.juizos; let best = null, bz = -Infinity;
    if (J) for (const x of Object.values(J)) {
      if (!x || x.tipo !== 'SALA' || x.sala !== 'transito' || x.placebo || !Array.isArray(x.keys) || (x.status !== 'APRENDENDO' && x.status !== 'SALA_COMPROVADA')) continue;
      const z = x.acerto && x.acerto.H ? x.acerto.H.z : null; if (Number.isFinite(z) && z > bz) { bz = z; best = x; }
    }
    const v = best ? { keys: best.keys, autor: best.autor } : null; this._lt = { t: agora, v }; return v;
  }
  // O MAPA DE ROTAS: mudanças por hora do dia e regiões que mudam juntas (≤ 10 min) — com semanas de dados: manutenção em horário fixo? cabo comum?
  _mapaRotas() {
    const E = (this._m.rotas || []).filter(e => e.r !== 'CASA' && e.r !== 'MUNDO'), porHora = new Array(24).fill(0), juntas = {};
    for (const e of E) { let h = Number.isFinite(e.h) ? e.h : null; if (h === null) { const m = String(e.quando || '').match(/ (\d\d):/); if (m) h = +m[1]; } if (h !== null && h >= 0 && h < 24) porHora[h]++; }
    for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) {
      if (!E[i].ts || !E[j].ts || E[i].r === E[j].r || Math.abs(E[i].ts - E[j].ts) > 10 * 60000) continue;
      const k = [E[i].r, E[j].r].sort().join(' + '); juntas[k] = (juntas[k] | 0) + 1;
    }
    return { eventos: E.length, porHora, juntas: Object.entries(juntas).sort((a, b) => b[1] - a[1]).slice(0, 5) };
  }
  notaJuizo(r) {
    try { if (typeof window !== 'undefined' && window.protagoras && typeof window.protagoras.notaJuizo === 'function') window.protagoras.notaJuizo(r); } catch (_) {}   // [v1.4] o placar das salas humanas
    try { if (typeof window !== 'undefined' && window.confluencia && typeof window.confluencia.notaJuizo === 'function') window.confluencia.notaJuizo(r); } catch (_) {}   // [CONF-R1] funil por meta (família × sala)
    try { if (typeof window !== 'undefined' && window.cunha && typeof window.cunha.notaJuizo === 'function') window.cunha.notaJuizo(r); } catch (_) {}   // [CUN-R1] a melhor lei da bancada (escondida e placebo)
    if (r && Array.isArray(r.keys) && this._regua && this._regua.set.has(r.keys.join('|'))) { const J = this._m.reguaJ || (this._m.reguaJ = {}), k = (r.placebo ? 'placebo:' : '') + (r.status || '?'); J[k] = (J[k] | 0) + 1; }   // [R35] o que a régua rendeu
    if (!r || r.placebo) return;
    if (r.formou && r.sala && this._salas.has(r.sala)) { const Lf = this._m.lp[r.sala] || (this._m.lp[r.sala] = { rec: null, deg: 0, eras: 0 }); Lf.deg += 1; if (r.sala === this._sala) this._uDeg = this._tick; }   // [LAUREA-R1] formar a sala é um degrau para a curiosidade
    const id = r.tipo === 'RAMSEY' ? 'ramsey' : r.sala; if (!id || !this._salas.has(id)) return;
    const v = r.tipo === 'RAMSEY' ? (r.ramsey ? (r.ramsey[3] | 0) + 10 * (r.ramsey[4] | 0) + 100 * (r.ramsey[5] | 0) : null) : (r.acerto && r.acerto.H ? r.acerto.H.z : null);
    if (!Number.isFinite(v)) return;
    const L = this._m.lp[id] || (this._m.lp[id] = { rec: null, deg: 0, eras: 0 });
    // o 1º recorde parte do acaso (z = 0; Ramsey: 0) — lei pior que o acaso nunca é degrau
    if (v > (L.rec === null ? 0 : L.rec) + (r.tipo === 'RAMSEY' ? 0 : 0.05)) { L.deg += 1; L.rec = +v.toFixed(2); if (id === this._sala) this._uDeg = this._tick; this._statsCache = null; }
  }

  // ════════ REDE (educada: 1 toque a cada 30 s, só com a aba visível) ════════
  async _get(url, { semCors = false } = {}) {
    const ctrl = new AbortController(), tid = setTimeout(() => ctrl.abort(), ALX_TIMEOUT_MS);
    try {
      const r = await fetch(url, { method: 'GET', mode: semCors ? 'no-cors' : 'cors', credentials: 'omit', cache: 'no-store', redirect: 'follow', signal: ctrl.signal });
      if (semCors) return true;
      if (r.status === 429) throw Object.assign(new Error('429 (pediu para esperar)'), { espera: true });
      if (!r.ok) throw new Error('http ' + r.status);
      return await r.json();
    } finally { clearTimeout(tid); }
  }
  // fonte sem porta aberta (CORS) passa pelo gateway do operador — só as rotas da lista fixa do gateway
  async _getFonte(url, rota) { try { return await this._get(url); } catch (e) { const gw = this._gateway(); if (gw && rota && !(e && e.espera)) return await this._get(gw + rota); throw e; } }
  // [R36 2026-11-12] COBRANÇA da Polymarket pelo id. A gamma-api fecha a porta (CORS) ao navegador e o gateway do museu só tem as
  // LISTAS (/poly/abertos, /poly/fechados), não o mercado avulso → "45 pedidas, 0 responderam, 43 falharam (pm: aborted)" e 47 fotos
  // vencidas sem resultado: o consultor (B10) nunca teve mercado para calibrar. Agora o pedido por id cai no parazeta-gateway do
  // operador (lista fixa: /polymarket/markets/<id numérico>, só GET). Depois da 1ª falha direta na sessão vai direto ao gateway
  // (cada tentativa direta custava os 20 s do timeout). Endereço: localStorage 'PZ_POLY_WORKER' (o mesmo das Parazetas) ou o padrão.
  async _getPmPorId(id) {
    let gw = 'https://parazeta-gateway.caio-marciahelena.workers.dev';
    try { gw = localStorage.getItem('PZ_POLY_WORKER') || gw; } catch (_) {}
    gw = gw.replace(/\/+$/, '');
    if (!this._pmDiretoFechado) {
      try { return await this._get('https://gamma-api.polymarket.com/markets/' + id); }
      catch (e) { if (e && e.espera) throw e; this._pmDiretoFechado = true; }
    }
    if (!/^\d{1,12}$/.test(decodeURIComponent(id))) throw new Error('id fora do formato do gateway');
    return await this._get(gw + '/polymarket/markets/' + id);
  }
  _fonte(id, ok, e) { this._m.fontes[id] = ok ? { ok: _dataLocal() } : { erro: String((e && e.message) || e || '?').slice(0, 60), quando: _dataLocal() }; }
  _tarefas(agora) {
    // [R27] fresca exige também o dado bruto (pulso/atencao/mercados/bitcoin) — o IndexedDB do Android pode sumir e deixar só a data
    const R = this._raw, V = this._revisto || (this._revisto = {});
    const semDado = k => this._restaurado && (k in R) && !R[k] && !V[k] && (V[k] = true);
    const C = this._m.colheu, fresca = (k, ms) => C[k] && agora - C[k] < ms && !semDado(k), gw = this._gateway();
    const T = [];
    if (!fresca('pulso', ALX_DIA)) T.push(['pulso', () => this._passoPulso()]);
    if (!fresca('mercados', 6 * ALX_H)) T.push(['mercados', () => this._passoMercados()]);
    if (!fresca('bitcoin', 6 * ALX_H)) T.push(['bitcoin', () => this._passoBitcoin()]);
    if (this._luzSessao < ALX_LUZ_SESSAO) T.push(['luz', () => this._passoLuz()]);
    if (!fresca('atencao', 7 * ALX_DIA)) T.push(['atencao', () => this._passoAtencao()]);
    if (gw && !fresca('radar', ALX_DIA)) T.push(['radar', () => this._passoRadar()]);
    if (gw && !fresca('nomeado', 6 * ALX_H) && !(typeof window !== 'undefined' && window.alxNomeadoOff === true)) T.push(['nomeado', () => this._passoNomeado()]);   // [NOMEADO-R1]
    return T;
  }
  _rede(agora) {
    if (this._ocupado || agora - this._t0 < ALX_FOLGA_MS || agora - this._ult < ALX_CICLO_MS || typeof fetch !== 'function') return;
    if (typeof document !== 'undefined' && document.hidden) return;
    const T = this._tarefas(agora); if (!T.length) return;
    // [1.0.1] coleta em andamento primeiro (termina o que começou); depois, a tocada há mais tempo
    T.sort((a, b) => ((this._col[b[0]] ? 1 : 0) - (this._col[a[0]] ? 1 : 0)) || ((this._m.toque[a[0]] || 0) - (this._m.toque[b[0]] || 0)));
    const [id, fn] = T[0];
    this._ult = agora; this._ocupado = true; this._m.toque[id] = agora;
    Promise.resolve().then(fn).catch(e => this._fonte(id, false, e)).finally(() => { this._ocupado = false; this._statsCache = null; });
  }
  // PULSO: visualizações por hora de 10 línguas (14 dias) + tráfego HTTP por país (Radar, se houver gateway)
  async _passoPulso() {
    const C = this._col.pulso || (this._col.pulso = { i: 0, fim: Math.floor(Date.now() / ALX_H) * ALX_H - ALX_DIA, wiki: {}, radar: {} });
    const gw = this._gateway(), nW = ALX_LINGUAS.length, nR = gw ? ALX_PAISES.length : 0;
    if (C.i < nW) {
      const L = ALX_LINGUAS[C.i++];
      try {
        const j = await this._get('https://wikimedia.org/api/rest_v1/metrics/pageviews/aggregate/' + L.c + '.wikipedia/all-access/user/hourly/' + _ymdh(C.fim - 14 * ALX_DIA) + '/' + _ymdh(C.fim));
        C.wiki[L.c] = (j.items || []).map(x => [Date.UTC(+x.timestamp.slice(0, 4), +x.timestamp.slice(4, 6) - 1, +x.timestamp.slice(6, 8), +x.timestamp.slice(8, 10)), +x.views]);
        this._fonte('wikimedia', true);
      } catch (e) { this._fonte('wikimedia', false, e); }
    } else if (C.i < nW + nR) {
      const P = ALX_PAISES[C.i++ - nW];
      try { const j = await this._get(gw + '/radar/http?loc=' + P); const s = j && j.result && (j.result.serie_0 || j.result.main); if (s && Array.isArray(s.timestamps)) C.radar[P] = s.timestamps.map((t, k) => [Date.parse(t), +s.values[k]]); this._fonte('radar', true); } catch (e) { this._fonte('radar', false, e); }
    }
    if (C.i < nW + nR && Object.keys(C.wiki).length + Object.keys(C.radar).length >= 2) { this._raw.pulso = { t: Date.now(), wiki: C.wiki, radar: C.radar }; this._montarPulso(); }   // [1.0.1] a sala cresce a cada série
    if (C.i >= nW + nR) {
      this._col.pulso = null;
      const n = Object.keys(C.wiki).length + Object.keys(C.radar).length;
      this._m.colheu.pulso = n >= 3 ? Date.now() : Date.now() - 23 * ALX_H;   // quase nada veio: tenta de novo em 1 h
      if (n >= 3) { this._raw.pulso = { t: Date.now(), wiki: C.wiki, radar: C.radar }; _idb.put('pulso', this._raw.pulso); this._montarPulso(); }
    }
  }
  _montarPulso() {
    const raw = this._raw.pulso; if (!raw) return;
    const series = [];
    ALX_LINGUAS.forEach((L, k) => { const s = raw.wiki && raw.wiki[L.c]; if (s && s.length > 48) series.push({ k, s }); });
    ALX_PAISES.forEach((P, k) => { const s = raw.radar && raw.radar[P]; if (s && s.length > 48) series.push({ k: 10 + k, s }); });
    const L1 = [], L2 = [], picos = {}, perfil = {}, quedas = [];   // [R8]
    for (const { k, s } of series) {
      const dia = new Map(), hora = new Array(24).fill(0), hn = new Array(24).fill(0);
      for (const [t, v] of s) { const d = Math.floor(t / ALX_DIA), x = dia.get(d) || [0, 0]; x[0] += v; x[1]++; dia.set(d, x); const h = new Date(t).getUTCHours(); hora[h] += v; hn[h]++; }
      for (const [t, v] of s) { const d = Math.floor(t / ALX_DIA), x = dia.get(d); L1.push({ a: new Date(t).getUTCHours(), b: k, v: v > x[0] / x[1], g: d }); }
      const mh = hora.map((x, h) => hn[h] ? x / hn[h] : 1);
      let ph = 0; for (let h = 1; h < 24; h++) if (mh[h] > mh[ph]) ph = h; picos[k < 10 ? ALX_LINGUAS[k].c : ALX_PAISES[k - 10]] = ph;
      const z = s.map(([t, v]) => [t, v / mh[new Date(t).getUTCHours()] - 1]);
      { // [R8] perfil de atividade em decis (0–9) por hora UTC, para a sala "o pulso no trânsito"
        const nome = k < 10 ? ALX_LINGUAS[k].c : ALX_PAISES[k - 10], ord = mh.map((x, h) => h).sort((p, q) => mh[p] - mh[q]), dec = new Array(24).fill(0);
        ord.forEach((h, rank) => { dec[h] = Math.min(9, Math.floor(rank * 10 / 24)); }); perfil[nome] = dec;
        // [R8] H-APAGÃO: hora em que o tráfego de um PAÍS (Radar) cai muito abaixo do normal daquela hora (≥ 35% e ≥ 4 desvios robustos)
        if (k >= 10 && z.length >= 72) { const ab = z.map(x => Math.abs(x[1])).sort((p, q) => p - q), mad = ab[ab.length >> 1] * 1.4826, lim = -Math.max(0.35, 4 * mad);
          for (const [t, r] of z) if (r < lim) quedas.push({ pais: nome, t, queda: Math.round(-100 * r) }); }
      }
      for (let i = 0; i + 1 < z.length; i++) if (z[i + 1][0] - z[i][0] === ALX_H) L2.push({ a: Math.round(10 * z[i][1]), b: new Date(z[i][0]).getUTCHours(), v: z[i + 1][1] > z[i][1], g: Math.floor(z[i][0] / ALX_DIA), t: z[i][1] < 0 });   // [v1.4] t = regressão à média (Galton)
    }
    this._pulsoPerfil = perfil;
    { // [R8] cada queda × mudança de rota "mais longa" para uma região do mesmo país, até 2 h antes ou depois (as duas fontes não se conhecem)
      const R = this._m.rotas || []; quedas.sort((a, b) => b.t - a.t);
      for (const q of quedas) q.rota = R.some(e => e.ts && ALX_REG_PULSO[e.r] === q.pais && /longa/.test(e.tipo || '') && Math.abs(e.ts - q.t) <= 2 * ALX_H);
      this._extra.pulso = { series: series.length, horaDoPicoUTC: picos, quedas: quedas.slice(0, 12).map(q => ({ pais: q.pais, quando: new Date(q.t).toISOString().slice(0, 13) + 'h UTC', queda: q.queda, rota: q.rota })), nQuedas: quedas.length }; }
    try { this._montarPulsoFila(); } catch (_) {}
    if (L1.length) this._montar('pulso', L1); if (L2.length) this._montar('prever', L2);
  }
  // ATENÇÃO: os 15 mais vistos de pt e en num dia (há 12 dias) e a curva de cada um, de 3 dias antes a 10 depois
  async _passoAtencao() {
    const C = this._col.atencao || (this._col.atencao = { fase: 0, P: Math.floor((Date.now() - 12 * ALX_DIA) / ALX_DIA) * ALX_DIA, arts: [], i: 0, rows: [], top: {} });
    const proj = ['pt.wikipedia', 'en.wikipedia'], d = new Date(C.P), pp = n => String(n).padStart(2, '0');
    if (C.fase < 2) {
      const p = proj[C.fase++];
      try {
        const j = await this._get('https://wikimedia.org/api/rest_v1/metrics/pageviews/top/' + p + '/all-access/' + d.getUTCFullYear() + '/' + pp(d.getUTCMonth() + 1) + '/' + pp(d.getUTCDate()));
        const arts = ((j.items && j.items[0] && j.items[0].articles) || []).filter(a => a && a.article && !a.article.includes(':') && a.article !== 'Main_Page' && a.article !== '-').slice(0, 15);
        C.top[p] = arts.map(a => ({ t: a.article, v: a.views })); arts.forEach((a, r) => C.arts.push({ p, t: a.article, r: r + 1 }));
                this._fonte('wikimedia', true);
      } catch (e) { this._fonte('wikimedia', false, e);
        // [R23] a Wikimedia devolve 404 quando o dia pedido ainda não está nos dados (houve buracos de dias inteiros em 2026). Antes, a fase andava mesmo
        // assim: dois 404 = lista vazia = sala perdida por um dia inteiro. Agora: 404 → recomeça um dia mais cedo (até 6 dias).
        if (/http 404/.test(String(e && e.message)) && (C.volta | 0) < 6) { C.volta = (C.volta | 0) + 1; C.P -= ALX_DIA; C.fase = 0; C.arts = []; C.top = {}; } }
      return;
    }
    if (C.i < C.arts.length) {
      const A = C.arts[C.i++];
      try {
        const j = await this._get('https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/' + A.p + '/all-access/user/' + encodeURIComponent(A.t) + '/daily/' + _ymd(C.P - 3 * ALX_DIA) + '/' + _ymd(C.P + 10 * ALX_DIA));
        const it = j.items || [], pico = it.find(x => String(x.timestamp).slice(0, 8) === _ymd(C.P));
        if (pico && pico.views > 0) for (const x of it) { const ts = String(x.timestamp), tt = Date.UTC(+ts.slice(0, 4), +ts.slice(4, 6) - 1, +ts.slice(6, 8)); C.rows.push({ a: Math.round((tt - C.P) / ALX_DIA), b: A.r, v: x.views >= 0.5 * pico.views, g: A.p.slice(0, 2) + ':' + A.t }); }
      } catch (e) { this._fonte('wikimedia', false, e); }
    }
    if (C.i >= C.arts.length) {
      this._col.atencao = null; this._m.colheu.atencao = C.rows.length ? Date.now() : Date.now() - 6 * ALX_DIA;
      if (C.rows.length) { this._raw.atencao = { t: Date.now(), dia: _ymd(C.P), rows: C.rows, top: C.top }; _idb.put('atencao', this._raw.atencao); this._montarAtencao(); }
    }
  }
  _montarAtencao() { const A = this._raw.atencao; if (!A) return; this._extra.atencao = { dia: A.dia, top: A.top }; this._montar('atencao', A.rows); }
  // MERCADOS: foto das probabilidades agora; resolução depois (o futuro é a régua). Manifold, Kalshi, Polymarket.
  async _passoMercados() {
    const C = this._col.mercados || (this._col.mercados = { i: 0 });
    const M = this._raw.mercados || (this._raw.mercados = { snaps: {}, res: {} }), agora = Date.now();
    const resol = (k, r, t) => { M.res[k] = [r, Number.isFinite(t) && t > 0 ? t : agora]; };
    const mf = j => { for (const m of (Array.isArray(j) ? j : [])) { if (!m || m.outcomeType !== 'BINARY') continue; const k = 'mf:' + m.id;
      if (m.isResolved) { if (m.resolution === 'YES' || m.resolution === 'NO') resol(k, m.resolution === 'YES' ? 1 : 0, m.resolutionTime); }
      else if (Number.isFinite(m.probability) && (m.closeTime || 0) > agora && !M.snaps[k] && (Number.isFinite(m.uniqueBettorCount) ? m.uniqueBettorCount : (m.volume > 0 ? 5 : 0)) >= 5) M.snaps[k] = [m.probability, agora, m.closeTime || 0, String(m.question || '').slice(0, 80)]; } };   // [v1.1 B10] + título · [v1.1.1] só com ≥ 5 apostadores (recém-criado em 50% não é preço)
    const F = [
      ['manifold', 'https://api.manifold.markets/v0/markets?limit=1000', '/manifold/abertos', mf],
      ['manifold', 'https://api.manifold.markets/v0/search-markets?term=&filter=resolved&sort=resolve-date&contractType=BINARY&limit=1000', '/manifold/resolvidos', mf],
      ['kalshi', 'https://api.elections.kalshi.com/trade-api/v2/markets?status=open&limit=1000', '/kalshi/abertos', j => { const L = ((j && j.markets) || []).slice().sort((a, b) => (b.volume_24h || 0) - (a.volume_24h || 0));
        for (const m of L.slice(0, 400)) { const k = 'ks:' + m.ticker; if (M.snaps[k]) continue; const yb = m.yes_bid, ya = m.yes_ask, p = (yb > 0 && ya > 0 && ya < 100) ? (yb + ya) / 200 : (m.last_price > 0 ? m.last_price / 100 : null); if (p !== null) M.snaps[k] = [p, agora, Date.parse(m.close_time) || 0, String(m.title || '').slice(0, 80)]; } }],
      ['kalshi', 'https://api.elections.kalshi.com/trade-api/v2/markets?status=settled&limit=1000', '/kalshi/liquidados', j => { for (const m of (j && j.markets) || []) if (m.result === 'yes' || m.result === 'no') resol('ks:' + m.ticker, m.result === 'yes' ? 1 : 0, Date.parse(m.settlement_ts || m.close_time)); }],
      ['polymarket', 'https://gamma-api.polymarket.com/markets?closed=false&active=true&limit=300&order=volume24hr&ascending=false', '/poly/abertos', j => { for (const m of (Array.isArray(j) ? j : [])) { const p = _pmSim(m), k = 'pm:' + m.id; if (p !== null && !M.snaps[k]) M.snaps[k] = [p, agora, Date.parse(m.endDate) || 0, String(m.question || '').slice(0, 80)]; } }],
      ['polymarket', 'https://gamma-api.polymarket.com/markets?closed=true&limit=500&order=endDate&ascending=false', '/poly/fechados', j => { for (const m of (Array.isArray(j) ? j : [])) { const p = _pmSim(m); if (p !== null && (p > 0.99 || p < 0.01)) resol('pm:' + m.id, p > 0.5 ? 1 : 0, Date.parse(m.closedTime || m.endDate)); } }],
    ];
    const f = F[C.i++];
    try { const j = await this._getFonte(f[1], f[2]); f[3](j); this._fonte(f[0], true); } catch (e) { this._fonte(f[0], false, e); }
    // [R23] a sala aprende comparando a foto com o RESULTADO. Fotografávamos por volume, e o volume mora nas apostas de 2027–2028 (211 fotos, 0 resolvidas).
    // Foto nova só fica se o mercado fecha em ≤ 30 dias; a que fecha depois sai e volta a ser tirada quando chegar perto. As antigas (já guardadas) ficam.
    for (const [k, sn] of Object.entries(M.snaps)) if (sn[1] === agora && !M.res[k] && (!(sn[2] > 0) || sn[2] > agora + ALX_MERC_HORIZ)) delete M.snaps[k];
        if (C.i >= F.length) {
      // [R8 2026-11-09] COBRAR O RESULTADO. A foto só vira nota quando o mercado aparece nas listas de "resolvidos" (as 500–1000 mais recentes de
      // cada casa): quem resolve fora dessa janela nunca era casado — "42 fotos, 0 já resolvidas". Agora, até 6 fotos vencidas há ≥ 1 h são
      // perguntadas pelo próprio id, as mais antigas primeiro. Só leitura pública; falha de porta (CORS) é contada, não insiste.
      { const venc = Object.entries(M.snaps).filter(([k, s]) => !M.res[k] && s[2] > 0 && s[2] < agora - ALX_H).sort((a, b) => a[1][2] - b[1][2]), Cb = this._m.cobranca || (this._m.cobranca = { pedidas: 0, responderam: 0, falhas: 0, ultimoErro: null });
        for (const [k] of venc.slice(0, 6)) { const id = encodeURIComponent(k.slice(3)), antes = !!M.res[k]; Cb.pedidas++;
          try {
            if (k.startsWith('mf:')) mf([await this._get('https://api.manifold.markets/v0/market/' + id)]);
            else if (k.startsWith('pm:')) { const m = await this._getPmPorId(id), p = _pmSim(m); if (m && m.closed && p !== null && (p > 0.99 || p < 0.01)) resol(k, p > 0.5 ? 1 : 0, Date.parse(m.closedTime || m.endDate)); }
            else if (k.startsWith('ks:')) { const j = await this._get('https://api.elections.kalshi.com/trade-api/v2/markets/' + id), m = j && j.market; if (m && (m.result === 'yes' || m.result === 'no')) resol(k, m.result === 'yes' ? 1 : 0, Date.parse(m.settlement_ts || m.close_time)); }
            if (!antes && M.res[k]) Cb.responderam++;
          } catch (e) { Cb.falhas++; Cb.ultimoErro = k.slice(0, 2) + ': ' + String(e && e.message || e).slice(0, 60); } } }
      this._col.mercados = null; this._m.colheu.mercados = Date.now();
      // poda: foto de mercado que fechou há > 60 dias sem resolução sai; tetos de 8000
      for (const [k, s] of Object.entries(M.snaps)) if (!M.res[k] && s[2] && s[2] < agora - 60 * ALX_DIA) delete M.snaps[k];
      const ks = Object.keys(M.snaps); if (ks.length > 8000) { ks.sort((a, b) => M.snaps[a][1] - M.snaps[b][1]); for (const k of ks.slice(0, ks.length - 8000)) delete M.snaps[k]; }
      const rs = Object.keys(M.res); if (rs.length > 8000) for (const k of rs) if (!M.snaps[k]) delete M.res[k];
      _idb.put('mercados', M); this._montarMercados();
    }
  }
  _montarMercados() {
    const M = this._raw.mercados; if (!M) return;
    for (const [k, s] of Object.entries(M.snaps)) if (k.startsWith('mf:') && s[0] === 0.5 && !s[3] && !M.res[k]) delete M.snaps[k];   // [v1.1.1] fotos da v1.1.0 de mercado recém-criado (50% exato, sem aposta)
    const rows = [], cal = {};
    for (const [k, s] of Object.entries(M.snaps)) {
      const r = M.res[k]; if (!r || r[1] - s[1] < ALX_H) continue;   // a foto tem de ser de ANTES da resolução
      const src = k.slice(0, 2), p = Math.round(100 * s[0]);
      rows.push({ a: p, b: Math.min(99, Math.round((r[1] - s[1]) / ALX_DIA)), v: r[0] === 1, g: src + ':' + Math.floor(s[1] / ALX_DIA), t: p >= 50 });   // [v1.4] t = o preço do mercado
      const C = cal[src] || (cal[src] = { n: 0, brier: 0, faixas: new Array(10).fill(0).map(() => [0, 0]) }); C.n++; C.brier += (s[0] - r[0]) ** 2; const fx = C.faixas[Math.min(9, Math.floor(p / 10))]; fx[0]++; fx[1] += r[0];
    }
    for (const C of Object.values(cal)) { C.brier = +(C.brier / C.n).toFixed(4); C.faixas = C.faixas.map((x, i) => (i * 10) + '–' + (i * 10 + 10) + '%: ' + (x[0] ? Math.round(100 * x[1] / x[0]) + '% de ' + x[0] : '—')); }
    { const ag = Date.now(); let venc = 0, abertas = 0; for (const [k, s] of Object.entries(M.snaps)) { if (M.res[k]) continue; if (s[2] > 0 && s[2] < ag) venc++; else abertas++; }   // [R8]
      this._extra.mercados = { fotos: Object.keys(M.snaps).length, resolvidas: rows.length, calibracao: cal, vencidasSemResultado: venc, aindaAbertas: abertas }; }
    if (rows.length) this._montar('mercados', rows);
    try { this._cons = this._consultor(); } catch (e) { this._cons = { erro: String(e && e.message || e).slice(0, 80) }; }   // [v1.1 B10]
  }
  // ════════ [v1.1 B10] O CONSULTOR DE EVENTOS: calibração walk-forward (+ a lei delas como testemunha) × o próprio mercado ════════
  _consultor() {
    const M = this._raw.mercados; if (!M) return null;
    const cl = x => Math.min(0.99, Math.max(0.01, x)), lg = x => Math.log(x / (1 - x));
    const R = []; for (const [k, s] of Object.entries(M.snaps)) { const r = M.res[k]; if (r && r[1] - s[1] >= ALX_H && s[0] > 0 && s[0] < 1) R.push({ k, p: s[0], tf: s[1], tr: r[1], fe: s[2] || 0, y: r[0], g: k.slice(0, 2) + ':' + Math.floor(s[1] / ALX_DIA) }); }
    const porR = R.slice().sort((a, b) => a.tr - b.tr), porF = R.slice().sort((a, b) => a.tf - b.tf), B = Array.from({ length: 10 }, () => [0, 0]);
    let j = 0; const calQ = p => { const b = Math.min(9, Math.floor(p * 10)), n = B[b][0]; return cl(n ? (B[b][1] + ALX_CONS_K * p) / (n + ALX_CONS_K) : p); };
    // a lei delas (se houver): a melhor SALA_COMPROVADA da sala de mercados, julgada quando? (só fotos DEPOIS do juízo contam)
    const Rm = typeof window !== 'undefined' ? window.ramanujan : null; let lei = null;
    if (Rm && Rm._m && Rm._m.juizos) for (const J of Object.values(Rm._m.juizos)) if (J.tipo === 'SALA' && J.sala === 'mercados' && J.status === 'SALA_COMPROVADA' && Array.isArray(J.keys) && (!lei || (J.acerto?.H?.z || 0) > (lei.acerto?.H?.z || 0))) lei = J;
    const leiT = lei ? Date.parse(lei.criado || lei.visto) || 0 : 0, leiW = lei ? lg(cl(lei.acerto?.H?.ba || 0.5)) : 0;
    const chamada = (p, dias) => { if (!lei || typeof Rm.preverSala !== 'function') return null; const v = Rm.preverSala(lei.keys, Math.round(100 * p), Math.min(99, Math.max(0, Math.round(dias)))); return v === true ? 1 : v === false ? -1 : null; };
    const A = [], A2 = [];
    for (const x of porF) {
      while (j < porR.length && porR[j].tr < x.tf) { const b = Math.min(9, Math.floor(porR[j].p * 10)); B[b][0]++; B[b][1] += porR[j].y; j++; }
      if (j < ALX_CONS_BASE) continue;   // pouco passado para calibrar
      const p = cl(x.p), q = calQ(x.p), ll = (u, y) => Math.log(y ? u : 1 - u);
      A.push({ g: x.g, d: ll(q, x.y) - ll(p, x.y) });
      if (lei && x.tf > leiT) { const c = chamada(x.p, x.fe ? (x.fe - x.tf) / ALX_DIA : (x.tr - x.tf) / ALX_DIA); if (c !== null) { const q2 = cl(1 / (1 + Math.exp(-(lg(q) + c * leiW)))); A2.push({ g: x.g, d: ll(q2, x.y) - ll(p, x.y) }); } }
    }
    const placar = L => { const n = L.length; if (!n) return { n: 0, media: null, z: null, veredito: 'SEM MERCADOS AINDA' };
      const tot = L.reduce((a, x) => a + x.d, 0), G = new Map(); for (const x of L) { const s = G.get(x.g) || [0, 0]; s[0] += x.d; s[1]++; G.set(x.g, s); }
      let k = 0, s1 = 0, s2 = 0; for (const [, s] of G) { if (n - s[1] < 1) continue; const m = (tot - s[0]) / (n - s[1]); k++; s1 += m; s2 += m * m; }   // jackknife por fonte·dia
      const mj = k ? s1 / k : 0, se = k > 1 ? Math.sqrt(Math.max(1e-12, (k - 1) / k * (s2 - k * mj * mj))) : null, media = tot / n, z = se ? media / se : null;
      return { n, grupos: G.size, media: +media.toFixed(4), z: z === null ? null : +z.toFixed(2), veredito: n < ALX_CONS_MIN ? 'EM PROVA (' + n + ' de ' + ALX_CONS_MIN + ' mercados)' : z !== null && z >= 3 && media > 0 ? 'VENCE O MERCADO' : z !== null && z <= -3 ? 'PERDE PARA O MERCADO' : 'EMPATA (o mercado já está calibrado)' }; };
    const P1 = placar(A), P2 = lei ? placar(A2) : null;
    while (j < porR.length) { const b = Math.min(9, Math.floor(porR[j].p * 10)); B[b][0]++; B[b][1] += porR[j].y; j++; }   // para os ABERTOS: todo o passado
    const fala = P1.veredito === 'VENCE O MERCADO', fala2 = !!(P2 && P2.veredito === 'VENCE O MERCADO'), agora = Date.now(), ab = [];
    for (const [k, s] of Object.entries(M.snaps)) { if (M.res[k] || !(s[2] > agora) || !(s[0] > 0 && s[0] < 1)) continue; const q = calQ(s[0]), c = fala2 ? chamada(s[0], (s[2] - agora) / ALX_DIA) : null, q2 = c === null ? null : cl(1 / (1 + Math.exp(-(lg(q) + c * leiW))));
      ab.push({ fonte: k.slice(0, 2), id: k.slice(3), titulo: s[3] || '(sem título: foto anterior à v1.1)', p: +s[0].toFixed(3), q: fala ? +q.toFixed(3) : null, qLei: q2 === null ? null : +q2.toFixed(3), fecha: new Date(s[2]).toISOString().slice(0, 10), dif: Math.abs((q2 ?? q) - s[0]) }); }
    ab.sort((a, b) => b.dif - a.dif);
    return { quando: _dataLocal(), calibracao: P1, leiDelas: P2 ? Object.assign(P2, { lei: lei.texto, acertoGuardados: lei.acerto?.H?.ba ?? null }) : { veredito: 'sem lei SALA_COMPROVADA na sala de mercados' }, fala: fala || fala2,
      abertos: ab.slice(0, 8).map(({ dif, ...x }) => x), nota: fala || fala2 ? 'o consultor venceu o mercado fora da amostra: q é a opinião dele' : 'EM PROVA: o consultor ainda não venceu o mercado fora da amostra — q fica oculta (só p, o preço do mercado)' };
  }
  /** [v1.1 B10] a ficha do consultor de eventos (último cálculo, refeito quando chegam fotos/resoluções). O(1). */
  consultorEventos() { return this._cons; }
  // BITCOIN: blocos (altura → hora) da mempool.space, do topo para trás, até ~2100
  async _passoBitcoin() {
    const B = this._raw.bitcoin || (this._raw.bitcoin = { blocos: {} }), C = this._col.bitcoin || (this._col.bitcoin = { paginas: 0 });
    const hs = Object.keys(B.blocos).map(Number), buraco = h => { while (B.blocos[h] !== undefined) h--; return h; }, url = C.paginas === 0 || !hs.length ? 'https://mempool.space/api/v1/blocks' : 'https://mempool.space/api/v1/blocks/' + buraco(Math.max(...hs));   // [LAUREA-R1 2027-01-01] do topo para trás até tapar os buracos: antes cada visita trazia só os 15 blocos do topo e os do meio nunca vinham (a prova do futuro precisa deles)
    try { const j = await this._get(url); for (const b of (Array.isArray(j) ? j : [])) if (Number.isFinite(b.height) && Number.isFinite(b.timestamp)) B.blocos[b.height] = b.timestamp; this._fonte('mempool', true); }
    catch (e) { this._fonte('mempool', false, e); this._col.bitcoin = null; this._m.colheu.bitcoin = Date.now() - 5 * ALX_H; return; }
    C.paginas++;
    let ks = Object.keys(B.blocos).map(Number).sort((a, b) => a - b); if (ks.length > 3000) { for (const h of ks.slice(0, ks.length - 3000)) delete B.blocos[h]; ks = ks.slice(-3000); }
    const n = ks.length;
    const _topo = ks.length ? ks[ks.length - 1] : 0, _emDia = ks.length > 0 && _topo - buraco(_topo) >= Math.min(n, 2000);   // [LAUREA-R1] os 2000 mais novos sem buraco
    if (n >= 2100 && _emDia) { this._col.bitcoin = null; this._m.colheu.bitcoin = Date.now(); }
    else if (C.paginas >= (_emDia ? 10 : 20)) { this._col.bitcoin = null; this._m.colheu.bitcoin = Date.now() - 5 * ALX_H; }   // [1.0.1] 10 páginas por vez; volta em 1 h
    if (C.paginas % 5 === 0 || !this._col.bitcoin) { _idb.put('bitcoin', B); this._montarBitcoin(); }
  }
  _montarBitcoin() {
    const B = this._raw.bitcoin; if (!B) return;
    const hs = Object.keys(B.blocos).map(Number).sort((a, b) => a - b), rows = []; let soma = 0, k = 0, curtos = 0, s2 = 0;
    for (let i = 1; i < hs.length; i++) {
      if (hs[i] !== hs[i - 1] + 1) continue;
      const x = (B.blocos[hs[i]] - B.blocos[hs[i - 1]]) / 60; if (!(x > 0)) continue;   // relógio de minerador pode andar para trás: fica fora
      const t = B.blocos[hs[i]] * 1000, g = Math.floor(t / ALX_DIA), hr = new Date(t).getUTCHours(), R = _rngA(hs[i]);
      let u = 0; for (let j = 0; j < 6; j++) u += R(); const falso = Math.max(0.1, 10 + 2 * (u - 3) * 1.41);   // relógio de 10 min com tremor (desvio ~2 min)
      rows.push({ a: Math.round(x * 10) / 10, b: hr, v: true, g }, { a: Math.round(falso * 10) / 10, b: hr, v: false, g });
      soma += x; s2 += x * x; k++; if (x < 10) curtos++;
    }
    const mu = k ? soma / k : 0;
    this._extra.bitcoin = { blocos: hs.length, intervalos: k, mediaMin: +mu.toFixed(2), erroMedia: k > 1 ? +(Math.sqrt(Math.max(0, s2 / k - mu * mu)) / Math.sqrt(k)).toFixed(2) : null, fracMenos10: k ? +(curtos / k).toFixed(3) : null, cv: k > 1 ? +(Math.sqrt(Math.max(0, s2 / k - mu * mu)) / mu).toFixed(3) : null, poissonPreve: { fracMenos10: 0.632, cv: 1 } };
    if (k >= 150) this._montar('bitcoin', rows);
  }
  // LUZ: menor ida e volta até uma região pública da nuvem (3 pedidos seguidos; o 1º paga a conexão). Sem ler resposta (no-cors).
  async _passoLuz() {
    this._luzSessao++;
        // [R23] A SALA TRAVADA: o sorteio escolhia sempre a região MENOS medida. Uma região que nunca responde (as "opt-in" da nuvem — me-south-1, af-south-1,
    // ap-east-1 — não atendem quem não ativou) fica com 0 medidas para sempre, ganha TODO sorteio e estoura os 20 s toda vez. Daí "19 medidas, 19 regiões":
    // 19 responderam uma vez, e a 20ª travou a sala. Agora a falha conta, e a região com 3 falhas seguidas sai do sorteio (volta se um dia responder).
    const F = this._m.luzFalha || (this._m.luzFalha = {}), cont = {}; for (const [r] of this._m.luz) cont[r] = (cont[r] | 0) + 1;
    const vivas = ALX_REGIOES.filter(R => (F[R[0]] | 0) < ALX_LUZ_DESISTE); if (!vivas.length) return;
    const min = Math.min(...vivas.map(R => cont[R[0]] | 0)), cand = vivas.filter(R => (cont[R[0]] | 0) === min), R = cand[Math.floor(Math.random() * cand.length)];
    const ts = [];
    for (let i = 0; i < 3; i++) { const t0 = performance.now(); try { await this._get('https://dynamodb.' + R[0] + '.amazonaws.com/ping', { semCors: true }); ts.push(performance.now() - t0); } catch (e) { if (i === 0) { F[R[0]] = (F[R[0]] | 0) + 1; this._fonte('nuvem', false, e); return; } } }
    if (ts.length) { F[R[0]] = 0; const so = ts.slice().sort((a, b) => a - b), melhor = so[0], med = so[Math.floor(so.length / 2)];
      // [R23] guarda também a MEDIANA das 3 (a mínima é o caminho; o que passa dela é fila = trânsito). E confere se a rota mudou (ver _rotaMudou).
      this._m.luz.push([R[0], Math.round(melhor * 10) / 10, Date.now(), Math.round(med * 10) / 10, ts.length === 3 ? Math.round(ts[0] * 10) / 10 : null]);   // [PORQUE-R1] [4] = 1º pedido (abre a conexão) this._rotaMudou(R[0], melhor); this._apostaFila(R[0]);   /* [R35] */
      this._fonte('nuvem', true); if (this._luzSessao % 5 === 0 || this._m.luz.length < 40) this._montarLuz(); }
  }
  _casa() {
    let tz = null; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (_) {}
    if (tz && ALX_FUSOS[tz]) return { lat: ALX_FUSOS[tz][0], lon: ALX_FUSOS[tz][1], fonte: 'fuso ' + tz };
    const m = {}; for (const [r, x] of this._m.luz) if (!m[r] || x < m[r]) m[r] = x;
    const best = Object.entries(m).sort((a, b) => a[1] - b[1])[0], R = best && ALX_REGIOES.find(q => q[0] === best[0]);
    return R ? { lat: R[1], lon: R[2], fonte: 'região mais rápida (' + R[0] + ')' } : null;
  }
  _montarLuz() {
    const casa = this._casa(); if (!casa) return;
    const reg = new Map(ALX_REGIOES.map((R, i) => [R[0], { i, d: _km(casa.lat, casa.lon, R[1], R[2]), lat: R[1], lon: R[2] }]));
    const S = this._m.luz.filter(s => reg.has(s[0])), rows = [], minimo = {};
    S.forEach((s, i) => {
      const r = reg.get(s[0]); if (!minimo[s[0]] || s[1] < minimo[s[0]]) minimo[s[0]] = s[1];
      rows.push({ a: Math.round(r.d / 100), b: Math.round(s[1]), v: true, g: r.i });
      let j = (_hn('luz' + i) % S.length), tent = 0; while (S[j][0] === s[0] && tent++ < S.length) j = (j + 1) % S.length;
      if (S[j][0] !== s[0]) rows.push({ a: Math.round(r.d / 100), b: Math.round(S[j][1]), v: false, g: r.i });
    });
    // velocidade aparente: 2 × distância ÷ menor ida e volta. Nenhuma pode passar de c (299.792 km/s); na fibra, ~200.000 km/s.
    const vel = Object.entries(minimo).map(([r, ms]) => ({ r, ms, km: Math.round(reg.get(r).d), kmPorS: Math.round(2 * reg.get(r).d / (ms / 1000)) })).sort((a, b) => b.kmPorS - a.kmPorS);
    this._regCasa = vel.length ? vel.reduce((a, b) => (b.ms < a.ms ? b : a)).r : null;   // [R35] a região de menor latência = a casa (régua da sentinela)
    // onde o aparelho PODE estar: células de 3° compatíveis com todas as latências se o sinal anda a ≤ 204.000 km/s (fica neste aparelho)
    let n = 0, sl = 0, so = 0;
    if (vel.length >= 4) for (let la = -60; la <= 72; la += 3) for (let lo = -180; lo < 180; lo += 3) { let ok = true; for (const v of vel) { const R = reg.get(v.r); if (_km(la, lo, R.lat, R.lon) > 102 * v.ms) { ok = false; break; } } if (ok) { n++; sl += la; so += lo; } }
      // [R23] a casa declarada (pelo fuso) cabe nas latências medidas? (o mesmo teste que serviços antifraude fazem: o lugar dito × o lugar que a física permite)
    const casaOk = vel.length >= 4 ? vel.every(v => { const R = reg.get(v.r); return _km(casa.lat, casa.lon, R.lat, R.lon) <= 102 * v.ms; }) : null;
    // [R23] o piso da física por região: a mínima nunca pode ser menor que 2·distância ÷ 204.000 km/s (luz no vidro). Quanto a medida passa do piso = desvio da rota.
    // [R28] última milha: o que TODO pacote paga antes de entrar na rede (a menor sobra sobre o piso entre todas as regiões). Sem descontá-la, a região da casa dá "463×".
    const acesso = Math.max(0, Math.min(...vel.map(v => v.ms - 2 * v.km / 204)));
    const desvio = vel.map(v => { const p = 2 * v.km / 204; return { r: v.r, km: v.km, ms: v.ms, pisoMs: +p.toFixed(1), voltas: +((v.ms - acesso) / Math.max(1, p)).toFixed(1) }; }).sort((a, b) => b.voltas - a.voltas);
    // [R8] H-ONDE-ESTOU: sem usar o fuso, qual ponto do globo deixa "tempo cresce com a distância" mais verdadeiro? (correlação distância × menor
    // ida e volta; grade de 6° e depois 2°). Guarda só o ERRO contra a casa do fuso e a correlação — a posição não sai do aparelho. O(células × regiões).
    let geo = null;
    if (vel.length >= 6) {
      const ms = vel.map(v => v.ms), mm = ms.reduce((p, q) => p + q, 0) / ms.length, sm = Math.sqrt(ms.reduce((p, q) => p + (q - mm) ** 2, 0));
      const corr = (la, lo) => { const d = vel.map(v => { const R = reg.get(v.r); return _km(la, lo, R.lat, R.lon); }), md = d.reduce((p, q) => p + q, 0) / d.length; let sxy = 0, sd = 0; for (let i = 0; i < d.length; i++) { sxy += (d[i] - md) * (ms[i] - mm); sd += (d[i] - md) ** 2; } return sd > 0 && sm > 0 ? sxy / (Math.sqrt(sd) * sm) : -2; };
      let bc = -2, bl = 0, bo = 0;
      for (let la = -60; la <= 72; la += 6) for (let lo = -180; lo < 180; lo += 6) { const c = corr(la, lo); if (c > bc) { bc = c; bl = la; bo = lo; } }
      const l0 = bl, o0 = bo; for (let la = l0 - 6; la <= l0 + 6; la += 2) for (let lo = o0 - 6; lo <= o0 + 6; lo += 2) { if (la < -80 || la > 80) continue; const c = corr(la, lo); if (c > bc) { bc = c; bl = la; bo = lo; } }
      geo = { correlacao: +bc.toFixed(3), erroKm: /^fuso/.test(casa.fonte) ? Math.round(_km(bl, bo, casa.lat, casa.lon)) : null, regioes: vel.length };
    }
    this._extra.luz = { geo, casa: casa.fonte, regioes: vel.length, amostras: S.length, maisRapida: vel[0] || null, acimaDeC: vel.filter(v => v.kmPorS > 299792).map(v => v.r), compativel: n ? { celulas: n, centro: [Math.round(sl / n / 5) * 5, Math.round(so / n / 5) * 5] } : null, tabela: vel.slice(0, 8),
                        casaCabe: casaOk, acessoMs: +acesso.toFixed(1), maisTorta: desvio.slice(0, 3), maisReta: desvio.slice(-3).reverse(), desistidas: Object.entries(this._m.luzFalha || {}).filter(([, k]) => k >= ALX_LUZ_DESISTE).map(([r]) => r), rotas: (this._m.rotas || []).slice(-6) };
    if (vel.length >= 6 && rows.length >= ALX_MIN_LINHAS) this._montar('luz', rows);
    this._luzReg = reg; this._montarTransito(reg);
    try { this._montarPulsoFila(); } catch (_) {}   // [R8]
  }
  // [R23] O TRÂNSITO DA INTERNET (sala nova, do insight do PDF "o que medir a luz pela internet possibilitaria"). A mínima de 3 pings é o caminho; o quanto a
  // MEDIANA passa da menor mínima já vista naquela região é FILA (congestionamento). oA = hora do aparelho (0–23) · oB = região (0–19) · oV = a fila desta
  // medida está acima da fila típica daquela região. Lei esperada se o trânsito existe: "à noite a fila cresce" (oA > 18 …). Grupo = região·dia.
  _montarTransito(reg) {
    const S = this._m.luz.filter(s => reg.has(s[0]) && Number.isFinite(s[3])); if (S.length < ALX_MIN_LINHAS) return;
    const piso = {}, filas = {}; for (const s of S) if (!(piso[s[0]] <= s[1])) piso[s[0]] = s[1];
    for (const s of S) (filas[s[0]] || (filas[s[0]] = [])).push(s[3] - piso[s[0]]);
    const tip = {}; for (const [r, L] of Object.entries(filas)) { const o = L.slice().sort((a, b) => a - b); tip[r] = o[Math.floor(o.length / 2)]; }
    const rows = S.filter(s => filas[s[0]].length >= 3).map(s => ({ a: new Date(s[2]).getHours(), b: reg.get(s[0]).i, v: (s[3] - piso[s[0]]) > tip[s[0]], g: s[0] + ':' + Math.floor(s[2] / ALX_DIA) }));
    const porHora = new Array(24).fill(0).map(() => [0, 0]); for (const r of rows) { porHora[r.a][0]++; porHora[r.a][1] += r.v ? 1 : 0; }
    this._extra.transito = { medidas: rows.length, regioes: Object.keys(filas).length, filaTipicaMs: Object.fromEntries(Object.entries(tip).map(([r, x]) => [r, +x.toFixed(1)]).slice(0, 8)),
                             porHora: porHora.map((x, h) => x[0] ? h + 'h ' + Math.round(100 * x[1] / x[0]) + '%/' + x[0] : null).filter(Boolean) };
    if (rows.length >= ALX_MIN_LINHAS) this._montar('transito', rows);
  }
  // [R8 2026-11-09] O PULSO NO TRÂNSITO (conexão A: pulso → trânsito). Mesma medida de fila da sala do trânsito; oA = decil da atividade humana do
  // país de DESTINO naquela hora UTC (perfil medido pela sala do pulso). Três cortes de UMA variável, julgados nos guardados: (1) a atividade no
  // destino, (2) a hora do aparelho (a sala do trânsito), (3) PLACEBO = a atividade de OUTRO país (região → país trocado). Ablação = o placebo, que
  // roda sempre. H-PULSO-FILA: (1) vence (2) por ≥ 3 pontos e (3) por ≥ 5, com ≥ 60 guardadas. O(n log n) por montagem.
  _montarPulsoFila() {
    const reg = this._luzReg, P = this._pulsoPerfil; if (!reg || !P) return;
    const S = this._m.luz.filter(s => reg.has(s[0]) && Number.isFinite(s[3])); if (S.length < ALX_MIN_LINHAS) return;
    const piso = {}, filas = {}; for (const s of S) if (!(piso[s[0]] <= s[1])) piso[s[0]] = s[1];
    for (const s of S) (filas[s[0]] || (filas[s[0]] = [])).push(s[3] - piso[s[0]]);
    const tip = {}; for (const [r, L] of Object.entries(filas)) { const o = L.slice().sort((a, b) => a - b); tip[r] = o[Math.floor(o.length / 2)]; }
    const nomes = ALX_REGIOES.map(R => R[0]), troca = r => { const i = nomes.indexOf(r); for (const d of [7, 11, 3, 13]) { const o = nomes[(i + d) % nomes.length]; if (ALX_REG_PULSO[o] !== ALX_REG_PULSO[r] && P[ALX_REG_PULSO[o]]) return ALX_REG_PULSO[o]; } return null; };
    const rows = [], plac = [];
    for (const s of S) {
      if (filas[s[0]].length < 3) continue; const c = ALX_REG_PULSO[s[0]], pf = P[c]; if (!pf) continue;
      const h = new Date(s[2]).getUTCHours(), v = (s[3] - piso[s[0]]) > tip[s[0]], g = s[0] + ':' + Math.floor(s[2] / ALX_DIA), b = reg.get(s[0]).i;
      rows.push({ a: pf[h], b, v, g }); const ct = troca(s[0]); if (ct) plac.push({ a: P[ct][h], b, v, g });
    }
    if (rows.length < ALX_MIN_LINHAS) return;
    this._montar('pulsofila', rows);
    const soA = L => { const V = [], G = []; for (const x of L) (_hn('pulsofila#' + x.g) % 5 < 3 ? V : G).push([x.a, 0, x.v ? 1 : 0, x.g]); return { ref: this._referencia(V, G), g: G.length }; };
    const real = soA(rows), pl = soA(plac), T = this._salas.get('transito');
    const tr = T && T.dados ? this._referencia(T.dados.vistos.map(r => [r[0], 0, r[2], r[3]]), T.dados.guardados.map(r => [r[0], 0, r[2], r[3]])) : null;
    const H = x => x && Number.isFinite(x.H) ? x.H : null, hr = H(real.ref), hp = H(pl.ref), ht = H(tr);
    this._extra.pulsofila = { linhas: rows.length, guardadas: real.g, destino: real.ref, horaDoAparelho: tr, placebo: pl.ref,
      veredito: real.g < 60 ? 'aguardando ≥ 60 guardadas (' + real.g + ')' : hr === null || hp === null ? 'sem corte possível ainda (falta variação nos dados)' : ((ht === null || hr >= ht + 0.03) && hr >= hp + 0.05) ? '**O PULSO EXPLICA A FILA**' + (ht === null ? ' (sem a sala do trânsito para comparar)' : '') : hr <= hp + 0.02 ? 'não se distingue do placebo (país trocado)' : 'sem sinal ainda' };
  }
  // [R8] TABELA DE PARTÍCULAS (teste de Lederman). Para cada ressonância conhecida: (1) os dados do colisor mostram excesso ali (caixas com oV = 1 em
  // a ± 1, sinal oposto)? (2) alguma lei das criaturas julgada pelo Hardy (APRENDENDO ou SALA_COMPROVADA) dispara numa faixa estreita centrada ali?
  // Só lê; não paga nada (F.2 OBSERVACIONAL). O(117 × leis), leis ≤ 60, só quando o diário é pedido.
  _lederman() {
    const S = this._salas.get('colisor'); if (!S || !S.dados) return null;
    const n = new Array(117).fill(0), s = new Array(117).fill(0); let N = 0, P = 0;
    for (const r of S.dados.vistos.concat(S.dados.guardados)) { if (r[1] !== 0 || !(r[0] >= 0 && r[0] <= 116)) continue; n[r[0]]++; s[r[0]] += r[2]; N++; P += r[2]; }
    if (!N) return null; const base = P / N;
    const R = typeof window !== 'undefined' ? window.ramanujan : null, J = R && R._m && R._m.juizos, leis = [];
    if (J && typeof R.preverSala === 'function') {
      const C = Object.values(J).filter(x => x && x.tipo === 'SALA' && x.sala === 'colisor' && !x.placebo && Array.isArray(x.keys) && (x.status === 'APRENDENDO' || x.status === 'SALA_COMPROVADA'))
        .sort((p, q) => ((q.acerto && q.acerto.H && q.acerto.H.z) || 0) - ((p.acerto && p.acerto.H && p.acerto.H.z) || 0)).slice(0, 60);
      for (const x of C) { const f = []; try { for (let a = 0; a <= 116; a++) if (R.preverSala(x.keys, a, 0) === true) f.push(a); } catch (_) { continue; }
        if (f.length >= 1 && f.length <= 9 && f[f.length - 1] - f[0] <= 10) leis.push({ centro: f.reduce((p, q) => p + q, 0) / f.length, autor: x.autor, status: x.status, texto: String(x.texto || '').slice(0, 70) }); }
    }
    const tab = ALX_RESSONANCIAS.map(([nome, M, ano]) => {
      const a0 = 20 * Math.log2(M / 2), c = Math.round(a0); let nn = 0, fr = null; for (let a = c - 1; a <= c + 1; a++) if (a >= 0 && a <= 116 && n[a] >= 3) { nn += n[a]; const q = s[a] / n[a]; if (fr === null || q > fr) fr = q; }   // a caixa mais cheia entre oA − 1, oA, oA + 1
      const nosDados = fr !== null && fr >= 0.5 && fr >= 2 * base;
      let lei = null, bd = 1.5; for (const l of leis) { const d = Math.abs(l.centro - a0); if (d > bd) continue; let perto = true; for (const [, M2] of ALX_RESSONANCIAS) if (Math.abs(l.centro - 20 * Math.log2(M2 / 2)) < d - 1e-9) perto = false; if (perto) { bd = d; lei = l; } }
      return { nome, GeV: M, ano, a: +a0.toFixed(1), caixas: nn, excesso: fr === null ? null : +fr.toFixed(2), nosDados, lei: lei ? { autor: lei.autor, status: lei.status, texto: lei.texto, GeV: +(2 * Math.pow(2, lei.centro / 20)).toFixed(2) } : null };
    });
    const Lm = this._m.lederman || (this._m.lederman = {});
    for (const t of tab) if (t.lei && !Lm[t.nome]) { Lm[t.nome] = _dataLocal(); this._evento('CERNE', '⚛ ressonância reencontrada no colisor: ' + t.nome + ' (' + t.GeV + ' GeV, conhecida desde ' + t.ano + ') — lei de #' + t.lei.autor + ' em ' + t.lei.GeV + ' GeV'); }
    for (const t of tab) t.desde = Lm[t.nome] || null;
    return { fundo: +base.toFixed(3), leisEstreitas: leis.length, tabela: tab, achadas: tab.filter(t => t.lei).length, nosDados: tab.filter(t => t.nosDados).length };
  }
  // [R23] A ROTA MUDOU? A mínima de uma região é o comprimento do caminho. Se a nova mínima fica ≥ 30% acima da mediana das mínimas anteriores (≥ 3),
  // o caminho ficou mais longo (rota nova, desvio, falha); ≤ 25% abaixo, achou-se um caminho mais curto. Cada mudança é um evento e fica guardada (40).
  // [PORQUE-R1] mecanismo da medida mais recente da região contra as anteriores dela. O(medidas da região ≤ 600).
  _mecanismo(r) {
    if (typeof window !== 'undefined' && window.alxPorqueOff === true) return null;
    const S = this._m.luz.filter(s => s[0] === r && Number.isFinite(s[3]) && Number.isFinite(s[4])); if (S.length < 4) return { tipo: 'sem base', n: S.length };
    const ult = S[S.length - 1], ant = S.slice(-13, -1), md = a => { const o = a.slice().sort((x, y) => x - y); return o[o.length >> 1]; };
    const piso0 = md(ant.map(s => s[1])), fila0 = md(ant.map(s => s[3] - s[1])), abre0 = md(ant.map(s => s[4] - s[1]));
    const piso = ult[1] / Math.max(1, piso0), dFila = (ult[3] - ult[1]) - fila0, dAbre = (ult[4] - ult[1]) - abre0;
    const c = piso >= 1.3, f = piso < 1.15 && dFila >= Math.max(5, 2 * Math.max(1, fila0)), a = piso < 1.15 && dAbre >= Math.max(10, 0.5 * Math.max(1, abre0));   // abrir já custa 2–3 viagens: +50% é sinal
    const tipo = c ? 'caminho' : f && a ? 'misto' : f ? 'fila' : a ? 'abertura' : 'nenhum claro';
    return { tipo, piso: +piso.toFixed(2), filaMs: +dFila.toFixed(1), aberturaMs: +dAbre.toFixed(1), n: ant.length };
  }
  _carimbar(regioes, onde) {   // conta por mecanismo e devolve { região: tipo }
    const out = {}; const P = this._m.porque || (this._m.porque = { porTipo: {}, porVeredito: {}, ultimos: [] });
    for (const r of regioes) { const m = this._mecanismo(r); if (!m) continue; out[r] = m.tipo; P.porTipo[m.tipo] = (P.porTipo[m.tipo] | 0) + 1;
      const k = onde + ' · ' + m.tipo; P.porVeredito[k] = (P.porVeredito[k] | 0) + 1; }
    if (Object.keys(out).length) { P.ultimos.push({ quando: _dataLocal(), onde, mec: out }); if (P.ultimos.length > 40) P.ultimos.shift(); }
    return out;
  }
  /** [PORQUE-R1] por que as rotas pioraram: contagem por mecanismo e por veredito (aparelho / mundo / saída / trecho), últimos eventos. */
  porque() {
    const P = this._m.porque || { porTipo: {}, porVeredito: {}, ultimos: [] }, L = [];
    L.push('O PORQUÊ DAS ROTAS (mecanismo de cada região que piorou: caminho = piso subiu · fila = congestionamento · abertura = DNS/aperto de mão)');
    L.push('por mecanismo: ' + (Object.entries(P.porTipo).map(([k, v]) => k + ' ' + v).join(' · ') || '—'));
    L.push('por onde × mecanismo: ' + (Object.entries(P.porVeredito).map(([k, v]) => k + ' ' + v).join(' · ') || '—'));
    for (const e of P.ultimos.slice(-8)) L.push('- ' + e.quando + ' ' + e.onde + ': ' + Object.entries(e.mec).map(([r, m]) => r + '=' + m).join(', '));
    // [NOMEADO-R1] o porquê com nome
    let C = null; try { C = this._casarNomeado(); } catch (_) {}
    if (!C) L.push('', 'COM NOME (Radar): ' + (this._gateway() ? 'ainda sem colheita (a cada 6 h; precisa do gateway v5 com o segredo CF_RADAR_TOKEN) · fonte: ' + JSON.stringify(this._m.fontes['radar-nomeado'] || this._m.fontes['radar-interrupcoes'] || '—') : 'sem gateway configurado'));
    else { L.push('', 'COM NOME (Radar, ' + C.interrupcoes + ' interrupções/anomalias em 7 dias): ' + C.reais + ' de ' + C.n + ' pioras casaram (' + (C.taxa === null ? '—' : (100 * C.taxa).toFixed(0) + '%') +
        ') · placebo (o mesmo evento 1–3 dias antes) ' + (C.placebo === null ? '—' : (100 * C.placebo).toFixed(0) + '% em ' + C.nPlac) + (C.taxa !== null && C.placebo !== null && C.taxa <= C.placebo ? ' → NÃO passa do placebo: coincidência, não porquê' : ''));
      if (Object.keys(C.porCausa).length) L.push('causas: ' + Object.entries(C.porCausa).map(([k, v]) => k + ' ' + v).join(' · '));
      for (const { ev, o } of C.casadas) L.push('- ' + ev.quando + ' ' + ev.r + (ev.mec ? ' (' + Object.values(ev.mec).join('/') + ')' : '') + ' ↔ ' + o.causa + ' ' + o.paises.join(',') + (o.escopo ? ' · ' + o.escopo : '')); }
    return L.join('\n');
  }
  _rotaMudou(r, ms) {
    const ant = this._m.luz.filter(s => s[0] === r).slice(0, -1).map(s => s[1]); if (ant.length < 3) return;
        const o = ant.slice(-12).sort((a, b) => a - b), base = o[Math.floor(o.length / 2)], q = ms / base;
    const tq = Date.now(), QR = this._qr || (this._qr = {}); QR[r] = [tq, q];   // [R28] razão mais recente de cada região
    if (q < 1.3 && q > 0.75) return;
    // [R28] modo comum: ≥ 2 OUTRAS regiões também pioraram nos últimos 10 min → quem mudou foi a casa, não as rotas
    if (q >= 1.3) { const juntas = Object.entries(QR).filter(([x, [t, k]]) => x !== r && tq - t < 10 * 60000 && k >= 1.3).length;
            if (juntas >= 2) { if (tq - (this._casaLentaT || 0) < 10 * 60000) return; this._casaLentaT = tq;
        // [R35] SENTINELA: a região mais perto da casa é a régua da última milha. Se ELA seguiu normal nos últimos 15 min e ≥ 3 regiões pioraram
        // juntas, quem mudou foi o MUNDO (um cabo, uma operadora grande), não o aparelho. Sem medida recente da casa: fica "aparelho" (conservador).
        const hc = this._regCasa, qc = hc && hc !== r && QR[hc] && tq - QR[hc][0] < 15 * 60000 ? QR[hc][1] : null;
        let _tomo = null; try { _tomo = this._tomografia(QR, tq, hc, qc); } catch (_) {}   // [R36T-1 11/11/2026] tomografia: quem piorou × quem seguiu normal na mesma janela
        const mundo = qc !== null && qc < 1.15 && !(_tomo && _tomo.veredito === 'SAIDA');   // [R36T-1] casa normal + quase TODAS as rotas de fora piores = a saída da operadora, não o mundo
        const evc = { r: mundo ? 'MUNDO' : 'CASA', quando: _dataLocal(), antes: +base.toFixed(1), agora: +ms.toFixed(1), h: new Date().getHours(), ts: tq,
                      tipo: mundo ? 'evento do MUNDO: ' + (juntas + 1) + ' rotas pioraram juntas e a casa (' + hc + ') seguiu normal' : 'conexão do aparelho lenta (' + (juntas + 1) + ' rotas juntas)' };
        try { const _rs = Object.entries(QR).filter(([x, [t, k]]) => tq - t < 10 * 60000 && k >= 1.3).map(([x]) => x); evc.mec = this._carimbar(_rs, mundo ? 'MUNDO' : (_tomo && _tomo.veredito === 'SAIDA' ? 'SAIDA' : 'APARELHO')); } catch (_) {}   // [PORQUE-R1]
        (this._m.rotas || (this._m.rotas = [])).push(evc); if (this._m.rotas.length > 300) this._m.rotas.shift();
        if (mundo) { const M = this._m.sentinela || (this._m.sentinela = []); M.push({ quando: evc.quando, regioes: Object.entries(QR).filter(([x, [t, k]]) => tq - t < 10 * 60000 && k >= 1.3).map(([x]) => x), casa: hc }); if (M.length > 100) M.shift();
          this._evento('MUNDO', '🌐 SENTINELA: ' + (juntas + 1) + ' rotas pioraram juntas e a casa seguiu normal — evento do mundo, não do aparelho'); }
        else this._evento('REDE', _tomo && _tomo.veredito === 'SAIDA' ? '🚪 a SAÍDA internacional ficou lenta: ' + _tomo.ruins.length + ' de ' + _tomo.med + ' rotas de fora pioraram e a casa seguiu normal (operadora, não o aparelho nem o mundo)' : '📶 a conexão do APARELHO ficou lenta: ' + (juntas + 1) + ' rotas pioraram juntas (não são as rotas)');   // [R36T-2]
        return; } }
        const ev = { r, quando: _dataLocal(), antes: +base.toFixed(1), agora: +ms.toFixed(1), tipo: q >= 1.3 ? 'mais longa' : 'mais curta', h: new Date().getHours(), ts: tq };
        if (q >= 1.3) { try { ev.mec = this._carimbar([r], 'rota sozinha'); } catch (_) {} }   // [PORQUE-R1]   // [R35] hora e instante: o mapa de rotas
    (this._m.rotas || (this._m.rotas = [])).push(ev); if (this._m.rotas.length > 300) this._m.rotas.shift();
    this._evento('REDE', '🛰 a rota até ' + r + ' ficou ' + ev.tipo + ': ' + ev.antes + ' → ' + ev.agora + ' ms (mínima de 3)');
  }
  // [R36T-3 11/11/2026] TOMOGRAFIA DA INTERNET — sem segunda casa: as 19 rotas são 19 raios atravessando a mesma rede.
  //  Como na tomografia médica, ninguém abre o paciente: o defeito mora no trecho que SÓ os raios que escureceram atravessam,
  //  e as rotas que seguiram normais na mesma janela são a prova de inocência dos trechos por onde elas passam.
  //  Não há mapa de cabos: os trechos são APRENDIDOS — um conjunto de rotas que piora junto (Jaccard ≥ 0,6) pela 2ª vez vira trecho conhecido.
  //  Veredito: APARELHO (a casa piorou) · SEM_REGUA (casa sem medida em 15 min) · SAIDA (casa normal e ≥ 80% das rotas de fora medidas
  //  na janela pioraram: a saída internacional da operadora) · TRECHO_CONHECIDO · TRECHO_CONFIRMADO (2ª vez) · TRECHO_NOVO.
  //  O(regiões + trechos ≤ 60). Ablação: window.alxTomografiaOff = true.
  _tomografia(QR, tq, hc, qc) {
    if (typeof window !== 'undefined' && window.alxTomografiaOff === true) return null;
    const J = 10 * 60000, ruins = [], boas = [];
    for (const [x, [t, k]] of Object.entries(QR)) { if (x === hc || tq - t >= J) continue; if (k >= 1.3) ruins.push(x); else if (k < 1.15) boas.push(x); }
    if (ruins.length < 3) return null;
    ruins.sort();
    const T = this._m.tomo || (this._m.tomo = { ev: [], trechos: {} }), med = ruins.length + boas.length, B = new Set(boas);
    const jac = (a, b) => { const S = new Set(b); let i = 0; for (const x of a) if (S.has(x)) i++; return i / (a.length + b.length - i); };
    let veredito, trecho = null, bj = 0;
    if (qc === null) veredito = 'SEM_REGUA';
    else if (qc >= 1.15) veredito = 'APARELHO';
    else if (ruins.length / med >= 0.8) veredito = 'SAIDA';
    else {
      for (const k of Object.keys(T.trechos)) { const R = k.split('+'); if (R.some(x => B.has(x))) continue;   // inocentado: uma rota dele seguiu normal agora
        const j = jac(ruins, R); if (j > bj) { bj = j; trecho = k; } }
      if (trecho && bj >= 0.6) { T.trechos[trecho]++; veredito = T.trechos[trecho] >= 3 ? 'TRECHO_CONHECIDO' : 'TRECHO_CONFIRMADO'; }
      else { trecho = ruins.join('+'); T.trechos[trecho] = 1; veredito = 'TRECHO_NOVO';
        const ks = Object.keys(T.trechos); if (ks.length > 60) { const v = ks.find(k => T.trechos[k] === 1 && k !== trecho); if (v) delete T.trechos[v]; } }
    }
    const ev = { quando: _dataLocal(), ruins, boas: boas.length, med, casa: qc === null ? null : +qc.toFixed(2), veredito, trecho, jaccard: +bj.toFixed(2) };
    T.ev.push(ev); if (T.ev.length > 100) T.ev.shift();
    this._evento('MUNDO', '🩻 TOMOGRAFIA: ' + veredito + ' · ' + ruins.length + ' de ' + med + ' rotas de fora pioraram (' + ruins.join(', ') + ')' + (trecho && veredito !== 'TRECHO_NOVO' ? ' · trecho já visto (Jaccard ' + ev.jaccard + ')' : ''));
    return ev;
  }
  // RADAR (gateway do operador): domínios em alta hoje
  async _passoRadar() {
    const gw = this._gateway(); if (!gw) return;
    try { const j = await this._get(gw + '/radar/trending'); const L = (j && j.result && (j.result.top_0 || j.result.top)) || []; this._m.radar = { dia: _ymd(Date.now()), lista: L.slice(0, 20).map(x => x.domain || x.name || String(x)) }; this._m.colheu.radar = Date.now(); this._fonte('radar', true); }
    catch (e) { this._fonte('radar', false, e); this._m.colheu.radar = Date.now() - 20 * ALX_H; }
  }

  // [NOMEADO-R1] interrupções anotadas (com causa) + anomalias de tráfego dos últimos 7 dias, pelo gateway v5
  async _passoNomeado() {
    const gw = this._gateway(); if (!gw) return;
    const lista = [], agora = Date.now(); let ok = 0;
    const iso = v => { const t = Date.parse(v); return Number.isFinite(t) ? t : null; };
    try { const j = await this._get(gw + '/radar/interrupcoes?dias=7'); const A = (j && j.result && j.result.annotations) || [];
      for (const a of A) { const t0 = iso(a.startDate); if (t0 === null) continue;
        lista.push({ f: 'anotada', t0, t1: iso(a.endDate), paises: (a.locations || []).map(String).slice(0, 12), asns: (a.asns || []).slice(0, 6),
                     causa: (a.outage && a.outage.outageCause) || a.eventType || '?', tipo: (a.outage && a.outage.outageType) || '', escopo: String(a.scope || '').slice(0, 60) }); }
      ok++; } catch (e) { this._fonte('radar-interrupcoes', false, e); }
    try { const j = await this._get(gw + '/radar/anomalias?dias=7'); const A = (j && j.result && (j.result.trafficAnomalies || j.result.anomalies)) || [];
      for (const a of A) { const t0 = iso(a.startDate); if (t0 === null) continue;
        const pais = (a.locationDetails && a.locationDetails.code) || (a.asnDetails && a.asnDetails.locations && a.asnDetails.locations.code) || null;
        lista.push({ f: 'detectada', t0, t1: iso(a.endDate), paises: pais ? [String(pais)] : [], asns: a.asnDetails && a.asnDetails.asn ? [a.asnDetails.asn] : [],
                     causa: 'ANOMALIA_' + (a.type || '?'), tipo: a.status || '', escopo: String((a.asnDetails && a.asnDetails.name) || (a.locationDetails && a.locationDetails.name) || '').slice(0, 60) }); }
      ok++; } catch (e) { this._fonte('radar-anomalias', false, e); }
    if (!ok) { this._m.colheu.nomeado = agora - 5 * ALX_H; return; }   // tenta de novo em ~1 h
    lista.sort((a, b) => a.t0 - b.t0);
    this._m.nomeado = { t: agora, desde: agora - 7 * ALX_DIA, lista: lista.slice(-300) }; this._m.colheu.nomeado = agora; this._fonte('radar-nomeado', true);
  }
  /** [NOMEADO-R1] casa cada piora de rota guardada com as interrupções do Radar; placebo = o mesmo evento 1, 2 e 3 dias antes. */
  _casarNomeado() {
    const N = this._m.nomeado; if (!N || !N.lista) return null;
    const casa = ALX_REG_PAIS[this._regCasa] || null, agora = N.t;
    const paisesDe = ev => { const S = new Set(); if (ALX_REG_PAIS[ev.r]) S.add(ALX_REG_PAIS[ev.r]);
      if (ev.mec) for (const r of Object.keys(ev.mec)) if (ALX_REG_PAIS[r]) S.add(ALX_REG_PAIS[r]);
      if (ev.r === 'CASA' && casa) S.add(casa); return S; };   // aparelho/saída: o país da casa · mundo: os países das rotas que pioraram
    const achar = (S, ts) => N.lista.find(o => o.paises.some(p => S.has(p)) && ts >= o.t0 - ALX_NOM_FOLGA && ts <= (o.t1 || agora) + ALX_NOM_FOLGA) || null;
    let n = 0, reais = 0, plac = 0, nPlac = 0; const porCausa = {}, casadas = [];
    for (const ev of this._m.rotas || []) { if (!Number.isFinite(ev.ts) || ev.ts < N.desde || ev.ts > agora || ev.tipo === 'mais curta') continue;
      const S = paisesDe(ev); if (!S.size) continue; n++;
      const o = achar(S, ev.ts); if (o) { reais++; porCausa[o.causa] = (porCausa[o.causa] | 0) + 1; casadas.push({ ev, o }); }
      for (const k of [1, 2, 3]) { const t = ev.ts - k * ALX_DIA; if (t < N.desde) continue; nPlac++; if (achar(S, t)) plac++; } }
    return { n, reais, taxa: n ? reais / n : null, placebo: nPlac ? plac / nPlac : null, nPlac, porCausa, casadas: casadas.slice(-6), interrupcoes: N.lista.length, colhido: N.t };
  }

  // ════════ OFICINA (contas fechadas, no Worker) ════════
  _oficina(agora) {
    if (this._jobAtivo || agora - this._t0 < ALX_FOLGA_MS) return;
    let op = this._jobs.shift();
    if (!op) { if (agora - this._tmUlt < 600000) return; this._tmUlt = agora; op = 'cacar'; }
    if (op === 'campeoes' && this._m.tm.campeoes && this._m.tm.campeoes.versao === ALX_VERSAO) return;
    this._jobAtivo = true;
    Promise.resolve().then(() => this._job(op)).catch(e => this._evento('OFICINA', op + ': ' + (e.message || e))).finally(() => { this._jobAtivo = false; this._statsCache = null; });
  }
  async _job(op) {
    if (op === 'sha') return this._montarSha();
    if (op === 'decifra') return this._montarDecifra();
    if (typeof op === 'string' && op.indexOf('cripto_') === 0) return this._montarCripto(op);   // [CRI-R1]
    if (op === 'codigo') {
      if (typeof document === 'undefined' || !document.scripts) return;
      const texto = [...document.scripts].filter(s => !s.src).map(s => s.textContent || '').join('\n'); if (texto.length < 1000) return;
      const r = await this._of.pedir('codigo', { texto }), L = r.lista, cs = L.map(x => x.c).sort((a, b) => a - b), med = cs[cs.length >> 1];
      const rows = L.filter(x => _hn('cod' + x.w) % Math.max(1, Math.ceil(L.length / 5000)) === 0).map(x => ({ a: x.len, b: x.partes, v: x.c > med, g: _hn(x.w) % 97 }));
      // a lei da abreviação de Zipf: nomes curtos são mais usados? (correlação de postos, glass-box)
      const rk = a => { const o = a.map((v, i) => [v, i]).sort((p, q) => p[0] - q[0]), r2 = new Array(a.length); o.forEach((x, i) => { r2[x[1]] = i; }); return r2; };
      const ra = rk(L.map(x => x.len)), rc = rk(L.map(x => x.c)), n = L.length; let d2 = 0; for (let i = 0; i < n; i++) d2 += (ra[i] - rc[i]) ** 2;
      this._extra.codigo = { nomes: r.ids, usos: r.tokens, medianaUsos: med, spearmanTamanhoXuso: +(1 - 6 * d2 / (n * (n * n - 1))).toFixed(3), maisUsados: L.slice().sort((a, b) => b.c - a.c).slice(0, 8).map(x => x.w + '×' + x.c) };
      return this._montar('codigo', rows);
    }
    const r = await this._of.pedir(op, op === 'cacar' ? { n: 2 + (this._m.tm.cacadas % 4), quantas: 1500, lim: (this._m.tm.cacadas % 4) === 3 ? 50000 : 5000, seed: this._m.sessoes * 101 + this._m.tm.cacadas } : {});
    if (op === 'campeoes') { this._m.tm.campeoes = { versao: ALX_VERSAO, lista: r.map(c => ({ n: c.n, tm: c.tm, passos: c.obtido.passos, uns: c.obtido.uns, confere: c.confere })) }; this._evento('MÁQUINAS', 'campeões do Busy Beaver rodados até parar: ' + r.map(c => 'BB(' + c.n + ') ' + c.obtido.passos.toLocaleString('pt-BR') + ' passos ' + (c.confere ? '✓' : '✗ NÃO CONFERE')).join(' · ')); return; }
    if (op === 'cacar') { const T = this._m.tm; T.cacadas++; const z = T.zoo[r.n] || (T.zoo[r.n] = { PARA: 0, CICLO: 0, INDECISO: 0, FITA: 0 }); for (const k in r.zoo) z[k] = (z[k] | 0) + r.zoo[k]; if (r.recorde && (!T.recordes[r.n] || r.recorde.passos > T.recordes[r.n].passos)) T.recordes[r.n] = r.recorde; T.indecisas = (r.indecisas || []).slice(0, 6); return; }
    if (op === 'zeta') { const rows = [], R = _rngA(1729); r.espacamentos.forEach(x => { const g = Math.floor(x.i / 40), b = Math.floor(x.t / 100); rows.push({ a: Math.round(10 * x.s), b, v: true, g }, { a: Math.round(-10 * Math.log(1 - R())), b, v: false, g }); });
      this._extra.zeta = { zeros: r.zeros, esperadoPelaFormula: r.esperado, primeiros: r.primeiros, fracMenos02: +(r.espacamentos.filter(x => x.s < 0.2).length / r.espacamentos.length).toFixed(4), poissonPreve: 0.181 }; return this._montar('zeta', rows); }
    if (op === 'automatos') { this._extra.automatos = { complexas: r.regras.filter(x => x.classe === 3).map(x => x.r) }; return this._montar('automatos', r.regras.map(x => ({ a: x.r, b: x.pop, v: x.classe === 3, g: x.eq }))); }
    if (op === 'mandelbrot') { this._extra.mandelbrot = { areaEstimada: r.area, celulas: r.celulas, iteracoes: r.iteracoes, melhorPublicada: '≈ 1,5066 (contagem fina; o valor exato é desconhecido)' }; return this._montar('mandelbrot', r.pontos.map(p => ({ a: p.x, b: p.y, v: p.v, g: Math.floor((p.x + 200) / 25) * 10 + Math.floor(p.y / 25) }))); }
    if (op === 'regra30') { const b = r.bits, rows = [], R = _rngA(30); for (let t = 0; t + 9 < b.length; t += 2) { let w = 0; for (let k = 0; k < 8; k++) w = (w << 1) | b[t + k]; const g = Math.floor(t / 64); rows.push({ a: w, b: b[t + 8], v: true, g }, { a: Math.floor(R() * 256), b: R() < 0.5 ? 1 : 0, v: false, g }); }
      this._extra.regra30 = { passos: r.T, fracUns: +(r.uns / r.T).toFixed(4) }; return this._montar('regra30', rows); }
    if (op === 'collatz') { const K = [1, 3, 6, 8]; this._extra.collatz = { recordeTempoTotal: r.recorde, ate: r.N }; return this._montar('collatz', r.linhas.map(x => { const k = K[_hn('c' + x.n) % 4]; return { a: x.n, b: k, v: x.s > 0 && x.s <= k, g: Math.floor(x.n / 100) }; })); }
  }
  async _montarSha() {
    if (typeof crypto === 'undefined' || !crypto.subtle) return;
    const by = [], enc = new TextEncoder();
    for (let i = 0; i < 128; i++) { const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode('alexandria#' + i))); for (const x of h) by.push(x); }
    const ac = new Uint8Array(4096); crypto.getRandomValues(ac);
    const rows = []; for (let i = 0; i + 1 < by.length; i += 2) { const g = Math.floor(i / 64); rows.push({ a: by[i], b: by[i + 1], v: true, g }, { a: ac[i], b: ac[i + 1], v: false, g }); }
    this._montar('placebo', rows);
  }
  _montarDecifra() {
    const R = _rngA(this._m.sessoes * 7919 + 13), pi = new Array(10);
    let tipo;
    if (R() < 0.5) { const a = [3, 7, 9][Math.floor(R() * 3)], b = 1 + Math.floor(R() * 9); for (let d = 0; d < 10; d++) pi[d] = (a * d + b) % 10; tipo = 'afim: d → (' + a + '·d + ' + b + ') mod 10'; }
    else { const p = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; for (let i = 9; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } p.forEach((x, d) => { pi[d] = x; }); tipo = 'aleatória (sem fórmula curta)'; }
    const alien = n => parseInt(String(n).split('').map(d => pi[+d]).join(''), 10), rows = [];
    for (let n = 0; n < 1000; n++) { const len = String(n).length; let m; do { m = len === 1 ? Math.floor(R() * 10) : len === 2 ? 10 + Math.floor(R() * 90) : 100 + Math.floor(R() * 900); } while (m === n); const g = Math.floor(n / 25); rows.push({ a: n, b: alien(n), v: true, g }, { a: n, b: alien(m), v: false, g }); }
    this._extra.decifra = { escrita: tipo, permutacao: pi.join('') };
    this._montar('decifra', rows);
  }

  // [CRI-R1 2026-12-02] salas da escada criptográfica: linhas e gabarito do degrau vêm da O.F.I.C.I.N.A. C.R.I.P.T.O. (window.oficinaCripto).
  // Sem ela, a sala fica sem dados (não entra no rodízio). O gabarito escondido (_segredoBits) não vai ao relatório.
  _montarCripto(op) {
    const O = typeof window !== 'undefined' ? (window.oficinaCripto || (typeof window.installOFICINA_CRIPTO === 'function' ? window.installOFICINA_CRIPTO(window) : null)) : null;
    if (!O) return;
    const r = O.linhas(op, this._m.sessoes | 0);
    this._extra[op] = Object.fromEntries(Object.entries(r.meta.cripto).filter(([k]) => k[0] !== '_'));
    this._montar(op, r.rows, r.meta);
  }
  // ════════ AUDITOR: o mundo calcula como a matemática? ════════
  _auditar() {
    const R = typeof window !== 'undefined' ? window.ramanujan : null, W = typeof window !== 'undefined' ? window.world : null;
    if (!R || typeof R.avaliarLei !== 'function' || !W || !W.allEntities) return;
    const cand = []; for (const e of W.allEntities.values()) { const k = e && e.health > 0 && e.currentHypothesis && e.currentHypothesis.keys; if (Array.isArray(k) && k.includes('var_test_n') && !k.some(x => /^(var_test_real|var_test_natural|var_mare_|var_obs_)/.test(x))) cand.push(e); if (cand.length >= 32) break; }
    if (!cand.length) return;
    const e = cand[Math.floor(Math.random() * cand.length)], keys = e.currentHypothesis.keys.slice(), n = 2 + Math.floor(Math.random() * 1998), l = typeof R.luz === 'function' ? R.luz(n) : undefined;
    const ref = R.avaliarLei(keys, n, l); if (ref === null || ref === 'ERR' || ref === 'CARO') return;   // só compara onde a matemática responde
    _mark('ALEXANDRIA_AUDITOR');
    let snap = null, hub = null;
    try { snap = typeof e.snapshotSymbolicState === 'function' ? e.snapshotSymbolicState() : null; } catch (_) {}
    try {
      const p = e.validateAndParseExpression(keys, 'auditoria', true);
      if (!p || p.parseError || !p.ast) hub = { erro: 'não parseia no mundo: ' + (p && p.parseError) };
      else { const ctx = Object.assign({}, e.buildEvaluationContext(), { tN: n }); if (l !== undefined) ctx.tL = l; hub = e.evaluateExpression(p.ast, ctx, true); }
    } catch (x) { hub = { erro: String(x && x.message || x).slice(0, 80) }; }
    finally { try { if (snap && typeof e.restoreSymbolicState === 'function') e.restoreSymbolicState(snap); } catch (_) {} }
    const A = this._m.auditor; A.testes++;
    const hv = hub && !hub.erro && !hub.error ? hub.value : undefined;
    const igual = (typeof ref === 'boolean' && hv === ref) || (typeof ref === 'number' && typeof hv === 'number' && Math.abs(hv - ref) < 1e-6);
    if (igual) { A.iguais++; return; }
    const caso = { quando: _dataLocal(), entidade: e.id, lei: keys.join(' '), tN: n, tL: l, matematica: ref, mundo: hv !== undefined ? hv : (hub && (hub.erro || (hub.error && ('ERRO no mundo: ' + String(hub.errorMsg || hub.error))))) || 'sem valor',   // [ALX 02/11] o avaliador devolve { error: true, errorMsg }: String(true) virava "true"
                   tipoMundo: typeof hv, quiral: !!e.isInChiralityField, redefinidos: _redefinidos(keys) };   // [v1.1.1] o mundo devolveu outro TIPO? operador redefinido? campo de quiralidade?
    A.divergencias.unshift(caso); if (A.divergencias.length > 20) A.divergencias.length = 20;
    const _alt = Array.isArray(caso.redefinidos) && caso.redefinidos.length > 0; if (_alt) A.fisAlt = (A.fisAlt | 0) + 1;   // [R4] operador redefinido = física delas, não erro
    this._evento(_alt ? 'FÍSICA' : 'BUG?', (_alt ? '🧪 física alterada (' + caso.redefinidos.join(', ') + ' redefinido), não é erro do avaliador: #' : '🐞 o mundo e a matemática discordam: #') + e.id + ' com tN = ' + n + ' — matemática ' + JSON.stringify(ref) + ', mundo ' + JSON.stringify(caso.mundo) + ' · ' + caso.lei.slice(0, 120));
  }
  // ════════ [v1.1 B6] A FÍSICA DELAS: sondas "tN op y" no mundo de uma criatura × no Hardy ════════
  _sondarFisica() {
    const R = typeof window !== 'undefined' ? window.ramanujan : null, W = typeof window !== 'undefined' ? window.world : null;
    if (!R || typeof R.avaliarLei !== 'function' || !W || !W.allEntities) return;
    const vivos = []; for (const e of W.allEntities.values()) { if (e && e.health > 0 && typeof e.validateAndParseExpression === 'function' && typeof e.evaluateExpression === 'function') vivos.push(e); if (vivos.length >= 64) break; }
    if (!vivos.length) return;
    const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now(), e = vivos[Math.floor(Math.random() * vivos.length)], prof = this._profQuiral(e);
    const F = this._m.fisica, lote = this._m.sessoes + ':' + Math.floor(this._tick / 600);
    let snap = null, ctx0 = null;
    try { snap = typeof e.snapshotSymbolicState === 'function' ? e.snapshotSymbolicState() : null; } catch (_) {}
    _mark('ALEXANDRIA_FISICA');
    try {
      try { ctx0 = e.buildEvaluationContext(); } catch (_) { return; }
      for (let k = 0; k < ALX_FIS_LOTE; k++) {
        const op = Math.floor(Math.random() * ALX_FIS_OPS.length), x = 2 + Math.floor(Math.random() * 29), y = Math.floor(Math.random() * 10);
        if (op >= 5 && op <= 7 && y === 0) continue;   // ÷ % // por zero: erro dos dois lados — não é física
        const keys = ['var_test_n', ALX_FIS_OPS[op], 'num_' + y];
        const ref = R.avaliarLei(keys, x); if (ref === null || ref === 'ERR' || ref === 'CARO') continue;
        let hv;
        try { const p = e.validateAndParseExpression(keys, 'fisica', true); if (!p || p.parseError || !p.ast) { F.erros++; continue; } const r = e.evaluateExpression(p.ast, Object.assign({}, ctx0, { tN: x }), true); hv = r && !r.error ? r.value : undefined; } catch (_) { hv = undefined; }
        if (hv === undefined) { F.erros++; continue; }   // o mundo deu erro: anotado à parte (pode ser física, pode ser contexto — não conta como discordância)
        const igual = (typeof ref === 'boolean' && hv === ref) || (typeof ref === 'number' && typeof hv === 'number' && Math.abs(hv - ref) < 1e-6);
        F.sondas++; if (!igual) F.div++;
        const po = F.porOp[op] || (F.porOp[op] = [0, 0, 0, 0]); po[0]++; if (!igual) po[1]++; if (prof < 10) { po[2]++; if (!igual) po[3]++; }   // [sondas, discordâncias, dentro do campo, discordâncias dentro]
        F.rows.push([op, prof, igual ? 0 : 1, lote]);
        if (!igual) { F.casos.unshift({ quando: _dataLocal(), entidade: e.id, conta: x + ' ' + ALX_FIS_NOME[op] + ' ' + y, matematica: ref, mundo: hv, tipoMundo: typeof hv, prof, quiral: !!e.isInChiralityField, redefinidos: _redefinidos(keys) }); if (F.casos.length > 12) F.casos.length = 12; }   // [v1.1.1] + diagnóstico
      }
    } finally { try { if (snap && typeof e.restoreSymbolicState === 'function') e.restoreSymbolicState(snap); } catch (_) {} }
    if (F.rows.length > ALX_FIS_MAX) F.rows.splice(0, F.rows.length - ALX_FIS_MAX);
    if (F.sondas - this._fisMontou >= 40) { this._fisMontou = F.sondas; this._montarFisica(); }
    const ms = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
    const lim = Math.max(6, 0.02 * ((typeof window !== 'undefined' && window.__tickMsEma) || 300));   // [v1.1.1] freio relativo: 2% de UM tick por lote
    this._fisPasso = ms > lim ? Math.min(480, this._fisPasso * 2) : ms < lim / 3 ? Math.max(30, this._fisPasso / 2) : this._fisPasso;
  }
  // distância ao centro do campo de quiralidade mais perto (mesmo universo), em décimos do raio; 30 = longe ou nenhum campo
  _profQuiral(e) {
    const X = typeof window !== 'undefined' && window.world && window.world.exoticPhysicsForceManager, C = X && X.activeChiralityFields;
    if (!C || !Number.isFinite(e.worldX) || !Number.isFinite(e.worldY)) return 30;
    let best = 30; try { for (const f of (typeof C.values === 'function' ? C.values() : C)) { if (!f || f.universe !== e.currentUniverse || !(f.radius > 0)) continue; best = Math.min(best, Math.round(10 * Math.hypot(e.worldX - f.worldX, e.worldY - f.worldY) / f.radius)); } } catch (_) {}
    return Math.min(30, best);
  }
  // a sala abre com os dois lados (≥ 10 discordâncias e ≥ 10 concordâncias)
  _montarFisica() {
    const F = this._m.fisica, d = F.rows.reduce((a, r) => a + r[2], 0), n = F.rows.length;
    this._extra.fisica = { sondas: F.sondas, discordancias: F.div, errosDoMundo: F.erros, linhas: n, porOperador: Object.fromEntries(Object.entries(F.porOp).map(([o, v]) => [ALX_FIS_NOME[o], v[1] + '/' + v[0] + (v[2] ? ' (no campo ' + v[3] + '/' + v[2] + ')' : '')])) };
    if (d < 10 || n - d < 10) return;
    this._montar('fisica', F.rows.map(r => ({ a: r[0], b: r[1], v: r[2] === 1, g: r[3] })));
  }
  // MODES (adaptado de Dolson et al. 2019): a evolução das leis é aberta?
  _modes() {
    const R = typeof window !== 'undefined' ? window.ramanujan : null; if (!R || typeof R.ecologia !== 'function') return;
        // [R32] novidade por 1000 ticks (sessões curtas não contam como "fechando"); só sessões com relógio e ≥ 2000 ticks entram
    const S = (R.ecologia() || []).filter(s => s.t1 - s.t0 >= 2000).map(s => Object.assign({}, s, { porMil: +(s.novas * 1000 / (s.t1 - s.t0)).toFixed(2) })); if (!S.length) { this._m.modes = { sessoes: [], inclinacaoNovidade: 0, veredito: 'POUCAS SESSÕES (0 de 5 com relógio)' }; return; }
    const x = S.map((s, i) => i), y = S.map(s => s.porMil), n = S.length, mx = (n - 1) / 2, my = y.reduce((a, b) => a + b, 0) / n;
    let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; }
    const incl = sxx ? sxy / sxx : 0;
    this._m.modes = { sessoes: S, inclinacaoNovidade: +incl.toFixed(2), veredito: n < 5 ? 'POUCAS SESSÕES (' + n + ' de 5)' : incl >= 0 ? 'ABERTA até aqui: a novidade por 1000 ticks não cai' : 'FECHANDO: a novidade por 1000 ticks cai (' + incl.toFixed(2) + '/sessão)' };
  }

  // ════════ GLASS BOX ════════
  _evento(tipo, msg) { this._ev.unshift({ t: this._tick, tipo, msg: String(msg).slice(0, 320) }); if (this._ev.length > 40) this._ev.length = 40; this._statsCache = null; }
  getStats() {
    if (this._statsCache) return this._statsCache;
    const S = this.salaAtual(), J = typeof window !== 'undefined' && window.ramanujan && typeof window.ramanujan.melhoresPorSala === 'function' ? window.ramanujan.melhoresPorSala() : {};
    return (this._statsCache = { modulo: 'ALEXANDRIA', versao: ALX_VERSAO, caixa: 'ALEXANDRIA', bigO: 'tick O(1); amostra O(1); montagem O(n log n) quando chega dado; Oficina em Worker',
      era: S ? { sala: S.id, nome: S.nome, oA: S.A, oB: S.B, oV: S.V, desde: this._eraInicio, ticksRestantes: Math.max(0, (S.eraTicks || ALX_ERA_TICKS) - (this._tick - this._eraInicio)) } : null,
      salas: [...this._salas.values()].map(s => ({ id: s.id, nome: s.nome, linhas: s.dados ? s.dados.n : 0, eras: this._m.eras[s.id] | 0, referencia: s.ref, melhor: J[s.id] || null, hoje: this._acertoHoje(s, J[s.id]), formatura: this._formatura(s.id), placebo: !!s.placebo, abaixoDaRegua: !!(s.ref && J[s.id] && !ALX_REGUA_MUDA.has(s.id) && Number.isFinite(J[s.id].H) && Number.isFinite(s.ref.H) && J[s.id].H < s.ref.H) })),   // [R7] só compara quando a régua e a lei olharam os MESMOS dados   // [R4] a lei delas perde para o corte único nos guardados?
      extra: this._extra, ramsey: this._m.ramsey, maquinas: this._m.tm, modes: this._m.modes, auditor: { testes: this._m.auditor.testes, iguais: this._m.auditor.iguais, divergencias: this._m.auditor.divergencias.slice(0, 5) },
      radar: this._m.radar, gateway: this._gateway() ? 'configurado' : 'sem gateway (localStorage "' + ALX_GW + '")', fontes: this._m.fontes, colheitas: this._m.colheu, eventos: this._ev.slice(0, 10),
      curiosidade: { escolhas: this._m.escolhas.slice(-8), progresso: Object.fromEntries(Object.entries(this._m.lp).map(([k, L]) => [k, { recorde: L.rec, recordesPorEra: +((0.5 + L.deg) / (1 + L.eras)).toFixed(2), eras: +L.eras.toFixed(2) }])), desligada: typeof window !== 'undefined' && window.alexandriaCuriosidadeOff === true },   // [v1.1 B3]
      fisica: Object.assign({}, this._extra.fisica || { sondas: this._m.fisica.sondas, discordancias: this._m.fisica.div }, { casos: this._m.fisica.casos.slice(0, 5), intervalo: this._fisPasso }),   // [v1.1 B6]
      consultor: this._cons ? { calibracao: this._cons.calibracao, leiDelas: this._cons.leiDelas, fala: this._cons.fala } : null });   // [v1.1 B10]
  }
  /** [LAUREA-R1 2027-01-01] a melhor lei de sempre pode ter sido provada com OUTROS dados (a sala do segredo troca de segredo). Se a assinatura mudou, refaz a
   *  conta nos guardados de agora (até 1200 linhas, 1 vez por assinatura). null = é dos mesmos dados, ou não dá para conferir. */
  _acertoHoje(S, M) {
    const H = typeof window !== 'undefined' ? window.ramanujan : null; if (!S || !S.dados || !M || !Array.isArray(M.keys) || !M.sig || M.sig === S.sig || !H || typeof H.preverSala !== 'function') return null;
    const C = this._hojeC instanceof Map ? this._hojeC : (this._hojeC = new Map()), k = S.sig + '|' + M.lei; if (C.has(k)) return C.get(k);
    const G = S.dados.guardados, p = Math.max(1, Math.ceil(G.length / 1200)); let a = 0, n = 0, b = 0, q = 0; for (let i = 0; i < G.length; i += p) { const r = G[i], v = H.preverSala(M.keys, r[0], r[1], r[5]); if (r[2]) { n++; if (v === true) a++; } else { q++; if (v === false) b++; } }
    const x = n && q ? +((a / n + b / q) / 2).toFixed(4) : null; if (C.size >= 40) C.delete(C.keys().next().value); C.set(k, x); return x;
  }
  _formatura(id) { try { const U = typeof window !== 'undefined' ? window.laurea : null, x = U && typeof U.doSala === 'function' ? U.doSala(id) : null; return x && x.nivel !== undefined ? x : null; } catch (_) { return null; } }   // [LAUREA-R1]
  _seloSala(s) { const f = s.formatura, p = x => Math.round(100 * x) + '%'; return (Number.isFinite(s.hoje) ? ' ⏳ provada com outros dados: hoje acerta ' + p(s.hoje) : '') + (f && f.nivel >= 2 ? ' 🎓 formada: ' + f.campea + (Number.isFinite(f.hoje) ? ' ' + p(f.hoje) : '') : f && f.nivel === 1 ? (f.hoje > f.corte + 0.01 ? ' 🎒 comprovada: à frente do corte simples, mas ainda cabe na sorte' : ' 🎒 comprovada, falta vencer o corte simples') : ''); }   // [LAUREA-R1]
  // [CRI-R2 2026-12-02] o relatório do museu se chama diario(); relatorio() era chamado pelo console (e caía na Auto-Cura, que devolve null e
  // anota a lacuna no Caderno de TO-DO). Sinônimo, sem custo.
  relatorio() { return this.diario(); }
  diario() {
    const st = this.getStats(), L = [], p = x => x === null || x === undefined ? '—' : Math.round(100 * x) + '%';
    L.push('# A.L.E.X.A.N.D.R.I.A. — o museu das salas (' + _dataLocal() + ')', '', '> Escrito pelo próprio sistema. Uma sala por era fica aberta (oA, oB → oV); o Hardy julga contra a parte que ninguém viu.', '');
    L.push('## Salas', '', '| sala | linhas | eras | referência (vistos / guardados) | melhor lei das criaturas |', '|---|---|---|---|---|');
    for (const s of st.salas) L.push('| ' + s.nome + (s.placebo ? ' (placebo)' : '') + ' | ' + s.linhas + ' | ' + s.eras + ' | ' + (s.referencia ? '`' + s.referencia.lei + '` ' + p(s.referencia.E) + ' / ' + p(s.referencia.H) : '—') + ' | ' + (s.melhor ? s.melhor.status + ' `' + s.melhor.lei + '` ' + p(s.melhor.E) + ' / ' + p(s.melhor.H) + (s.abaixoDaRegua ? ' ⚠ abaixo da régua (vence o acaso, não o corte único)' : '') + this._seloSala(s) : '—') + ' |');
    const X = st.extra;
    L.push('', '## O que o museu mediu', '');
    if (X.pulso) L.push('- pulso: ' + X.pulso.series + ' séries · hora do pico (UTC): ' + Object.entries(X.pulso.horaDoPicoUTC).map(([k, h]) => k + ' ' + h + 'h').join(', '));
    if (X.atencao) L.push('- atenção: dia ' + X.atencao.dia + ' · o que o mundo mais procurou: ' + Object.entries(X.atencao.top || {}).map(([k, v]) => k.slice(0, 2) + ': ' + v.slice(0, 5).map(a => a.t.replace(/_/g, ' ')).join(', ')).join(' · '));
    if (X.mercados) L.push('- mercados: ' + X.mercados.fotos + ' fotos, ' + X.mercados.resolvidas + ' já resolvidas · calibração: ' + Object.entries(X.mercados.calibracao).map(([k, c]) => k + ' (Brier ' + c.brier + ', ' + c.n + ')').join(' · ')
      + ' · ainda abertas ' + (X.mercados.aindaAbertas ?? '—') + ' · vencidas sem resultado ' + (X.mercados.vencidasSemResultado ?? '—') + (this._m.cobranca ? ' · cobrança pelo id: ' + this._m.cobranca.pedidas + ' pedidas, ' + this._m.cobranca.responderam + ' responderam, ' + this._m.cobranca.falhas + ' falharam' + (this._m.cobranca.ultimoErro ? ' (' + this._m.cobranca.ultimoErro + ')' : '') : ''));   // [R8]
    if (X.bitcoin) L.push('- bitcoin: ' + X.bitcoin.intervalos + ' intervalos (blocos vizinhos, sem buraco) · média ' + X.bitcoin.mediaMin + (X.bitcoin.erroMedia ? ' ± ' + X.bitcoin.erroMedia : '') + ' min (alvo 10' + (X.bitcoin.erroMedia ? '; ' + ((X.bitcoin.mediaMin - 10) / X.bitcoin.erroMedia).toFixed(1) + ' erros-padrão acima' : '') + ') · < 10 min: ' + p(X.bitcoin.fracMenos10) + ' (sem memória prevê 63%) · CV ' + X.bitcoin.cv + ' (sem memória prevê 1)');
    if (X.zeta) L.push('- zeta: ' + X.zeta.zeros + ' zeros até t = 3000 (a fórmula prevê ' + X.zeta.esperadoPelaFormula + ') · espaçamentos < 0,2: ' + p(X.zeta.fracMenos02) + ' (ao acaso seriam 18%: os zeros se repelem)');
    if (X.automatos) L.push('- autômatos: ' + X.automatos.complexas.length + ' regras complexas: ' + X.automatos.complexas.join(', '));
    if (X.mandelbrot) L.push('- Mandelbrot: área estimada ' + X.mandelbrot.areaEstimada + ' (' + X.mandelbrot.celulas + ' células, ' + X.mandelbrot.iteracoes + ' iterações) · melhor publicada ' + X.mandelbrot.melhorPublicada);
    if (X.collatz) L.push('- Collatz: maior tempo total até ' + X.collatz.ate + ': n = ' + X.collatz.recordeTempoTotal.n + ' (' + X.collatz.recordeTempoTotal.passos + ' passos)');
    if (X.regra30) L.push('- regra 30: ' + X.regra30.passos + ' passos · fração de 1 na coluna: ' + X.regra30.fracUns);
    if (X.codigo) L.push('- código: ' + X.codigo.nomes + ' nomes, ' + X.codigo.usos + ' usos · correlação tamanho × uso (Spearman) ' + X.codigo.spearmanTamanhoXuso + ' · mais usados: ' + X.codigo.maisUsados.join(', '));
    if (X.luz) L.push('- luz: ' + X.luz.amostras + ' medidas, ' + X.luz.regioes + ' regiões, casa pelo ' + X.luz.casa + ' · mais rápida aparente: ' + (X.luz.maisRapida ? X.luz.maisRapida.r + ' ' + X.luz.maisRapida.kmPorS.toLocaleString('pt-BR') + ' km/s' : '—') + ' (luz no vácuo 299.792; na fibra ~200.000)' + (X.luz.acimaDeC.length ? ' · ACIMA DE c (a casa está errada): ' + X.luz.acimaDeC.join(', ') : ''));
    if (X.luz) L.push('  - a casa (fuso) cabe nas latências medidas: ' + (X.luz.casaCabe === null ? '— (< 4 regiões)' : X.luz.casaCabe ? 'sim' : 'NÃO (o fuso ou a rede mente)') + ' · última milha (todo pacote paga): ' + (X.luz.acessoMs ?? '—') + ' ms · rotas mais tortas (× o piso, sem a última milha): ' + (X.luz.maisTorta || []).map(d => d.r + ' ' + d.voltas + '×').join(', ') + ' · mais retas: ' + (X.luz.maisReta || []).map(d => d.r + ' ' + d.voltas + '×').join(', ') + (X.luz.desistidas && X.luz.desistidas.length ? ' · fora do sorteio (não respondem): ' + X.luz.desistidas.join(', ') : ''),
      ...(X.luz.rotas || []).map(e => '  - ' + e.quando + ' rota até ' + e.r + ' ' + e.tipo + ': ' + e.antes + ' → ' + e.agora + ' ms'));   // [R23]
    if (X.luz && X.luz.geo) L.push('  - **H-ONDE-ESTOU** (só pelas latências, sem o fuso): o ponto onde "o tempo cresce com a distância" fica mais verdadeiro (correlação ' + X.luz.geo.correlacao + ', ' + X.luz.geo.regioes + ' regiões) está a ' + (X.luz.geo.erroKm === null ? '— km (sem fuso para conferir)' : X.luz.geo.erroKm.toLocaleString('pt-BR') + ' km da casa do fuso') + ' · a posição não sai do aparelho');   // [R8]
    if (X.pulso && X.pulso.nQuedas !== undefined) L.push('  - **H-APAGÃO** (o tráfego de um país cai ≥ 35% abaixo do normal da hora; "rota" = mudança de rota para lá em ± 2 h): ' + (X.pulso.quedas.length ? X.pulso.nQuedas + ' hora(s): ' + X.pulso.quedas.slice(0, 6).map(q => q.pais + ' ' + q.quando + ' −' + q.queda + '%' + (q.rota ? ' + ROTA' : '')).join(' · ') : 'nenhuma queda nas séries guardadas'));   // [R8]
    if (X.pulsofila) { const F = X.pulsofila, r = x => x ? x.lei.replace('oV = ', '') + ' ' + p(x.E) + '/' + p(x.H) : '—';   // [R8]
      L.push('  - **H-PULSO-FILA** (um corte só, vistos/guardados): atividade humana no destino ' + r(F.destino) + ' × hora do aparelho ' + r(F.horaDoAparelho) + ' × placebo (país trocado) ' + r(F.placebo) + ' · ' + F.linhas + ' linhas, ' + F.guardadas + ' guardadas → ' + F.veredito); }
    if (X.transito) L.push('- trânsito: ' + X.transito.medidas + ' medidas em ' + X.transito.regioes + ' regiões · fila acima da típica, por hora: ' + X.transito.porHora.join(' · '));   // [R23]
    { const A = this._m.apostas, pc = x => x[1] ? Math.round(100 * x[0] / x[1]) + '% de ' + x[1] : '—';   // [R35] Fase 5 e régua
      if (A) L.push('  - **H-ROTA-PREVE** (a próxima fila passa da típica?): a lei ' + pc(A.lei) + (A.dona !== null && A.dona !== undefined ? ' (dona #' + A.dona + ')' : '') + ' × o preguiçoso ' + pc(A.preg) + ' · medidas sem lei para apostar: ' + A.semLei);
      const M = this._mapaRotas(); L.push('  - mapa de rotas: ' + M.eventos + ' mudanças · por hora: ' + (M.porHora.some(n => n) ? M.porHora.map((n, h) => n ? h + 'h ' + n : null).filter(Boolean).join(' · ') : '—') + (M.juntas.length ? ' · mudam juntas (≤ 10 min): ' + M.juntas.map(([k, n]) => k + ' ×' + n).join(' · ') : ''));
      const Sn = this._m.sentinela || []; L.push('  - **H-SENTINELA** (eventos do mundo, com a casa normal): ' + (Sn.length ? Sn.slice(-5).map(x => x.quando + ' (' + x.regioes.join(', ') + ')').join(' · ') : 'nenhum'));
      { const T = this._m.tomo; if (T && T.ev.length) { const c = {}; for (const e of T.ev) c[e.veredito] = (c[e.veredito] | 0) + 1;   // [R36T-4]
          const kn = Object.entries(T.trechos).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 4), u = T.ev[T.ev.length - 1];
          L.push('  - **H-TOMOGRAFIA** (cada rota é um raio; o defeito mora no trecho que só as que pioraram atravessam): ' + Object.entries(c).map(([k, n]) => k + ' ' + n).join(' · ') + ' · trechos aprendidos (≥ 2 vezes): ' + (kn.length ? kn.map(([k, n]) => k.replace(/\+/g, ' + ') + ' ×' + n).join(' · ') : 'nenhum ainda') + ' · último: ' + u.quando + ' ' + u.veredito + ' (' + u.ruins.length + '/' + u.med + ')'); } }
      const R = this._regua, J = this._m.reguaJ || {}; L.push('- régua graduada (Fase 1): ' + (R ? R.propostas : 0) + ' frases nesta sessão · juízos: ' + (Object.keys(J).length ? Object.entries(J).map(([k, n]) => k + ' ' + n).join(' · ') : 'nenhum ainda') + ' (H-LINGUA-PLACEBO: "placebo:" com status de lei = a régua vaza)'); }
    if (X.decifra) L.push('- decifra: a escrita desta sessão é ' + X.decifra.escrita);
    for (const k of ['cripto_paridade', 'cripto_aes', 'cripto_sha']) if (X[k]) L.push('- ' + k + ' (degrau ' + X[k].degrau + '): teto ' + (X[k].teto ?? X[k].tetoLinear) + ' · n necessário (z 2) ' + X[k].nNecessario + (X[k].semSinal ? ' · SEM SINAL por construção' : '') + (X[k].funcao ? ' · ' + X[k].funcao : '') + (X[k].tau !== undefined ? ' · k ' + X[k].k + ', τ ' + X[k].tau : ''));   // [CRI-R1]
    { let Ld = null; try { Ld = this._lederman(); } catch (_) {}   // [R8]
      if (Ld) { L.push('', '## Tabela de partículas (teste de Lederman: redescobertas no colisor)', '', '- reencontradas por lei delas: ' + Ld.achadas + ' de ' + Ld.tabela.length + ' · visíveis nos dados da sala: ' + Ld.nosDados + ' · leis de faixa estreita julgadas: ' + Ld.leisEstreitas + ' · fundo: ' + p(Ld.fundo) + ' das caixas com excesso', '',
          '| partícula | massa (GeV) | conhecida desde | oA | nos dados (a caixa mais cheia em oA ± 1) | lei delas |', '|---|---|---|---|---|---|',
          ...Ld.tabela.map(t => '| ' + t.nome + ' | ' + t.GeV + ' | ' + t.ano + ' | ' + t.a + ' | ' + (t.excesso === null ? 'sem caixas' : p(t.excesso) + ' com excesso' + (t.nosDados ? ' ✓' : '')) + ' | ' + (t.lei ? '✓ #' + t.lei.autor + ' em ' + t.lei.GeV + ' GeV (' + t.lei.status + (t.desde ? ', desde ' + t.desde : '') + ')' : '—') + ' |')); } }
    L.push('', '## Ramsey (cada recorde é um teorema: R(k,k) > n)', '');
    for (const k of [3, 4, 5]) { const r = st.ramsey[k]; L.push('- K' + k + ': ' + (r ? r.n + ' vértices · `' + r.lei + '` · #' + r.autor + ' · ' + r.quando : 'nenhuma coloração ainda') + ' (melhor humano: ' + ALX_RAMSEY_HUMANO[k] + ')'); }
    const T = st.maquinas;
    L.push('', '## Máquinas de Turing (2 símbolos)', '');
    if (T.campeoes) L.push('- campeões rodados até parar: ' + T.campeoes.lista.map(c => 'BB(' + c.n + ') = ' + c.passos.toLocaleString('pt-BR') + ' passos, ' + c.uns + ' uns ' + (c.confere ? '✓' : '✗')).join(' · '));
    for (const n of [2, 3, 4, 5]) if (T.zoo[n]) L.push('- ' + n + ' estados: ' + JSON.stringify(T.zoo[n]) + ' · maior parada achada: ' + (T.recordes[n] ? T.recordes[n].passos + ' passos (' + T.recordes[n].tm + ')' : '—'));
    L.push('', '## MODES — a evolução das leis é aberta?', '', st.modes ? '- ' + st.modes.veredito + ' · novas por 1000 ticks: ' + st.modes.sessoes.map(s => s.porMil).join(', ') : '- ainda sem medida');
    L.push('', '## O que elas quiseram ver (B3 — a curiosidade escolhe a sala)', '');   // [v1.1]
    if (!st.curiosidade.escolhas.length) L.push('- nenhuma escolha ainda');
    for (const x of st.curiosidade.escolhas) L.push('- ' + x.quando + ' (t=' + x.tick + ') → **' + x.sala + '** · ' + x.motivo + (x.top ? ' · ' + x.top.join(', ') + ' recordes/era' : '') + ' · antes: ' + x.fim);
    L.push('- progresso por sala (recorde de z nos guardados · recordes por era, memória de 70%): ' + (Object.entries(st.curiosidade.progresso).map(([k, x]) => k + ' ' + x.recorde + ' · ' + x.recordesPorEra).join(' | ') || '—'));
    { const E = st.curiosidade.escolhas, fimT = E.filter(x => /^tédio/.test(x.fim || '')).length, fimC = E.filter(x => x.fim === 'era completa').length;   // [v1.2 Fase 3]
      L.push('- como as eras acabaram (últimas ' + E.length + ' escolhas): tédio ' + fimT + ' · era completa (a sala ensinou até o fim) ' + fimC + ' · escolhas por progresso ' + E.filter(x => x.motivo === 'CURIOSIDADE').length + ' · portas novas ' + E.filter(x => /nunca vista|NOVIDADE/.test(x.motivo)).length);
      L.push('> pré-registro H-PROGRESSO (v1.2): aparece uma era que termina "era completa" (não por tédio) e a curiosidade volta a uma sala que ensinou antes de abrir todas as novas. Falsificação: em 6 sessões, toda era acaba em tédio.'); }
    { const F = st.fisica || {};
      L.push('', '## A física delas (B6 — sondas "tN op y": o mundo × a matemática)', '', '- sondas ' + (F.sondas | 0) + ' · discordâncias ' + (F.discordancias | 0) + ' · erros do mundo (não contam) ' + (F.errosDoMundo | 0) + ' · intervalo atual ' + F.intervalo + ' ticks' + (F.porOperador ? ' · por operador (discordâncias/sondas): ' + Object.entries(F.porOperador).map(([o, v]) => o + ' ' + v).join(' · ') : ''));
      for (const c of F.casos || []) L.push('  - ' + c.quando + ' #' + c.entidade + ': ' + c.conta + ' → matemática ' + JSON.stringify(c.matematica) + ' × mundo ' + JSON.stringify(c.mundo) + (c.tipoMundo ? ' (' + c.tipoMundo + ')' : '') + ' (distância ao campo ' + c.prof + '/10 do raio' + (c.quiral !== undefined ? ', no campo: ' + (c.quiral ? 'sim' : 'não') : '') + ')' + (c.redefinidos && c.redefinidos.length ? ' · redefinidos: ' + c.redefinidos.join(', ') : ''));
      if (!(F.discordancias >= 10)) L.push('- a sala abre com ≥ 10 discordâncias e ≥ 10 concordâncias' + (F.sondas >= 200 && !F.discordancias ? ' — até aqui a física delas é a nossa (nenhum campo de quiralidade nem operador redefinido apareceu nas sondas)' : '')); }
    { const C = this._cons;
      L.push('', '## O consultor de eventos (B10 — pontuação logarítmica contra o próprio mercado, fora da amostra)', '');
      if (!C) L.push('- sem fotos de mercado ainda');
      else if (C.erro) L.push('- erro: ' + C.erro);
      else {
        const f = P => P.n ? P.n + ' mercados · ' + (P.media >= 0 ? '+' : '') + P.media + ' nats por mercado (z ' + P.z + ', ' + P.grupos + ' grupos) → ' + P.veredito : P.veredito;
        L.push('- calibração walk-forward: ' + f(C.calibracao), '- a lei delas como testemunha: ' + (C.leiDelas.n !== undefined ? f(C.leiDelas) + ' · `' + C.leiDelas.lei + '`' : C.leiDelas.veredito), '- ' + C.nota);
        for (const a of C.abertos.slice(0, 6)) L.push('  - [' + a.fonte + '] ' + a.titulo + ' · mercado ' + Math.round(100 * a.p) + '%' + (a.q !== null ? ' · consultor ' + Math.round(100 * a.q) + '%' : '') + (a.qLei !== null ? ' · com a lei ' + Math.round(100 * a.qLei) + '%' : '') + ' · fecha ' + a.fecha);
      } }
    L.push('', '## Auditor (o mundo calcula como a matemática?)', '', '- testes ' + st.auditor.testes + ' · iguais ' + st.auditor.iguais + ' · divergências ' + this._m.auditor.divergencias.length + ((this._m.auditor.fisAlt | 0) ? ' · com operador redefinido (física alterada, não erro): ' + (this._m.auditor.fisAlt | 0) + ' no total' : ''));   // [R4]
    for (const d of st.auditor.divergencias) L.push('  - ' + d.quando + ' #' + d.entidade + ' tN = ' + d.tN + ': matemática ' + JSON.stringify(d.matematica) + ' × mundo ' + JSON.stringify(d.mundo) + (d.tipoMundo ? ' (' + d.tipoMundo + ')' : '') + (d.redefinidos ? ' · redefinidos agora: ' + (d.redefinidos.length ? d.redefinidos.join(', ') : 'nenhum') : '') + (d.quiral !== undefined ? ' · no campo de quiralidade: ' + (d.quiral ? 'sim' : 'não') : '') + ' · `' + d.lei.slice(0, 140) + '`');
    { const C = typeof window !== 'undefined' ? window.confluencia : null; if (C && typeof C.dossie === 'function') { try { L.push('', '## Salas por linhagem e o gargalo comum (C.O.N.F.L.U.Ê.N.C.I.A.)', '', ...C.dossie()); } catch (_) {} } }   // [CONF-R1]
    if (st.radar) L.push('', '## Radar (domínios em alta, ' + st.radar.dia + ')', '', '- ' + st.radar.lista.join(', '));
    L.push('', '## Fontes', '', '- ' + Object.entries(st.fontes).map(([k, v]) => k + ': ' + (v.ok ? 'ok ' + v.ok : 'erro ' + v.erro)).join(' · ') + ' · gateway: ' + st.gateway);
    L.push('', '## Eventos', ''); for (const e of this._ev.slice(0, 12)) L.push('- t=' + e.t + ' [' + e.tipo + '] ' + e.msg);
    return L.join('\n');
  }
  _injetarUI() {
    if (typeof document === 'undefined') return;
    const montar = () => {
      if (document.getElementById('alxPanel')) return;
      const box = document.createElement('div'); box.id = 'alxPanel'; box.className = 'controls-panel';
      box.style.cssText = 'width:100%;max-width:900px;margin-bottom:20px;border:2px solid #b08cf0;font-family:"Courier New",monospace;';
      box.innerHTML = '<h3 style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>🏛 A.L.E.X.A.N.D.R.I.A. · o museu das salas</span><span>' +
        '<button id="alxToggle" style="font-size:0.8em;padding:4px 8px;">Mostrar/Esconder</button> <button id="alxDiario" style="font-size:0.8em;padding:4px 8px;">Diário</button></span></h3>' +
        '<div id="alxBody" style="display:none;font-size:0.82em;line-height:1.45;"><div id="alxEstado" style="color:#dcccff;margin-bottom:6px;"></div><div id="alxSalas" style="overflow-x:auto;"></div><div id="alxEv" style="color:#bbb;max-height:200px;overflow-y:auto;margin-top:6px;"></div>' +
        '<textarea id="alxOut" readonly style="display:none;width:100%;height:240px;margin-top:8px;background:#120d1c;color:#dcccff;border:1px solid #5a4a80;font-size:0.85em;"></textarea></div>';
      const anc = document.getElementById('ramPanel') || document.getElementById('eratosthenes-visor') || document.getElementById('chiefButtonPanel');
      if (anc && anc.parentNode) anc.insertAdjacentElement('afterend', box); else document.body.appendChild(box);
      this._ui = { open: false, box }; const $ = id => box.querySelector('#' + id);
      $('alxToggle').onclick = () => { this._ui.open = !this._ui.open; $('alxBody').style.display = this._ui.open ? 'block' : 'none'; if (this._ui.open) this._render(); };
      $('alxDiario').onclick = () => { const md = this.diario(), ta = $('alxOut'); ta.value = md; ta.style.display = 'block'; if (!this._ui.open) $('alxToggle').click(); try { navigator.clipboard?.writeText(md).catch(() => {}); } catch (_) {} };
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
  }
  _render() {
    if (!this._ui || !this._ui.box) return; const $ = id => this._ui.box.querySelector('#' + id), st = this.getStats(), esc = s => String(s).replace(/</g, '&lt;'), p = x => x === null || x === undefined ? '—' : Math.round(100 * x) + '%';
    $('alxEstado').textContent = (st.era ? 'Sala aberta: ' + st.era.nome + ' (faltam ' + st.era.ticksRestantes + ' ticks) — oA = ' + st.era.oA + ' · oB = ' + st.era.oB + ' · oV = ' + st.era.oV : 'Nenhuma sala pronta ainda') +
      ' · Ramsey K4: ' + (st.ramsey[4] ? st.ramsey[4].n : '—') + '/17 · K5: ' + (st.ramsey[5] ? st.ramsey[5].n : '—') + '/42 · auditor ' + st.auditor.iguais + '/' + st.auditor.testes + ' iguais · física: ' + ((st.fisica && st.fisica.discordancias) | 0) + ' discordâncias em ' + ((st.fisica && st.fisica.sondas) | 0) + ' sondas · última escolha: ' + (st.curiosidade.escolhas.length ? st.curiosidade.escolhas[st.curiosidade.escolhas.length - 1].sala + ' (' + st.curiosidade.escolhas[st.curiosidade.escolhas.length - 1].motivo + ')' : '—') + (st.consultor && st.consultor.calibracao ? ' · consultor: ' + st.consultor.calibracao.veredito : '') + ' · ' + (st.modes ? 'MODES: ' + st.modes.veredito : 'MODES: medindo') + ' · gateway: ' + st.gateway
      + (() => { try { const C = window.confluencia; return C && typeof C.resumoCurto === 'function' ? ' · ' + C.resumoCurto() : ''; } catch (_) { return ''; } })();   // [CONF-R1]
    $('alxSalas').innerHTML = '<table style="width:100%;border-collapse:collapse;"><tr style="color:#b08cf0;"><td>sala</td><td>linhas</td><td>eras</td><td>referência</td><td>melhor lei delas</td></tr>' +
      st.salas.map(s => '<tr' + (st.era && st.era.sala === s.id ? ' style="color:#ffe08a"' : '') + '><td>' + esc(s.nome) + (s.placebo ? ' ⚗' : '') + '</td><td>' + s.linhas + '</td><td>' + s.eras + '</td><td>' + (s.referencia ? esc(s.referencia.lei) + ' ' + p(s.referencia.E) + '/' + p(s.referencia.H) : '—') + '</td><td>' + (s.melhor ? esc(s.melhor.status + ' ' + s.melhor.lei) + ' ' + p(s.melhor.E) + '/' + p(s.melhor.H) + (s.abaixoDaRegua ? ' ⚠ abaixo da régua' : '') + esc(this._seloSala(s)) : '—') + '</td></tr>').join('') + '</table>';
    $('alxEv').innerHTML = this._ev.slice(0, 16).map(e => '<div' + (/RAMSEY|BUG|ERA/.test(e.tipo) ? ' style="color:#ffe08a"' : '') + '>t=' + e.t + ' [' + e.tipo + '] ' + esc(e.msg) + '</div>').join('') || '<div>Nada ainda.</div>';
  }
}
