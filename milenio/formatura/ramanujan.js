// ./js/modules/cognitive_accelerator/ramanujan.js
// ════════════════════════════════════════════════════════════════════════════════════════════════════════
//  R.A.M.A.N.U.J.A.N. — C: "a matemática que ninguém ensinou" (27/10/2026)
// ════════════════════════════════════════════════════════════════════════════════════════════════════════
//  ANALOGIA
//   Em 1913 Ramanujan, quase sem formação, mandou a Hardy uma carta com ~120 fórmulas sem prova. Hardy disse que algumas
//   "tinham de ser verdadeiras, porque se não fossem ninguém teria a imaginação de inventá-las" — e outras estavam erradas.
//   As criaturas são o Ramanujan; este módulo é o Hardy; o Diário é a resposta à carta.
//
//  DECISÕES DO OPERADOR (27/10): 1 A+B+C · 2 D · 3 A (+C quando provada) · 4 B
//   1A teoremas (leis que valem para todo número) · 1B um professor que não fala (o CRISTAL: acende em certos números, por
//   uma regra escondida que muda por era) · 1C conceitos que ninguém pôs, reconhecidos depois por um catálogo
//   2D energia SÓ quando o sistema prova · 3A o que for provado entra na biblioteca de conceitos (M.A.C.R.O.S.) · 4B a
//   confirmação de uma lei de número paga menos quanto mais vazia ela for
//
//  O QUE FAZ
//   CRISTAL   tL = regra(tN) no contexto de toda criatura (via ERATOSTHENES.getContextAugment). A regra vem do catálogo, muda a
//             cada ERA_TICKS, nunca é anunciada; o painel mostra qual é (glass-box para o operador, não para elas).
//   COLETOR   lê currentHypothesis e as memórias recentes; separa as "leis de número" (só tN, tL, algarismos, + − × ÷ % //,
//             relações, e/ou/não/implica, abs/sqrt/is_even/is_odd).
//   HARDY     (Worker) lê a lei com a MESMA gramática do parser delas e julga:
//             TEOREMA   verdadeira em todo inteiro testado (2..2000, 2000..6000, 100000..102000), usa resto/paridade, e NÃO vazia
//                       (nulo dos restos: com restos sorteados ela falha em ≥ 2% dos casos — a verdade vem da estrutura de n)
//             PROVADO   teorema cuja verdade só depende do resto de tN por M (polinômios dentro de %, sinal fixo para n ≥ 2):
//                       conferir os M restos em aritmética exata (BigInt) é PROVA, não amostra
//             ÁLGEBRA   vale até para números quebrados (identidade algébrica: verdadeira, mas elementar)
//             FAIXA     só vale porque tN começa em 2 ("tN > 1") · VAZIA: continua valendo com um resto sorteado no lugar de cada
//                       "P(tN) % m" (não diz nada sobre n: "tN % 1 = 0", "tN % 4 < 9") · FALSA: contraexemplo
//             CLASSIF.  lei com tL: a previsão é o valor de tL que a torna verdadeira; acerto EQUILIBRADO (não se engana com o
//                       "sempre não") nos números vistos (2–1999), perto (2000–6000) e longe (100000+), metade "sim" e metade
//                       "não" em cada faixa, contra a regra do cristal
//             CONCEITO  o que a lei seleciona é reconhecido no catálogo (~60 famílias), mesmo quando não era o que o cristal pedia
//   PRÊMIO    (2D) energia só com PROVA: teorema PROVADO (pelos restos), classificador provado igual à regra pelos restos, ou
//             classificador que acerta a regra nas 3 faixas disjuntas (≥ 95% equilibrado, ≥ 300 números por faixa: por acaso, não). 1ª criatura: +30; quem
//             depois também carregar a lei: +10, uma vez por criatura.
//   FATOR     (4B) fatorConfirmacao(keys): o +2 de energia da confirmação vira +2 × fator (VAZIA 0,1 · FAIXA 0,2 · ÁLGEBRA 0,6 ·
//             TEOREMA 1 · classificador: 2·(acerto equilibrado − 0,5), mín. 0,1). Lei fora do escopo ou ainda não julgada: 1.
//   CONJECTURA comporConjectura(entidade): com prob. 0,05 (máx. 4 a cada 40 ticks) a hipótese nova é uma conjectura de número
//             montada de formas comuns (n², n²−n, n(n+1), (n+a)(n+b)… com resto, paridade, comparação). A verdade não é dada:
//             quem decide é o Hardy e a seleção. Sem isso, tN entra em ~1 hipótese a cada milhares.
//   PALAVRA   (3A) lei provada → window.macros.ingestExpression(keys, autor) a cada criatura que a carrega (a biblioteca de conceitos
//             decide se vira mac_* pelas regras dela).
//  v1.1.0 (28/10) — C2(a), O LAÇO (M.A.N.I.V.E.L.A.)
//   HARDY     lê Σ/Π(k, limite, corpo) com vírgulas (a mesma gramática do parser delas). Lei com laço é COMPILADA para JS no Worker
//             (só símbolos da tabela → código de lista fechada) e conferida até n = 102000; orçamento 2·10⁶ voltas por número e
//             4·10⁸ por julgamento — o que passa disso é CARO (não conta como falso). Laço não se prova pelos restos: TEOREMA com laço
//             fica VERIFICADO; CLASSIFICADOR com laço pode ser COMPROVADO (3 faixas disjuntas) e ganha o prêmio. Vacuidade de lei com
//             laço: constantes trocadas (o nulo dos restos não se aplica a "n % k").
//   CONJECTURA 40% com laço: Σ/Π(k, n ou √n, termo REL termo) REL dígito, termos comuns em k e n. 25% é a BUSCA LOCAL: a melhor carta da
//             era (classificador ≥ 60% equilibrado) com um símbolo trocado — a gradiente que o acaso puro não tem.
//   3A DIRETO na 1ª prova de um classificador, o predicado (sem "tL =") vai para window.macros.adotarProvada → candidato a conceito.
//  v1.3.0 (28/10) — C2(b), O CRISTAL DA NATUREZA (decisões do operador: 1A distinguir real de inventado · 2A inventado com a mesma ordem de
//   grandeza · 3B USGS + países + Wikidata). ANALOGIA: Newcomb (1881) viu que as primeiras páginas da tábua de logaritmos gastavam mais —
//   número da natureza começa com 1 em 30% das vezes. Ninguém pôs isso no Pytronicos: aqui tudo era sorteado uniforme.
//   tR = um número (do mundo, colhido pelo P.O.R.T.O.L.A.N.O. v1.1, ou INVENTADO pareado: mesma década e mesmas casas, posição uniforme);
//   tV = verdadeiro se veio do mundo. Por criatura, janela de 40 ticks, O(1) (ERATOSTHENES v1.2 põe no contexto). Fonte mostrada = era
//   da natureza (troca a cada 6000 ticks). 3/5 de cada fonte são VISTOS, 2/5 GUARDADOS (régua do nunca visto).
//   HARDY: lei "tV = P(tR)" → acerto equilibrado real × inventado, z nos vistos, nos guardados e em cada outra fonte. FONTE_COMPROVADA =
//   z ≥ 3 em vistos E guardados; NATUREZA_COMPROVADA = isso + ≥ 2 outras fontes. Traços reconhecidos (phi ≥ 0,6): Benford (1º algarismo),
//   arredondamento humano (termina em 0/5), cauda (pequeno na fonte), paridade. Teto de referência: o "1º algarismo ≤ 3" na fonte.
//   Prêmio (2D) nas comprovadas; fator 4B = 10·(acerto − 0,5) (60% já paga inteiro); conjecturas: 35% sobre o mundo quando há fonte,
//   em notação posicional (resto, casa, quantas casas, 1ª casa — via Π/Σ do laço). O compositor sabe "algarismo", não sabe Benford.
//  v1.2.0 (28/10) — O LUGAR CERTO (lição do E.S.P.E.L.H.O. XO-R12 e do P.L.U.T.U.S. R5, repetida por mim no C1)
//   A conjectura era composta em generateInternalExpressionAttempt, que quase sempre gera FRASE (validateAndParseExpression sem sequência) e só
//   raramente hipótese (o palácio da mente só chama quando mutateSymbolicMemory não devolve nada). No hub real: ~800 conjecturas propostas em
//   1h45 → 4 leis colhidas. Agora o gancho mora no palácio da mente, ao lado do P.L.U.T.U.S. (trecho R2): a conjectura VIRA hipótese, vai ao
//   testHypothesis, e o coletor a encontra (entity.currentHypothesis devolve a atual ou a última testada, ≤ 600 ticks). Prob. 0,15 (museDose).
//   fatorConfirmacao(keys, entidade): quem CONFIRMA uma lei já provada recebe o prêmio ali mesmo (trecho R3). Funil no getStats:
//   conjecturas propostas → colhidas de uma criatura → julgadas. A semente da busca local é sempre uma lei que uma criatura carregou.
//  v1.4.0 (28/10) — A, A MARÉ / O RELÓGIO DE FORA (decisões do operador: 1C primeiro o relógio de fora, depois a maré · 2A nada revelado,
//   o testemunho chega com quem volta da Arca · 3A sobrevivência + energia só com a lei provada). Dados e fuga: M.A.R.É. (mare.js).
//   hM = minuto de vida de um mundo anterior · hH = a hora lá fora naquele minuto · hV = aquele mundo ainda vivia T minutos depois?
//   HARDY: lei "hV = P(hM, hH)" → acerto equilibrado (vive × acaba) nos mundos VISTOS e nos GUARDADOS (nunca mostrados), z com erro
//   padrão JACKKNIFE POR SESSÃO (os minutos de um mesmo mundo não são independentes). MARÉ_COMPROVADA = z ≥ 3, acerto ≥ 55% e
//   cobertura ≥ 90% nos dois. Referência glass-box: a melhor "hV = (hM < c)" nos vistos, conferida nos guardados (a tábua mais simples).
//   Prêmio 2D nas comprovadas; fator 4B = 4·(acerto − 0,5); conjecturas: 25% sobre a maré quando o livro está aberto (minuto, hora,
//   hora % d contra constantes 0–81). leiDaMare(e) e preverMare(keys, hM, hH) servem a FUGA do M.A.R.É. (Hardy local, mesma gramática).
//  v1.5.0 (28/10) — AS SALAS DO MUSEU (A.L.E.X.A.N.D.R.I.A.: "quero que me entregue todos").
//   oA, oB, oV = variáveis GENÉRICAS cujo sentido muda com a sala da era (pulso, prever, atenção, mercados, bitcoin, autômatos, zeta,
//   código, Mandelbrot, Collatz, placebo SHA-256, regra 30, luz, decifra, Ramsey). Lei "oV = P(oA, oB)" → julgada contra a sala:
//   acerto equilibrado nos VISTOS e nos GUARDADOS, z com erro jackknife POR GRUPO (dia, artigo, regra-equivalente, região...).
//   SALA_COMPROVADA = z ≥ 3, ≥ 55%, cobertura ≥ 90% nos dois. Na sala PLACEBO (SHA-256 × acaso) uma lei "comprovada" é
//   FALSA_DESCOBERTA: não paga, é contada — mede quantas vezes esta régua se engana.
//   RAMSEY: a lei É uma coloração de K45 (cor de {i, j} = o valor de oV que torna a lei verdadeira); o Hardy acha, EXATAMENTE, o maior
//   n sem K3/K4/K5 de uma cor (cada recorde é um teorema: R(k,k) > n). RAMSEY_PROVADO = 5 (K3) ou 17 (K4) ou ≥ 37 (K5) — os
//   melhores humanos são 5, 17 e 42; 43 seria matemática nova.
//   CASTOR: toda lei julgada tem suas subfrases FECHADAS (sem variável livre) avaliadas: o maior número que uma frase de N nós diz
//   (o Busy Beaver da língua delas), com recorde por tamanho. Conjecturas fechadas com Σ/Π (4%).
//   ecologia() (por sessão: leis novas, provadas, complexidade, entropia dos tipos) para o MODES; avaliarLei() para o AUDITOR.
//  v1.7.0 (29/10) — ELEGÂNCIA COMO RÉGUA (Fase 2 do plano). Analogia: o aluno que acerta com uma conta de três páginas; o professor não
//   tira ponto, mas escreve ao lado a conta de uma linha — e a turma vê as duas. Toda lei julgada ganha o COMPRIMENTO (símbolos). Lei de
//   família de restos (pares, ímpares, múltiplos, n ≡ r mod m) PROVADA como classificador e com o conceito em ≥ 99,9% ganha a FORMA CURTA
//   que a língua delas permite (s1 = "(tN·(tN+9)) % 6 = 0", 11 símbolos → "tN % 3 = 0", 5). Só registro: nada é injetado na cultura e
//   nada é pago (H-CURTA: a mais curta se espalha mais por si?). Também avisa o O.L.H.O. de cada prêmio e põe o diário dele no diário.
//  v1.6.2 (29/10) — a hora de cada minuto da maré vem corrigida pelas pausas (hh, da Maré 1.1.1); o carimbo do juiz fica em RAM_JUIZ = 1.6.1
//   (nenhum juízo é refeito por esta versão).
//  v1.6.1 (29/10) — juízos carimbados com a versão do juiz (Hardy novo refaz os juízos; prêmios pagos não se repetem).
//  v1.6.0 (28/10) — AS BRECHAS (D-2026-10-28-12; operador: "me entregar todas as brechas que falta")
//   B4  veredito(keys): o julgamento SÓ LEITURA (não paga prêmio, não conta exame, não entra na fila) → o O.R.A.C.L.E. [OR-R2] para de ensinar
//       o que o Hardy chamou de VAZIA/FAIXA/FALSA/ACASO. É a diferença entre o fatorConfirmacao (o caixa que paga) e o boletim (que só se lê).
//   B3  a CURIOSIDADE escolhe a fonte do cristal da natureza (e o museu escolhe a sala, em alexandria.js): amostragem de Thompson sobre
//       "degraus por era" (quantas vezes uma lei bateu o recorde de z nos guardados daquela fonte), com memória que esquece 30% por era.
//       Progresso de aprendizagem (Oudeyer, Kaplan & Hafner 2007): nem a fonte mais fácil (já resolvida) nem a mais difícil (ruído).
//       1 escolha em 6 é sorteio (controle); fonte nunca vista vem primeiro. notaJuizo(r) avisa o museu de cada lei de sala julgada.
//   B7  O QUE UMA DESCOBRIU VIRA SENTIDO DE TODAS (O-RAM-3C; o EI-4 adiava "até a 1ª prova" — o operador pediu tudo agora: o instalador fica
//       DORMENTE até a 1ª prova). O predicado do 1º classificador PROVADO/COMPROVADO entra num de 3 lugares fixos: s1, s2, s3 (símbolos
//       var_sentido_1..3; trecho S1 no HTML). Valor = o predicado no tN da criatura (Hardy local, cache). Um lugar ocupado NUNCA muda de
//       sentido (uma lei com s1 não pode mudar de significado entre sessões); esquecerSentidos() é só do operador. Para o Hardy, s1 é
//       expandido no predicado (como um conceito mac_*): "tL = (s1 and is_even(tN))" é julgada em símbolos-base. Catraca medida:
//       degrausEmprestados = leis PROVADAS que usam um sentido (subiram no degrau de outra). Ablação: window.ramanujanSentidosOff = true.
//   B9  hS = o sinal do aparelho (ms por tick naquele minuto do mundo que acabou), gravado pelo M.A.R.É. v1.1; lei com hS só é julgada nos
//       mundos que o gravaram (status SEM_SINAIS até haver ≥ 3 vistos e 2 guardados). preverMare(keys, hM, hH, hS).
//   B5  reverificar(keys, de): a PROVA QUE VIAJA. Lei vinda de outro mundo é julgada AQUI pelo mesmo Hardy (Worker): o que se confere não
//       precisa de confiança (Necula 1997, código que carrega a prova). O juízo fica guardado com deFora = mundo de origem e NUNCA paga
//       (nem prêmio, nem palavra, nem sentido): a parede continua — de fora não vem energia nem recompensa.
//   B8  notaProva(e): cada prêmio avisa o P.A.L.I.M.P.S.E.S.T.O. (a 2ª régua da herança: leis provadas por 1000 ticks de portador).
//  BIG_O: tick O(N·k) leve a cada 30 frames (N criaturas, k ≤ 12 memórias); julgamento no Worker O(3000 avaliações + 30 variantes ×
//         300 + M restos, M ≤ 10^6); fatorConfirmacao/juizo O(1) (cache por hash).
//  CAIXA_MARK: 'RAMANUJAN'. IO_EXTERNAL: nenhum. GLASS_BOX: getStats() O(1), diario(), painel abaixo do ERATOSTHENES.
//  ABLAÇÃO: window.ramanujanOff = true (sem cristal, sem conjecturas, fator 1, sem prêmios).
// ════════════════════════════════════════════════════════════════════════════════════════════════════════

const RAM_VERSAO = '1.8.8';   // 1.8.8 (01/01/2027, LAUREA-R1): a régua sobe nas salas comprovadas (ABAIXO_DA_REGUA) e cada sala paga só a sua campeã; o juiz (RAM_JUIZ) é o mesmo, nenhum juízo guardado se perde
  //   // 1.8.7 (30/12, DONA): o C.E.R.N.E. creditou um achado a "#null". Lei pedida por outro módulo, ou por quem acabou de morrer, entrava na fila sem autora; agora procura quem a carrega na cabeça, e quem morreu continua autora · 1.8.6 (01/12, CERNE-A2b): na sala alta o controle são todas as linhas de mesmo sinal da faixa (cerne._controleAltoTodas) · 1.8.5 (01/12, CERNE-A2): a sala 'colisor_alto' leva o controle de mesmo sinal da mesma faixa (cerne._controleAlto) · 1.8.4 (01/12, MG-PROMO-4, PROMOVIDO PELO OPERADOR): a régua de DESCOBERTA vencedora do M.A.G.I.S.T.E.R. (sombra des-389-0, 30/11 23:30: canários nunca vistos 15×9 achados, 0×0 falsas, p 0,0156; cofre do CMS passou) vira OFICIAL no juízo de sala: bootstrap por grupo (60 reamostras, semente fixa), z ≥ 2 na normal, acerto ≥ 0,59, cobertura ≥ 0,9, ≥ 3 grupos, grupos de vistos e guardados disjuntos, controle limpo com z ≥ 1. A jackknife (t de Student) vira a sombra (window.__hardySombraBin). O z mostrado e a barra global continuam na jackknife. Ablação: window.hardyJackknife = true · 1.8.3 (01/12, MG-PROMO-2 REVERTIDO): a binomial VOLTA para a sombra (oficial = jackknife, como antes). Erro meu no 1.8.2: o M.A.G.I.S.T.E.R. 1.1.5 já tinha medido que a binomial APROVA lei presente em só 3 de 12 grupos (jackknife: APRENDENDO, z 1,74; binomial: COMPROVADA, z 8,87); o método vencedor de 30/11 era OUTRO (bootstrap, grupos disjuntos, baMin 0,59) e a réplica do M.A.G.I.S.T.E.R. (jackknife) desencontrou do Hardy (4/4 → 8/10). Oficial binomial só com window.hardyBinomial = true · 1.8.2 (30/11, MG-PROMO-2, REVERTIDO): a régua BINOMIAL passa a OFICIAL no juízo de sala, por pedido do operador sobre a proposta do M.U.S.E. (MAGISTER-descoberta: canários nunca vistos 17×12 achados, 0×0 falsas, p 0,0313; cofre baMin 0,57 → 0,59); a de jackknife vira a SOMBRA (window.__hardySombraBin continua contando o que mudaria). Volta: window.hardyBinomial = false · 1.8.1 (22/11): a sombra binomial vive no WORKER do Hardy (lá não há window): o juízo-sombra volta no resultado e a chave hardyBinomial vai nos argumentos
// 1.8.0 →   // 1.8.0 (22/11, MG-PROMO-1): a estatística BINOMIAL do M.A.G.I.S.T.E.R. entra em SOMBRA no juízo de sala (window.hardyBinomial = true a torna oficial)
// 1.7.2 →   // 1.7.2 (20/11, CONF-R1): lei de sala julgada contra a sala que a AUTORA viu (sala por linhagem da C.O.N.F.L.U.Ê.N.C.I.A.)
// 1.7.1 (13/11): P.R.O.T.Á.G.O.R.A.S. — duelo com a teoria humana nas salas com r[4] (ABAIXO_DA_TEORIA)
const RAM_JUIZ = '1.9.0';   // [OLHO/ERA 2026-11-17] oC…oH nas salas + PARTE MÍNIMA (classe REDUNDANTE) · antes: 1.8.0   // [P7 2026-11-17] sala: corte pela t de Student com (grupos − 1) graus de liberdade · antes: 1.6.1   // [v1.6.2] carimbo do JUIZ: muda só quando o julgamento muda (a 1.6.2 só lê a hora corrigida da maré)
const RAM_ERA_TICKS = 6000;         // ticks por era do cristal
const RAM_P_CONJ = 0.15;            // [v1.2] chance de a HIPÓTESE nova ser uma conjectura (dose ajustável pelo M.U.S.E.: 'ramanujan.pConj'); a mesma do P.L.U.T.U.S. no mesmo lugar
const RAM_CONJ_CAP = 4;             // por janela de 40 ticks
const RAM_P_LACO = 0.4;             // [C2] fração das conjecturas montadas com laço (se o M.A.N.I.V.E.L.A. existe)
const RAM_P_VARIAR = 0.25;          // [C2] fração que é a melhor carta da era com UM símbolo trocado (busca local)
const RAM_P_NAT = 0.35;             // [C2b] fração das conjecturas sobre o número do MUNDO (quando o cristal da natureza tem fonte)
const RAM_NAT_JANELA = 40;          // [C2b] ticks com o mesmo tR por criatura (o tN usa 200)
const RAM_NAT_MIN = 200;            // [C2b] números positivos para uma colheita virar fonte
const RAM_P_MARE = 0.25;
const RAM_P_SALA = 0.3, RAM_P_SALA_RES = 0.7;   // [R9 04/11] na era RESERVADA (colisor/plantio), 70% das conjecturas vão à sala — R8 mediu só 22 induzidas numa sessão             // [v1.5] fração das conjecturas sobre a SALA da era (quando o museu tem uma aberta)
const RAM_P_CASTOR = 0.04;          // [v1.5] conjecturas fechadas com Σ/Π (o castor: frases que dizem números grandes)            // [A] fração das conjecturas sobre a MARÉ (quando o livro do M.A.R.É. está aberto)
const RAM_PREMIO_1 = 30, RAM_PREMIO_N = 10;
const RAM_FILA_MAX = 200, RAM_JUIZOS_MAX = 400, RAM_MEM_POR_CRIA = 12;
const RAM_LS = 'ramanujan_v1';
const RAM_SENTIDOS = 3;            // [v1.6 B7] lugares fixos para sentidos instalados (s1..s3)
const RAM_CTRL_NAT = 1 / 6;        // [v1.6 B3] fração das eras da natureza escolhidas por sorteio (controle da curiosidade)
// [v1.6 B3] amostra Gamma(k, 1) (Marsaglia & Tsang 2000; k < 1 pelo truque U^(1/k)) — a semente da amostragem de Thompson
const _gama = k => { if (k < 1) return _gama(k + 1) * Math.pow(Math.random() || 1e-12, 1 / k); const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d);
  for (;;) { let x, v; do { const u1 = Math.random() || 1e-12, u2 = Math.random(); x = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2); v = 1 + c * x; } while (v <= 0);
    v = v * v * v; const u = Math.random(); if (u < 1 - 0.0331 * x ** 4 || Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v; } };

// ── catálogo: regras do cristal e famílias para reconhecer (texto serializado também para o Worker) ──────────
function __ramCatalogo() {
  const isPrime = n => { if (n < 2) return false; if (n % 2 === 0) return n === 2; if (n % 3 === 0) return n === 3; for (let k = 5; k * k <= n; k += 6) if (n % k === 0 || n % (k + 2) === 0) return false; return true; };
  const isSq = n => { if (n < 0) return false; const r = Math.round(Math.sqrt(n)); return r * r === n; };
  const isTri = n => isSq(8 * n + 1);
  const isFib = n => isSq(5 * n * n + 4) || isSq(5 * n * n - 4);
  const isPow2 = n => n > 0 && Number.isInteger(Math.log2(n));
  const sqFree = n => { for (let p = 2; p * p <= n; p++) if (n % (p * p) === 0) return false; return true; };
  const sum2sq = n => { for (let a = 0; a * a <= n; a++) if (isSq(n - a * a)) return true; return false; };
  const digSum = n => { let s = 0; while (n > 0) { s += n % 10; n = Math.floor(n / 10); } return s; };
  const pal = n => { const s = String(n); return s === s.split('').reverse().join(''); };
  const L = [
    { id: 'par', nome: 'os pares', f: n => n % 2 === 0, mod: 2, era: true, alcance: 'cabe na língua delas (resto por 2 ou is_even)' },
    { id: 'mult3', nome: 'os múltiplos de 3', f: n => n % 3 === 0, mod: 3, era: true, alcance: 'cabe (resto por 3)' },
    { id: 'r1m4', nome: 'n ≡ 1 (mod 4)', f: n => n % 4 === 1, mod: 4, era: true, alcance: 'cabe (resto por 4)' },
    { id: 'r15m6', nome: 'n ≡ 1 ou 5 (mod 6) — sem fator 2 nem 3', f: n => n % 6 === 1 || n % 6 === 5, mod: 6, era: true, alcance: 'cabe (dois restos com "ou")' },
    { id: 'quadrado', nome: 'os quadrados perfeitos', f: isSq, gera: (lo, hi) => { const o = []; for (let k = Math.ceil(Math.sqrt(lo)); k * k < hi && o.length < 400; k++) o.push(k * k); return o; }, era: true, alcance: 'quase cabe (sqrt e // — a tolerância 0,01 de "=" falha longe)' },
    { id: 'triangular', nome: 'os triangulares (1, 3, 6, 10…)', f: isTri, gera: (lo, hi) => { const o = []; for (let k = 1; k * (k + 1) / 2 < hi && o.length < 400; k++) { const t = k * (k + 1) / 2; if (t >= lo) o.push(t); } return o; }, era: true, alcance: 'quase cabe (sqrt de 8n+1)' },
    { id: 'primo', nome: 'os primos', f: isPrime, era: true, alcance: 'só cabe COM laço (contar ou testar divisores); sem laço, não' },
    { id: 'pot2', nome: 'as potências de 2', f: isPow2, gera: (lo, hi) => { const o = []; for (let t = 1; t < hi; t *= 2) if (t >= lo) o.push(t); return o; }, era: true, alcance: 'só cabe com laço (todo divisor > 1 é par)' },
    { id: 'fib', nome: 'os números de Fibonacci', f: isFib, gera: (lo, hi) => { const o = []; for (let a = 1, b = 2; a < hi; [a, b] = [b, a + b]) if (a >= lo) o.push(a); return o; }, era: true, alcance: 'quase cabe (5n²±4 quadrado)' },
    { id: 'livreq', nome: 'os livres de quadrados', f: sqFree, era: true, alcance: 'só cabe com laço (nenhum k² > 1 divide)' },
    { id: 'soma2q', nome: 'as somas de dois quadrados', f: sum2sq, era: true, alcance: 'só cabe com laço duplo (e com √n, para caber no orçamento)' },
    { id: 'digpar', nome: 'soma dos algarismos par', f: n => digSum(n) % 2 === 0, era: true, alcance: 'só cabe com laço (algarismo = n // 10^k % 10; a potência também é laço)' },
    { id: 'pal', nome: 'os palíndromos', f: pal, era: false, alcance: 'só cabe com laço (difícil)' },
    { id: 'composto', nome: 'os compostos', f: n => n > 1 && !isPrime(n), era: false, alcance: '—' },
    { id: 'impar', nome: 'os ímpares', f: n => n % 2 === 1, mod: 2, era: false, alcance: '—' },
  ];
  for (let m = 3; m <= 9; m++) for (let r = 0; r < m; r++) {
    const id = 'r' + r + 'm' + m; if (L.some(x => x.id === id) || (m === 3 && r === 0) || (m === 4 && r === 1)) continue;
    L.push({ id, nome: 'n ≡ ' + r + ' (mod ' + m + ')', f: n => n % m === r, mod: m, era: false, alcance: '—' });
  }
  // [v1.7] a forma mais curta que a língua delas permite (símbolos do teclado delas), só para as famílias de restos
  const resto = (m, r) => ['var_test_n', 'op_mod', 'num_' + m, 'rel_eq', 'num_' + r];
  for (const c of L) {
    if (c.id === 'par') c.curta = ['func_is_even', 'paren_l', 'var_test_n', 'paren_r'];
    else if (c.id === 'impar') c.curta = ['func_is_odd', 'paren_l', 'var_test_n', 'paren_r'];
    else if (c.id === 'mult3') c.curta = resto(3, 0);
    else if (c.id === 'r1m4') c.curta = resto(4, 1);
    else if (c.id === 'r15m6') c.curta = ['paren_l', ...resto(6, 1), 'paren_r', 'op_or', 'paren_l', ...resto(6, 5), 'paren_r'];
    else { const g = /^r(\d)m(\d)$/.exec(c.id); if (g) c.curta = resto(+g[2], +g[1]); }
  }
  return L;
}
// [A 2026-10-28] o Hardy LOCAL (main thread, para a fuga da maré) instancia o mesmo __ramWorker; no Worker este nome vem do texto da fonte
const __RAM_CAT__ = __ramCatalogo;
// [v1.7] símbolos → texto (só para mostrar a forma curta)
const __RAM_SIMB = { var_test_n: 'tN', op_mod: '%', rel_eq: '=', paren_l: '(', paren_r: ')', op_or: 'or', func_is_even: 'is_even', func_is_odd: 'is_odd' };
const _ramTxtK = ks => ks.map(k => __RAM_SIMB[k] || (/^num_\d$/.test(k) ? k.slice(4) : k)).join(' ').replace(/\( /g, '(').replace(/ \)/g, ')').replace(/(is_even|is_odd) \(/g, '$1(');
const _ramComp = ks => Array.isArray(ks) ? ks.filter(k => k !== '?').length : null;

// ════════════════════════════════════════════════════════════════════════════════════════════════════════
//  HARDY — Worker (serializado com toString). Lê a lei com a gramática do parser delas e julga.
// ════════════════════════════════════════════════════════════════════════════════════════════════════════
function __ramWorker(self) {
  'use strict';
  const CAT = __RAM_CAT__();
  const K = {};
  for (let d = 0; d <= 9; d++) K['num_' + d] = { t: 'num', v: String(d) };
  Object.assign(K, {
    var_test_n: { t: 'var', v: 'tN' }, var_test_luz: { t: 'var', v: 'tL' },
    var_test_real: { t: 'var', v: 'tR' }, var_test_natural: { t: 'var', v: 'tV' },   // [C2b] o cristal da natureza
    var_mare_minuto: { t: 'var', v: 'hM' }, var_mare_hora: { t: 'var', v: 'hH' }, var_mare_vive: { t: 'var', v: 'hV' },   // [A] a maré
    var_mare_sinal: { t: 'var', v: 'hS' },   // [v1.6 B9] o sinal do aparelho naquele minuto (ms por tick)
    var_obs_a: { t: 'var', v: 'oA' }, var_obs_b: { t: 'var', v: 'oB' }, var_obs_v: { t: 'var', v: 'oV' },   // [v1.5] as salas do museu
    var_obs_c: { t: 'var', v: 'oC' }, var_obs_d: { t: 'var', v: 'oD' }, var_obs_e: { t: 'var', v: 'oE' }, var_obs_f: { t: 'var', v: 'oF' }, var_obs_g: { t: 'var', v: 'oG' }, var_obs_h: { t: 'var', v: 'oH' },   // [OLHO 17/11] números extras
    op_plus: { t: 'op', v: '+' }, op_minus: { t: 'op', v: '-' }, op_times: { t: 'op', v: '*' }, op_div: { t: 'op', v: '/' }, op_mod: { t: 'op', v: '%' }, op_intdiv: { t: 'op', v: '//' },
    op_and: { t: 'b', v: 'and' }, op_or: { t: 'b', v: 'or' }, op_not: { t: 'b', v: 'not' }, op_implies: { t: 'b', v: 'implies' },
    rel_eq: { t: 'rel', v: '=' }, rel_neq: { t: 'rel', v: '!=' }, rel_lt: { t: 'rel', v: '<' }, rel_gt: { t: 'rel', v: '>' },
    paren_l: { t: '(', v: '(' }, paren_r: { t: ')', v: ')' }, const_true: { t: 'bc', v: true }, const_false: { t: 'bc', v: false },
    func_abs: { t: 'fn', v: 'abs' }, func_sqrt: { t: 'fn', v: 'sqrt' }, func_is_even: { t: 'fn', v: 'is_even' }, func_is_odd: { t: 'fn', v: 'is_odd' }, func_id: { t: 'fn', v: 'id' },
    // [C2 2026-10-28] o laço (M.A.N.I.V.E.L.A.): Σ/Π(variável, limite, corpo), k/j ligadas, vírgula entre argumentos
    func_soma: { t: 'laco', v: 'Σ' }, func_prod: { t: 'laco', v: 'Π' }, var_laco_k: { t: 'var', v: 'k' }, var_laco_j: { t: 'var', v: 'j' }, ',': { t: ',', v: ',' }
  });
  // ── parser: a MESMA precedência do validateAndParseExpression (implies > or > and > relação única > + − > × ÷ // % > not > fator) ──
  function parse(keys) {
    const tk = keys.filter(k => k !== '?').map(k => { const x = K[k]; if (!x) throw new Error('símbolo fora da língua dos números: ' + k); return x; });
    let i = 0;
    const peek = () => tk[i], eat = () => tk[i++];
    const is = (t, v) => tk[i] && tk[i].t === t && (v === undefined || tk[i].v === v);
    const expect = (t) => { if (!is(t)) throw new Error('esperava ' + t); i++; };
    const fator = () => {
      const t = peek(); if (!t) throw new Error('fim inesperado');
      if (is('op', '-')) { eat(); return { y: 'neg', a: fator() }; }
      if (is('op', '+')) { eat(); return fator(); }
      if (is('(')) { eat(); const e = ou(); expect(')'); return e; }
      if (t.t === 'num') { eat(); return { y: 'num', v: Number(t.v) }; }
      if (t.t === 'var') { eat(); return { y: 'var', v: t.v }; }
      if (t.t === 'bc') { eat(); return { y: 'bc', v: t.v }; }
      if (t.t === 'fn' || t.t === 'laco') {
        eat(); expect('('); const a = []; if (!is(')')) { a.push(ou()); while (is(',')) { eat(); a.push(ou()); } } expect(')');
        if (t.t === 'fn') return { y: 'fn', f: t.v, a };
        if (a.length !== 3 || a[0].y !== 'var' || (a[0].v !== 'k' && a[0].v !== 'j')) throw new Error('laço malformado (precisa de variável k/j, limite, corpo)');
        return { y: 'laco', op: t.v, v: a[0].v, lim: a[1], corpo: a[2] };
      }
      throw new Error('símbolo inesperado ' + t.v);
    };
    const unario = () => { if (is('b', 'not')) { eat(); return { y: 'not', a: unario() }; } return fator(); };
    const mult = () => { let l = unario(); while (peek() && peek().t === 'op' && /^(\*|\/|\/\/|%)$/.test(peek().v)) { const o = eat().v; const r = unario(); if (o !== '*' && r.y === 'num' && r.v === 0) throw new Error('divisão/resto por zero literal'); l = { y: 'bin', o, l, r }; } return l; };
    const soma = () => { let l = mult(); while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) { const o = eat().v; l = { y: 'bin', o, l, r: mult() }; } return l; };
    const rel = () => { const l = soma(); if (peek() && peek().t === 'rel') { const o = eat().v; return { y: o === '=' ? 'eq' : 'bin', o, l, r: soma() }; } return l; };
    const e_ = () => { let l = rel(); while (is('b', 'and')) { eat(); l = { y: 'bin', o: 'and', l, r: rel() }; } return l; };
    const ou = () => { let l = e_(); while (is('b', 'or')) { eat(); l = { y: 'bin', o: 'or', l, r: e_() }; } return l; };
    const impl = () => { let l = ou(); while (is('b', 'implies')) { eat(); l = { y: 'bin', o: 'implies', l, r: ou() }; } return l; };
    const ast = impl(); if (i !== tk.length) throw new Error('sobrou símbolo depois da expressão');
    return ast;
  }
  const ERR = Symbol('err');
  const _oX = v => { const ix = v && v.length === 2 && v[0] === 'o' ? 'CDEFGH'.indexOf(v[1]) : -1, e = H.mc.e; return ix >= 0 && e && typeof e[ix] === 'number' && Number.isFinite(e[ix]) ? e[ix] : ERR; };   // [OLHO 17/11] oC…oH (avaliador)
  // ── [C2 2026-10-28] LEI COM LAÇO: compilada para JS (só símbolos da tabela K → código de uma lista fechada; nada de texto livre) ──
  // Mesma semântica do ev abaixo. Orçamento por número ORC_N (a verdade matemática, não o bolso da criatura: o Hardy confere
  // Σ(k, tN, …) até n = 102000) e por julgamento ORC_TOT; o que passa disso é CARO (não conta como falso nem como erro).
  const CARO = Symbol('caro'), ORC_N = 2000000, ORC_TOT = 400000000;
  const H = { b: 0, tot: 0, mc: { m: 0, h: 0, x: 0, y: 0, s: null, e: null }, ERR: { erro: 1 }, CARO: { caro: 1 },   // [A] mc = o exemplo da maré em avaliação
    solta() { throw H.ERR; },
    ex(i) { const e = H.mc.e; if (!e || typeof e[i] !== 'number' || !Number.isFinite(e[i])) throw H.ERR; return e[i]; },   // [OLHO 17/11] oC…oH (lei compilada)
    n2(x, y) { if (typeof x !== 'number' || typeof y !== 'number') throw H.ERR; },
    b2(x, y) { if (typeof x !== 'boolean' || typeof y !== 'boolean') throw H.ERR; },
    add(x, y) { H.n2(x, y); return x + y; }, sub(x, y) { H.n2(x, y); return x - y; }, mul(x, y) { H.n2(x, y); return x * y; },
    div(x, y) { H.n2(x, y); if (y === 0) throw H.ERR; return x / y; }, idiv(x, y) { H.n2(x, y); if (y === 0) throw H.ERR; return Math.floor(x / y); },
    mod(x, y) { H.n2(x, y); if (y === 0) throw H.ERR; return x % y; }, lt(x, y) { H.n2(x, y); return x < y; }, gt(x, y) { H.n2(x, y); return x > y; },
    and(x, y) { H.b2(x, y); return x && y; }, or(x, y) { H.b2(x, y); return x || y; }, imp(x, y) { H.b2(x, y); return !x || y; }, ne(x, y) { return x !== y; },
    eq(x, y) { if (typeof x === 'number' && typeof y === 'number') return Math.abs(x - y) < 0.01; if (typeof x === 'boolean' && typeof y === 'boolean') return x === y; throw H.ERR; },
    neg(x) { if (typeof x !== 'number') throw H.ERR; return -x; }, not(x) { if (typeof x !== 'boolean') throw H.ERR; return !x; },
    f_abs(x) { if (typeof x !== 'number') throw H.ERR; return Math.abs(x); }, f_sqrt(x) { if (typeof x !== 'number' || x < 0) throw H.ERR; return Math.sqrt(x); }, f_id(x) { return x; },
    f_is_even(x) { if (typeof x !== 'number') throw H.ERR; return Number.isInteger(x) && x % 2 === 0; }, f_is_odd(x) { if (typeof x !== 'number') throw H.ERR; return Number.isInteger(x) && x % 2 !== 0; },
    lim(x) { if (typeof x !== 'number' || !Number.isFinite(x)) throw H.ERR; return Math.floor(x); },
    iv(x) { if (x === true) return 1; if (x === false) return 0; if (typeof x !== 'number') throw H.ERR; return x; } };
  const OPJ = { '+': 'add', '-': 'sub', '*': 'mul', '/': 'div', '//': 'idiv', '%': 'mod', '<': 'lt', '>': 'gt', 'and': 'and', 'or': 'or', 'implies': 'imp', '!=': 'ne' };
  function gen(a, esc) {
    switch (a.y) {
      case 'num': return '(' + Number(a.v) + ')';
      case 'bc': return a.v ? 'true' : 'false';
      case 'var': if (a.v === 'tN' || a.v === 'tR') return 'n'; if (a.v === 'tL' || a.v === 'tV' || a.v === 'hV' || a.v === 'oV') return 'l'; if (a.v === 'hM') return 'H.mc.m'; if (a.v === 'hH') return 'H.mc.h'; if (a.v === 'hS') return '(H.mc.s === null ? H.solta() : H.mc.s)'; if (a.v === 'oA') return 'H.mc.x'; if (a.v === 'oB') return 'H.mc.y'; { const ix = a.v.length === 2 && a.v[0] === 'o' ? 'CDEFGH'.indexOf(a.v[1]) : -1; if (ix >= 0) return 'H.ex(' + ix + ')'; }   /* [OLHO 17/11] */ if (a.v === 'k' || a.v === 'j') return esc.has(a.v) ? 'K_' + a.v : 'H.solta()'; throw new Error('variável');
      case 'neg': return 'H.neg(' + gen(a.a, esc) + ')';
      case 'not': return 'H.not(' + gen(a.a, esc) + ')';
      case 'fn': if (a.a.length !== 1 || !/^(abs|sqrt|id|is_even|is_odd)$/.test(a.f)) return 'H.solta()'; return 'H.f_' + a.f + '(' + gen(a.a[0], esc) + ')';
      case 'eq': return 'H.eq(' + gen(a.l, esc) + ',' + gen(a.r, esc) + ')';
      case 'bin': { const o = OPJ[a.o]; if (!o) throw new Error('operador'); return 'H.' + o + '(' + gen(a.l, esc) + ',' + gen(a.r, esc) + ')'; }
      case 'laco': {
        const e2 = new Set(esc); e2.add(a.v); const s = 'K_' + a.v, soma = a.op === 'Σ';
        return '((N) => { N = H.lim(N); let A = ' + (soma ? 0 : 1) + '; for (let ' + s + ' = 1; ' + s + ' <= N; ' + s + '++) { if (--H.b < 0) throw H.CARO; A ' + (soma ? '+=' : '*=') +
          ' H.iv(' + gen(a.corpo, e2) + '); if (A !== A || A === Infinity || A === -Infinity) throw H.ERR; } return A; })(' + gen(a.lim, esc) + ')';
      }
    }
    throw new Error('nó ' + a.y);
  }
  // prepara a lei: com laço → compila (a.__fn); sem laço → nada (o ev em árvore de sempre)
  function prep(a) { if (a && !a.__fn && tem(a, x => x.y === 'laco')) { try { a.__fn = new Function('n', 'l', 'H', '"use strict"; return ' + gen(a, new Set()) + ';'); } catch (_) { a.__fn = null; } } return a; }
  function runC(a, n, l) {
    if (!a.__fn) return ERR;
    if (H.tot <= 0) return CARO;
    H.b = ORC_N; let v;
    try { v = a.__fn(n, l, H); } catch (e) { v = e === H.CARO ? CARO : ERR; }
    H.tot -= ORC_N - H.b;
    return v;
  }
  // NULO DOS RESTOS: a lei vale mesmo trocando cada "P(tN) % m" por um resto qualquer (0..m−1) e cada paridade por uma moeda?
  // Se sim, ela não depende da estrutura de n (ex.: "tN % 4 < 9", "tN % 1 = 0"): VAZIA. Mede o que importa num teorema de número.
  function evNulo(a, n, rnd) {
    if (a.y === 'bin' && a.o === '%' && tem(a.l, x => x.y === 'var' && x.v === 'tN')) { const m = ev(a.r, n); if (typeof m === 'number' && Number.isInteger(m) && m > 0) return Math.floor(rnd() * m); }
    if (a.y === 'fn' && (a.f === 'is_even' || a.f === 'is_odd') && tem(a.a[0], x => x.y === 'var' && x.v === 'tN')) return rnd() < 0.5;
    switch (a.y) {
      case 'neg': { const x = evNulo(a.a, n, rnd); return typeof x === 'number' ? -x : ERR; }
      case 'not': { const x = evNulo(a.a, n, rnd); return typeof x === 'boolean' ? !x : ERR; }
      case 'fn': { const s = { y: 'fn', f: a.f, a: [{ y: '__v', v: evNulo(a.a[0], n, rnd) }] }; return ev(s, n); }
      case 'eq': case 'bin': { const s = { y: a.y, o: a.o, l: { y: '__v', v: evNulo(a.l, n, rnd) }, r: { y: '__v', v: evNulo(a.r, n, rnd) } }; return ev(s, n); }
    }
    return ev(a, n);
  }
  // avaliação em ponto flutuante, com a semântica do evaluateExpression delas (sem campo de quiralidade nem operador redefinido)
  function ev(a, n, l) {
    if (a.__fn !== undefined) return runC(a, n, l);   // [C2] lei com laço
    switch (a.y) {
      case '__v': return a.v;
      case 'num': return a.v;
      case 'bc': return a.v;
      case 'var': return (a.v === 'tN' || a.v === 'tR') ? n : (a.v === 'tL' || a.v === 'tV' || a.v === 'hV' || a.v === 'oV') ? l : a.v === 'hM' ? H.mc.m : a.v === 'hH' ? H.mc.h : a.v === 'hS' ? (H.mc.s === null ? ERR : H.mc.s) : a.v === 'oA' ? H.mc.x : a.v === 'oB' ? H.mc.y : _oX(a.v);   // [OLHO 17/11] oC…oH   // [A] hM/hH do exemplo da maré   // [C2] k/j fora de laço: sem valor · [C2b] tR/tV ocupam o lugar de tN/tL
      case 'neg': { const x = ev(a.a, n, l); return typeof x === 'number' ? -x : ERR; }
      case 'not': { const x = ev(a.a, n, l); return typeof x === 'boolean' ? !x : ERR; }
      case 'fn': {
        if (a.a.length !== 1) return ERR; const x = ev(a.a[0], n, l); if (typeof x !== 'number') return a.f === 'id' ? x : ERR;
        if (a.f === 'abs') return Math.abs(x); if (a.f === 'sqrt') return x < 0 ? ERR : Math.sqrt(x); if (a.f === 'id') return x;
        if (a.f === 'is_even') return Number.isInteger(x) && x % 2 === 0; if (a.f === 'is_odd') return Number.isInteger(x) && x % 2 !== 0; return ERR;
      }
      case 'eq': { const x = ev(a.l, n, l), y = ev(a.r, n, l); if (x === ERR || y === ERR) return ERR;
        if (typeof x === 'number' && typeof y === 'number') return Math.abs(x - y) < 0.01; if (typeof x === 'boolean' && typeof y === 'boolean') return x === y; return ERR; }
      case 'bin': {
        const x = ev(a.l, n, l), y = ev(a.r, n, l); if (x === ERR || y === ERR) return ERR;
        const o = a.o;
        if (o === 'and' || o === 'or' || o === 'implies') { if (typeof x !== 'boolean' || typeof y !== 'boolean') return ERR; return o === 'and' ? x && y : o === 'or' ? x || y : (!x || y); }
        if (o === '!=') return x !== y;
        if (typeof x !== 'number' || typeof y !== 'number') return ERR;
        switch (o) {
          case '+': return x + y; case '-': return x - y; case '*': return x * y;
          case '/': return y === 0 ? ERR : x / y; case '//': return y === 0 ? ERR : Math.floor(x / y); case '%': return y === 0 ? ERR : x % y;
          case '<': return x < y; case '>': return x > y;
        }
        return ERR;
      }
    }
    return ERR;
  }
  const texto = a => {
    switch (a.y) {
      case 'num': return String(a.v); case 'bc': return a.v ? 'True' : 'False'; case 'var': return a.v;
      case 'neg': return '-' + texto(a.a); case 'not': return 'not ' + texto(a.a);
      case 'fn': return a.f + '(' + a.a.map(texto).join(', ') + ')';
      case 'laco': return a.op + '(' + a.v + '≤' + texto(a.lim) + ': ' + texto(a.corpo) + ')';
      case 'eq': { const p = x => (x.y === 'eq' || (x.y === 'bin' && /^(and|or|implies|<|>|!=)$/.test(x.o))) ? '(' + texto(x) + ')' : texto(x); return p(a.l) + ' = ' + p(a.r); }
      case 'bin': { const p = x => (x.y === 'bin' || x.y === 'eq') ? '(' + texto(x) + ')' : texto(x); return p(a.l) + ' ' + a.o + ' ' + p(a.r); }
    }
    return '?';
  };
  const tem = (a, f) => { if (!a || typeof a !== 'object') return false; if (f(a)) return true; for (const k of ['a', 'l', 'r', 'lim', 'corpo']) { const x = a[k]; if (Array.isArray(x)) { if (x.some(y => tem(y, f))) return true; } else if (x && tem(x, f)) return true; } return false; };
  // ── PROVA pelos restos (aritmética exata) ──
  // polinômio em tN com coeficientes inteiros (BigInt[]), ou null
  const pAdd = (p, q) => { const r = []; for (let i = 0; i < Math.max(p.length, q.length); i++) r.push((p[i] || 0n) + (q[i] || 0n)); return r; };
  const pNeg = p => p.map(c => -c);
  const pMul = (p, q) => { const r = new Array(p.length + q.length - 1).fill(0n); for (let i = 0; i < p.length; i++) for (let j = 0; j < q.length; j++) r[i + j] += p[i] * q[j]; return r; };
  function poly(a) {
    if (a.y === 'num') return [BigInt(a.v)];
    if (a.y === 'var' && a.v === 'tN') return [0n, 1n];
    if (a.y === 'neg') { const p = poly(a.a); return p && pNeg(p); }
    if (a.y === 'fn' && a.f === 'id' && a.a.length === 1) return poly(a.a[0]);
    if (a.y === 'bin' && (a.o === '+' || a.o === '-' || a.o === '*')) { const p = poly(a.l), q = poly(a.r); if (!p || !q) return null; return a.o === '+' ? pAdd(p, q) : a.o === '-' ? pAdd(p, pNeg(q)) : pMul(p, q); }
    return null;
  }
  // P(x + 2) — se todos os coeficientes têm o mesmo sinal, P tem sinal fixo para n ≥ 2 (condição suficiente, rigorosa)
  function sinalFixo(p) {
    let q = [0n]; let pot = [1n]; const sh = [2n, 1n];
    for (let i = 0; i < p.length; i++) { q = pAdd(q, pMul([p[i]], pot)); pot = pMul(pot, sh); }
    const nz = q.filter(c => c !== 0n); return nz.length === 0 || nz.every(c => c > 0n) || nz.every(c => c < 0n);
  }
  const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
  // elegível: tN só aparece dentro de "polinômio % constante" ou is_even/is_odd(polinômio); resto sem /, //, sqrt
  function elegivel(a, mods) {
    if (a.y === 'laco') return false;   // [C2] laço: verificação, não prova pelos restos
    if (a.y === 'bin' && a.o === '%') { const p = poly(a.l), m = poly(a.r); if (!p || !m || m.length !== 1 || m[0] <= 0n) return false; if (!sinalFixo(p)) return false; mods.push(m[0]); return true; }
    if (a.y === 'fn' && (a.f === 'is_even' || a.f === 'is_odd')) { if (a.a.length !== 1 || !poly(a.a[0])) return false; mods.push(2n); return true; }
    if (a.y === 'var') return a.v !== 'tN' && a.v !== 'tL' ? false : a.v === 'tL';
    if (a.y === 'num' || a.y === 'bc') return true;
    if (a.y === 'fn') return a.f === 'id' && a.a.length === 1 && elegivel(a.a[0], mods);
    if (a.y === 'neg' || a.y === 'not') return elegivel(a.a, mods);
    if (a.y === 'eq' || a.y === 'bin') { if (a.y === 'bin' && (a.o === '/' || a.o === '//')) return false; return elegivel(a.l, mods) && elegivel(a.r, mods); }
    return false;
  }
  function evB(a, n, l) {
    switch (a.y) {
      case 'num': return BigInt(a.v); case 'bc': return a.v; case 'var': return a.v === 'tN' ? n : l;
      case 'neg': return -evB(a.a, n, l); case 'not': return !evB(a.a, n, l);
      case 'fn': { const x = evB(a.a[0], n, l); if (a.f === 'id') return x; if (a.f === 'is_even') return x % 2n === 0n; if (a.f === 'is_odd') return x % 2n !== 0n; throw new Error('fn'); }
      case 'eq': { const x = evB(a.l, n, l), y = evB(a.r, n, l); if (typeof x !== typeof y) throw new Error('tipos'); return x === y; }
      case 'bin': {
        const x = evB(a.l, n, l), y = evB(a.r, n, l), o = a.o;
        if (o === 'and') return x && y; if (o === 'or') return x || y; if (o === 'implies') return !x || y; if (o === '!=') return x !== y;
        if (typeof x !== 'bigint' || typeof y !== 'bigint') throw new Error('tipos');
        switch (o) { case '+': return x + y; case '-': return x - y; case '*': return x * y; case '%': if (y === 0n) throw new Error('mod 0'); return x % y; case '<': return x < y; case '>': return x > y; }
      }
    }
    throw new Error('nó');
  }
  // devolve { M } se, para TODO n ≥ 2, f(n) vale (f = predicado já em BigInt); null se não elegível; { contra } se falha num resto
  function provarRestos(a, alvo, extra = []) {
    const mods = [...extra]; if (!elegivel(a, mods)) return null;
    let M = 1n; for (const m of mods) { M = M / gcd(M, m) * m; if (M > 1000000n) return { grande: true }; }
    if (M < 1n) M = 1n;
    for (let r = 0n; r < M; r++) {
      const n = r >= 2n ? r : r + M * (r + M >= 2n ? 1n : 2n);
      let ok;
      try { ok = alvo(n); } catch (e) { return null; }
      if (!ok) return { contra: Number(n) };
    }
    return { M: Number(M) };
  }
  // ── amostras ──
  function rng(seed) { let t = seed >>> 0; return () => { t = (t + 0x6D2B79F5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  const R = rng(20261027);
  const E = []; for (let n = 2; n < 2000; n++) E.push(n);
  const amostra = (lo, hi, k) => { const s = new Set(); while (s.size < k) s.add(lo + Math.floor(R() * (hi - lo))); return [...s]; };
  const H2 = amostra(2000, 6000, 500), H1 = amostra(100000, 102000, 500);
  const REAIS = []; for (let i = 0; i < 40; i++) REAIS.push(2.3 + R() * 48.4);
  const S0 = E.slice(0, 200).concat(amostra(200, 2000, 100));
  // acerto equilibrado (média do acerto nos "sim" e nos "não"); abstenção conta como erro
  function equilibrado(prev, verdade) {
    let tp = 0, p = 0, tn = 0, q = 0, cob = 0;
    for (let i = 0; i < prev.length; i++) { const v = verdade[i], x = prev[i]; if (x !== null) cob++; if (v) { p++; if (x === true) tp++; } else { q++; if (x === false) tn++; } }
    const a = p ? tp / p : null, b = q ? tn / q : null;
    return { ba: a === null ? b : b === null ? a : (a + b) / 2, cob: prev.length ? cob / prev.length : 0, n: prev.length };
  }
  // faixas do classificador, por era: metade "sim", metade "não" quando há positivos (senão o "sempre não" tiraria 100% longe)
  const FX = new Map();
  function faixas(C) {
    if (FX.has(C.id)) return FX.get(C.id);
    const monta = (lo, hi, loG, hiG) => {
      const pos = [], neg = [];
      for (let n = lo; n < hi; n++) (C.f(n) ? pos : neg).push(n);
      if (pos.length < 250 && C.gera) for (const x of C.gera(loG, hiG)) { if (pos.length >= 250) break; if (!pos.includes(x)) pos.push(x); }
      const pick = (L, k) => { const c = L.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c.slice(0, k); };
      const P = pick(pos, 250), Q = pick(neg, 250), nums = P.concat(Q);
      return { nums, verdade: nums.map(C.f), positivos: P.length };
    };
    const r = { E: { nums: E, verdade: E.map(C.f), positivos: E.filter(C.f).length }, H2: monta(2000, 6000, 2000, 60000), H1: monta(100000, 102000, 100000, 10000000) };
    FX.set(C.id, r); return r;
  }
  function variantes(keys, k) {
    const pos = []; keys.forEach((x, i) => { if (/^num_\d$/.test(x)) pos.push(i); });
    const out = [];
    const SW = { op_plus: ['op_minus', 'op_times'], op_minus: ['op_plus', 'op_times'], op_times: ['op_plus', 'op_minus'], op_mod: ['op_intdiv'], op_intdiv: ['op_mod'], rel_lt: ['rel_gt', 'rel_eq'], rel_gt: ['rel_lt', 'rel_eq'], rel_eq: ['rel_neq'], rel_neq: ['rel_eq'] };
    for (const i of pos) for (let d = 0; d <= 9; d++) { if ('num_' + d === keys[i]) continue; const v = keys.slice(); v[i] = 'num_' + d; out.push(v); }
    if (!pos.length) keys.forEach((x, i) => { for (const y of SW[x] || []) { const v = keys.slice(); v[i] = y; out.push(v); } });
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out.slice(0, k);
  }
  // ════════ [C2b] O CRISTAL DA NATUREZA: a lei "tV = P(tR)" separa o número do MUNDO do número INVENTADO? ════════
  // Inventado = NULO PAREADO: mesma década e mesma quantidade de casas do real, posição uniforme na grade da década (só o "formato" do
  // algarismo muda: isola Benford, o arredondamento humano, a cauda). Régua estatística (uma lei de distribuição não acerta 95% número a
  // número: Benford, no máximo, ~63% equilibrado): z ≥ 3 nos VISTOS e nos GUARDADOS da fonte da era e, para "da natureza", em ≥ 3 fontes.
  const casas = x => { const s = String(x); if (/e/i.test(s)) return x >= 1 ? 0 : 6; const i = s.indexOf('.'); return i < 0 ? 0 : Math.min(4, s.length - i - 1); };
  function nulo(x, u) {
    const d = Math.floor(Math.log10(x)), c = casas(x), g = Math.pow(10, -c), lo = Math.pow(10, d), n = Math.max(1, Math.round(9 * lo / g));
    const y = lo + Math.floor(u * n) * g; return +y.toFixed(c);
  }
  const dig1 = x => { let y = x; if (!(y > 0)) return 0; while (y >= 10) y /= 10; while (y < 1) y *= 10; return Math.floor(y + 1e-9); };
  const ultimo = x => { const c = casas(x); return Math.round(x * Math.pow(10, c)) % 10; };
  const TRACOS = [
    { id: 'benford1', nome: 'Benford: 1º algarismo = 1', f: x => dig1(x) === 1 },
    { id: 'benford3', nome: 'Benford: 1º algarismo ≤ 3', f: x => dig1(x) <= 3 },
    { id: 'redondo5', nome: 'arredondamento humano: termina em 0 ou 5', f: x => ultimo(x) % 5 === 0 },
    { id: 'redondo0', nome: 'arredondamento humano: termina em 0', f: x => ultimo(x) === 0 },
    { id: 'pequeno', nome: 'pequeno dentro da fonte (cauda: muitos pequenos, poucos grandes — ex.: Gutenberg–Richter)', f: null },
    { id: 'par', nome: 'paridade do último algarismo', f: x => ultimo(x) % 2 === 0 },
  ];
  function medirNat(a, reais, semente) {
    const r = rng(semente), N = reais.map(x => nulo(x, r()));
    const prev = x => { const t = ev(a, x, true), f = ev(a, x, false), tv = t === true, fv = f === true; return tv === fv ? null : tv; };
    let tp = 0, tn = 0, cob = 0; const pr = [], pn = [];
    for (const x of reais) { const p = prev(x); pr.push(p); if (p !== null) cob++; if (p === true) tp++; }
    for (const x of N) { const p = prev(x); pn.push(p); if (p !== null) cob++; if (p === false) tn++; }
    const nP = reais.length, nN = N.length, a1 = nP ? tp / nP : 0, b1 = nN ? tn / nN : 0, ba = (a1 + b1) / 2;
    const se = Math.sqrt(Math.max(1e-9, (a1 * (1 - a1)) / Math.max(1, nP) + (b1 * (1 - b1)) / Math.max(1, nN))) / 2;
    return { ba: +ba.toFixed(4), z: +((ba - 0.5) / se).toFixed(2), cob: +(cob / Math.max(1, nP + nN)).toFixed(3), n: nP, _pr: pr, _pn: pn, _N: N };
  }
  const sigNat = m => m && m.z >= 3 && m.ba >= 0.52 && m.cob >= 0.9;
  function julgarNatureza(a, base, nat) {
    if (!nat || !Array.isArray(nat.fontes) || !nat.fontes.length) return Object.assign(base, { tipo: 'FORA', status: 'SEM_NATUREZA' });
    if (!tem(a, x => x.y === 'var' && x.v === 'tV')) return Object.assign(base, { tipo: 'FORA', status: 'SEM_tV', motivo: 'sem tV a lei não diz se o número é do mundo' });
    H.tot = ORC_TOT; prep(a);
    if (tem(a, x => x.y === 'laco') && !a.__fn) return Object.assign(base, { tipo: 'FORA', status: 'NÃO_COMPILA' });
    const S = nat.fontes.find(f => f.id === nat.era) || nat.fontes[0];
    const E = medirNat(a, S.vistos.slice(0, 800), 11), Hh = medirNat(a, S.guardados.slice(0, 800), 23);
    const O = {}; let k = 0;
    for (const f of nat.fontes) { if (f.id === S.id) continue; const m = medirNat(a, f.vistos.concat(f.guardados).slice(0, 600), 37); O[f.id] = { ba: m.ba, z: m.z, cob: m.cob, n: m.n }; if (sigNat(m)) k++; }
    // o que a lei faz? correlação (phi) entre "a lei diz real" e cada traço conhecido, nos vistos + inventados da fonte
    const X = S.vistos.slice(0, 800).concat(E._N), P = E._pr.concat(E._pn), med = X.slice().sort((p, q) => p - q)[X.length >> 1];
    let conceito = null;
    // Benford é lei de ESCALA: só faz sentido numa fonte que atravessa ≥ 2 décadas (numa década só, "1º algarismo pequeno" = "número pequeno")
    let mn = Infinity, mx = 0; for (const x of S.vistos) { if (x < mn) mn = x; if (x > mx) mx = x; }
    const escala = mx > 0 && mn > 0 && Math.log10(mx / mn) >= 2;
    for (const T of TRACOS) {
      if (!escala && T.id.startsWith('benford')) continue;
      let n11 = 0, n10 = 0, n01 = 0, n00 = 0;
      for (let i = 0; i < X.length; i++) { if (P[i] === null) continue; const t = T.f ? T.f(X[i]) : X[i] < med; if (P[i]) { t ? n11++ : n10++; } else { t ? n01++ : n00++; } }
      const den = Math.sqrt((n11 + n10) * (n01 + n00) * (n11 + n01) * (n10 + n00)), phi = den ? (n11 * n00 - n10 * n01) / den : 0;
      if (Math.abs(phi) >= 0.6 && (!conceito || Math.abs(phi) > Math.abs(conceito.phi))) conceito = { id: T.id, nome: T.nome, phi: +phi.toFixed(2) };
    }
    // teto de referência (glass-box): quanto o classificador "1º algarismo ≤ 3 → do mundo" acerta nesta fonte
    let tp = 0, tn = 0; const RV = S.vistos.slice(0, 800); for (const x of RV) if (dig1(x) <= 3) tp++; for (const x of E._N) if (dig1(x) > 3) tn++;
    const teto = +((tp / Math.max(1, RV.length) + tn / Math.max(1, E._N.length)) / 2).toFixed(3);
    const st = !sigNat(E) ? (E.ba > 0.5 ? 'APRENDENDO' : 'ACASO') : !sigNat(Hh) ? 'NÃO_GENERALIZA' : (k >= 2 ? 'NATUREZA_COMPROVADA' : 'FONTE_COMPROVADA');
    const lim = m => ({ ba: m.ba, z: m.z, cob: m.cob, n: m.n });
    return Object.assign(base, { tipo: 'NATUREZA', status: st, natEra: S.id, acerto: { E: lim(E), H: lim(Hh), O }, fontesComprovadas: (sigNat(E) && sigNat(Hh) ? 1 : 0) + k, conceito, tetoBenford: teto });
  }
  // ════════ [A 2026-10-28] A MARÉ: "hV = P(hM, hH)" — o mundo de antes ainda vivia T minutos depois? ════════
  // Exemplos: cada minuto inteiro m = 0..⌊dur⌋ de cada mundo que acabou (≤ 240); hV = (dur − m ≥ T); hH = a hora lá fora naquele minuto.
  // Acerto EQUILIBRADO (vive × acaba) e erro padrão JACKKNIFE POR SESSÃO: os minutos de um mesmo mundo não são independentes.
  function exemplosMare(S, T) { return S.map(s => { const n = Math.min(240, Math.floor(s.dur) + 1), ex = new Array(n), sx = Array.isArray(s.sx) ? s.sx : null; for (let m = 0; m < n; m++) ex[m] = { m, h: s.hh && Number.isFinite(s.hh[m]) ? s.hh[m] : new Date(s.t0 + m * 60000).getHours(), v: s.dur - m >= T,   /* [v1.6.2] hh = a hora lá fora de cada minuto de VIDA (a Maré 1.1.1 desconta as pausas) */ s: sx && Number.isFinite(sx[m]) ? sx[m] : null }; return ex; }); }   // [v1.6 B9] + s = ms por tick naquele minuto (null = não gravado)
  // [v1.6 B9] um mundo "tem sinal" quando o M.A.R.É. gravou o ms por tick em ≥ metade dos minutos dele
  const comSinal = s => { if (!Array.isArray(s.sx)) return false; const n = Math.min(240, Math.floor(s.dur) + 1); let k = 0; for (let m = 0; m < n; m++) if (Number.isFinite(s.sx[m])) k++; return k >= 0.5 * n; };
  const baMare = o => { const a1 = o.p ? o.tp / o.p : null, b1 = o.q ? o.tn / o.q : null; return a1 === null ? b1 : b1 === null ? a1 : (a1 + b1) / 2; };
  function medirMare(a, S, T) {
    const per = [], tot = { tp: 0, p: 0, tn: 0, q: 0, cob: 0, n: 0 };
    for (const ex of exemplosMare(S, T)) {
      const s = { tp: 0, p: 0, tn: 0, q: 0, cob: 0, n: ex.length };
      for (const x of ex) { H.mc.m = x.m; H.mc.h = x.h; H.mc.s = x.s; const t = ev(a, 0, true), f = ev(a, 0, false), tv = t === true, fv = f === true, pr = tv === fv ? null : tv;
        if (pr !== null) s.cob++; if (x.v) { s.p++; if (pr === true) s.tp++; } else { s.q++; if (pr === false) s.tn++; } }
      per.push(s); for (const k in tot) tot[k] += s[k];
    }
    const B = baMare(tot); let s1 = 0, s2 = 0, k = 0;
    for (const s of per) { const o = {}; for (const kk in tot) o[kk] = tot[kk] - s[kk]; const b = baMare(o); if (b === null) continue; k++; s1 += b; s2 += b * b; }   // deixa um mundo de fora
    const mj = k ? s1 / k : 0, se = k > 1 ? Math.sqrt(Math.max(1e-4, (k - 1) / k * (s2 - k * mj * mj))) : 1;   // piso 0,01
    return { ba: B === null ? null : +B.toFixed(4), z: B === null ? 0 : +((B - 0.5) / se).toFixed(2), cob: +(tot.cob / Math.max(1, tot.n)).toFixed(3), n: tot.n, sessoes: per.length, vive: tot.p, acaba: tot.q };
  }
  const sigMare = m => m && m.ba !== null && m.sessoes >= 3 && m.ba >= 0.55 && m.z >= 3 && m.cob >= 0.9;
  function julgarMare(a, base, M) {
    if (!M || !Array.isArray(M.vistos) || !M.vistos.length) return Object.assign(base, { tipo: 'FORA', status: 'SEM_LIVRO', motivo: 'ainda não há mundos fechados suficientes no SOBREVIDA-LAB' });
    if (!tem(a, x => x.y === 'var' && x.v === 'hV')) return Object.assign(base, { tipo: 'FORA', status: 'SEM_hV', motivo: 'sem hV a lei não diz se o mundo ainda vive' });
    H.tot = ORC_TOT; prep(a);
    if (tem(a, x => x.y === 'laco') && !a.__fn) return Object.assign(base, { tipo: 'FORA', status: 'NÃO_COMPILA' });
    // [v1.6 B9] lei que usa o sinal do aparelho (hS) só é julgada nos mundos que o gravaram (os antigos não têm: seria cobertura falsa)
    const usaS = tem(a, x => x.y === 'var' && x.v === 'hS'), MV = usaS ? M.vistos.filter(comSinal) : M.vistos, MG = usaS ? M.guardados.filter(comSinal) : M.guardados;
    if (usaS && (MV.length < 3 || MG.length < 2)) return Object.assign(base, { tipo: 'FORA', status: 'SEM_SINAIS', motivo: 'poucos mundos com o sinal do aparelho gravado (' + MV.length + ' vistos, ' + MG.length + ' guardados; mínimo 3 e 2)' });
    const T = M.T || 5, E = medirMare(a, MV, T), Hh = medirMare(a, MG, T);
    // referência glass-box: a melhor "hV = (hM < c)" nos vistos (histogramas: O(240²)), conferida nos guardados
    const hist = S => { const P = new Float64Array(242), Q = new Float64Array(242); let p = 0, q = 0; for (const ex of exemplosMare(S, T)) for (const x of ex) { if (x.v) { P[x.m]++; p++; } else { Q[x.m]++; q++; } } return { P, Q, p, q }; };
    const baC = (G, c) => { let tp = 0, tn = 0; for (let m = 0; m < 242; m++) { if (m < c) tp += G.P[m]; else tn += G.Q[m]; } return G.p && G.q ? (tp / G.p + tn / G.q) / 2 : null; };
    const GV = hist(MV), GH = hist(MG); let best = null;
    for (let c = 1; c <= 240; c++) { const b = baC(GV, c); if (b !== null && (!best || b > best.E)) best = { c, E: b }; }
    const tabua = best ? { lei: 'hV = (hM < ' + best.c + ')', c: best.c, E: +best.E.toFixed(4), H: +(baC(GH, best.c) || 0).toFixed(4) } : null;
    const st = !sigMare(E) ? (E.ba !== null && E.ba > 0.5 ? 'APRENDENDO' : 'ACASO') : !sigMare(Hh) ? 'NÃO_GENERALIZA' : 'MARÉ_COMPROVADA';
    const lim = m => ({ ba: m.ba, z: m.z, cob: m.cob, n: m.n, sessoes: m.sessoes });
    return Object.assign(base, { tipo: 'MARE', status: st, acerto: { E: lim(E), H: lim(Hh) }, tabua, T, usaHora: tem(a, x => x.y === 'var' && x.v === 'hH'), usaMinuto: tem(a, x => x.y === 'var' && x.v === 'hM'), usaSinal: usaS });
  }
  // [A] para a FUGA (Hardy local): a lei preparada uma vez; a previsão para o mundo de agora é o valor de hV que a torna verdadeira
  function parseMare(keys) { const a = parse(keys); H.tot = ORC_TOT; return prep(a); }
  function preverSala(a, x, y, e) { H.tot = ORC_TOT; H.mc.x = x; H.mc.y = y; H.mc.e = Array.isArray(e) ? e : null; const t = ev(a, 0, true), f = ev(a, 0, false), tv = t === true, fv = f === true; return tv === fv ? null : tv; }   // [v1.5]
  function avaliar(a, n, l) { H.tot = ORC_TOT; const v = ev(a, n, l); return v === ERR ? 'ERR' : v === CARO ? 'CARO' : v; }   // [v1.5] o auditor
  function preverMare(a, m, h, s) { H.tot = ORC_TOT; H.mc.m = m; H.mc.h = h; H.mc.s = Number.isFinite(s) ? s : null; const t = ev(a, 0, true), f = ev(a, 0, false), tv = t === true, fv = f === true; return tv === fv ? null : tv; }
  // ════════ [v1.5] AS SALAS: "oV = P(oA, oB)" contra a sala da era (vistos × guardados, jackknife por grupo) ════════
  function medirSala(a, rows) {
    // [P.R.O.T.Á.G.O.R.A.S. 2026-11-13] linha com r[4] = previsão da melhor teoria humana (0/1): conta também o acerto da teoria (ttp/ttn)
    // e o desempate lei × teoria (b = só a lei acertou · c = só a teoria acertou), por grupo, para o jackknife da DIFERENÇA.
    const per = new Map(), tot = { tp: 0, p: 0, tn: 0, q: 0, cob: 0, n: 0, tt: 0, ttp: 0, ttn: 0, b: 0, c: 0 };
    for (const r of rows) {
      H.mc.x = r[0]; H.mc.y = r[1]; H.mc.e = r.length > 5 ? r[5] : null; const t = ev(a, 0, true), f = ev(a, 0, false), tv = t === true, fv = f === true, pr = tv === fv ? null : tv;
      let s = per.get(r[3]); if (!s) per.set(r[3], s = { tp: 0, p: 0, tn: 0, q: 0, cob: 0, n: 0, tt: 0, ttp: 0, ttn: 0, b: 0, c: 0 });
      s.n++; if (pr !== null) s.cob++; if (r[2]) { s.p++; if (pr === true) s.tp++; } else { s.q++; if (pr === false) s.tn++; }
      if (r.length > 4 && r[4] !== null) { const tr = r[4] === 1, vv = r[2] === 1, lc = pr !== null && pr === vv, tc = tr === vv; s.tt++; if (vv) { if (tr) s.ttp++; } else if (!tr) s.ttn++; if (lc && !tc) s.b++; else if (tc && !lc) s.c++; }
    }
    for (const s of per.values()) for (const k in tot) tot[k] += s[k];
    const B = baMare(tot); let s1 = 0, s2 = 0, k = 0;
    for (const s of per.values()) { const o = {}; for (const kk in tot) o[kk] = tot[kk] - s[kk]; const b = baMare(o); if (b === null) continue; k++; s1 += b; s2 += b * b; }
    const mj = k ? s1 / k : 0, se = k > 1 ? Math.sqrt(Math.max(1e-4, (k - 1) / k * (s2 - k * mj * mj))) : 1;
    let teo = null;
    if (tot.tt >= 20 && tot.tt === tot.n) {   // [P.R.O.T.Á.G.O.R.A.S.] o duelo: acerto equilibrado da lei − o da teoria, jackknife por grupo
      const baT = o => { const a1 = o.p ? o.ttp / o.p : null, b1 = o.q ? o.ttn / o.q : null; return a1 === null ? b1 : b1 === null ? a1 : (a1 + b1) / 2; };
      const dif = o => { const l = baMare(o), u = baT(o); return l === null || u === null ? null : l - u; };
      const D = dif(tot); let d1 = 0, d2 = 0, kd = 0;
      for (const s of per.values()) { const o = {}; for (const kk in tot) o[kk] = tot[kk] - s[kk]; const d = dif(o); if (d === null) continue; kd++; d1 += d; d2 += d * d; }
      const md = kd ? d1 / kd : 0, sd = kd > 1 ? Math.sqrt(Math.max(1e-6, (kd - 1) / kd * (d2 - kd * md * md))) : 1;
      if (D !== null) teo = { baLei: B === null ? null : +B.toFixed(4), baTeoria: +baT(tot).toFixed(4), dif: +D.toFixed(4), z: +(D / sd).toFixed(2), b: tot.b, c: tot.c, n: tot.tt };
    }
    // [MG-PROMO-1 2026-11-22] a estatística que venceu a régua oficial no M.A.G.I.S.T.E.R. (sombra de descoberta, 21/11 22:18: canários nunca
    // vistos 17×12 achados, 0×0 falsas, p 0,0313; cofre com o CMS real): erro padrão BINOMIAL das duas taxas, somadas entre grupos
    // (a mesma conta de magister.js _estat 'binomial'). Corte: z ≥ 3 na normal (sem t de Student: não é jackknife). O(1) a mais.
    const tB = tot.p ? tot.tp / tot.p : 0.5, fB = tot.q ? tot.tn / tot.q : 0.5;
    const seB = Math.sqrt(Math.max(1e-6, (tB * (1 - tB) / Math.max(1, tot.p) + fB * (1 - fB) / Math.max(1, tot.q)) / 4));
    const gr = []; for (const s of per.values()) gr.push([s.tp, s.p, s.tn, s.q, s.cob, s.n]);   // [MG-PROMO-4] os grupos, na ordem em que aparecem (a mesma do M.A.G.I.S.T.E.R.)
    return { gr, ba: B === null ? null : +B.toFixed(4), z: B === null ? 0 : +((B - 0.5) / se).toFixed(2), zBin: B === null ? 0 : +((B - 0.5) / seB).toFixed(2), cob: +(tot.cob / Math.max(1, tot.n)).toFixed(3), n: tot.n, grupos: per.size, teo };
  }
  // [P7 2026-11-17] o z da sala vem de um jackknife sobre k GRUPOS: segue uma t de Student com k − 1 graus de liberdade, não a normal.
  // Com 4 grupos, "z ≥ 3" era p ≈ 0,029. O corte agora é o da t com a MESMA cauda de 3σ (p = 0,00135): 4 grupos → 9,22 · 6 → 5,51 · 20 → 3,40.
  const T_CRIT_SALA = [235.78, 19.21, 9.22, 6.62, 5.51, 4.9, 4.53, 4.28, 4.09, 3.96, 3.85, 3.76, 3.69, 3.64, 3.59, 3.54, 3.51, 3.48, 3.45, 3.42, 3.4, 3.38, 3.36, 3.34, 3.33, 3.32, 3.3, 3.29, 3.28, 3.27, 3.26, 3.25, 3.24, 3.24, 3.23, 3.22, 3.22, 3.21, 3.2, 3.2, 3.19, 3.19, 3.18, 3.18, 3.18, 3.17, 3.17, 3.16, 3.16, 3.16, 3.15, 3.15, 3.15, 3.14, 3.14, 3.14, 3.14, 3.13, 3.13];   // gl = 1…59
  const tCritSala = g => { const gl = (g | 0) - 1; return gl < 1 ? Infinity : gl <= 59 ? T_CRIT_SALA[gl - 1] : 3 + 7.5 / gl; };   // gl > 59: Cornish–Fisher (erro < 0,01)
  const sigSalaJack = m => m && m.ba !== null && m.grupos >= 3 && m.ba >= 0.55 && m.z >= tCritSala(m.grupos) && m.cob >= 0.9;
  const sigSalaBin = m => m && m.ba !== null && m.grupos >= 3 && m.ba >= 0.55 && m.zBin >= 3 && m.cob >= 0.9;   // [MG-PROMO-1]
  let __binOficial = false;   // [MG-PROMO-1 1.8.1] vem em args.binomial (o juiz roda num Worker: window.hardyBinomial não chega aqui)
  // [MG-PROMO-4 2026-12-01] a régua de descoberta do M.A.G.I.S.T.E.R. (magister.js _estat 'bootstrap' + _decide), conta por conta:
  // 60 reamostras dos GRUPOS com reposição, erro padrão = desvio das 60 médias (piso 0,01), z = (acerto − 0,5) / erro, corte na normal.
  // A semente é fixa (vem do pedido do M.A.G.I.S.T.E.R. na réplica, senão de um hash dos próprios números): o mesmo dado dá o mesmo juízo.
  let __regra = 'jackknife', __semente = null;   // vem em args.regra ('bootstrap' | 'jackknife' | 'binomial')
  const _rngB = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const _baG = o => { const a1 = o[1] ? o[0] / o[1] : null, b1 = o[3] ? o[2] / o[3] : null; return a1 === null ? b1 : b1 === null ? a1 : (a1 + b1) / 2; };
  const _hashGr = gr => { let h = 0x811c9dc5 | 0; for (const g of gr) for (let k = 0; k < 4; k++) { h ^= g[k] | 0; h = Math.imul(h, 16777619); } return h >>> 0; };
  function zBootSala(m, seed) {
    if (!m || !m.gr || !m.gr.length) return 0;
    const gr = m.gr, tot = [0, 0, 0, 0, 0, 0]; for (const g of gr) for (let k = 0; k < 6; k++) tot[k] += g[k];
    const B = _baG(tot); if (B === null) return 0;
    const r = _rngB(seed), xs = [];
    for (let b = 0; b < 60; b++) { const o = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < gr.length; i++) { const g = gr[Math.floor(r() * gr.length)]; for (let k = 0; k < 6; k++) o[k] += g[k]; } const v = _baG(o); if (v !== null) xs.push(v); }
    const mu = xs.reduce((s, x) => s + x, 0) / Math.max(1, xs.length), se = Math.sqrt(Math.max(1e-4, xs.reduce((s, x) => s + (x - mu) * (x - mu), 0) / Math.max(1, xs.length - 1)));
    return +((B - 0.5) / se).toFixed(2);
  }
  const sigSalaBoot = m => m && m.ba !== null && m.grupos >= 3 && m.ba >= 0.59 && Number.isFinite(m.zBoot) && m.zBoot >= 2 && m.cob >= 0.9;   // [MG-PROMO-4]
  const _regraAtual = () => __binOficial ? 'binomial' : __regra === 'bootstrap' ? 'bootstrap' : 'jackknife';
  const _sigDe = nome => nome === 'binomial' ? sigSalaBin : nome === 'bootstrap' ? sigSalaBoot : sigSalaJack;
  const sigSala = m => _sigDe(_regraAtual())(m);
  // [MG-PROMO-1] SOMBRA: o juízo com a OUTRA régua, sem efeito nenhum — só conta quantos vereditos mudariam e guarda exemplos.
  // Leitura no console: window.__hardySombraBin  (julgados, mudariam, deOficialParaSombra, exemplos)
  const _sombraBin = (E, G, stOficial) => {   // devolve o juízo com a OUTRA régua (o fio principal soma em window.__hardySombraBin)
    const _rs = _regraAtual() === 'bootstrap' ? 'jackknife' : _regraAtual() === 'binomial' ? 'jackknife' : 'bootstrap';   // [MG-PROMO-4] a sombra é a régua anterior
    const sig = _sigDe(_rs);
    const st = !sig(E) ? (E.ba !== null && E.ba > 0.5 ? 'APRENDENDO' : 'ACASO') : !sig(G) ? 'NÃO_GENERALIZA' : 'SALA_COMPROVADA';
    return { regra: _rs, status: st, oficial: stOficial, zE: E.z, zBinE: E.zBin, zBootE: E.zBoot, zH: G.z, zBinH: G.zBin, zBootH: G.zBoot, gruposH: G.grupos, baH: G.ba };
  };
  function julgarSala(a, base, S) {
    if (!tem(a, x => x.y === 'var' && x.v === 'oV')) return Object.assign(base, { tipo: 'FORA', status: 'SEM_oV', motivo: 'sem oV a lei não diz o que é verdade na sala' });
    H.tot = ORC_TOT; prep(a);
    if (tem(a, x => x.y === 'laco') && !a.__fn) return Object.assign(base, { tipo: 'FORA', status: 'NÃO_COMPILA' });
    const E = medirSala(a, S.vistos), G = medirSala(a, S.guardados), lim = m => ({ ba: m.ba, z: m.z, zBoot: m.zBoot, cob: m.cob, n: m.n, grupos: m.grupos });
    // [MG-PROMO-4] z do bootstrap (sementes como no M.A.G.I.S.T.E.R.: guardados = s, vistos = s ^ 77, controle = s ^ 99)
    const _s0 = Number.isFinite(S.semente) ? (S.semente >>> 0) : (__semente !== null ? __semente : (_hashGr(G.gr) ^ Math.imul(_hashGr(E.gr), 31)) >>> 0);
    G.zBoot = zBootSala(G, _s0); E.zBoot = zBootSala(E, (_s0 ^ 77) >>> 0);
    let st = !sigSala(E) ? (E.ba !== null && E.ba > 0.5 ? 'APRENDENDO' : 'ACASO') : !sigSala(G) ? 'NÃO_GENERALIZA' : 'SALA_COMPROVADA';
    // [MG-PROMO-4] grupos disjuntos: um grupo que aparece nos vistos E nos guardados não é amostra nova (no museu e no C.E.R.N.E. a divisão já é por grupo: 0 em 0)
    let _sobre = 0; if (_regraAtual() === 'bootstrap' && st === 'SALA_COMPROVADA') { const gv = new Set(); for (const r of S.vistos) gv.add(r[3]); const gg = new Set(); for (const r of S.guardados) if (gv.has(r[3])) gg.add(r[3]); _sobre = gg.size; if (_sobre > 0) st = 'NÃO_GENERALIZA'; }
    let _sb = null; try { _sb = _sombraBin(E, G, st); } catch (_) {}   // [MG-PROMO-1] sombra, sem efeito
    // [P.R.O.T.Á.G.O.R.A.S. 2026-11-13] sala com teoria humana: passar do acaso não basta — nos GUARDADOS a lei tem de bater a teoria (dif > 0, z ≥ 3)
    if (st === 'SALA_COMPROVADA' && S.teoria) { const T = G.teo; if (!(T && T.dif > 0 && T.z >= tCritSala(G.grupos))) st = 'ABAIXO_DA_TEORIA'; /* [P7] */ }
    // [R29] controle limpo: a lei que também "acha" estrutura no controle (sem sinal) não prova nada (z ≥ 1,5 com acerto ≥ 0,55 = controle sujo)
    let Cc = null; if (st === 'SALA_COMPROVADA' && Array.isArray(S.controle) && S.controle.length >= 200) { Cc = medirSala(a, S.controle); Cc.zBoot = zBootSala(Cc, (_s0 ^ 99) >>> 0); if (Cc.ba !== null && Cc.ba >= 0.55 && (_regraAtual() === 'bootstrap' ? Cc.zBoot >= 1 : Cc.z >= 1.5)) st = 'CONTROLE_SUJO'; }   // [MG-PROMO-4] na régua bootstrap: cZ = 1
    if (st === 'SALA_COMPROVADA' && S.placebo) st = 'FALSA_DESCOBERTA';   // no placebo nada pode passar: se passou, a régua errou
    // [CRI-R1 2026-12-02] (brainstorm §8.2) a falsa descoberta no placebo continua NÃO PAGANDO, mas não vai para o lixo: entra na fila de AUDITORIA
    // (window.__auditoriaPlacebo, ≤ 50) com a lei e os números, para ser rejulgada em dados NOVOS. E todo juízo leva porN: o n de guardados
    // que a força observada exige (regra 1/ε² com z = 2, §4.3) — "não generaliza" com n abaixo disso é INCONCLUSIVO_POR_N, não lei fraca.
    if (st === 'FALSA_DESCOBERTA') { try { const _w = typeof window !== 'undefined' ? window : globalThis, Q = _w.__auditoriaPlacebo || (_w.__auditoriaPlacebo = []); Q.push({ t: Date.now(), sala: S.id, texto: base.texto || null, baE: E.ba, baH: G.ba, zH: G.z, gruposH: G.grupos }); if (Q.length > 50) Q.shift(); } catch (_) {} }
    const _porN = (G.ba !== null && G.ba > 0.5 && Number.isFinite(G.n)) ? (() => { const nn = Math.ceil(Math.pow(2 / (2 * (G.ba - 0.5)), 2)); return { nNecessario: nn, n: G.n, inconclusivo: (st === 'NÃO_GENERALIZA' || st === 'APRENDENDO') && G.n < nn }; })() : null;
    if (st === 'SALA_COMPROVADA' && S.plantio) st = 'PLANTIO_ACHADO';   // [CERNE 02/11] sinal plantado de propósito: achar é treino, não paga (fora de _provada)
    if (_sb) _sb.oficialFinal = st;
    return Object.assign(base, { porN: _porN, regra: _regraAtual(), gruposSobrepostos: _sobre, sombraBin: _sb, tipo: 'SALA', status: st, sala: S.id, salaNome: S.nome || S.id, placebo: !!S.placebo, aberto: !!S.aberto, acerto: { E: lim(E), H: lim(G) }, controle: Cc ? lim(Cc) : null, teoria: S.teoria ? { E: E.teo, H: G.teo } : null });   // [R29] · [PROTÁGORAS] + duelo com a teoria
  }
  // RAMSEY: a cor de {i, j} (i < j < 45) é o valor de oV que torna a lei verdadeira; o maior n sem K_k de uma cor, EXATO (busca de clique)
  function julgarRamsey(a, base) {
    if (!tem(a, x => x.y === 'var' && x.v === 'oV')) return Object.assign(base, { tipo: 'FORA', status: 'SEM_oV' });
    H.tot = ORC_TOT; prep(a);
    if (tem(a, x => x.y === 'laco') && !a.__fn) return Object.assign(base, { tipo: 'FORA', status: 'NÃO_COMPILA' });
    const N = 45, cor = []; for (let i = 0; i < N; i++) cor.push(new Int8Array(N));
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      H.mc.x = i; H.mc.y = j; H.mc.e = null; const t = ev(a, 0, true), f = ev(a, 0, false), tv = t === true, fv = f === true;
      if (tv === fv) return Object.assign(base, { tipo: 'FORA', status: 'NÃO_COLORE', motivo: 'a lei não decide a cor da aresta {' + i + ', ' + j + '}' });
      cor[i][j] = cor[j][i] = tv ? 1 : 2;
    }
    const clique = (C, c, k) => { if (k <= 0) return true; for (let x = 0; x < C.length; x++) { const v = C[x], nx = []; for (let y = x + 1; y < C.length; y++) if (cor[v][C[y]] === c) nx.push(C[y]); if (nx.length >= k - 1 && clique(nx, c, k - 1)) return true; } return false; };
    const rec = {};
    for (const k of [3, 4, 5]) { let n = N; for (let v = 0; v < N && n === N; v++) for (const c of [1, 2]) { const viz = []; for (let u = 0; u < v; u++) if (cor[u][v] === c) viz.push(u); if (viz.length >= k - 1 && clique(viz, c, k - 1)) { n = v; break; } } rec[k] = n; }
    const prov = rec[3] >= 5 || rec[4] >= 17 || rec[5] >= 37;
    return Object.assign(base, { tipo: 'RAMSEY', status: prov ? 'RAMSEY_PROVADO' : 'RAMSEY_FRACO', sala: 'ramsey', ramsey: rec, alemDoHumano: rec[5] >= 43 });
  }
  // CASTOR: as subfrases FECHADAS (sem variável livre) de uma lei, avaliadas: o maior número que N nós dizem
  const nos = x => { if (!x || typeof x !== 'object') return 0; let n = 1; for (const k of ['a', 'l', 'r', 'lim', 'corpo']) { const y = x[k]; if (Array.isArray(y)) for (const z of y) n += nos(z); else if (y && typeof y === 'object') n += nos(y); } return n; };
  function livre(x, lig) {
    if (!x || typeof x !== 'object') return false;
    if (x.y === 'var') return !lig.has(x.v);
    if (x.y === 'laco') { const l2 = new Set(lig); l2.add(x.v); return livre(x.lim, lig) || livre(x.corpo, l2); }
    for (const k of ['a', 'l', 'r']) { const y = x[k]; if (Array.isArray(y)) { if (y.some(z => livre(z, lig))) return true; } else if (y && livre(y, lig)) return true; }
    return false;
  }
  function castorDe(a) {
    const out = [];
    const visita = x => {
      if (!x || typeof x !== 'object' || out.length >= 6 || !tem(x, y => y.y === 'laco')) return;   // só frases com laço: constante escrita (9 × 9) não é castor
      if (!livre(x, new Set())) {
        const n = nos(x);
        H.tot = ORC_TOT; prep(x); const v = ev(x, 0, false);
        if (typeof v === 'number' && Number.isFinite(v) && Math.abs(v) > 9) { const tx = texto(x); if (!out.some(o => o.texto === tx)) out.push({ nos: n, v, texto: tx }); return; }
      }
      for (const k of ['a', 'l', 'r', 'lim', 'corpo']) { const y = x[k]; if (Array.isArray(y)) y.forEach(visita); else if (y && typeof y === 'object') visita(y); }
    };
    try { visita(a); } catch (_) {}
    return out;
  }
  function julgar(args) {
    __binOficial = !!(args && args.binomial);   // [MG-PROMO-1 1.8.1]
    __regra = args && args.regra === 'bootstrap' ? 'bootstrap' : 'jackknife'; __semente = null;   // [MG-PROMO-4] sem args.regra: jackknife (pedido antigo)
    let a; try { a = parse(args.keys); } catch (e) { return { tipo: 'FORA', status: 'NÃO_PARSEIA', motivo: e.message }; }
    const castor = castorDe(a), r = julgarAst(a, args);
    if (castor.length) r.castor = castor;
    return r;
  }
  function julgarAst(a, { keys, eraId, nat, mare, sala }) {
    const txt = texto(a), hasN = tem(a, x => x.y === 'var' && x.v === 'tN'), hasL = tem(a, x => x.y === 'var' && x.v === 'tL');
    const hasR = tem(a, x => x.y === 'var' && (x.v === 'tR' || x.v === 'tV'));   // [C2b]
    if (tem(a, x => x.y === 'var' && /^o[ABVCDEFGH]$/.test(x.v))) {   // [v1.5] as salas do museu · [OLHO 17/11] + oC…oH
      const b0 = { texto: txt, hasN, hasL, laco: tem(a, x => x.y === 'laco'), museu: true };
      if (hasN || hasL || hasR || tem(a, x => x.y === 'var' && /^h[MHVS]$/.test(x.v))) return Object.assign(b0, { tipo: 'FORA', status: 'MISTA', motivo: 'mistura a sala do museu (oA/oB/oV) com outras variáveis' });
      if (!sala) return Object.assign(b0, { tipo: 'FORA', status: 'SEM_SALA', motivo: 'nenhuma sala aberta no museu' });
      return sala.modo === 'ramsey' ? julgarRamsey(a, b0) : julgarSala(a, b0, sala);
    }
    if (tem(a, x => x.y === 'var' && (x.v === 'hM' || x.v === 'hH' || x.v === 'hV' || x.v === 'hS'))) {   // [A] a maré · [v1.6 B9] + hS
      const b0 = { texto: txt, hasN, hasL, laco: tem(a, x => x.y === 'laco'), mare: true };
      return (hasN || hasL || hasR) ? Object.assign(b0, { tipo: 'FORA', status: 'MISTA', motivo: 'mistura o mundo de antes (hM/hH/hV) com os números de dentro (tN/tL/tR/tV)' }) : julgarMare(a, b0, mare);
    }
    if (hasR) { const b0 = { texto: txt, hasN, hasL, laco: tem(a, x => x.y === 'laco'), natureza: true }; return (hasN || hasL) ? Object.assign(b0, { tipo: 'FORA', status: 'MISTA', motivo: 'mistura o número inventado (tN/tL) com o do mundo (tR/tV)' }) : julgarNatureza(a, b0, nat); }
    const laco = tem(a, x => x.y === 'laco');   // [C2]
    const base = { texto: txt, hasN, hasL, laco };
    if (!hasN && !hasL) return Object.assign(base, { tipo: 'FORA', status: 'SEM_tN' });
    if (laco) { H.tot = ORC_TOT; prep(a); if (!a.__fn) return Object.assign(base, { tipo: 'FORA', status: 'NÃO_COMPILA' }); }
    const teoria = laco || tem(a, x => (x.y === 'bin' && (x.o === '%' || x.o === '//')) || (x.y === 'fn' && (x.f === 'is_even' || x.f === 'is_odd')));
    if (!hasL) {
      // ── lei só de tN: teorema? (VAZIA = vale para qualquer resto; FAIXA = só porque tN ≥ 2; ÁLGEBRA = vale sem usar a inteireza) ──
      let falha = null, erros = 0, verdadeiras = 0, total = 0, caros = 0, ateOk = 0;
      for (const S of [E, H2, H1]) for (const n of S) { const v = ev(a, n); if (v === CARO) { caros++; continue; } total++; if (v === ERR || typeof v !== 'boolean') { erros++; if (!falha) falha = { n, motivo: 'erro/valor não lógico' }; continue; } if (v) { verdadeiras++; if (n > ateOk) ateOk = n; } else if (!falha) falha = { n, motivo: 'falsa' }; }
      if (caros > (total + caros) / 2) return Object.assign(base, { tipo: 'FORA', status: 'CARO', caros, motivo: 'laço grande demais para conferir (mais de ' + ORC_N + ' voltas por número)' });
      if (erros > total / 2) return Object.assign(base, { tipo: 'FORA', status: 'NÃO_É_AFIRMAÇÃO', motivo: 'não devolve verdadeiro/falso' });
      if (falha) {
        // não é teorema: talvez descreva um conjunto (conceito)
        const ext = E.map(n => ev(a, n) === true);
        let best = null; for (const c of CAT) { const r = equilibrado(ext, E.map(c.f)); if (!best || r.ba > best.ba) best = { id: c.id, nome: c.nome, ba: +r.ba.toFixed(3) }; }
        const fr = verdadeiras / Math.max(1, total);
        return Object.assign(base, { tipo: 'CONCEITO', status: best && best.ba >= 0.99 ? 'RECONHECIDO' : 'FALSA', contraexemplo: falha.n, fracaoVerdadeira: +fr.toFixed(3), conceito: best && best.ba >= 0.9 ? best : null });
      }
      // verdadeira em todos os 2998 inteiros testados
      const emBorda = [0, 1, -1, -2, -3].every(x => ev(a, x) === true);
      let classe = null, vac;
      if (!teoria) { classe = emBorda ? 'ÁLGEBRA' : 'FAIXA'; vac = classe === 'FAIXA' ? 1 : 0; }
      else if (laco || tem(a, x => x.y === 'bin' && x.o === '//')) {
        // com divisão inteira ou laço: teste das constantes trocadas (o nulo dos restos não se aplica dentro de um laço)
        let nv = 0, sempre = 0;
        for (const v of variantes(keys, 30)) { let b; try { b = prep(parse(v)); } catch (_) { continue; } nv++; if (S0.every(n => ev(b, n) === true)) sempre++; }
        vac = nv >= 3 ? sempre / nv : 1;
      } else {
        let t = 0; const rnd = rng(7 + keys.length);
        for (let i = 0; i < 400; i++) { const n = 2 + Math.floor(rnd() * 1998); if (evNulo(a, n, rnd) === true) t++; }
        vac = t / 400;
      }
      if (!classe) classe = vac >= 0.98 ? 'VAZIA' : 'TEOREMA';
      // [ERA-R1 2026-11-17] PARTE MÍNIMA. Medido em 17/11: "(n²+n) % 7 ≠ 1 or (…) % 9 …" foi PROVADO 4× (#9 três vezes), mas n(n+1) mod 7 ∈ {0,2,5,6}:
      // a 1ª parte do "ou" já é teorema sozinha e o resto é enfeite. Num "ou", se UMA parte vale em todos os números testados, a lei é REDUNDANTE
      // (o núcleo é essa parte); num "e" de teoremas, cada parte já é teorema (colagem). REDUNDANTE não é provada, não paga prêmio, e a confirmação
      // paga 0,3. Fora: leis com laço (o atalho de compilação é da lei inteira). É regra do juiz (RAM_JUIZ 1.9.0): sem ablação.
      let nucleo = null;
      if ((classe === 'TEOREMA' || classe === 'ÁLGEBRA') && !laco && a.y === 'bin' && (a.o === 'or' || a.o === 'and')) {
        const op = a.o, partes = []; (function folhas(x) { if (x.y === 'bin' && x.o === op) { folhas(x.l); folhas(x.r); } else partes.push(x); })(a);
        const sempre = x => { for (const S of [E, H2, H1]) for (const n of S) if (ev(x, n) !== true) return false; return true; };
        if (op === 'or') { const s = partes.find(sempre); if (s) nucleo = texto(s); }
        else if (partes.length > 1) nucleo = partes.map(texto).join('  |  ');
        if (nucleo) classe = 'REDUNDANTE';
      }
      const out = Object.assign(base, { tipo: 'TEOREMA_CANDIDATO', classe, vacuidade: +vac.toFixed(3), surpresa: +(1 - vac).toFixed(3), verificadoAte: laco ? ateOk : 101999, caros });
      if (nucleo) out.nucleo = nucleo;   // [ERA-R1]
      if (classe === 'TEOREMA' || classe === 'ÁLGEBRA') {
        const pr = provarRestos(a, n => evB(a, n) === true);
        if (pr && pr.M) { out.status = 'PROVADO'; out.provaM = pr.M; }
        else if (pr && pr.contra) { out.status = 'FALSA_EM_RESTO'; out.contraexemplo = pr.contra; out.classe = 'FALSA'; }
        else out.status = 'VERIFICADO';
      } else out.status = classe;
      return out;
    }
    // ── lei com tL: classificador; a previsão é o valor de tL que a torna verdadeira (nenhum ou os dois = abstém) ──
    const C = CAT.find(c => c.id === eraId);
    const prev = n => { const t = ev(a, n, true), f = ev(a, n, false); const tv = t === true, fv = f === true; return tv === fv ? null : tv; };
    const res = {}; let extE = null;
    if (C) { const F = faixas(C);
      for (const k of ['E', 'H2', 'H1']) { const P = F[k].nums.map(prev); if (k === 'E') extE = P; const q = equilibrado(P, F[k].verdade);
        res[k] = { ba: q.ba === null || F[k].positivos < 5 ? null : +q.ba.toFixed(3), cob: +q.cob.toFixed(3), n: q.n, positivos: F[k].positivos }; } }
    else extE = E.map(prev);
    let best = null; const extB = extE.map(x => x === true);
    for (const c of CAT) { const r = equilibrado(extB, E.map(c.f)); if (!best || r.ba > best.ba) best = { id: c.id, nome: c.nome, ba: +r.ba.toFixed(3) }; }
    const ok = k => res[k] && res[k].ba !== null && res[k].ba >= 0.95 && res[k].cob >= 0.9 && res[k].n >= 300;
    const out = Object.assign(base, { tipo: 'CLASSIFICADOR', era: eraId, acerto: res, conceito: best && best.ba >= 0.9 ? best : null });
    // prova exata quando a regra do cristal é por resto e a lei também: a previsão bate com a regra em TODOS os restos
    if (C && C.mod) {
      const pr = provarRestos(a, n => { const t = evB(a, n, true), f = evB(a, n, false); if (t === f) return false; return t === C.f(Number(n)); }, [BigInt(C.mod)]);
      if (pr && pr.M) { out.status = 'PROVADO'; out.provaM = pr.M; return out; }
    }
    out.status = ok('E') && ok('H2') && ok('H1') ? 'COMPROVADO' : (ok('E') ? (res.H1 && res.H1.ba !== null && res.H1.ba < 0.7 ? 'NÃO_GENERALIZA' : 'GENERALIZA_EM_PARTE') : (res.E && res.E.ba !== null && res.E.ba < 0.6 ? 'ACASO' : 'APRENDENDO'));
    return out;
  }
  self.onmessage = ev_ => { const { id, op, args } = ev_.data || {}; let res = null, err = null; try { if (op === 'julgar') res = julgar(args); else if (op === 'ping') res = 'ok'; else throw new Error('op ' + op); } catch (e) { err = String(e && e.message || e); } self.postMessage({ id, res, err }); };
  return { julgar, parse, texto, parseMare, preverMare, preverSala, avaliar };
}

// ── utilitários ──────────────────────────────────────────────────────────────────────────────────────
const _h32 = s => { let a = 0x811c9dc5 | 0; for (let i = 0; i < s.length; i++) a = Math.imul(a ^ s.charCodeAt(i), 0x01000193); return (a >>> 0).toString(36); };
const _agora = () => new Date().toISOString();
// [C2b] o número INVENTADO pareado (mesma fórmula do Worker): mesma década e mesmas casas decimais do real, posição uniforme na grade da década
const _ramCasas = x => { const s = String(x); if (/e/i.test(s)) return x >= 1 ? 0 : 6; const i = s.indexOf('.'); return i < 0 ? 0 : Math.min(4, s.length - i - 1); };
const _ramNulo = (x, u) => { const d = Math.floor(Math.log10(x)), c = _ramCasas(x), g = Math.pow(10, -c), lo = Math.pow(10, d), n = Math.max(1, Math.round(9 * lo / g)); return +(lo + Math.floor(u * n) * g).toFixed(c); };
const _dataLocal = () => { try { return new Date().toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' }).slice(0, 16); } catch (_) { return _agora().slice(0, 16).replace('T', ' '); } };
const RAM_CHAVES = new Set(['var_test_n', 'var_test_luz', 'op_plus', 'op_minus', 'op_times', 'op_div', 'op_mod', 'op_intdiv', 'op_and', 'op_or', 'op_not', 'op_implies',
  'rel_eq', 'rel_neq', 'rel_lt', 'rel_gt', 'paren_l', 'paren_r', 'const_true', 'const_false', 'func_abs', 'func_sqrt', 'func_is_even', 'func_is_odd', 'func_id', '?',
  'func_soma', 'func_prod', 'var_laco_k', 'var_laco_j', ',',   // [C2] o laço
  'var_test_real', 'var_test_natural',                          // [C2b] o cristal da natureza
  'var_mare_minuto', 'var_mare_hora', 'var_mare_vive',           // [A] a maré
  'var_mare_sinal',                                               // [v1.6 B9] o sinal do aparelho (ms por tick naquele minuto)
  'var_obs_a', 'var_obs_b', 'var_obs_v',                         // [v1.5] as salas do museu
  'var_obs_c', 'var_obs_d', 'var_obs_e', 'var_obs_f', 'var_obs_g', 'var_obs_h',   // [OLHO 17/11] números extras
  'num_0', 'num_1', 'num_2', 'num_3', 'num_4', 'num_5', 'num_6', 'num_7', 'num_8', 'num_9']);

class _Oficina {
  constructor() { this.w = null; this.seq = 0; this.esp = new Map(); this.falha = null; this._t = null; }
  _iniciar() {
    if (this.w) return;
    const src = 'const __RAM_CAT__ = ' + __ramCatalogo.toString() + ';\n(' + __ramWorker.toString() + ')(self);';
    const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    this.w = new Worker(url); this._nasc = Date.now(); this.nascimentos = (this.nascimentos | 0) + 1; setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 5000);   // [OFI-R2 2026-11-19] o revoke estava DENTRO do comentário do OFI-R1: cada renascimento da oficina (5 na sessão de 18/11 23h) deixava um blob com o fonte inteiro do Hardy preso na memória
    this.w.onmessage = e => { const { id, res, err } = e.data || {}; const p = this.esp.get(id); if (!p) { this._dormir(); return; } this.esp.delete(id); clearTimeout(p.t); err ? p.no(new Error(err)) : p.ok(res); this._dormir(); };
    this.w.onerror = e => { this.falha = 'worker: ' + (e.message || 'erro'); for (const p of this.esp.values()) { clearTimeout(p.t); p.no(new Error(this.falha)); } this.esp.clear(); try { this.w.terminate(); } catch (_) {} this.w = null; };
  }
  // [OFI-R1 2026-11-01] HISTERESE: a sessão que caiu às 11:03 criou 59 Workers em ~50 min (a maioria destas oficinas: dorme com 20 s ociosa
  // e renasce no pedido seguinte; cada renascimento = um motor JS novo no aparelho de 2 GB). Agora: se renasceu < 60 s depois de morrer, o
  // pedido vem em ritmo constante → dorme só após 120 s ociosa. Pedidos raros continuam com 20 s. Ablação: window.oficinaSonoCurto = true.
  _dormir() { clearTimeout(this._t); const longo = window.oficinaSonoCurto !== true && this._morte > 0 && this._nasc - this._morte < 60000;
    this._t = setTimeout(() => { if (!this.esp.size && this.w) this._matar(); }, longo ? 120000 : 20000); }
  _matar() { clearTimeout(this._t); try { this.w && this.w.terminate(); } catch (_) {} this.w = null; this._morte = Date.now(); }
  pedir(op, args, ms = 60000) {
    this._iniciar(); const id = ++this.seq;
    return new Promise((ok, no) => { const t = setTimeout(() => { this.esp.delete(id); no(new Error('tempo esgotado')); if (this.w) { for (const q of this.esp.values()) { clearTimeout(q.t); q.no(new Error('oficina reiniciada (pedido anterior preso)')); } this.esp.clear(); this._matar(); } }, ms); this.esp.set(id, { ok, no, t }); this.w.postMessage({ id, op, args }); });
  }
}

// ════════════════════════════════════════════════════════════════════════════════════════════════════════
export class RAMANUJAN {
  constructor() {
    this.versao = RAM_VERSAO;
    this._cat = __ramCatalogo();
    this._of = new _Oficina();
    this._m = this._carregar();
    this._fila = []; this._filaSet = new Set(); this._emJulgamento = false;
    this._conj = { b: -1, n: 0, total: 0, laco: 0, variadas: 0, natureza: 0, mare: 0 }; this._minhas = new Set();
    this._astM = new Map(); this._hl = null; this._mareProv = 0; this._mareSig = null;
    this._conj.sala = 0; this._conj.castor = 0;   // [v1.5]   // [A] a maré: AST das leis (fuga), Hardy local, provadas, assinatura do livro
    this._nat = null; this._natAss = ''; this._natCache = new Map(); this._natSyncT = 0;   // [C2b] fontes do mundo (do Portolano), assinatura, tR/tV por criatura
    this._tick = 0; this._chamadas = 0; this._ev = []; this._ui = null; this._statsCache = null;
    this._cont = { coletadas: 0, foraEscopo: 0, julgadas: 0, premios: 0, energiaDada: 0, fatorPedidos: 0, fatorReduziu: 0, palavras: 0, adotadas: 0, conjecturasColhidas: 0,
                   degrausEmprestados: 0, reverificadas: 0, provadasDeFora: 0, recusadasDeFora: 0, vereditosLidos: 0, semDona: 0, donasAchadas: 0 };   // [v1.6] B7 · B5 · B4
    this._astS = []; this._sentC = [];   // [v1.6 B7] AST e cache (n → valor) de cada sentido instalado
    if (!this._m.era) this._novaEra(0);
    if (this._rejulgou) this._evento('JUIZ', this._rejulgou + ' juízo(s) de um Hardy anterior apagados: o juiz mudou (v' + RAM_JUIZ + '); as leis voltam a ser julgadas quando uma criatura as carregar (prêmios já pagos não se repetem)');
    window.ramanujan = this;
    try { this._injetarUI(); } catch (_) {}
    console.log('%c∑ [R.A.M.A.N.U.J.A.N.] cartas a Hardy abertas — cristal: ' + this._regra().nome + ' (era ' + this._m.eras.length + ')', 'color:#f2c14e;font-weight:bold;');
  }

  // ── memória entre sessões (localStorage, com teto) ──
  _carregar() {
    let m = null; try { m = JSON.parse(localStorage.getItem(RAM_LS) || 'null'); } catch (_) { m = null; }
    if (!m || m.v !== 1) m = { v: 1, era: null, eraInicio: 0, eras: [], juizos: {}, pagos: {}, premiosLog: [], sessoes: 0 };
    m.sessoes = (m.sessoes | 0) + 1;
    m.era = null;   // cada sessão começa uma era nova (o mundo também começa do zero)
    m.natEra = null; m.natEraInicio = 0; if (!Array.isArray(m.natEras)) m.natEras = [];   // [C2b] idem para o cristal da natureza
    if (!Array.isArray(m.sentidos)) m.sentidos = [];                                        // [v1.6 B7] sentidos instalados (permanentes)
    if (!Array.isArray(m.elegancia)) m.elegancia = [];                                      // [v1.7] leis provadas com forma curta conhecida
    // [v1.6.1] juízo carimbado com o JUIZ: Hardy de outra versão → os juízos são refeitos (os prêmios pagos ficam em m.pagos; ninguém recebe 2×).
    // Achado de 29/10: "is_odd((tN·tN) + tN)" guardado como CONCEITO RECONHECIDO "os ímpares" — n² + n é sempre par; o Hardy de hoje dá CONCEITO FALSA.
    if (m.juiz !== RAM_JUIZ) { this._rejulgou = Object.keys(m.juizos || {}).length; m.juizos = {}; m.juiz = RAM_JUIZ; }
    if (!m.natLP || typeof m.natLP !== 'object') m.natLP = {};                              // [v1.6 B3] progresso por fonte da natureza
    if (!Array.isArray(m.natEscolhas)) m.natEscolhas = [];                                  // [v1.6 B3] o quadro das escolhas
    return m;
  }
  _salvar() {
    try {
      const J = Object.entries(this._m.juizos); if (J.length > RAM_JUIZOS_MAX) { J.sort((a, b) => String(a[1].visto).localeCompare(String(b[1].visto))); for (const [k] of J.slice(0, J.length - RAM_JUIZOS_MAX)) { delete this._m.juizos[k]; delete this._m.pagos[k]; } }
      if (this._m.premiosLog.length > 60) this._m.premiosLog.splice(0, this._m.premiosLog.length - 60);
      localStorage.setItem(RAM_LS, JSON.stringify(this._m));
    } catch (_) {}
  }
  _evento(tipo, msg) { this._ev.unshift({ t: this._tick, tipo, msg: String(msg).slice(0, 300) }); if (this._ev.length > 30) this._ev.length = 30; this._statsCache = null; }

  // ── CRISTAL (1B) ──
  _regra() { return this._cat.find(c => c.id === this._m.era) || this._cat[0]; }
  _novaEra(t) {
    const pool = this._cat.filter(c => c.era), rec = this._m.eras.slice(-4).map(e => e.id);
    const cand = pool.filter(c => !rec.includes(c.id)), L = cand.length ? cand : pool;
    const c = L[Math.floor(Math.random() * L.length)];
    this._m.era = c.id; this._m.eraInicio = t;
    this._m.eras.push({ id: c.id, quando: _agora(), sessao: this._m.sessoes }); if (this._m.eras.length > 40) this._m.eras.splice(0, this._m.eras.length - 40);
    this._evento('ERA', 'o cristal agora acende para ' + c.nome + ' (ninguém avisa as criaturas; alcance: ' + c.alcance + ')');
    for (const k of Object.keys(this._m.juizos)) if (this._m.juizos[k].tipo === 'CLASSIFICADOR') delete this._m.juizos[k];   // classificadores são julgados contra a regra da era
    this._salvar();
  }
  // ══════════════ [C2b] O CRISTAL DA NATUREZA ══════════════
  // Fontes = colheitas do Portolano com ≥ 200 números positivos. Cada número cai nos VISTOS (3 de 5, por hash fixo) ou nos GUARDADOS
  // (2 de 5, nunca mostrados às criaturas: são a régua de "dado nunca visto"). A era da natureza escolhe a fonte mostrada.
  _natSync() {
    const P = window.portolano || (window.bifrost && window.bifrost.portolano) || null;
    const C = P && typeof P.getColheitas === 'function' ? P.getColheitas() : [];
    const ass = C.map(x => x.id + ':' + x.n + ':' + x.t).sort().join('|');
    if (ass === this._natAss) return;
    this._natAss = ass;
    const fontes = [];
    for (const x of C) {
      const v = x.vals.filter(y => typeof y === 'number' && Number.isFinite(y) && y > 0); if (v.length < RAM_NAT_MIN) continue;
      const vistos = [], guardados = [];
      v.forEach((y, i) => { (parseInt(_h32(x.id + '#' + i), 36) % 5 < 3 ? vistos : guardados).push(y); });
      fontes.push({ id: x.id, tema: x.tema, vistos: vistos.slice(0, 1200), guardados: guardados.slice(0, 800) });
    }
    this._nat = fontes.length ? { fontes, porId: new Map(fontes.map(f => [f.id, f])) } : null;
    this._natCache.clear();
    if (fontes.length) this._evento('NATUREZA', 'fontes do mundo: ' + fontes.map(f => f.id + ' (' + (f.vistos.length + f.guardados.length) + ')').join(' · '));
  }
  _natAtivo() { return window.ramanujanOff !== true && !!(this._nat && this._m.natEra && this._nat.porId.has(this._m.natEra)); }
  _novaNatEra(t) {
    if (!this._nat) return;
    // [v1.6 B3] A CURIOSIDADE ESCOLHE: fonte nunca vista primeiro; 1 em 6 por sorteio (controle); senão Thompson sobre degraus por era
    const F = this._nat.fontes, LP = this._m.natLP, cand = F.length > 1 ? F.filter(x => x.id !== this._m.natEra) : F, pk = A => A[Math.floor(Math.random() * A.length)];
    let f, motivo, top = null;
    if (window.ramanujanCuriosidadeOff === true) { const rec = this._m.natEras.slice(-3).map(e => e.id), L = F.filter(x => !rec.includes(x.id)); f = pk(L.length ? L : F); motivo = 'RODÍZIO (curiosidade desligada)'; }
    else {
      const novas = cand.filter(x => !(LP[x.id] && LP[x.id].eras > 0));
      if (novas.length) { f = pk(novas); motivo = 'NOVIDADE'; }
      else if (Math.random() < RAM_CTRL_NAT) { f = pk(cand); motivo = 'SORTEIO (controle)'; }
      else { const A = F.map(x => { const L = LP[x.id]; return { id: x.id, lam: _gama(0.5 + L.deg) / (1 + L.eras), media: (0.5 + L.deg) / (1 + L.eras) }; }).sort((a, b) => b.lam - a.lam);
             f = F.find(x => x.id === A[0].id); motivo = 'CURIOSIDADE';   /* a curiosidade pode FICAR onde está aprendendo (o sorteio e a novidade não) */ top = A.slice(0, 3).map(a => a.id + ' ' + a.media.toFixed(2)); }
    }
    { const L = LP[f.id] || (LP[f.id] = { rec: 0, deg: 0, eras: 0 }); L.deg *= 0.7; L.eras = 0.7 * L.eras + 1; }   // memória que esquece 30% por era
    const fica = f.id === this._m.natEra;   // a mesma fonte de novo: os juízos dela continuam valendo
    this._m.natEscolhas.push({ quando: _agora().slice(0, 16), fonte: f.id, motivo, top }); if (this._m.natEscolhas.length > 20) this._m.natEscolhas.splice(0, this._m.natEscolhas.length - 20);
    this._m.natEra = f.id; this._m.natEraInicio = t | 0;
    this._m.natEras.push({ id: f.id, quando: _agora(), sessao: this._m.sessoes }); if (this._m.natEras.length > 40) this._m.natEras.splice(0, this._m.natEras.length - 40);
    this._natCache.clear();
    if (!fica) for (const k of Object.keys(this._m.juizos)) if (this._m.juizos[k].tipo === 'NATUREZA') delete this._m.juizos[k];   // julgadas contra a fonte da era
    this._evento('ERA', 'o cristal da natureza agora mostra ' + f.id + ' (' + f.tema + ') — escolha: ' + motivo + (top ? ' [' + top.join(' · ') + ' degraus/era]' : '') + ': metade das vezes o número é do mundo, metade inventado com a mesma ordem de grandeza');
  }
  /** tR (número) e tV (veio do mundo?) para a criatura, fixos por janela de 40 ticks. O(1) (cache ≤ 1024). Chamado pelo ERATOSTHENES. */
  natureza(ent, tick) {
    if (!this._natAtivo() || !ent || !Number.isFinite(ent.id)) return null;
    const w = Math.floor((tick | 0) / RAM_NAT_JANELA), ck = ent.id + ':' + w;
    let r = this._natCache.get(ck); if (r) return r;
    const S = this._nat.porId.get(this._m.natEra), h = parseInt(_h32(this._m.natEra + ':' + ck), 36), V = S.vistos, x = V[h % V.length];
    if ((h >>> 3) % 2 === 0) r = { tR: x, tV: true };
    else { const u = (parseInt(_h32('u' + ck + this._m.natEra), 36) % 1000003) / 1000003; r = { tR: _ramNulo(x, u), tV: false }; }
    if (this._natCache.size >= 1024) this._natCache.delete(this._natCache.keys().next().value);
    this._natCache.set(ck, r);
    return r;
  }
  _natPacote() { if (!this._nat) return null; return { era: this._m.natEra, fontes: this._nat.fontes.map(f => ({ id: f.id, tema: f.tema, vistos: f.vistos, guardados: f.guardados })) }; }

  /** tL do cristal para o número tN (chamado pelo ERATOSTHENES.getContextAugment). O(√n) no pior caso, n < 2000. */
  luz(n) {
    if (window.ramanujanOff === true || !Number.isFinite(n)) return undefined;
    n = n | 0; const C = this._luzC || (this._luzC = { era: null, m: new Map() });
    if (C.era !== this._m.era) { C.era = this._m.era; C.m.clear(); }
    let v = C.m.get(n); if (v === undefined) { try { v = !!this._regra().f(n); } catch (_) { return undefined; } if (C.m.size < 4096) C.m.set(n, v); }
    return v;
  }

  // ── TICK (chamado pelo ERATOSTHENES a cada 30 frames) ──
  tick(t) {
    if (window.ramanujanOff === true) return;
    if (typeof window._bbMark === 'function') window._bbMark('RAMANUJAN');
    this._tick = t | 0; this._chamadas++;
    if (this._m.era && this._tick - this._m.eraInicio >= RAM_ERA_TICKS) this._novaEra(this._tick);
    if (this._tick < this._m.eraInicio) this._m.eraInicio = this._tick;   // simulação reiniciada
    if (this._chamadas % 4 === 1) this._natSync();   // [C2b] colheitas do Portolano → fontes (barato: compara a assinatura; refaz só quando muda)
    if (this._nat && (!this._m.natEra || !this._nat.porId.has(this._m.natEra) || this._tick - this._m.natEraInicio >= RAM_ERA_TICKS || this._tick < this._m.natEraInicio)) this._novaNatEra(this._tick);
    // [A] o livro da maré mudou (cresce entre sessões): leis da maré são julgadas de novo contra o livro de agora
    if (window.mare && typeof window.mare.assinatura === 'function') { const sg = window.mare.assinatura(); if (sg !== this._mareSig) { this._mareSig = sg; for (const k of Object.keys(this._m.juizos)) if (this._m.juizos[k].tipo === 'MARE' && !k.endsWith('@M' + sg)) delete this._m.juizos[k]; this._contaMare(); } }
    this._coletar();
    this._despachar();
    if (this._chamadas % 20 === 0) this._salvar();
    if (this._chamadas % 4 === 0) { this._statsCache = null; if (this._ui?.open) this._render(); }
  }
  /** [P9 2026-11-17] teto de símbolos: 96 (custo e leis inchadas que decoram dados). Na sala de RAMSEY o Hardy confere EXATAMENTE (sem amostra,
   *  990 avaliações): uma lei longa não passa por acaso — teto próprio de 400 (a coloração de 41 vértices como "ou" de 20 distâncias tem ~160). */
  _tetoSimbolos(keys) {
    if (keys.length <= 96) return 96;
    try { const M = this._museu(), S = M && M.salaAtual(); return (S && S.modo === 'ramsey' && this._ehSala(keys)) ? 400 : 96; } catch (_) { return 96; }
  }
  _leiDeNumero(keys) { if (!Array.isArray(keys) || keys.length < 3 || keys.length > this._tetoSimbolos(keys)) return false;   /* [C2b] 96: a 1ª casa decimal em Σ/Π passa de 60 símbolos */ let n = false; for (const k of keys) { if (!RAM_CHAVES.has(k)) return false; if (k === 'var_test_n' || k === 'var_test_luz' || k === 'var_test_real' || k === 'var_test_natural' || k === 'var_mare_minuto' || k === 'var_mare_hora' || k === 'var_mare_vive' || k === 'var_mare_sinal' || k === 'var_obs_a' || k === 'var_obs_b' || k === 'var_obs_v' || /^var_obs_[c-h]$/.test(k)) n = true; } return n; }
  _ehSala(keys) { return keys.some(k => typeof k === 'string' && /^var_obs_[a-hv]$/.test(k)); }   // [OLHO 17/11] + oC…oH   // [v1.5]
  _museu() { return window.ramanujanOff !== true && window.alexandria && typeof window.alexandria.ativo === 'function' && window.alexandria.ativo() ? window.alexandria : null; }
  _ehNatureza(keys) { return keys.includes('var_test_real') || keys.includes('var_test_natural'); }
  _ehMare(keys) { return keys.includes('var_mare_minuto') || keys.includes('var_mare_hora') || keys.includes('var_mare_vive') || keys.includes('var_mare_sinal'); }   // [A] · [v1.6 B9] + hS
  _mareAtiva() { return window.ramanujanOff !== true && !!(window.mare && typeof window.mare.ativo === 'function' && window.mare.ativo()); }
  // [C2] conceito (mac_*) → símbolos-base, ENTRE PARÊNTESES (no hub o conceito é um nó só: "mac × 2" é "(…) × 2"). Conceito desconhecido → null. O(L·prof).
  _base(keys, d = 0) {
    if (!Array.isArray(keys) || d > 6) return null;
    let tem = false; for (const k of keys) if (typeof k === 'string' && (k.startsWith('mac_') || k.startsWith('var_sentido_'))) { tem = true; break; }
    if (!tem) return keys;
    const P = window.macros && window.macros.promotedMacros, out = [];
    for (const k of keys) {
      if (typeof k === 'string' && k.startsWith('mac_')) { const m = P && P.get(k), x = m && this._base(m.keys, d + 1); if (!x) return null; out.push('paren_l', ...x, 'paren_r'); }
      else if (typeof k === 'string' && k.startsWith('var_sentido_')) { const S = this._m.sentidos[(+k.slice(12)) - 1]; if (!S || !Array.isArray(S.keys)) return null; out.push('paren_l', ...S.keys, 'paren_r'); }   // [v1.6 B7] o sentido é o predicado provado
      else out.push(k);
    }
    return out;
  }
  // [CONF-R1 2026-11-20] C.O.N.F.L.U.Ê.N.C.I.A.: uma linhagem do braço TROCA vê a SUA sala (não a da era). A lei de sala é colhida e julgada
  // contra a sala que a AUTORA viu: a chave leva a assinatura dessa sala e o item da fila leva o id dela. Sem criatura (juizo, veredito):
  // a sala da era, como antes. Ablação: window.confluenciaOff = true (todas veem a sala da era).
  _salaDe(ent) { const M = this._museu(); if (!M) return null; let S = null; try { S = ent && typeof M.salaDe === 'function' ? M.salaDe(ent) : null; } catch (_) { S = null; } return S || M.salaAtual(); }
  _chave(keys, ent = null) { const era = this._ehSala(keys) ? '@S' + ((ent && this._salaDe(ent)?.sig) || (window.alexandria && typeof window.alexandria.assinatura === 'function' && window.alexandria.assinatura()) || '0') : this._ehMare(keys) ? '@M' + ((window.mare && typeof window.mare.assinatura === 'function' && window.mare.assinatura()) || '0') : this._ehNatureza(keys) ? '@N' + this._m.natEra : keys.includes('var_test_luz') ? '@' + this._m.era : ''; return keys.filter(k => k !== '?').join('|') + era; }
  _coletar() {
    const W = window.world; if (!W || !W.allEntities) return;
    for (const e of W.allEntities.values()) {
      if (!(e.health > 0)) continue;
      const fontes = [];
      if (e.currentHypothesis && Array.isArray(e.currentHypothesis.keys)) fontes.push(e.currentHypothesis.keys);
      const M = Array.isArray(e.symbolicMemory) ? e.symbolicMemory : null;
      if (M) for (let i = M.length - 1, k = 0; i >= 0 && k < RAM_MEM_POR_CRIA; i--, k++) { const x = M[i]; if (x && Array.isArray(x.keys)) fontes.push(x.keys); }
      for (const k0 of fontes) {
        const keys = this._base(k0); if (!keys) { this._cont.foraEscopo++; continue; }   // [C2] conceitos viram símbolos-base
        if (!keys.includes('var_test_n') && !keys.includes('var_test_luz') && !this._ehNatureza(keys) && !this._ehMare(keys) && !this._ehSala(keys)) continue;
        if (!this._leiDeNumero(keys)) { this._cont.foraEscopo++; continue; }
        const ch = this._chave(keys, e), J = this._m.juizos[ch];   // [CONF-R1] a sala desta criatura
        this._colheu(keys);
        if (J) { J.visto = _agora(); this._talvezPagar(ch, J, e); continue; }
        if (!this._filaSet.has(ch) && this._fila.length < RAM_FILA_MAX) { this._fila.push({ ch, keys: keys.filter(k => k !== '?'), autor: e.id, sala: this._ehSala(keys) ? (this._salaDe(e)?.id ?? null) : null, emprestado: k0.some(x => typeof x === 'string' && x.startsWith('var_sentido_')) }); this._filaSet.add(ch); this._cont.coletadas++; }   // [v1.6 B7] usa um sentido?
      }
    }
  }
  /** [1.8.7] De quem é esta lei? Procura, entre as vivas, quem a carrega na hipótese ou nas memórias recentes. A sala pode ser outra: compara só a frase. null = de ninguém. O(criaturas × memórias), só para lei sem autora. */
  _donaDe(ch) {
    const W = typeof window !== 'undefined' ? window.world : null, frase = String(ch).split('@')[0]; if (!W || !W.allEntities || typeof W.allEntities.values !== 'function') return null;
    for (const e of W.allEntities.values()) {
      if (!e || !(e.health > 0) || e.id === undefined) continue; const F = []; if (e.currentHypothesis && Array.isArray(e.currentHypothesis.keys)) F.push(e.currentHypothesis.keys);
      const M = Array.isArray(e.symbolicMemory) ? e.symbolicMemory : []; for (let i = M.length - 1, k = 0; i >= 0 && k < RAM_MEM_POR_CRIA; i--, k++) if (M[i] && Array.isArray(M[i].keys)) F.push(M[i].keys);
      for (const k0 of F) { const k = this._base(k0); if (k && k.filter(x => x !== '?').join('|') === frase) return e.id; }
    }
    return null;
  }
  _despachar() {
    if (this._emJulgamento || !this._fila.length) return;
    const it = this._fila.shift(); this._emJulgamento = true;
    if (it.autor === null || it.autor === undefined) { it.autor = this._donaDe(it.ch); if (it.autor === null) this._cont.semDona++; else this._cont.donasAchadas++; }   // [1.8.7]
    const nat = this._ehNatureza(it.keys) ? this._natPacote() : null;   // [C2b] a lei do mundo leva as amostras junto (o Worker dorme e esquece)
    const mare = this._ehMare(it.keys) && window.mare && typeof window.mare.pacote === 'function' ? window.mare.pacote() : null;   // [A] o livro da maré
    const M = this._ehSala(it.keys) ? this._museu() : null, _S = M ? ((it.sala && M._salas && M._salas.get(it.sala)) || M.salaAtual()) : null;   // [CONF-R1] a sala de quem colheu
    const sala = M && _S ? Object.assign(M.pacote(_S.id) || M.pacote(), { nome: _S.nome }) : null;   // [v1.5] a sala da era · [CONF-R1] ou a da linhagem
    // [R29] controle limpo (promovido do M.A.G.I.S.T.E.R.): no colisor, os pares de MESMO sinal vão junto — onde uma partícula de verdade não aparece
    if (sala && sala.id === 'colisor' && window.cerne && window.cerne._controle && Array.isArray(window.cerne._controle.guardados) && window.cerne._controle.guardados.length >= 200 && window.magisterControleOff !== true) sala.controle = window.cerne._controle.guardados;
    else if (sala && sala.id === 'colisor_alto' && window.cerne && Array.isArray(window.cerne._controleAltoTodas) && window.cerne._controleAltoTodas.length >= 200 && window.magisterControleOff !== true) sala.controle = window.cerne._controleAltoTodas;   // [1.8.5 → 1.8.6] A2: todas as linhas de controle da faixa
    if (this._ehSala(it.keys) && (!M || !_S || !it.ch.endsWith('@S' + _S.sig))) { this._filaSet.delete(it.ch); this._emJulgamento = false; return; }   // [CONF-R1] a sala de quem colheu   // a sala mudou desde a colheita: volta a ser colhida na sala nova
    Promise.resolve().then(() => this._of.pedir('julgar', { keys: it.keys, eraId: this._m.era, nat, mare, sala, binomial: window.hardyBinomial === true, regra: window.hardyJackknife === true ? 'jackknife' : 'bootstrap' })).then(r => {   // [1.8.3] jackknife oficial; binomial só com window.hardyBinomial = true · erro síncrono (Worker não nasce) vira rejeição: a fila não trava
      this._filaSet.delete(it.ch);
      r.autor = it.autor; r.visto = _agora(); r.criado = r.visto; r.keys = it.keys; r.sessao = this._m.sessoes;
      if (r && r.sombraBin) {   // [MG-PROMO-1 1.8.1] o juízo-sombra veio do Worker: soma aqui e não guarda no juízo
        const B = r.sombraBin; delete r.sombraBin;
        const W = window.__hardySombraBin || (window.__hardySombraBin = { regraSombra: null, julgados: 0, mudariam: 0, deOficialParaSombra: {}, exemplos: [] });
        W.regraSombra = B.regra; W.julgados++;
        const base = ['SALA_COMPROVADA', 'NÃO_GENERALIZA', 'APRENDENDO', 'ACASO'].includes(B.oficial) ? B.oficial : null;
        if (base && base !== B.status) { W.mudariam++; const k = base + ' → ' + B.status; W.deOficialParaSombra[k] = (W.deOficialParaSombra[k] | 0) + 1;
          if (W.exemplos.length < 12) W.exemplos.push({ de: base, para: B.status, final: B.oficialFinal, sala: r.sala || null, lei: r.texto || null, zE: B.zE, zBinE: B.zBinE, zH: B.zH, zBinH: B.zBinH, gruposH: B.gruposH, baH: B.baH }); }
      }
      this._m.juizos[it.ch] = r; this._cont.julgadas++;
      try { window.cerne?.juizo?.(r); } catch (_) {}   // [CERNE 02/11] contador único, lacre, plantio, catálogo do colisor, verificador, falhas
      this._barraGlobal(r);   // [BARRA-GLOBAL 2026-11-12] DEPOIS do C.E.R.N.E.: a sombra dele segue medindo a régua antiga (agora é ela a sombra)
      try { window.laurea?.juizo?.(r, it.ch); } catch (_) {}   // [LAUREA-R1 2027-01-01] sala comprovada: só passa quem vence o melhor corte; sala formada: só quem vence a campeã
      if (it.emprestado) { r.emprestado = true; if (this._provada(r)) { this._cont.degrausEmprestados++; this._evento('DEGRAU', '🪜 lei PROVADA que sobe no sentido de outra criatura: ' + r.texto); } }   // [v1.6 B7] a catraca
      if (r.tipo === 'NATUREZA') this._notaNat(r);   // [v1.6 B3]
      if (r.tipo === 'SALA') this._notaGosto(r);   // [R30] o veredito volta para o gosto
      if ((r.tipo === 'SALA' || r.tipo === 'RAMSEY') && window.alexandria && typeof window.alexandria.notaJuizo === 'function') { try { window.alexandria.notaJuizo(r); } catch (_) {} }   // [v1.6 B3] o museu mede o progresso de cada sala
      this._carta(it.ch, r);
      if (r.tipo === 'MARE') this._contaMare();   // [A]
      if (r.tipo === 'RAMSEY' && window.alexandria && typeof window.alexandria.notaRamsey === 'function') { try { window.alexandria.notaRamsey(r); } catch (_) {} }   // [v1.5]
      if (r.castor) this._notaCastor(r);   // [v1.5]
      this._notaEcologia(r);   // [v1.5]
      const W = window.world; const autor = W && W.allEntities && W.allEntities.get ? W.allEntities.get(it.autor) : null;
      if (autor) this._talvezPagar(it.ch, r, autor);
    }).catch(e => { this._filaSet.delete(it.ch); this._evento('ERRO', 'Hardy: ' + e.message); }).finally(() => { this._emJulgamento = false; });
  }
  // a resposta à carta: uma linha legível por julgamento
  _carta(ch, r) {
    let msg = null; const cl = r.laco ? ' [com laço]' : '';
    if (r.tipo === 'FORA' && r.status === 'CARO') msg = 'caro demais para conferir: ' + r.texto + ' (' + r.motivo + ')';
    else if (r.tipo === 'TEOREMA_CANDIDATO') {
      if (r.status === 'PROVADO') msg = '★ TEOREMA PROVADO' + cl + ': ' + r.texto + ' para todo n ≥ 2 (os ' + r.provaM + ' restos conferidos em aritmética exata; surpresa ' + r.surpresa + ')';
      else if (r.status === 'VERIFICADO') msg = 'teorema verificado (sem prova)' + cl + ': ' + r.texto + ' vale em ' + (2998 - (r.caros | 0)) + ' inteiros até ' + r.verificadoAte + ' (surpresa ' + r.surpresa + ')';
      else if (r.classe === 'FALSA') msg = 'quase: ' + r.texto + ' falha em n = ' + r.contraexemplo + ' (um resto que a amostra não pegou)';
      else msg = r.status.toLowerCase() + ': ' + r.texto + (r.status === 'VAZIA' ? ' (' + Math.round(100 * r.vacuidade) + '% das versões com outras constantes também valem)' : r.status === 'FAIXA' ? ' (só vale porque tN começa em 2)' : ' (vale até para números quebrados)');
    } else if (r.tipo === 'CLASSIFICADOR') {
      const a = r.acerto || {}, f = x => x && x.ba !== null ? Math.round(100 * x.ba) + '%' : '—';
      msg = (r.status === 'PROVADO' ? '★ PROVOU a regra do cristal' + cl + ': ' : r.status === 'COMPROVADO' ? '★ ACERTA a regra do cristal' + cl + ': ' : 'classificador ' + r.status.toLowerCase() + cl + ': ') + r.texto +
            ' · acerto equilibrado vistos/perto/longe ' + f(a.E) + '/' + f(a.H2) + '/' + f(a.H1) + (r.conceito ? ' · o que ela descreve: ' + r.conceito.nome + ' (' + Math.round(100 * r.conceito.ba) + '%)' : '');
    } else if (r.tipo === 'NATUREZA') {
      const a = r.acerto || {}, p = x => x ? Math.round(1000 * x.ba) / 10 + '% (z ' + x.z + ')' : '—';
      if (r.status === 'NATUREZA_COMPROVADA' || r.status === 'FONTE_COMPROVADA' || r.conceito || r.status === 'APRENDENDO')
        msg = (r.status === 'NATUREZA_COMPROVADA' ? '🌍 DA NATUREZA (' + r.fontesComprovadas + ' fontes): ' : r.status === 'FONTE_COMPROVADA' ? '🌍 vale na fonte ' + r.natEra + ': ' : 'lei do mundo ' + r.status.toLowerCase() + ': ') +
          r.texto + ' · real × inventado vistos/guardados ' + p(a.E) + ' / ' + p(a.H) + (r.conceito ? ' · o que ela usa: ' + r.conceito.nome + ' (phi ' + r.conceito.phi + ')' : '') + ' · teto Benford da fonte ' + Math.round(100 * (r.tetoBenford || 0)) + '%';
    } else if (r.tipo === 'SALA') {   // [v1.5]
      const a = r.acerto || {}, p = x => x && x.ba !== null ? Math.round(1000 * x.ba) / 10 + '% (z ' + x.z + ', ' + x.grupos + ' grupos)' : '—';
      if (r.status === 'ABAIXO_DA_TEORIA') { const T = r.teoria && r.teoria.H; msg = 'lei de ' + r.salaNome + ' passou no acaso mas não na teoria humana (não paga): ' + r.texto + (T ? ' · lei ' + Math.round(1000 * T.baLei) / 10 + '% × teoria ' + Math.round(1000 * T.baTeoria) / 10 + '% nos guardados (z ' + T.z + ')' : ''); }   // [PROTÁGORAS]
      else if (r.status === 'ABAIXO_DA_REGUA') msg = 'lei de ' + r.salaNome + ' vence o acaso mas não a régua da sala (não paga): ' + r.texto + (r.regua ? ' · régua ' + r.regua.lei + (Number.isFinite(r.regua.dif) ? ' · diferença ' + (Math.round(1000 * r.regua.dif) / 10) + ' pontos (z ' + r.regua.z + ')' : '') : '');   // [LAUREA-R1]
      else if (r.status === 'FALSA_DESCOBERTA') msg = '⚠ FALSA DESCOBERTA no placebo (' + r.salaNome + '): ' + r.texto + ' · ' + p(a.E) + ' / ' + p(a.H) + ' — a régua errou uma vez (não paga)';
      else if (r.status === 'SALA_COMPROVADA' || r.status === 'APRENDENDO' || r.status === 'NÃO_GENERALIZA') msg = (r.status === 'SALA_COMPROVADA' ? (r.aberto ? '⚠ SURPRESA em ' : '🏛 LEI DA SALA ') + r.salaNome + ': ' : 'lei de ' + r.salaNome + ' ' + r.status.toLowerCase() + ': ') + r.texto + ' · vistos/guardados ' + p(a.E) + ' / ' + p(a.H);
    } else if (r.tipo === 'RAMSEY') {
      msg = (r.status === 'RAMSEY_PROVADO' ? '🎨 RAMSEY: ' : 'coloração fraca: ') + r.texto + ' · sem K3 até ' + r.ramsey[3] + ', sem K4 até ' + r.ramsey[4] + ', sem K5 até ' + r.ramsey[5] + ' vértices (melhores humanos: 5, 17, 42)' + (r.alemDoHumano ? ' — ALÉM DO HUMANO: conferir!' : '');
    } else if (r.tipo === 'MARE') {   // [A]
      const a = r.acerto || {}, p = x => x && x.ba !== null ? Math.round(1000 * x.ba) / 10 + '% (z ' + x.z + ', ' + x.sessoes + ' mundos)' : '—';
      if (r.status === 'MARÉ_COMPROVADA' || r.status === 'APRENDENDO' || r.status === 'NÃO_GENERALIZA')
        msg = (r.status === 'MARÉ_COMPROVADA' ? '🌊 TÁBUA DA MARÉ (vale nos mundos guardados): ' : 'lei da maré ' + r.status.toLowerCase() + ': ') + r.texto + ' · vive × acaba vistos/guardados ' + p(a.E) + ' / ' + p(a.H) +
          (r.usaHora ? ' · usa a HORA lá fora' : '') + (r.tabua ? ' · referência ' + r.tabua.lei + ': ' + Math.round(100 * r.tabua.E) + '% / ' + Math.round(100 * r.tabua.H) + '%' : '');
    } else if (r.tipo === 'CONCEITO' && r.conceito) msg = 'conceito ' + (r.status === 'RECONHECIDO' ? 'reconhecido' : 'parecido') + cl + ': ' + r.texto + ' seleciona ' + r.conceito.nome;
    const eureka = r.status === 'PROVADO' || r.status === 'COMPROVADO' || r.status === 'NATUREZA_COMPROVADA' || r.status === 'FONTE_COMPROVADA' || r.status === 'MARÉ_COMPROVADA' || r.status === 'SALA_COMPROVADA' || r.status === 'RAMSEY_PROVADO';
    if (msg) this._evento(eureka ? 'EUREKA' : r.status === 'FALSA_DESCOBERTA' ? 'ALARME' : 'CARTA', msg);
    if (eureka) { try { window.addGlobalLog?.('EPIPHANY', '∑ [R.A.M.A.N.U.J.A.N.] #' + r.autor + ': ' + msg); } catch (_) {} }
  }
  /** [v1.7] comprimento da lei e, se ela é um classificador PROVADO de família de restos, a forma curta equivalente */
  _elegancia(r) {
    if (!r || !Array.isArray(r.keys)) return null;
    const comp = _ramComp(r.keys), o = { comp };
    if (r.tipo === 'CLASSIFICADOR' && (r.status === 'PROVADO' || r.status === 'COMPROVADO') && r.conceito && r.conceito.ba >= 0.999) {
      if (!this._cat) this._cat = __RAM_CAT__();
      const c = this._cat.find(x => x.id === r.conceito.id);
      if (c && c.curta) Object.assign(o, { curta: _ramTxtK(c.curta), curtaN: c.curta.length, conceito: c.nome, razao: comp ? +(comp / c.curta.length).toFixed(2) : null });
    }
    return o;
  }
  _provada(r) { return r && (r.status === 'PROVADO' || r.status === 'COMPROVADO' || r.status === 'NATUREZA_COMPROVADA' || r.status === 'FONTE_COMPROVADA' || r.status === 'MARÉ_COMPROVADA' || r.status === 'SALA_COMPROVADA' || r.status === 'RAMSEY_PROVADO') && !(r.tipo === 'TEOREMA_CANDIDATO' && r.classe !== 'TEOREMA'); }
  /**
   * [BARRA-GLOBAL 2026-11-12] Pedido CERNE-1 (levado pelo M.U.S.E. como prioridade "RÉGUA-SOMBRA"), promovido pelo operador (16 B):
   * a barra global do C.E.R.N.E. passa a ser OFICIAL no pagamento. Toda lei provada por ESTATÍSTICA (tem z nos guardados: sala,
   * natureza, maré) precisa de z_guardados ≥ z* = max(3, probit(1 − 0,05 / 2N)), N = todas as tentativas da sessão que podem pagar
   * (Hardy + Navalha + N.E.R.E.U.S. + P.L.U.T.U.S.). Abaixo da barra: status SOB_A_BARRA (não paga, não é eureka, a carta explica).
   * Prova EXATA (PROVADO, RAMSEY_PROVADO) e classificador sem z nos guardados não pagam imposto — mesma regra da sombra do C.E.R.N.E.
   * ANALOGIA: a régua antiga perguntava "tirou 10 caras seguidas NESTA moeda?"; a barra pergunta também "quantas moedas você jogou hoje?".
   * Degradação graciosa: sem C.E.R.N.E. (ou contador inválido) volta à régua por canal. Ablação: window.barraGlobalOff = true.
   * Glass Box: r.barra = { z, zGlobal, N } em todo juízo taxável; this._cont.sobABarra conta as que caíram. O(1) por juízo.
   */
  _barraGlobal(r) {
    if (window.barraGlobalOff === true || !r || !this._provada(r)) return;
    const zH = r.acerto && r.acerto.H && Number.isFinite(r.acerto.H.z) ? r.acerto.H.z : null;
    if (zH === null) return;
    let C = null; try { C = window.cerne && typeof window.cerne._contador === 'function' ? window.cerne._contador() : null; } catch (_) { C = null; }
    if (!C || !Number.isFinite(C.zGlobal)) return;
    r.barra = { z: zH, zGlobal: C.zGlobal, N: C.N };
    if (zH >= C.zGlobal) return;
    r.statusAntesDaBarra = r.status; r.status = 'SOB_A_BARRA';
    this._cont.sobABarra = (this._cont.sobABarra | 0) + 1;
    this._evento('CARTA', 'sob a barra global: ' + r.texto + ' (' + r.statusAntesDaBarra + ' com z ' + zH + ' nos guardados < z* ' + C.zGlobal + ' para N = ' + C.N + ' tentativas da sessão) — não paga');
  }
  /** [BARRA-GLOBAL] a barra está oficial agora? (o C.E.R.N.E. lê isto para não repetir o pedido CERNE-1) O(1) */
  get barraGlobalOficial() { return window.barraGlobalOff !== true; }
  // 2D: energia só com prova; 3A: cada criatura que carrega uma lei provada a oferece à biblioteca de conceitos
  _talvezPagar(ch, r, e) {
    if (window.ramanujanOff === true || !this._provada(r) || !e || !(e.health > 0) || r.deFora) return;   // [v1.6 B5] lei conferida que veio de fora: nunca paga
    if (r.tipo === 'SALA' && window.laurea && typeof window.laurea.naoPaga === 'function' && window.laurea.naoPaga(r, ch) === true) return;   // [LAUREA-R1] cada sala paga só a sua melhor lei de hoje
    const P = this._m.pagos[ch] || (this._m.pagos[ch] = []);
    if (P.includes(e.id)) return;
    const v = P.length === 0 ? RAM_PREMIO_1 : RAM_PREMIO_N;
    P.push(e.id); if (P.length > 64) P.splice(0, P.length - 64);
    if (typeof e.energy === 'number') { e.energy = Math.min(Number.isFinite(e.maxEnergy) ? e.maxEnergy : Infinity, e.energy + v); this._cont.energiaDada += v; }
    this._cont.premios++;
    this._m.premiosLog.push({ quando: _agora(), id: e.id, energia: v, lei: r.texto, status: r.status });
    try { if (window.macros && typeof window.macros.ingestExpression === 'function') { window.macros.ingestExpression(r.keys, e.id, 8); this._cont.palavras++;   /* [BIB-R7] lei provada pesa 8 */ } } catch (_) {}
    // [C2] 3A direto: na 1ª prova de um CLASSIFICADOR, o predicado (sem o "tL =") é proposto à biblioteca como conceito — sem esperar recorrência
    if (P.length === 1 && r.tipo === 'CLASSIFICADOR') {
      const pr = this._predicado(r.keys);
      try { if (pr && window.macros && typeof window.macros.adotarProvada === 'function' && window.macros.adotarProvada(pr, e.id, 'ramanujan:' + r.status)) { this._cont.adotadas++; this._evento('CONCEITO', 'o predicado provado foi proposto à biblioteca de conceitos: ' + r.texto); } } catch (_) {}
    }
    if (P.length === 1 && r.tipo === 'CLASSIFICADOR' && (r.status === 'PROVADO' || r.status === 'COMPROVADO')) { try { this._instalarSentido(r, e); } catch (_) {} }   // [v1.6 B7]
    try { if (window.palimpsesto && typeof window.palimpsesto.notaProva === 'function') window.palimpsesto.notaProva(e, P.length === 1); } catch (_) {}   // [v1.6 B8] a 2ª régua da herança
    try { window.olho?.notaProva?.(); } catch (_) {}   // [v1.7] a régua do "pensar menos" do O.L.H.O.
    if (P.length === 1) { const El = this._elegancia(r); if (El && El.curta && !this._m.elegancia.some(x => x.lei === r.texto)) {   // [v1.7]
      this._m.elegancia.push({ quando: _agora(), autor: e.id, lei: r.texto, comp: El.comp, curta: El.curta, curtaN: El.curtaN, conceito: El.conceito, razao: El.razao }); if (this._m.elegancia.length > 40) this._m.elegancia.shift();
      this._evento('ELEGÂNCIA', '#' + e.id + ' provou "' + r.texto + '" (' + El.comp + ' símbolos) — a mesma coisa em ' + El.curtaN + ': ' + El.curta); } }
    this._evento('PRÊMIO', '#' + e.id + ' +' + v + ' de energia por ' + (P.length === 1 ? 'PROVAR' : 'carregar a lei provada') + ': ' + r.texto);
  }

  // "tL = ( P )" ou "( P ) = tL" → P (sem o parêntese de fora, se ele embrulha tudo); senão null
  _predicado(keys) {
    let k = (keys || []).filter(x => x !== '?');
    const LZ = x => x === 'var_test_luz' || x === 'var_test_natural' || x === 'var_mare_vive' || x === 'var_obs_v';   // [C2b] o predicado de "tV = (…)" também vira conceito · [A] e o de "hV = (…)"
    if (LZ(k[0]) && k[1] === 'rel_eq') k = k.slice(2);
    else if (LZ(k[k.length - 1]) && k[k.length - 2] === 'rel_eq') k = k.slice(0, -2);
    else return null;
    if (k[0] === 'paren_l' && k[k.length - 1] === 'paren_r') {
      let d = 0, fora = true;
      for (let i = 0; i < k.length; i++) { if (k[i] === 'paren_l') d++; else if (k[i] === 'paren_r') d--; if (d === 0 && i < k.length - 1) { fora = false; break; } }
      if (fora) k = k.slice(1, -1);
    }
    return k.length >= 2 && !k.includes('var_test_luz') && !k.includes('var_test_natural') && !k.includes('var_mare_vive') && !k.includes('var_obs_v') ? k : null;
  }

  // ── 4B: quanto a confirmação de uma lei de número paga (multiplica o +2). O(1). ──
  fatorConfirmacao(keys, ent = null) {
    if (window.ramanujanOff === true || !Array.isArray(keys)) return 1;
    keys = this._base(keys); if (!keys || !this._leiDeNumero(keys)) return 1;   // [C2] conceitos viram símbolos-base
    this._cont.fatorPedidos++; this._colheu(keys);
    const ch = this._chave(keys, ent), r = this._m.juizos[ch], vivo = ent && ent.health > 0 && ent.id !== undefined;   // [CONF-R1]
    if (!r) { if (!this._filaSet.has(ch) && this._fila.length < RAM_FILA_MAX) { this._fila.push({ ch, keys: keys.filter(k => k !== '?'), autor: ent && ent.id !== undefined ? ent.id : null, sala: this._ehSala(keys) ? (this._salaDe(ent)?.id ?? null) : null }); this._filaSet.add(ch); } return 1; }
    if (vivo) this._talvezPagar(ch, r, ent);   // [v1.2] quem confirma uma lei provada leva o prêmio ali mesmo (uma vez por criatura)
    let f = 1;
    if (r.tipo === 'TEOREMA_CANDIDATO') f = r.classe === 'TEOREMA' ? 1 : r.classe === 'ÁLGEBRA' ? 0.6 : r.classe === 'FAIXA' ? 0.2 : r.classe === 'VAZIA' ? Math.max(0.1, 1 - (r.vacuidade || 1)) : r.classe === 'REDUNDANTE' ? 0.3 : 1;   // [ERA-R1]
    else if (r.tipo === 'NATUREZA') { const b = r.acerto?.E?.ba; f = Number.isFinite(b) ? Math.min(1, Math.max(0.1, 10 * (b - 0.5) * (r.acerto.E.cob || 0))) : 0.1; }   // [C2b] 60% já é ótimo numa lei de distribuição
    else if (r.tipo === 'CLASSIFICADOR') { const b = r.acerto?.E?.ba; f = Number.isFinite(b) ? Math.min(1, Math.max(0.1, 2 * (b - 0.5) * (r.acerto.E.cob || 0))) : 0.1; }
    else if (r.tipo === 'SALA') { const b = r.acerto?.E?.ba; f = r.placebo ? 0.1 : Number.isFinite(b) ? Math.min(1, Math.max(0.1, 4 * (b - 0.5) * (r.acerto.E.cob || 0))) : 0.1; }   // [v1.5]
    else if (r.tipo === 'RAMSEY') f = r.status === 'RAMSEY_PROVADO' ? 1 : 0.3;
    else if (r.tipo === 'MARE') { const b = r.acerto?.E?.ba; f = Number.isFinite(b) ? Math.min(1, Math.max(0.1, 4 * (b - 0.5) * (r.acerto.E.cob || 0))) : 0.1; }   // [A] 75% equilibrado já paga inteiro
    if (f < 1) this._cont.fatorReduziu++;
    return f;
  }
  // ── [A] A MARÉ: o que a FUGA do M.A.R.É. precisa ──
  _contaMare() { let n = 0; const sig = '@M' + ((window.mare && typeof window.mare.assinatura === 'function' && window.mare.assinatura()) || '0'); for (const [k, r] of Object.entries(this._m.juizos)) if (r.tipo === 'MARE' && r.status === 'MARÉ_COMPROVADA' && k.endsWith(sig)) n++; this._mareProv = n; this._statsCache = null; }
  temMareProvada() { return this._mareProv > 0; }
  // ── [v1.5] o museu: o que as salas, o castor, o MODES e o auditor precisam ──
  _local() { if (!this._hl) { try { this._hl = __ramWorker({}); } catch (_) { return null; } } return this._hl; }
  _ast(keys) { const id = keys.join('|'); let a = this._astM.get(id); if (a === undefined) { const H = this._local(); try { a = H ? H.parseMare(keys) : null; } catch (_) { a = null; } if (this._astM.size >= 64) this._astM.delete(this._astM.keys().next().value); this._astM.set(id, a); } return a; }
  /** valor de oV que torna a lei verdadeira para (oA, oB) — true, false ou null. Hardy local. */
  preverSala(keys, x, y, e) { if (!Array.isArray(keys)) return null; const a = this._ast(keys), H = this._local(); if (!a || !H) return null; try { return H.preverSala(a, x, y, e); } catch (_) { return null; } }   // [OLHO 17/11] e = extras (opcional)
  /** a lei avaliada pela MATEMÁTICA (Hardy) com tN = n e tL = l: true/false/número, 'ERR', 'CARO' ou null (fora da língua dos números) */
  avaliarLei(keys, n, l) { const k = this._base(keys); if (!k || !this._leiDeNumero(k)) return null; const a = this._ast(k.filter(x => x !== '?')), H = this._local(); if (!a || !H) return null; try { return H.avaliar(a, n, l); } catch (_) { return null; } }
  _notaCastor(r) {
    const C = this._m.castor || (this._m.castor = {});
    for (const c of r.castor) { const k = String(c.nos), x = C[k]; if (!x || c.v > x.v) { C[k] = { v: c.v, texto: c.texto, autor: r.autor, quando: _agora().slice(0, 16) }; if (c.nos <= 40) this._evento('CASTOR', '🦫 recorde do castor: ' + c.nos + ' nós dizem ' + (c.v > 1e15 ? c.v.toExponential(3) : c.v.toLocaleString('pt-BR')) + ' — ' + c.texto); } }
    const ks = Object.keys(C); if (ks.length > 60) for (const k of ks.sort((a, b) => +a - +b).slice(60)) delete C[k];
  }
  _notaEcologia(r) {
    const E = this._m.ecol || (this._m.ecol = {}), s = String(this._m.sessoes), x = E[s] || (E[s] = { sessao: this._m.sessoes, novas: 0, provadas: 0, complexidade: 0, tipos: {} });
        { const f = (typeof window !== 'undefined' && window.frameCount) | 0; if (x.t0 == null) x.t0 = f; if (f > (x.t1 | 0)) x.t1 = f; }   // [R32] o relógio da sessão (MODES por 1000 ticks)
    if (r.tipo === 'FORA' || r.status === 'ACASO') return;
    x.novas++; const t = r.tipo === 'SALA' ? 'sala:' + r.sala : r.tipo; x.tipos[t] = (x.tipos[t] | 0) + 1;
    if (this._provada(r)) { x.provadas++; x.complexidade = Math.max(x.complexidade, (r.keys || []).length); }
    const ks = Object.keys(E); if (ks.length > 30) for (const k of ks.sort((a, b) => +a - +b).slice(0, ks.length - 30)) delete E[k];
  }
  /** por sessão: leis novas julgadas (fora as vazias de sentido), provadas, maior complexidade provada, entropia dos tipos. O(S). */
  ecologia() {
    return Object.values(this._m.ecol || {}).sort((a, b) => a.sessao - b.sessao).slice(-10).map(x => { const tot = Object.values(x.tipos).reduce((a, b) => a + b, 0) || 1; let Hh = 0; for (const v of Object.values(x.tipos)) { const p = v / tot; Hh -= p * Math.log2(p); } return Object.assign({}, x, { ecologia: +Hh.toFixed(2) }); });
  }
  /** a melhor lei julgada de cada sala (glass-box do museu) */
  melhoresPorSala() {
    const o = {};
    for (const [ch, r] of Object.entries(this._m.juizos)) {
      if (r.tipo === 'SALA') { const z = (r.acerto?.H?.z ?? -99) + (r.formou ? 1000 * r.formou : 0), cur = o[r.sala]; if (!cur || z > cur._z) o[r.sala] = { keys: r.keys, sig: ch.includes('@S') ? ch.slice(ch.lastIndexOf('@S') + 2) : null,   /* [LAUREA-R1] com que dados foi provada */ status: r.status, lei: r.texto, E: r.acerto?.E?.ba ?? null, H: r.acerto?.H?.ba ?? null, _z: z }; }
      else if (r.tipo === 'RAMSEY') { const sc = (r.ramsey[3] | 0) + (r.ramsey[4] | 0) * 10 + (r.ramsey[5] | 0) * 100, cur = o.ramsey; if (!cur || sc > cur._z) o.ramsey = { status: r.status, lei: r.texto + ' (K3 ' + r.ramsey[3] + ' · K4 ' + r.ramsey[4] + ' · K5 ' + r.ramsey[5] + ')', E: null, H: null, _z: sc }; }
    }
    return o;
  }
  /** a lei da maré PROVADA que a criatura carrega (hipótese atual ou memória recente), ou null. O(k), k ≤ 13. */
  leiDaMare(e) {
    if (window.ramanujanOff === true || !e || !this._mareProv) return null;
    const fontes = [];
    if (e.currentHypothesis && Array.isArray(e.currentHypothesis.keys)) fontes.push(e.currentHypothesis.keys);
    const M = Array.isArray(e.symbolicMemory) ? e.symbolicMemory : null;
    if (M) for (let i = M.length - 1, k = 0; i >= 0 && k < RAM_MEM_POR_CRIA; i--, k++) { const x = M[i]; if (x && Array.isArray(x.keys)) fontes.push(x.keys); }
    for (const k0 of fontes) {
      if (!k0.includes('var_mare_vive') && !k0.some(k => typeof k === 'string' && k.startsWith('mac_'))) continue;
      const keys = this._base(k0); if (!keys || !this._ehMare(keys)) continue;
      const r = this._m.juizos[this._chave(keys)];
      if (r && r.tipo === 'MARE' && r.status === 'MARÉ_COMPROVADA') return keys;
    }
    return null;
  }
  /** o que a lei diz do mundo de AGORA: true (vive mais T minutos), false (acaba), null (não decide). Hardy local; AST em cache (≤ 64). */
  preverMare(keys, m, h, s) {
    if (!Array.isArray(keys)) return null;
    if (!this._hl) { try { this._hl = __ramWorker({}); } catch (_) { return null; } }
    const id = keys.join('|'); let a = this._astM.get(id);
    if (a === undefined) { try { a = this._hl.parseMare(keys); } catch (_) { a = null; } if (this._astM.size >= 64) this._astM.delete(this._astM.keys().next().value); this._astM.set(id, a); }
    if (!a) return null;
    try { return this._hl.preverMare(a, m, h, s); } catch (_) { return null; }   // [v1.6 B9] + hS
  }
  /** julgamento de uma lei (ou null, e entra na fila). O(1). */
  juizo(keys) { keys = this._base(keys); if (!keys || !this._leiDeNumero(keys)) return null; const ch = this._chave(keys), r = this._m.juizos[ch]; if (!r && !this._filaSet.has(ch) && this._fila.length < RAM_FILA_MAX) { this._fila.push({ ch, keys: keys.filter(k => k !== '?'), autor: null }); this._filaSet.add(ch); } return r || null; }

  // ══════════════ [v1.6] AS BRECHAS ══════════════
  /** [B4] o BOLETIM, só leitura: 'TEOREMA' | 'ÁLGEBRA' | 'FAIXA' | 'VAZIA' | 'FALSA' | o status do juízo (ACASO, APRENDENDO, COMPROVADO,
   *  SALA_COMPROVADA, FALSA_DESCOBERTA…) | null (não julgada / fora da língua). Não paga prêmio, não conta exame, não entra na fila. O(L). */
  veredito(keys) {
    if (window.ramanujanOff === true || !Array.isArray(keys)) return null;
    const k = this._base(keys); if (!k || !this._leiDeNumero(k)) return null;
    const r = this._m.juizos[this._chave(k)]; if (!r || r.tipo === 'FORA') return null;
    this._cont.vereditosLidos++;
    if (r.tipo === 'TEOREMA_CANDIDATO') return r.classe === 'FALSA' ? 'FALSA' : (r.status === 'PROVADO' || r.status === 'VERIFICADO') ? r.classe : r.status;
    return r.status;   // CONCEITO: RECONHECIDO ou FALSA (tem contraexemplo: descreve um conjunto, não vale sempre)
  }
  // [B3] degrau = uma lei da fonte bateu o recorde de z nos GUARDADOS (o progresso que a curiosidade persegue)
  _notaNat(r) {
    const z = r.acerto && r.acerto.H && r.acerto.H.z; if (!Number.isFinite(z) || !r.natEra) return;
    const L = this._m.natLP[r.natEra] || (this._m.natLP[r.natEra] = { rec: 0, deg: 0, eras: 0 });
    if (z > L.rec + 0.05) { L.deg += 1; L.rec = +z.toFixed(2); }
  }
  /** [B5] A PROVA QUE VIAJA: julga AQUI (Worker) uma lei vinda de outro mundo. Promise → { tipo, status, classe, provaM, texto } | null.
   *  Só o que não depende de lá: teorema de número (só tN) e coloração de Ramsey ALEGADA como provada. Lei de cristal/fonte/livro/sala de
   *  lá é empírica (os dados são dele) → null. O juízo do teorema fica guardado com deFora (o O.R.A.C.L.E. e o fator leem); NUNCA paga. */
  reverificar(keys, de, alegado = null) {
    if (window.ramanujanOff === true || !Array.isArray(keys)) return Promise.resolve(null);
    const k = this._base(keys); if (!k || !this._leiDeNumero(k)) return Promise.resolve(null);
    const so = k.filter(x => x !== '?'), ehS = this._ehSala(so);
    if (ehS && alegado !== 'RAMSEY_PROVADO') return Promise.resolve(null);
    if (!ehS && (so.includes('var_test_luz') || this._ehNatureza(so) || this._ehMare(so))) return Promise.resolve(null);
    const ch = ehS ? null : this._chave(so), J = ch ? this._m.juizos[ch] : null;
    if (J) return Promise.resolve({ tipo: J.tipo, status: J.status, classe: J.classe, provaM: J.provaM, texto: J.texto, jaSabiamos: true });
    this._cont.reverificadas++;
    const sala = ehS ? { id: 'ramsey', modo: 'ramsey', nome: 'Ramsey R(k,k)' } : null;
    return Promise.resolve().then(() => this._of.pedir('julgar', { keys: so, eraId: null, nat: null, mare: null, sala, binomial: window.hardyBinomial === true, regra: window.hardyJackknife === true ? 'jackknife' : 'bootstrap' })).then(r => {   // [1.8.3]
      if (!r) return null;
      const ok = (r.tipo === 'TEOREMA_CANDIDATO' && r.status === 'PROVADO' && r.classe === 'TEOREMA') || r.status === 'RAMSEY_PROVADO';
      if (ok) this._cont.provadasDeFora++; else if (alegado) this._cont.recusadasDeFora++;
      if (!ehS && (r.tipo === 'TEOREMA_CANDIDATO' || r.tipo === 'CONCEITO') && !this._m.juizos[ch]) { Object.assign(r, { deFora: String(de || '?').slice(0, 12), autor: null, keys: so, sessao: this._m.sessoes }); r.visto = r.criado = _agora(); this._m.juizos[ch] = r; }
      this._evento(ok ? 'PROVA' : 'CARTA', (ok ? '✉✓ prova que viajou, conferida AQUI: ' : 'lei de fora conferida aqui: ') + r.texto + ' → ' + r.status + (r.provaM ? ' (' + r.provaM + ' restos em aritmética exata)' : '') + (r.ramsey ? ' (K3 ' + r.ramsey[3] + ' · K4 ' + r.ramsey[4] + ' · K5 ' + r.ramsey[5] + ')' : '') + ' · de ' + String(de || '?').slice(0, 6) + (alegado ? ' (lá: ' + alegado + ')' : '') + ' · não paga (veio de fora)');
      return { tipo: r.tipo, status: r.status, classe: r.classe, provaM: r.provaM, texto: r.texto, ramsey: r.ramsey || null };
    }).catch(() => null);
  }
  /** [CERNE 02/11] CANÁRIO / REVERIFICAÇÃO: julga no Worker uma lei de sala contra um pacote montado fora (sinal plantado, guardados
   *  reamostrados, amostra de controle, ou o pedido de outro mundo). Não guarda o juízo, não paga, não avisa o museu, não entra na fila. */
  julgarCanario(keys, sala) {
    if (window.ramanujanOff === true || !Array.isArray(keys) || !sala || !Array.isArray(sala.vistos) || !Array.isArray(sala.guardados)) return Promise.resolve(null);
    const so = keys.filter(x => x !== '?'); if (!this._ehSala(so)) return Promise.resolve(null);
    return Promise.resolve().then(() => this._of.pedir('julgar', { keys: so, eraId: null, nat: null, mare: null, sala: Object.assign({ modo: 'classe', placebo: false, aberto: false, nome: sala.id || 'canário' }, sala), binomial: window.hardyBinomial === true, regra: window.hardyJackknife === true ? 'jackknife' : 'bootstrap' })).catch(() => null);   // [1.8.3] o canário mede a régua OFICIAL (a mesma do juízo)
  }
  /** [B5] para a carta do E.M.P.Ó.R.I.O.: a prova que ESTE mundo tem da lei — 'PROVADO' (teorema pelos restos) | 'RAMSEY_PROVADO' | null.
   *  Só leitura; prova que veio de fora não é reexportada como nossa. O(1) (Ramsey: O(J), J ≤ 400). */
  provaDe(keys) {
    if (window.ramanujanOff === true || !Array.isArray(keys)) return null;
    const k = this._base(keys); if (!k || !this._leiDeNumero(k)) return null;
    const so = k.filter(x => x !== '?');
    if (this._ehSala(so)) { const id = so.join('|'); for (const r of Object.values(this._m.juizos)) if (r.tipo === 'RAMSEY' && r.status === 'RAMSEY_PROVADO' && Array.isArray(r.keys) && r.keys.join('|') === id) return 'RAMSEY_PROVADO'; return null; }
    const r = this._m.juizos[this._chave(so)];
    return r && r.tipo === 'TEOREMA_CANDIDATO' && r.status === 'PROVADO' && r.classe === 'TEOREMA' && !r.deFora ? 'PROVADO' : null;
  }
  // [B7] o predicado do 1º classificador provado vira um SENTIDO de todas, num lugar fixo e permanente
  _instalarSentido(r, e) {
    if (window.ramanujanSentidosOff === true || r.deFora) return;
    const pr = this._predicado(r.keys); if (!pr || !pr.includes('var_test_n') || pr.some(k => /^(var_test_luz|var_test_real|var_test_natural|var_mare_|var_obs_|var_sentido_)/.test(k))) return;
    const S = this._m.sentidos, id = pr.join('|'); if (S.length >= RAM_SENTIDOS || S.some(x => x.keys.join('|') === id)) return;
    const H = this._local(); let a = null; try { a = H ? H.parseMare(pr) : null; } catch (_) { a = null; } if (!a) return;
    let v1 = 0, v0 = 0; for (let n = 2; n < 400; n++) { const v = H.avaliar(a, n); if (v === true) v1++; else if (v === false) v0++; }
    if (v1 < 5 || v0 < 5) return;   // sentido que é sempre igual não diz nada (constante)
    let tx = r.texto; try { tx = H.texto(a); } catch (_) {}
    const i = S.length; S.push({ keys: pr, texto: tx, de: r.texto, status: r.status, autor: e ? e.id : r.autor, quando: _agora().slice(0, 16), sessao: this._m.sessoes, uns: v1, zeros: v0 });
    this._astS[i] = a; this._sentC[i] = new Map(); this._salvar(); this._statsCache = null;
    const msg = '👁 SENTIDO NOVO s' + (i + 1) + ' = ' + tx + ' — o que #' + (e ? e.id : r.autor) + ' provou (' + r.texto + ') agora é percepção de TODAS';
    this._evento('SENTIDO', msg); try { window.addGlobalLog?.('EPIPHANY', '∑ [R.A.M.A.N.U.J.A.N.] ' + msg); } catch (_) {}
  }
  /** [B7] os sentidos instalados no número tN (true/false; undefined = lugar vazio ou indecidível). O(lugares) com cache. ERATOSTHENES chama. */
  sentidos(n) {
    if (window.ramanujanOff === true || window.ramanujanSentidosOff === true || !Number.isFinite(n)) return null;
    const S = this._m.sentidos; if (!S.length) return null;
    const H = this._local(); if (!H) return null;
    n = Math.round(n); const out = [];
    for (let i = 0; i < S.length; i++) {
      let a = this._astS[i]; if (a === undefined) { try { a = H.parseMare(S[i].keys); } catch (_) { a = null; } this._astS[i] = a; this._sentC[i] = new Map(); }
      if (!a) { out.push(undefined); continue; }
      const C = this._sentC[i]; let v = C.get(n);
      if (v === undefined) { try { v = H.avaliar(a, n); } catch (_) { v = null; } if (typeof v !== 'boolean') v = null; if (C.size < 4096) C.set(n, v); }
      out.push(v === null ? undefined : v);
    }
    return out;
  }
  /** [B7] troca s1..s3 pelo predicado (para a carta do E.M.P.Ó.R.I.O.: no outro mundo s1 é outra coisa). null = lugar vazio. */
  expandirSentidos(keys) { if (!Array.isArray(keys) || !keys.some(k => typeof k === 'string' && k.startsWith('var_sentido_'))) return keys; const out = []; for (const k of keys) { if (typeof k === 'string' && k.startsWith('var_sentido_')) { const S = this._m.sentidos[(+k.slice(12)) - 1]; if (!S) return null; out.push('paren_l', ...S.keys, 'paren_r'); } else out.push(k); } return out; }
  /** [B7] SÓ DO OPERADOR: apaga os sentidos instalados (leis que usam s1..s3 perdem o sentido). */
  esquecerSentidos() { const n = this._m.sentidos.length; this._m.sentidos = []; this._astS = []; this._sentC = []; this._salvar(); this._statsCache = null; this._evento('SENTIDO', 'o operador apagou ' + n + ' sentido(s)'); return n + ' sentido(s) apagado(s)'; }

  // ── CONJECTURAS: formas comuns, verdade não dada (chamado no gerador de hipóteses do hub) ──
  // [R30] O VEREDITO VOLTA PARA O GOSTO. A forma (números → #) julgada ACASO ≥ 3 vezes numa sala, e nunca melhor que isso ali, cansa NAQUELA sala:
  // a criatura a larga com chance acaso/(acaso + 2) e pensa outra coisa. Um único APRENDENDO/COMPROVADA/PLANTIO_ACHADO absolve a forma. Ablação: window.gostoOff = true.
  _forma(keys) { return Array.isArray(keys) ? keys.filter(k => k !== '?').map(k => /^num_/.test(k) ? '#' : k).join(' ') : ''; }
  _notaGosto(r) {
    if (!r || !r.sala || r.placebo || !Array.isArray(r.keys)) return;
    const f = this._forma(r.keys); if (!f) return;
    const G = this._m.gosto || (this._m.gosto = {}), S = G[r.sala] || (G[r.sala] = {}), x = S[f] || (S[f] = [0, 0]);
    if (r.status === 'ACASO') x[0]++; else if (r.status === 'APRENDENDO' || r.status === 'SALA_COMPROVADA' || r.status === 'PLANTIO_ACHADO' || r.status === 'SOB_A_BARRA') x[1]++;   // [BARRA-GLOBAL] sob a barra ainda é aprender
    const ks = Object.keys(S); if (ks.length > 200) delete S[ks[0]];
  }
  formaCansada(keys, ent = null) {
    if (window.gostoOff === true) return false;
    const M = this._museu(), sa = M ? (ent ? this._salaDe(ent) : (typeof M.salaAtual === 'function' ? M.salaAtual() : null)) : null; if (!sa || sa.placebo) return false;   // [CONF-R1] o gosto da sala DESTA criatura
    const S = this._m.gosto && this._m.gosto[sa.id]; if (!S) return false;
    const x = S[this._forma(keys)]; if (!x || x[1] > 0 || x[0] < 3) return false;
    const larga = Math.random() < x[0] / (x[0] + 2), W = window.__gosto || (window.__gosto = { largou: 0, viu: 0 });
    W.viu++; if (larga) W.largou++;
    return larga;
  }
  comporConjectura(ent) {
    if (window.ramanujanOff === true) return null;
    const b = (this._tick / 40) | 0; if (this._conj.b !== b) { this._conj.b = b; this._conj.n = 0; }
    const pC = typeof window.museDose === 'function' ? window.museDose(ent, 'ramanujan.pConj', RAM_P_CONJ) : RAM_P_CONJ;   // [v1.2]
    if (this._conj.n >= RAM_CONJ_CAP || Math.random() >= pC) return null;
    this._conj.n++; this._conj.total++;
    const out = this._comporConj(ent);   // [CONF-R1] a conjectura de sala sai da sala desta criatura
    if (out) { const id = out.join('|'); this._minhas.delete(id); this._minhas.add(id); if (this._minhas.size > 512) this._minhas.delete(this._minhas.values().next().value); }
    return out;
  }
  // [v1.2] funil: a conjectura foi encontrada numa criatura (hipótese atual, última testada, memória ou confirmação)? Conta 1× por lei. O(1).
  _colheu(keys) { const id = keys.filter(k => k !== '?').join('|'); if (this._minhas.delete(id)) this._cont.conjecturasColhidas++; }
  _comporConj(ent = null) {
    // [C2] busca local: a melhor carta da era com UM símbolo trocado (Ramanujan revisando a própria carta; nenhuma forma nova é dada)
    if (Math.random() < RAM_P_VARIAR) { const v = this._variarMelhor(); if (v) { this._conj.variadas++; return v; } }
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), D = k => 'num_' + k, N = 'var_test_n', L = 'paren_l', R = 'paren_r';
    const T = () => { const a = r(1, 9), c = r(1, 9); return [[N], [L, N, 'op_times', N, R], [L, N, 'op_times', N, 'op_times', N, R], [L, N, 'op_plus', D(a), R], [L, N, 'op_times', D(a), R],
      [L, N, 'op_times', N, 'op_minus', N, R], [L, N, 'op_times', N, 'op_plus', N, R], [L, N, 'op_times', N, 'op_times', N, 'op_minus', N, R],
      [L, N, 'op_times', L, N, 'op_plus', D(a), R, R], [L, L, N, 'op_plus', D(a), R, 'op_times', L, N, 'op_plus', D(c), R, R]][r(0, 9)]; };
    const REL = ['rel_eq', 'rel_eq', 'rel_neq', 'rel_lt', 'rel_gt'];
    const P = () => { if (Math.random() < 0.25) return [Math.random() < 0.5 ? 'func_is_even' : 'func_is_odd', L, ...T(), R]; const m = r(2, 9); return [...T(), 'op_mod', D(m), REL[r(0, 4)], D(r(0, Math.min(9, m)))]; };
    if (Math.random() < RAM_P_CASTOR) { this._conj.castor++; return this._castorConj(r, D, L, R); }   // [v1.5] o castor
    { const M = this._museu(); if (M && Math.random() < (M._reservada ? RAM_P_SALA_RES : RAM_P_SALA)) { const c = M.conjectura(ent); if (c) { this._conj.sala++; return c; } } }   // [v1.5] a sala da era · [CONF-R1] ou a da linhagem dela
    if (this._mareAtiva() && Math.random() < RAM_P_MARE) { this._conj.mare++; return ['var_mare_vive', 'rel_eq', L, ...this._predMare(r, D, L, R), R]; }   // [A]
    if (this._natAtivo() && Math.random() < RAM_P_NAT) { this._conj.natureza++; return ['var_test_natural', 'rel_eq', L, ...this._predNat(r, D, L, R, REL), R]; }   // [C2b]
    let pred;
    if (window.manivela && window.manivelaOff !== true && Math.random() < RAM_P_LACO) { pred = this._predLaco(r, D, N, L, R, REL); this._conj.laco++; }   // [C2]
    else { pred = P(); if (Math.random() < 0.15) pred = [...pred, Math.random() < 0.6 ? 'op_or' : 'op_and', ...P()]; }
    return (this._m.era && Math.random() < 0.5) ? ['var_test_luz', 'rel_eq', L, ...pred, R] : pred;
  }
  // [C2] Σ/Π(k, n ou √n, termo REL termo) REL dígito — termos comuns em k e n (k, n, dígito, k·k, n % k, n // k, k % d, k·d, k + d), como as
  // formas em n de antes. Nenhum é "o divisor": ele aparece quando o acaso junta n % k, = e 0 — e a seleção decide se fica.
  _predLaco(r, D, N, L, R, REL) {
    const K = 'var_laco_k';
    const termo = () => [[K], [N], [D(r(0, 9))], [L, K, 'op_times', K, R], [L, N, 'op_mod', K, R], [L, N, 'op_intdiv', K, R], [L, K, 'op_mod', D(r(2, 9)), R], [L, K, 'op_times', D(r(2, 9)), R], [L, K, 'op_plus', D(r(1, 9)), R]][r(0, 8)];
    const atomo = () => [...termo(), REL[r(0, 4)], ...termo()];
    let corpo = atomo(); if (Math.random() < 0.2) corpo = [L, ...corpo, R, Math.random() < 0.5 ? 'op_or' : 'op_and', L, ...atomo(), R];
    const lim = Math.random() < 0.75 ? [N] : ['func_sqrt', L, N, R];
    return [Math.random() < 0.75 ? 'func_soma' : 'func_prod', L, K, ',', ...lim, ',', ...corpo, R, REL[r(0, 4)], D(r(0, 9))];
  }
  // [C2b] tV = ( termo REL constante ) — termos de NOTAÇÃO POSICIONAL em tR (o número, um resto, uma casa, quantas casas, a 1ª casa) e escalas
  // 10^d feitas com Π. O compositor sabe escrever "algarismo"; não sabe Benford, arredondamento nem cauda — isso é a natureza que mostra.
  _predNat(r, D, L, R, REL) {
    const TR = 'var_test_real', DEZ = [L, 'num_9', 'op_plus', 'num_1', R];
    const P10 = e => ['func_prod', L, 'var_laco_j', ',', ...e, ',', ...DEZ, R];
    const LOG = ['func_soma', L, 'var_laco_k', ',', 'num_9', 'op_plus', 'num_9', ',', 'op_not', L, TR, 'rel_lt', ...P10(['var_laco_k']), R, R];   // quantas casas antes da 1ª
    const T = () => { const m = [[D(2)], [D(5)], DEZ, [L, ...DEZ, 'op_times', ...DEZ, R]][r(0, 3)];
      return [[TR], [L, TR, 'op_mod', ...m, R], [L, TR, 'op_intdiv', ...P10([D(r(1, 6))]), R], LOG, [L, TR, 'op_intdiv', ...P10(LOG), R], [L, L, TR, 'op_intdiv', ...P10([D(r(1, 6))]), R, 'op_mod', ...DEZ, R]][r(0, 5)]; };
    const C = () => Math.random() < 0.6 ? [D(r(0, 9))] : [D(r(1, 9)), 'op_times', ...P10([D(r(1, 6))])];
    const A = () => [...T(), REL[r(0, 4)], ...C()];
    return Math.random() < 0.2 ? [L, ...A(), R, Math.random() < 0.5 ? 'op_or' : 'op_and', L, ...A(), R] : A();
  }
  // [v1.5] o castor: Σ/Π(k, limite, corpo) > 9 — FECHADA (sem variável livre); o que importa é o número que ela diz, não se é verdade
  _castorConj(r, D, L, R) {
    const lim = () => Math.random() < 0.5 ? [D(r(2, 9))] : [L, D(r(2, 9)), 'op_times', D(r(2, 9)), R];
    const corpo = [['var_laco_k'], [L, 'var_laco_k', 'op_times', 'var_laco_k', R], [L, 'var_laco_k', 'op_plus', D(r(1, 9)), R], ['func_prod', L, 'var_laco_j', ',', 'var_laco_k', ',', L, 'var_laco_j', 'op_plus', D(r(1, 3)), R, R]][r(0, 3)];
    return [Math.random() < 0.5 ? 'func_soma' : 'func_prod', L, 'var_laco_k', ',', ...lim(), ',', ...corpo, R, 'rel_gt', D(9)];
  }
  // [A] hV = ( termo REL constante ) — termos no minuto de vida do mundo (hM) e na hora lá fora (hH, ou hH % d); constantes 0–81 (dígito ou
  // dígito × dígito). O compositor sabe escrever "minuto" e "hora"; não sabe quando os mundos acabam — isso é o livro que mostra.
  _predMare(r, D, L, R) {
    const C = () => Math.random() < 0.4 ? [D(r(0, 9))] : [L, D(r(1, 9)), 'op_times', D(r(1, 9)), R];
    const sinal = !!(window.mare && typeof window.mare.temSinais === 'function' && window.mare.temSinais());   // [v1.6 B9] hS // 10 = ms por tick em dezenas
    const T = () => sinal && Math.random() < 0.35 ? [L, 'var_mare_sinal', 'op_intdiv', L, 'num_9', 'op_plus', 'num_1', R, R] : Math.random() < 0.65 ? ['var_mare_minuto'] : Math.random() < 0.8 ? ['var_mare_hora'] : [L, 'var_mare_hora', 'op_mod', D(r(2, 9)), R];
    const A = () => [...T(), Math.random() < 0.5 ? 'rel_lt' : 'rel_gt', ...C()];
    return Math.random() < 0.25 ? [L, ...A(), R, Math.random() < 0.5 ? 'op_or' : 'op_and', L, ...A(), R] : A();
  }
  // [C2] a melhor carta da era (classificador com ≥ 60% equilibrado nos vistos, ainda não comprovado), com um dígito/operador/relação trocado. O(J), J ≤ 400.
  // [C2b] também a melhor lei do mundo da fonte da era (≥ 53%: numa lei de distribuição isso já é sinal)
  _variarMelhor() {
    const era = this._m.era, C = [];
    for (const J of Object.values(this._m.juizos)) {
      if (!Array.isArray(J.keys) || this._provada(J) || J.status === 'ABAIXO_DA_REGUA') continue;   // [LAUREA-R1] essas a L.Á.U.R.E.A. já melhora
      const b = J.acerto && J.acerto.E && J.acerto.E.ba;
      if (J.tipo === 'CLASSIFICADOR' && J.era === era && Number.isFinite(b) && b >= 0.6) C.push({ J, b });
      else if (J.tipo === 'NATUREZA' && J.natEra === this._m.natEra && Number.isFinite(b) && b >= 0.53) C.push({ J, b: b + 0.1 });   // escala comparável com os 60%
      else if (J.tipo === 'MARE' && Number.isFinite(b) && b >= 0.55) C.push({ J, b: b + 0.05 });   // [A] a melhor tábua ainda não provada
      else if (J.tipo === 'SALA' && !J.placebo && J.sala === (window.alexandria && window.alexandria.salaAtual && window.alexandria.salaAtual()?.id) && Number.isFinite(b) && b >= 0.55) C.push({ J, b: b + 0.05 });   // [v1.5]
    }
    if (!C.length) return null;
    C.sort((x, y) => y.b - x.b);
    const k = C[Math.floor(Math.random() * Math.min(5, C.length))].J.keys.slice();
    const SW = { op_plus: ['op_minus', 'op_times'], op_minus: ['op_plus'], op_times: ['op_plus'], op_mod: ['op_intdiv'], op_intdiv: ['op_mod'], rel_lt: ['rel_gt', 'rel_eq', 'rel_neq'], rel_gt: ['rel_lt', 'rel_eq', 'rel_neq'],
      rel_eq: ['rel_neq', 'rel_lt', 'rel_gt'], rel_neq: ['rel_eq'], op_and: ['op_or'], op_or: ['op_and'], func_soma: ['func_prod'], func_prod: ['func_soma'], var_test_n: ['var_laco_k'], var_laco_k: ['var_test_n'], var_mare_minuto: ['var_mare_hora'], var_mare_hora: ['var_mare_minuto'], var_obs_a: ['var_obs_b'], var_obs_b: ['var_obs_a'] };
    const ix = []; k.forEach((x, i) => { if (i >= 2 && k[i - 1] === 'paren_l' && (k[i - 2] === 'func_soma' || k[i - 2] === 'func_prod')) return; if (x === 'var_test_n' && k[i - 1] === ',' && /^var_laco_/.test(k[i - 2] || '')) return; if (/^num_\d$/.test(x) || SW[x]) ix.push(i); });   // não troca a variável ligada nem põe k no próprio limite
    if (!ix.length) return null;
    const i = ix[Math.floor(Math.random() * ix.length)], x = k[i];
    if (/^num_\d$/.test(x)) { let d; do { d = Math.floor(Math.random() * 10); } while ('num_' + d === x); k[i] = 'num_' + d; }
    else { const o = SW[x]; k[i] = o[Math.floor(Math.random() * o.length)]; }
    return k;
  }

  // ════════ GLASS BOX ════════
  getStats() {
    if (this._statsCache) return this._statsCache;
    const J = Object.values(this._m.juizos), por = {};
    for (const r of J) { const k = r.tipo === 'TEOREMA_CANDIDATO' ? 'T:' + (r.status === 'PROVADO' || r.status === 'VERIFICADO' ? r.classe + '_' + r.status : r.status) : r.tipo === 'CLASSIFICADOR' ? 'C:' + r.status : r.tipo + ':' + r.status; por[k] = (por[k] | 0) + 1; }
    const melhorC = J.filter(r => r.tipo === 'CLASSIFICADOR' && r.acerto?.E?.ba !== null).sort((a, b) => (b.acerto.H1?.ba || 0) - (a.acerto.H1?.ba || 0))[0] || null;
    return (this._statsCache = { modulo: 'RAMANUJAN', versao: RAM_VERSAO, cristal: { regra: this._regra().nome, id: this._m.era, alcance: this._regra().alcance, era: this._m.eras.length, desde: this._m.eraInicio, ticksRestantes: Math.max(0, RAM_ERA_TICKS - (this._tick - this._m.eraInicio)) },
      contagens: Object.assign({}, this._cont, { fila: this._fila.length, julgamentosLembrados: J.length, conjecturasPropostas: this._conj.total, conjecturasComLaco: this._conj.laco, cartasRevisadas: this._conj.variadas, julgadasComLaco: J.filter(r => r.laco).length }), porVeredito: por,
      teoremasProvados: J.filter(r => r.status === 'PROVADO' && r.tipo === 'TEOREMA_CANDIDATO' && r.classe === 'TEOREMA').map(r => r.texto),
      melhorClassificador: melhorC ? { lei: melhorC.texto, acerto: melhorC.acerto, status: melhorC.status } : null,
      natureza: this._nat ? { era: this._m.natEra, desde: this._m.natEraInicio, ticksRestantes: Math.max(0, RAM_ERA_TICKS - (this._tick - this._m.natEraInicio)), fontes: this._nat.fontes.map(f => f.id + ' ' + (f.vistos.length + f.guardados.length)),
        julgadas: J.filter(r => r.tipo === 'NATUREZA').length, conjecturas: this._conj.natureza,
        melhor: (() => { const m = J.filter(r => r.tipo === 'NATUREZA').sort((a, b) => (b.acerto?.E?.z || 0) - (a.acerto?.E?.z || 0))[0]; return m ? { lei: m.texto, status: m.status, acerto: m.acerto, conceito: m.conceito, tetoBenford: m.tetoBenford } : null; })() } : { estado: 'sem fonte ainda (o Portolano colhe nos primeiros minutos; veja portolano.getStats().colheitas)' },
      castor: Object.entries(this._m.castor || {}).sort((a, b) => +a[0] - +b[0]).slice(0, 12).map(([n, c]) => ({ nos: +n, v: c.v, frase: c.texto })),   // [v1.5]
      museu: { conjecturas: this._conj.sala, castorConjecturas: this._conj.castor, salas: this.melhoresPorSala() },
      mare: window.mare ? { julgadas: J.filter(r => r.tipo === 'MARE').length, conjecturas: this._conj.mare, provadas: this._mareProv, livro: window.mare.assinatura?.(),
        melhor: (() => { const m = J.filter(r => r.tipo === 'MARE').sort((a, b) => (b.acerto?.H?.z || 0) - (a.acerto?.H?.z || 0))[0]; return m ? { lei: m.texto, status: m.status, acerto: m.acerto, tabua: m.tabua, usaHora: m.usaHora } : null; })() } : { estado: 'sem o módulo M.A.R.É.' },   // [A]
      sentidos: this._m.sentidos.map((x, i) => ({ lugar: 's' + (i + 1), predicado: x.texto, de: x.de, status: x.status, autor: x.autor, quando: x.quando })),   // [v1.6 B7]
      curiosidadeNatureza: { escolhas: this._m.natEscolhas.slice(-6), progresso: Object.fromEntries(Object.entries(this._m.natLP).map(([k, L]) => [k, { recorde: L.rec, degrausPorEra: +((0.5 + L.deg) / (1 + L.eras)).toFixed(2), eras: +L.eras.toFixed(2) }])) },   // [v1.6 B3]
      deFora: { reverificadas: this._cont.reverificadas, provadasAqui: this._cont.provadasDeFora, recusadasAqui: this._cont.recusadasDeFora, guardadas: J.filter(r => r.deFora).length },   // [v1.6 B5]
      melhorComLaco: (() => { const m = J.filter(r => r.laco && r.tipo === 'CLASSIFICADOR' && r.acerto?.E?.ba !== null).sort((a, b) => (b.acerto.E?.ba || 0) - (a.acerto.E?.ba || 0))[0]; return m ? { lei: m.texto, acerto: m.acerto, status: m.status, era: m.era } : null; })(), worker: this._of.w ? 'vivo' : (this._of.falha || 'dormindo'), caixa: 'RAMANUJAN', bigO: 'tick O(N·k); julgar no Worker; fator O(1)' });
  }
  diario() {
    const J = Object.values(this._m.juizos), st = this.getStats(), L = [];
    const q = (f) => J.filter(f).sort((a, b) => String(b.visto).localeCompare(String(a.visto)));
    L.push('# R.A.M.A.N.U.J.A.N. — resposta à carta (' + _dataLocal() + ')', '', '> Escrito pelo próprio sistema. As criaturas propõem; o Hardy (este módulo) confere em 2998 inteiros (vistos 2–1999, perto 2000–6000, longe 100000–102000), troca as constantes para ver se a lei é vazia e, quando a forma permite, PROVA conferindo todos os restos em aritmética exata.', '');
    L.push('## Cristal (o professor que não fala)', '', '- Agora: acende para **' + st.cristal.regra + '** — ' + st.cristal.alcance + ' · era ' + st.cristal.era + ' · faltam ' + st.cristal.ticksRestantes + ' ticks', '- Eras: ' + this._m.eras.slice(-8).map(e => e.id).join(' → '), '');
    L.push('## Teoremas', '');
    const T = q(r => r.tipo === 'TEOREMA_CANDIDATO' && (r.classe === 'TEOREMA' || r.classe === 'ÁLGEBRA'));
    if (!T.length) L.push('Nenhum ainda.');
    for (const r of T.slice(0, 15)) L.push('- ' + (r.status === 'PROVADO' ? '★ PROVADO (' + r.provaM + ' restos)' : 'verificado até ' + r.verificadoAte) + ' · ' + r.classe + ' · `' + r.texto + '` · surpresa ' + r.surpresa + ' · autor #' + r.autor);
    L.push('', '## Classificadores do cristal (acerto equilibrado: vistos / perto / longe)', '');
    const C = q(r => r.tipo === 'CLASSIFICADOR');
    if (!C.length) L.push('Nenhum ainda.');
    const f = x => x && x.ba !== null ? Math.round(100 * x.ba) + '%' + (x.cob < 0.9 ? ' (cobre ' + Math.round(100 * x.cob) + '%)' : '') : '—';
    for (const r of C.slice(0, 15)) L.push('- ' + r.status + ' · `' + r.texto + '` · ' + f(r.acerto?.E) + ' / ' + f(r.acerto?.H2) + ' / ' + f(r.acerto?.H1) + (r.conceito ? ' · descreve ' + r.conceito.nome : '') + ' · era ' + r.era + ' · #' + r.autor);
    L.push('', '## Leis com laço (C2)', '');
    const LL = q(r => r.laco);
    L.push('- funil das conjecturas: propostas ' + this._conj.total + ' → colhidas de uma criatura ' + this._cont.conjecturasColhidas + ' (as outras não viraram hipótese ou não foram testadas)');
    L.push('- julgadas com laço: ' + LL.length + ' · conjecturas com laço propostas: ' + this._conj.laco + ' · cartas revisadas (busca local): ' + this._conj.variadas + ' · predicados provados levados à biblioteca: ' + this._cont.adotadas);
    for (const r of LL.slice(0, 10)) L.push('- ' + (r.tipo === 'CLASSIFICADOR' ? r.status + ' · ' + f(r.acerto?.E) + ' / ' + f(r.acerto?.H2) + ' / ' + f(r.acerto?.H1) : (r.status || r.tipo)) + ' · `' + r.texto + '`' + (r.conceito ? ' · descreve ' + r.conceito.nome : '') + (r.caros ? ' · ' + r.caros + ' números caros demais' : ''));
    L.push('', '## O cristal da natureza (C2b): número do mundo × número inventado', '');
    if (!this._nat) L.push('Sem fonte ainda (o Portolano colhe as listas nos primeiros minutos).');
    else {
      L.push('- fonte da era: **' + this._m.natEra + '** · fontes: ' + this._nat.fontes.map(f => f.id + ' (' + (f.vistos.length + f.guardados.length) + ')').join(' · ') + ' · eras: ' + this._m.natEras.slice(-6).map(e => e.id).join(' → '));
      const NN = q(r => r.tipo === 'NATUREZA'); L.push('- leis julgadas: ' + NN.length + ' · conjecturas sobre o mundo propostas: ' + this._conj.natureza);
      const p = x => x ? Math.round(1000 * x.ba) / 10 + '% z ' + x.z : '—';
      for (const r of NN.sort((a, b) => (b.acerto?.E?.z || 0) - (a.acerto?.E?.z || 0)).slice(0, 10)) L.push('- ' + r.status + ' · `' + r.texto + '` · vistos ' + p(r.acerto?.E) + ' · guardados ' + p(r.acerto?.H) + ' · fontes ' + (r.fontesComprovadas | 0) + (r.conceito ? ' · usa: ' + r.conceito.nome : '') + ' · teto Benford ' + Math.round(100 * (r.tetoBenford || 0)) + '%');
    }
    L.push('', '## O relógio de fora (A): "hV = P(hM, hH)" — o mundo de antes ainda vivia T minutos depois?', '');   // [A]
    { const MM = q(r => r.tipo === 'MARE'), p2 = x => x && x.ba !== null ? Math.round(1000 * x.ba) / 10 + '% z ' + x.z + ' (' + x.sessoes + ' mundos)' : '—';
      L.push('- leis julgadas: ' + MM.length + ' · conjecturas da maré propostas: ' + this._conj.mare + ' · provadas contra o livro de agora: ' + this._mareProv);
      for (const r of MM.sort((a, b) => (b.acerto?.H?.z || 0) - (a.acerto?.H?.z || 0)).slice(0, 10)) L.push('- ' + r.status + ' · `' + r.texto + '` · vistos ' + p2(r.acerto?.E) + ' · guardados ' + p2(r.acerto?.H) + (r.usaHora ? ' · usa a hora lá fora' : '') + (r.tabua ? ' · referência `' + r.tabua.lei + '` ' + Math.round(100 * r.tabua.E) + '% / ' + Math.round(100 * r.tabua.H) + '%' : ''));
      if (window.mare && typeof window.mare.diario === 'function') { try { L.push('', window.mare.diario()); } catch (_) {} } }
    L.push('', '## O castor (o maior número que uma frase fechada de N nós diz)', '');   // [v1.5]
    { const C = Object.entries(this._m.castor || {}).sort((a, b) => +a[0] - +b[0]); if (!C.length) L.push('Nenhuma frase fechada ainda.'); for (const [n, c] of C.slice(0, 15)) L.push('- ' + n + ' nós → ' + (c.v > 1e15 ? c.v.toExponential(4) : c.v.toLocaleString('pt-BR')) + ' · `' + c.texto + '` · #' + c.autor); }
    if (window.alexandria && typeof window.alexandria.diario === 'function') { try { L.push('', window.alexandria.diario().replace(/^# /m, '## ')); } catch (_) {} }
    L.push('', '## Conceitos reconhecidos (o que a lei seleciona, mesmo sem ninguém pedir)', '');
    const K = q(r => r.conceito && r.tipo === 'CONCEITO'); if (!K.length) L.push('Nenhum ainda.'); for (const r of K.slice(0, 10)) L.push('- `' + r.texto + '` → ' + r.conceito.nome + ' (' + Math.round(100 * r.conceito.ba) + '%)');
    L.push('', '## Elegância (v1.7): o comprimento das leis e a forma curta das provadas', '');   // [v1.7]
    { const comp = rs => { const a = rs.map(r => _ramComp(r.keys)).filter(Number.isFinite).sort((x, y) => x - y); return a.length ? a[a.length >> 1] + ' símbolos (' + a.length + ' leis)' : '—'; };
      L.push('- mediana do comprimento: provadas ' + comp(J.filter(r => this._provada(r))) + ' · todas as julgadas ' + comp(J));
      const E = this._m.elegancia; if (!E.length) L.push('- nenhuma lei provada de família de restos ainda (só elas têm forma curta conhecida)');
      for (const x of E.slice(-8).reverse()) L.push('- #' + x.autor + ' `' + x.lei + '` (' + x.comp + ') = ' + x.conceito + ' = `' + x.curta + '` (' + x.curtaN + ') · ×' + x.razao);
      L.push('> pré-registro H-CURTA: entre leis equivalentes, a mais curta é carregada por mais criaturas (sem prêmio a mais). Falsificação: o comprimento não muda quantas carregam.'); }
    if (window.olho && typeof window.olho.diario === 'function') { try { L.push('', window.olho.diario()); } catch (_) {} }   // [v1.7] o O.L.H.O.
    L.push('', '## O que eu recusei como vazio (e quanto a confirmação passou a pagar)', '');
    const V = q(r => r.tipo === 'TEOREMA_CANDIDATO' && /VAZIA|FAIXA|REDUNDANTE/.test(r.status)); for (const r of V.slice(0, 8)) L.push('- ' + r.status + ' · `' + r.texto + '`' + (r.vacuidade !== undefined ? ' · vacuidade ' + r.vacuidade : '') + (r.nucleo ? ' · núcleo: `' + r.nucleo + '`' : ''));   // [ERA-R1]
    L.push('- confirmações reduzidas: ' + this._cont.fatorReduziu + ' de ' + this._cont.fatorPedidos + ' pedidos de fator', '');
    L.push('## As brechas (v1.6)', '');   // [v1.6]
    { const Sn = this._m.sentidos;
      L.push('- SENTIDOS (B7): ' + (Sn.length ? Sn.map((x, i) => 's' + (i + 1) + ' = `' + x.texto + '` (de `' + x.de + '`, #' + x.autor + ', ' + x.quando + ')').join(' · ') : 'nenhum ainda — o 1º classificador PROVADO/COMPROVADO ocupa s1') + ' · degraus emprestados (leis provadas que usam um sentido): ' + this._cont.degrausEmprestados);
      L.push('- CURIOSIDADE na natureza (B3): ' + (this._m.natEscolhas.length ? this._m.natEscolhas.slice(-6).map(x => x.quando.slice(11) + ' ' + x.fonte + ' (' + x.motivo + (x.top ? ': ' + x.top.join(', ') : '') + ')').join(' → ') : 'nenhuma escolha ainda') +
        ' · progresso: ' + (Object.entries(this._m.natLP).map(([k, x]) => k + ' recorde z ' + x.rec + ', ' + ((0.5 + x.deg) / (1 + x.eras)).toFixed(2) + ' degraus/era').join(' · ') || '—'));
      L.push('- PROVA QUE VIAJA (B5): leis de fora conferidas aqui ' + this._cont.reverificadas + ' · provadas aqui ' + this._cont.provadasDeFora + ' · alegadas e recusadas aqui ' + this._cont.recusadasDeFora + ' · nenhuma paga (veio de fora)');
      L.push('- BOLETIM (B4): vereditos lidos pelo O.R.A.C.L.E. ' + this._cont.vereditosLidos, ''); }
    L.push('## Prêmios (2D: só com prova)', '');
    if (!this._m.premiosLog.length) L.push('Nenhum ainda.'); for (const p of this._m.premiosLog.slice(-10)) L.push('- ' + String(p.quando).slice(0, 16) + ' · #' + p.id + ' +' + p.energia + ' · ' + p.status + ' · `' + p.lei + '`');
    L.push('', '## Entrada de Diário (§D)', '', '```');
    L.push('id:                 D-' + _dataLocal().slice(0, 10) + '-RAM-' + String(this._m.sessoes).padStart(2, '0') + '   (renumerar se preciso)');
    L.push('data:               ' + _dataLocal() + ' (America/Sao_Paulo)');
    L.push('protocolo:          R.A.M.A.N.U.J.A.N. v' + RAM_VERSAO + ' — escrito pelo próprio Pytronicos');
    L.push('caminho:            C — a matemática que ninguém ensinou · A — a maré (o relógio de fora e a fuga pela lei)');
    L.push('resultados:         julgadas ' + J.length + ' · ' + JSON.stringify(st.porVeredito) + ' · prêmios ' + this._cont.premios + ' (' + this._cont.energiaDada + ' de energia) · conjecturas propostas ' + this._conj.total + ' · cristal: ' + this._m.eras.slice(-4).map(e => e.id).join(' → '));
    L.push('pre_registro:       H-RAM: ≥ 1 TEOREMA não vazio (vacuidade < 0,5) PROVADO ou verificado nos nunca vistos em ≤ 10 sessões; falsificação: tudo que vale é VAZIA/FAIXA/ÁLGEBRA');
    L.push('                    H-NATUREZA: ≥ 1 lei NATUREZA_COMPROVADA (z ≥ 3 nos vistos e nos guardados e em ≥ 3 fontes) em ≤ 10 sessões; falsificação: nenhuma lei passa de z = 3 nos guardados');
    L.push('                    H-LAÇO: ≥ 1 classificador COM LAÇO COMPROVADO (vistos/perto/longe ≥ 95%) numa era que "só cabe com laço" (primo, pot2, livreq, soma2q, digpar) em ≤ 10 sessões; falsificação: nenhum passa de 70% equilibrado nessas eras');
    L.push('reproducao:         ramanujan.getStats() · ramanujan.diario()');
    L.push('```');
    return L.join('\n');
  }
  _injetarUI() {
    if (typeof document === 'undefined') return;
    const montar = () => {
      if (document.getElementById('ramPanel')) return;
      const box = document.createElement('div'); box.id = 'ramPanel'; box.className = 'controls-panel';
      box.style.cssText = 'width:100%;max-width:900px;margin-bottom:20px;border:2px solid #f2c14e;font-family:"Courier New",monospace;';
      box.innerHTML = '<h3 style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>∑ R.A.M.A.N.U.J.A.N. · cartas a Hardy</span><span>' +
        '<button id="ramToggle" style="font-size:0.8em;padding:4px 8px;">Mostrar/Esconder</button> <button id="ramDiario" style="font-size:0.8em;padding:4px 8px;">Diário</button></span></h3>' +
        '<div id="ramBody" style="display:none;font-size:0.82em;line-height:1.45;"><div id="ramEstado" style="color:#f7e3a8;margin-bottom:6px;"></div><div id="ramEv" style="color:#bbb;max-height:200px;overflow-y:auto;"></div>' +
        '<textarea id="ramOut" readonly style="display:none;width:100%;height:240px;margin-top:8px;background:#161204;color:#f7e3a8;border:1px solid #6a5a26;font-size:0.85em;"></textarea></div>';
      const anc = document.getElementById('eratosthenes-visor') || document.getElementById('palPanel') || document.getElementById('musePanel') || document.getElementById('chiefButtonPanel');
      if (anc && anc.parentNode) anc.insertAdjacentElement('afterend', box); else document.body.appendChild(box);
      this._ui = { open: false, box }; const $ = id => box.querySelector('#' + id);
      $('ramToggle').onclick = () => { this._ui.open = !this._ui.open; $('ramBody').style.display = this._ui.open ? 'block' : 'none'; if (this._ui.open) this._render(); };
      $('ramDiario').onclick = () => { const md = this.diario(), ta = $('ramOut'); ta.value = md; ta.style.display = 'block'; if (!this._ui.open) $('ramToggle').click(); try { navigator.clipboard?.writeText(md).catch(() => {}); } catch (_) {} };
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
  }
  _render() {
    if (!this._ui?.box) return; const $ = id => this._ui.box.querySelector('#' + id), st = this.getStats(), esc = s => String(s).replace(/</g, '&lt;');
    $('ramEstado').textContent = 'Cristal: ' + st.cristal.regra + ' (era ' + st.cristal.era + ', faltam ' + st.cristal.ticksRestantes + ' ticks) · natureza: ' + (st.natureza.era || 'sem fonte') + (st.natureza.julgadas !== undefined ? ' (' + st.natureza.julgadas + ' leis do mundo)' : '') + ' · leis de número coletadas ' + st.contagens.coletadas + ' · julgadas ' + st.contagens.julgadas + ' (lembradas ' + st.contagens.julgamentosLembrados + ') · fila ' + st.contagens.fila +
      ' · vereditos ' + JSON.stringify(st.porVeredito) + ' · prêmios ' + st.contagens.premios + ' · conjecturas ' + st.contagens.conjecturasPropostas + ' · confirmações reduzidas ' + st.contagens.fatorReduziu + '/' + st.contagens.fatorPedidos +
      (window.mare && typeof window.mare.linhaPainel === 'function' ? ' · ' + window.mare.linhaPainel() : '') +   // [A]
      (this._m.sentidos.length ? ' · sentidos: ' + this._m.sentidos.map((x, i) => 's' + (i + 1) + ' = ' + x.texto).join(', ') + ' (degraus emprestados ' + this._cont.degrausEmprestados + ')' : ' · sentidos: nenhum ainda') +   // [v1.6 B7]
      (this._cont.reverificadas ? ' · de fora: ' + this._cont.provadasDeFora + '/' + this._cont.reverificadas + ' provadas aqui' : '') +   // [v1.6 B5]
      (st.castor && st.castor.length ? ' · castor: ' + st.castor.slice(-1).map(c => c.nos + ' nós → ' + (c.v > 1e15 ? c.v.toExponential(2) : c.v)).join('') : '');   // [v1.5]
    $('ramEv').innerHTML = this._ev.slice(0, 16).map(e => '<div' + (e.tipo === 'EUREKA' || e.tipo === 'PRÊMIO' ? ' style="color:#ffd76a"' : '') + '>t=' + e.t + ' [' + e.tipo + '] ' + esc(e.msg) + '</div>').join('') || '<div>Nenhuma carta ainda.</div>';
  }
}
