# Platônia — pré-registro

Cada pergunta tem uma previsão escrita antes, um controle que precisa dar **não**, e um critério que a página confere sozinha (✓ ou ✗ ao lado do resultado).

**Honestidade sobre a ordem:** as perguntas 1, 2 e 4 foram escritas depois dos ensaios de viabilidade feitos na construção (ver `testes/`). Cada toque em "Rodar" sorteia sementes novas, e o critério vale para essas rodadas novas. As previsões P-NUNC-1 e P-NUNC-2 (Pytronicos) foram escritas **antes** de qualquer rodada no hub.

## Pergunta 1 — dá para perceber o tempo de dentro?

Cada Nunc recebe 32 fotos de um mesmo lugar, embaralhadas e sem data. Ele procura uma lei que ligue fotos. A lei só vale depois de ligar as fotos de um lugar que ele nunca viu. Encadeando as fotos pela lei, o Nunc monta uma fila. Essa fila é o relógio dele, e é comparada com a ordem verdadeira (τ de Kendall).

| mundo | previsão | critério |
|---|---|---|
| com ordem (B/S, cada instante tem um seguinte) | lei certa, relógio igual à ordem real, **com seta** (a lei ao contrário não vale) | provadas ≥ 90% dos lugares; \|τ\| médio ≥ 0,95; seta em ≥ 90%; toda fila no sentido real (τ > 0) |
| mão dupla (depois = lei(agora) XOR antes) | lei certa e relógio certo, mas **sem seta**: o sentido da fila é cara ou coroa | provadas ≥ 90%; \|τ\| ≥ 0,95; seta em 0; filas nos dois sentidos |
| controle (fotos sem parentesco) | **nenhuma lei** | 0 provadas |

Se o controle provar alguma lei, o método está errado, e não o universo.

## Pergunta 2 — dá para pular o meio?

Para 16 leis, o salto da HashLife dobra o alcance até 2^40 ou até estourar a memória ou o tempo (2,5 s).

- Previsão: leis que assentam em objetos que se repetem (Life, HighLife, Day & Night, Replicador…) **pulam**: o número de pedaços diferentes para de crescer. Leis que só fazem crescer caos (B2/S, B34/S34, B25/S4…) **não pulam**: o custo do salto vira o custo de andar.
- Critério: "pula" = chegou a 2^40; "não pula" = estourou antes de 2^16.
- O atlas fica guardado no aparelho e é o mapa de onde o truque "filme no rolo" serve.

## Pergunta 3 — o tempo é desperdício?

Nos Pytronicos, a parte que sente o ambiente é recalculada em toda criatura a cada tique. Se só as que mudaram fossem recalculadas, caberiam mais criaturas que as ~23 de hoje?

- Previsão: uma parte relevante dos recálculos dá **exatamente** o mesmo contexto do tique anterior.
- Critério: em sombra, sem pular nada, compara-se o contexto recalculado com a impressão digital do anterior. Só se ≥ 500 amostras seguidas forem idênticas o salto entra, e mesmo assim em blocos ABAB de 40 tiques (pula / não pula). Pelo custo medido em cada bloco, projeta-se quantas criaturas cabem nos 300 ms. Se o salto mudar o comportamento (mais mortes no bloco que pula), ele é desligado sozinho.

## Pergunta 4 — pensar sem tempo ajuda?

Metade dos Nuncs pensa em **sequência**: confia no relógio que recebe e só compara fotos vizinhas nele. A outra metade pensa em **relações**: compara qualquer par. O relógio dado é quebrado em 0, 30, 60 e 100%.

| relógio | previsão | critério |
|---|---|---|
| certo (0%) | sequência acerta igual e gasta menos | acertos(seq) ≥ acertos(rel) − max(1, 10%) e conferências(seq) < conferências(rel) |
| embaralhado (100%) | relações vence | acertos(rel) ≥ acertos(seq) + 50% das repetições |

## Pergunta 5 — até onde vai o jeito Nunc de pensar?

Uma escada de capacidades, da mais perto à mais longe. Nos degraus 1 a 4 competem o Nunc de **hoje** (um único par que contradiz a lei a derruba) e o Nunc que **perdoa** (o mesmo raciocínio, mas aceita exceções e estima a taxa de erro das fotos).

**Honestidade sobre a ordem.** Degraus 1 a 4 (mundos sintéticos): critérios escritos **depois** dos ensaios de construção, que já mostravam o resultado; eles valem para sementes novas. Antes de construir, a única previsão dita ao operador foi "o Nunc de hoje quebra já em 1% de ruído". Degraus 5 e 6 (dados reais): critérios, método e preparação dos dados escritos e gravados em commit **antes** de qualquer rodada nesses dados. O método foi ajustado só em dados sintéticos.

| degrau | o que é | passa se | previsão |
|---|---|---|---|
| 1. ruído | 0; 0,1; 1; 5; 10; 20% das células trocadas em cada foto | lei provada e certa (≥ 99,5% das células de um lugar novo) em ≥ 80% dos lugares; controle: 0 leis provadas | hoje: só 0%. perdoa: até 10% |
| 2. leis nunca vistas | leis sorteadas; e leis de outra família (4 vizinhas), que não cabem na linguagem dele | mesma família: ≥ 90% certas. Outra família: não provar lei falsa, ou ao menos acertar a ordem (≥ 0,8) | hoje: diz "não sei" na outra família. perdoa: prova uma lei aproximada (errada) e acerta quase toda a ordem |
| 3. intruso | foto de outro lugar; ou foto verdadeira com um remendo de 12×12 | apontada em ≥ 80%, alarme falso em ≤ 10% | perdoa: estranha sim até 5% de ruído; remendo só até perto de 1% |
| 4. restaurar | quadrado de 12×12 apagado | erra no máximo metade do que erra o chute | perdoa: sim até 5% |
| 5. ordenar dados reais sem data | 6 programas (versões do texto), células (0 h × 6 h), economia dos EUA, temperatura do Pacífico | \|τ\| médio do grupo ≥ 0,8, com as distâncias embaralhadas ≤ 0,2 | texto, células e economia passam. **O clima falha** (\|τ\| < 0,3): a temperatura vai e volta, e sem nada que se acumule não há fila para achar |
| 6. causa e efeito | 99 pares reais de causa conhecida (Tübingen) | acerto ≥ 60% **e** z ≥ 1,645, com cada família de pares valendo um voto; controle (pares desfeitos): "não sei" em ≥ 90% | **duvidoso**: entre 55% e 70% de acerto. A literatura fica perto de 63% com este tipo de método |

Nos degraus 5 e 6 os Nuncs de células nem conseguem ler os dados. O que se testa ali é a **ideia** (ligar estados pela relação; a seta é "cabe de ida e não de volta"), refeita com outra máquina. O resultado, seja qual for, entra na página.

### Resultado da 1ª rodada nos dados reais, e uma 2ª tentativa declarada (2026-12-22)

Rodada única, com critérios e método do commit 6ebde5f:

- **Texto: reprovou.** \|τ\| médio 0,65 (underscore 0,90; jquery 0,70; lodash 0,86; backbone 0,93; moment 0,19; mustache 0,33). A previsão era passar.
- Células 1,00 e economia 0,92: passaram. Clima 0,19: falhou, como previsto.
- **Causa e efeito: reprovou.** 56,6% de acerto por família, z 1,09.

Olhando as filas do texto **depois** do resultado: elas saíram em pedaços certos colados ao contrário, sempre numa grande reescrita. A **2ª tentativa** (`enfileirarCurta`: a fila mais curta que passa por todas as versões, elo a elo) foi ajustada em textos sintéticos com reescritas, onde \|τ\| foi de ~0,47 para 1,00. Uma opção intermediária (usar todas as distâncias) não ajudou e foi descartada, também no sintético. Em dados com muito ruído a fila curta é pior, por isso ela vale só para texto.

Ela não pode ser julgada nos 6 programas que motivaram o conserto. **Teste limpo, escrito antes de baixar:** 6 programas novos (os primeiros com ≥ 20 versões diferentes entre async, axios, handlebars, redux, marked, vue, preact, immutable). Passa se \|τ\| médio ≥ 0,8 e controle ≤ 0,2. Previsão: passa, entre 0,8 e 0,95; versões de manutenção lançadas em paralelo devem atrapalhar. A causa e efeito não ganha 2ª tentativa: trocar de método até um passar seria pescaria.

### Resultado final da pergunta 5 (2026-12-22)

**Degraus 1 a 4**, em sementes novas e com amostra maior que a da página:

| degrau | Nunc de hoje | Nunc que perdoa | contra o critério |
|---|---|---|---|
| 1. ruído (40 lugares por nível) | lei certa em 40/40 com 0% de erro; 0/40 já em 0,1% | 40/40 até 1%, 39/40 em 5%, 35/40 em 10%, 0/40 em 20% | hoje: só 0%. perdoa: até 10%. Leis falsas no controle: 0 de 80 para cada um |
| 2. leis nunca vistas (80 + 80) | 80/80; na outra língua, "não sei" em 80/80 | 80/80; na outra língua, lei falsa em 80/80, com 85% da ordem certa | os dois passam; o que perdoa passa raspando (com 12 lugares, como na página, foi de 71% a 88%) |
| 3. intruso (40 sacos com e 40 sem) | 40/40 com 0% de erro, 0/40 a partir de 1% | foto estranha 40/40 em 0, 1 e 5%; remendo 40/40, 32/40 e 6/40. Alarmes: no máximo 1 de 40 | perdoa: foto estranha até 5%; remendo até 1%, no limite |
| 4. restaurar (100 sacos) | 100% das células com 0% de erro; depois não tenta | 100%, 96% e 85% das células em 0, 1 e 5% (chute: 71%) | com 1% passa (13% dos erros do chute). **Com 5% reprova por pouco** (51%, o limite era 50%). A previsão de que passaria estava errada |

A frase dita ao operador antes de construir, "quebra já em 1%", era otimista: o Nunc de hoje quebra em 0,1%, uma célula em cada mil.

**Degrau 5, 2ª tentativa no teste limpo: reprovou por pouco.** \|τ\| médio 0,76 nos 6 programas novos (async 1,00; redux 0,83; axios 0,80; handlebars 0,78; preact 0,65; marked 0,52), com controle ≤ 0,11. Em 8 sorteios da ordem de entrada a média é 0,78. O `vue` ficou de fora por ter 19 versões diferentes. Nos 6 programas antigos ela sobe para 0,95, mas esse número não conta: foram eles que motivaram o conserto. Causas vistas depois: em axios e handlebars, linhas de versão mantidas em paralelo; no preact, o arquivo passou a vir espremido em 2 linhas, e a comparação é por linhas; no marked, versões reescritas com pouco em comum. Não haverá 3ª tentativa nesta rodada.

**Veredito.** Células (1,00) e economia (0,92) passam. Texto, clima e causa e efeito não. As células são um teste fácil: só há dois estágios, 0 h e 6 h. O controle do degrau 5 foi medido com 20 embaralhamentos na 1ª rodada e usa 6 na página, para rodar mais rápido no celular.

## Previsão de dados reais

- Comparação: análogos (procurar no passado trechos parecidos com o de agora e ver o que veio depois) contra **persistência** (amanhã = hoje) e contra o **passado embaralhado** (controle).
- Previsão: no Lorenz há estrutura e os análogos vencem com folga. No passeio aleatório não há, e a persistência vence ou empata.
- Critério: habilidade = 1 − erro(análogos)/erro(persistência), com t pareado. Só se diz que "ajuda" quando habilidade > 0 e t ≥ 2.
- Em dados reais (preço, temperatura), o resultado é o que der, e a página diz qual foi.

## Pytronicos — o sentido Nunc (módulo `nunc.js`, patch D-2026-12-22-01)

Metade das criaturas, sorteada no nascimento, ganha o sentido Nunc. O sentido é uma memória **compartilhada e sem ordem** de lugares. A chave é a célula de 150 px × a faixa de energia × a direção. O valor é o quanto a energia mudou 6 tiques depois de passar ali com aquela direção. Criaturas COM recebem o valor verdadeiro e um empurrão leve (peso 0,35) para a direção que historicamente deu mais energia. Criaturas SEM recebem um **placebo**: a mesma tabela da mesma célula, com as direções giradas de 2 a 6 oitavos (fixo por criatura). Assim, as duas metades têm o mesmo custo e a mesma quantidade de empurrões, mas só COM recebe a direção certa. Parar (direção 0) não gira, e as duas metades recebem igual.

- **P-NUNC-1:** COM morre menos de fome que SEM. Critério: depois de ≥ 40 mortes por fome em cada braço, a razão mortes/criatura·tique de COM é menor, com z ≥ 2 (teste de duas proporções de Poisson).
- **P-NUNC-2:** a variação média de energia em 6 tiques é maior em COM. Critério: diferença com t ≥ 2 depois de ≥ 2000 amostras por braço.
- **Controle de ablação:** `window.nuncOff = true` desliga o empurrão nas duas metades (a memória continua a ser gravada). Com ele ligado, P-NUNC-1 e P-NUNC-2 devem dar diferença nula (|z| < 2).
- **Ablação limpa:** a comparação mais limpa é uma sessão inteira com `window.nuncOff = true` desde o começo (digitado antes de as criaturas nascerem). Desligar no meio da sessão serve para olhar, mas as criaturas COM que sobreviveram por causa do sentido continuam nos bons lugares por um tempo.
- **Lavagem:** depois de cada troca de condição (ligar ou desligar `nuncOff`), os 300 primeiros tiques não contam. Na bancada, sem a lavagem, as criaturas COM que já estavam bem posicionadas contaminavam a ablação.
- **Se der errado:** o resultado entra no Diário assim mesmo. Um sentido que não ajuda é uma resposta.

### Correção de 2026-12-22, feita DEPOIS de ver a 1ª sessão no hub (NUNC-R2, D-2026-12-22-02)

Declarado aqui porque muda a análise depois de ver dados. A 1ª sessão no hub de verdade (até o tique 1213) mostrou três defeitos meus:

1. **P-NUNC-2 contava errado.** O t de Welch tratava como independentes milhares de janelas de 6 tiques que se sobrepõem (cada janela divide 5 dos 6 tiques com a seguinte) e que vêm das mesmas ~15 criaturas por braço. Isso exagera o t. A sessão mostrou "CONTRÁRIA" com t = −2,79; esse veredito **fica retirado**: o teste não valia. **Critério novo:** cada criatura vale um voto, a média do ΔE dela na condição (só entram criaturas com ≥ 18 medidas). Veredito com t ≥ 2 (Welch, entre criaturas) depois de **≥ 30 criaturas por braço**. Na bancada de brinquedo, o critério novo mantém o efeito verdadeiro (t 11,2) e tira o falso positivo da ablação (de t 2,04 para 0,91).
2. **Os empurrões eram contados na lavagem, e a exposição não.** O número "empurrões por criatura·tique" saiu inflado (2,6 no tique 399, quando o máximo possível é 1). Agora os dois contam nos mesmos tiques.
3. **A lavagem valia também no começo da sessão.** Ela deveria valer só depois de uma troca de condição. Agora é assim.

P-NUNC-1 (mortes por fome) não muda: cada criatura morre uma vez, e a razão de Poisson por criatura·tique já é a unidade certa.

**Pergunta 3 no hub:** o contexto das criaturas muda dentro do mesmo tique sem a criatura mudar (vento estelar `sWX`/`sWY`, e também `x`, `y`, `trendH`). A sombra parou no tique 1, como deveria. O critério de resposta passa a ser medido sem pular nada: quanto pular TODAS as repetições pouparia no máximo, em ms e em % do tique. Abaixo de 2 % do tique, a resposta é "há desperdício, mas não muda o limite de criaturas".

## Vida da página no hub (NUNC-R6, D-2026-12-22-06), registrado ANTES de ler o histórico do celular

A página do hub cai sem erro nenhum. O hub já guarda quanto viveu cada uma das últimas 60 sessões; o NUNC-R6 passa a mostrar isso no painel.

- **P-VIDA-1:** as sessões com o CAIXA-LOTE e o N.U.N.C. (desde 2026-12-22 01:28) caem mais vezes por hora que as 15 logo antes. Critério: teste exato (binomial, dado o total de quedas e as horas de cada lado) com p < 0,05. Sessões com menos de 30 quadros não contam.
- **O que já foi visto:** o relatório da queda e as telas mostraram ~4 sessões de depois (~10 min cada) e ~5 de antes (24 a 50 min). O histórico completo ainda não foi lido. Por isso é uma conferência com mais dados, não uma previsão às cegas.
- **O que ela não separa:** CAIXA-LOTE e N.U.N.C. entraram no mesmo momento, e o estado do celular também muda. Se for confirmada, o passo seguinte é desligar um de cada vez.
- **P-PESO-1 (laboratório, já medida):** fechar a Platônia passa a devolver a memória em até 3 s (sobra ≤ 5 MB acima da limpeza forçada de fora). No Chromium em modo pouca memória: R5 sobrava 13 a 20 MB acima dela; R6, 1 a 2 MB.
- **Hipóteses minhas que caíram no laboratório:** o vaivém de workers não deixa memória para trás (0,02 MB por nascimento); criaturas mortas não ficam presas (0 de 12, com e sem N.U.N.C.); pedir limpeza a cada 5 ou 15 s com a simulação gerando lixo não muda a memória (136 contra 136 MB).

## 2026-12-22, 14h (Brasília): quem encurta a vida da página (NUNC-R7 e C.O.P.O. 1.0.0)

Escrito antes de qualquer sessão com o R7.

- **P-VIDA-1: CONFIRMADA, raspando.** Lida no celular às 13:49: 5 quedas em 0,9 h depois, contra 12 em 6,8 h nas 15 logo antes; p = 0,040 (limite 0,05). Às 13:38 ainda era 0,07. Foram duas olhadas, e isso enfraquece o resultado. Observação feita depois de ver os dados, sem peso de teste: as 5 sessões viveram 9, 10, 10, 11 e 14 min, parecidas demais para quedas ao acaso (menos de 1 em 500), o que combina com algo que enche num ritmo fixo.
- **P-QUEM-1.** Cada sessão desliga uma das novidades de 22/12, sorteada em duplas: o CAIXA-LOTE (`caixaLoteOff`) ou o N.U.N.C. (sentido, empurrão e pergunta 3 viram passagem direta).
  - Vale a sessão com ≥ 30 quadros, sem troca no meio, com a Platônia aberta por no máximo 1 min, que caiu ou, se saiu direito, viveu ≥ 10 min. O operador pode marcar a última sessão como "fui eu que fechei": ela vira saída, não queda.
  - Só olha com 4 e com 8 sessões de cada (as primeiras, na ordem). **Culpado** = p < 0,03 no teste exato de postos com censura (dentro de cada grupo, com e sem Termux) e vida mediana ≥ 1,5 vez a do outro lado. Aos 8 sem isso: **nenhum dos dois sozinho**.
  - Força da regra, por simulação: 28 contra 10 min é achado em 89 a 100% das vezes; com vidas iguais, culpa alguém em 0,3 a 4,1%.
  - Previsão: nenhum dos dois sozinho (0,45), CAIXA-LOTE (0,3), N.U.N.C. (0,25).
  - O que não separa: os consertos que vieram no mesmo pacote do CAIXA-LOTE (LAUDO-H4, CRIT-H2, DIZER-H2) ficam ligados nos dois lados.
  - Enquanto o teste roda, o ensaio P-LOTE-1 do C.E.N.S.O. fica pausado; os pares já juntados não se perdem.
- **P-COPO-1.** O laudo do Android (`dumpsys activity exit-info`) dirá FALTA DE MEMÓRIA, ou morte por sinal 9, em ≥ 80% das quedas da página que ele ainda guarda. Se disser outra coisa (erro nativo, não respondeu), a hipótese da memória cai. Previsão: confirmada (0,85).
- **P-NUNC-1 e P-NUNC-2: emenda.** A contagem passa a somar as sessões e cada veredito trava na primeira gravação em que o mínimo é atingido. Motivo: ela zerava a cada queda, e com sessões de ~10 min nunca chegaria a 40 mortes ou 30 criaturas por braço. As fórmulas e os limites são os mesmos. Nada das sessões passadas entra na soma (não foi gravado). Sessões "sem N.U.N.C." não contam.

## 2026-12-22, noite: uma sessão que responda (P-LAUDO-1, C.O.P.O. 2.0.0)

Escrito antes de qualquer laudo no celular. Substitui o P-QUEM-1, que pedia 8 a 16 sessões e só podia acusar uma de duas novidades. Ao começar, o laudo encerra aquele teste.

**Uma correção minha antes.** O P-QUEM-1 dava a mudança como feita em 22/12 01:28. A lista de sessões não prova isso: entre a última sessão longa (21/12 10:53, 50 min) e a primeira curta (22/12 01:28, 11 min) há uma de 24 min (21/12 18:41) que tanto pode ser azar quanto já ser o defeito. Então a causa pode ter entrado em qualquer das duas datas, ou ser algo antigo que passou do limite. O laudo não depende de data: mede o que enche.

**Como é a sessão** (`node ~/copo.mjs laudo`, de fora da página):

1. Até perto do minuto 4 só olha: o peso a cada 2 s, as gavetas da memória a cada 20 s, quem criou o que continua vivo e, durante 40 s, quem mais suja.
2. Oito blocos de 50 s, com tudo ligado ou sem as quatro novidades de 22/12 que dá para desligar ao vivo (CAIXA-LOTE, N.U.N.C., crítico-sombra, ensaio FALA), na ordem ABBABAAB ou no espelho dela, sorteada. Em cada troca, uma faxina na memória da página e dos Workers: o que sai era lixo, o que fica está preso. Se der empate, mais oito.
3. Só se as novidades forem acusadas: outros oito blocos, desligando uma por vez.
4. Tudo ligado e sem faxina até cair, ou até o minuto 45. Na queda, pergunta ao Android quem matou.

**Regras, fixadas agora:**

- **Quem matou:** o registro do Android. Falta de memória (motivo 3, ou o `lowmemorykiller` citando o processo), quebra do motor (motivo 5, ou sinais 4, 5, 6, 7, 11), ou de fora (sinal 9 sem registro de memória).
- **O que enche:** o peso no alto dos últimos 45 s (é no alto que a página morre) é dividido em base (1º piso) + degrau + preso aos poucos + lixo. Se o que cresceu passa de 20 MB: "lixo" com 60% ou mais de lixo, "preso" com 40% ou menos, senão "os dois". Degrau é um bloco com 25 MB ou mais acima do bloco do meio e pelo menos o dobro do segundo maior.
- **As novidades são culpadas** se o limite de baixo da diferença fica acima de zero e a diferença é pelo menos metade do que enche com elas ligadas. **Inocentes** se o limite de cima fica abaixo dessa metade. Fora disso, **não separou**, e o relatório dá a faixa. O preso (a partir de 12 MB) e o lixo (a partir de 20 MB) são julgados cada um por si.
- **O peso sozinho não acusa.** No hub, em seis rodadas de laboratório, ele balançou de 6 a 13 MB entre uma faxina e a seguinte; os bytes vivos do JS, de 1 a 3. Então, no que fica preso, a acusação tem de aparecer na conta fina: os bytes vivos da página e dos Workers, sozinhos ou somados ao que o motor guarda fora do JS (fila de mensagens, por exemplo). Se as contas discordam, não separou. Se quase nada enche, não há culpado.
- **Os limites** são de 95% de cada lado e cobrem dois tipos de acaso: pesagem que erra e peso que vagueia. Com poucos blocos o acaso pode parecer pequeno por sorte; por isso o balanço medido no hub de verdade (8 MB no peso, 3 nos bytes vivos, 6 no lixo) entra na conta como mais quatro observações. Com menos de 6 blocos, a resposta sai marcada como indício.
- **Quem guarda e quem suja** saem com nome de função, arquivo e linha. É a única parte que alcança o que não dá para desligar ao vivo (LAUDO-H4, CRIT-H2, DIZER-H2, LOGOS-R1, RIBO-R5) e tudo o que é antigo.

**Força da regra**, por simulação: 300 sessões inventadas por caso, com o balanço do hub de verdade, criaturas nascendo e morrendo, e o peso vagando 3 ou 6 MB por bloco. Cada par é (vagando 3 / vagando 6), em % das sessões:

| a página cai no minuto | blocos | culpadas que prendem 20 MB/min: acusadas | culpadas que somam 60 MB de lixo: acusadas | inocentes acusadas por engano, no pior caso |
|---|---|---|---|---|
| 9 | 5 | 46 / 41 | 85 / 84 | 8 / 12 |
| 10 | 6 | 82 / 69 | 96 / 95 | 3 / 6 |
| 12 | 8 | 96 / 88 | 99 / 97 | 1 / 4 |
| 14 | 8 a 16 | 100 / 96 | 100 / 97 | 3 / 6 |
| 18 | 8 a 16 | 100 / 99 | 100 / 100 | 2 / 5 |

O que não é acusado sai quase sempre como "não separou". O ponto fraco é absolver: se o que enche está preso e a culpa não é delas, a resposta sai "não separou" na maior parte das sessões curtas.

Um primeiro desenho, com blocos de 75 s e o peso como juiz, foi abandonado antes de qualquer dado do celular: com a página caindo no minuto 10 ele não chegava a responder, e numa rodada com o hub de verdade acusou as novidades sem prova.

Conferido também com páginas de teste que têm um culpado plantado, e com o hub sem os módulos que não estão aqui, com 12 criaturas.

**Previsões:**

- Quem matou: o Android, por falta de memória (0,85).
- O que enche: lixo (0,45), preso (0,25), os dois (0,2), ou quase nada depois da montagem (0,1).
- As novidades de 22/12: inocentes (0,45), culpadas (0,3), não separou (0,25).

**O que uma sessão não dá:** ela é uma só. Diz com nome o que encheu naquela vez; se alguma acusação sair apertada, uma segunda sessão confirma.

## 2026-12-23: a contagem de P-NUNC-1 estava errada (NUNC-R8)

**O defeito, meu.** O módulo registrava qualquer criatura que passasse pelo sentido ou pelo movimento, mesmo fora do mundo vivo. No tique seguinte ela não estava entre as vivas e era contada como morta. Numa sessão de 59 min ele somou 3.088 mortes por fome; o C.E.N.S.O., na mesma sessão, contou 26. Na bancada, dois casos reproduzem o erro: alguém que ainda consulta criaturas já mortas, e uma simulação à parte com cópias. Um terceiro caso, cópias com o mesmo número da viva, sorteava de novo o braço da criatura.

**O que é anulado.** O veredito "P-NUNC-1 NULA, travada em 2026-12-23 (z −0,55)" e toda a soma do R7, incluindo P-NUNC-2, porque as cópias também podiam votar e o braço podia mudar.

**Por que isso não é escolher o resultado.** Anular um veredito nulo dá uma segunda chance à hipótese, então o motivo precisa vir de fora dela. Vem: a contagem não bate com outro contador independente, por mais de cem vezes. O erro não favorecia nenhum dos braços.

**O que não muda.** Fórmulas, limites (z ≥ 2 com 40 mortes por braço; t ≥ 2 com 30 criaturas por braço) e a trava na primeira gravação em que o mínimo é atingido.

**O que muda na regra.** Uma conferência nova: as mortes por fome contadas aqui não podem passar das mortes que o próprio hub contou na sessão. Se passarem, a sessão não é somada e nada trava.

**Uma fraqueza conhecida.** Parte das criaturas descende de linhagens com teto de energia de 5.000 ou 10.000, contra 200 das comuns. A fome quase não as alcança, então as mortes virão sobretudo das comuns. O sorteio dos braços não depende da linhagem.

## Pergunta 6 — de onde vem a seta do tempo? (P-SETA-1, 2026-12-23)

Escrito antes de a pergunta existir na página, mas depois de ensaios na bancada (480 mundos de cada tipo). Cada toque em "Rodar" sorteia mundos novos, e o critério vale para eles.

**O problema.** Na pergunta 1, no mundo de mão dupla, o Nunc monta a fila certa e não sabe para que lado ela corre: a lei vale igual nos dois sentidos. A lei não tem seta. E as fotos, têm?

**A ideia** é a de Barbour, Koslowski e Mercati (*Physical Review Letters*, 2014, [arXiv:1409.0917](https://arxiv.org/abs/1409.0917)): se em algum ponto o mundo esteve arrumado, ele se desarruma para os dois lados. Quem mora de um lado chama aquele ponto de passado, e quem mora do outro também. Um passado, dois futuros.

**Como é o teste.** O Nunc recebe 30 fotos embaralhadas e sem data de um mundo de mão dupla com uma lei sorteada (não só as 16 da página). Ele acha a lei e monta a fila sozinho. Só então mede o **peso** de cada foto: quantos pedaços diferentes são precisos para montá-la, com os repetidos contados uma vez (a mesma conta da pergunta 2). O momento simples é o ponto mais leve da fila (média de 3 fotos). Há duas setas quando esse ponto fica a mais de 3 fotos das pontas e o peso cresce para os dois lados (correlação > 0,8 em cada um).

| mundo | o que é | previsão | critério (40 mundos de cada) |
|---|---|---|---|
| quase vazio | num momento, só um remendo de 6×6 aceso | duas setas | ≥ 80% |
| cheio e arrumado | num momento, o mesmo ladrilho de 8×8 repetido, com um remendo de 6×6 fora do padrão | duas setas | ≥ 80% |
| controle | nunca foi simples: sopa em todas as fotos | nenhuma seta | ≤ 10% |

**A conferência que pode derrubar a ideia.** Contar células acesas também cresce no mundo quase vazio. Se fosse só isso, a seta seria a da quantidade, e não a da arrumação. Por isso existe o mundo cheio e arrumado. Critério: ali, contar células acesas acha duas setas em ≤ 10%, enquanto o peso acha em ≥ 80%.

**Se falhar:** a foto sozinha não guarda a direção, e essa é a resposta.

**Quanto o critério erra.** No ensaio, o mundo quase vazio deu 85 a 90%. Os que faltam são, quase todos, leis em que o remendo não se espalha: ali o mundo não se desarruma para lado nenhum. Com 40 mundos, isso reprova por azar cerca de 1 rodada em 12.

**O que a página mostra além do critério, sem peso de teste:** a conta com fotos soltas. Dadas duas fotos do mesmo lado do momento simples, sem lei e sem fila, a mais pesada é a mais distante dele? Acaso puro dá 50%.

**Emenda, no mesmo dia, antes de ir para o celular: 80 mundos de cada, em vez de 40.** Na primeira rodada depois de escrever o critério, o mundo quase vazio deu 31 de 40 e reprovou por um. Em 30 rodadas de 40 mundos, passaram 27, como previsto acima. A linha dos 80% não muda. Com 80 mundos, passaram 56 de 60 rodadas: ainda reprova por azar cerca de 1 vez em 15, sempre no mundo quase vazio.

**Na bancada, somando essas 60 rodadas (4.800 mundos de cada):** duas setas pelo peso em 85,0% dos quase vazios, 99,2% dos cheios e arrumados e nenhum dos 4.800 de controle. Contando células acesas, no mundo cheio e arrumado: 3 em 4.800.

## 2026-12-23: consertos da Platônia (página do NUNC-R9)

- **Pergunta 2, emenda.** Cada lei passa a ser medida em 3 partidas em vez de 1. "Pula" agora exige as três; se só algumas pularem, aparece "às vezes". Motivo: a B37/S23 passou do teto de dentro do hub em 1 de 12 sorteios, então uma partida só podia trocar a resposta. O critério por lei é o mesmo.
- **Previsão, emenda.** Um rival novo: o ciclo do dia (o valor de agora mais a mudança média que costuma acontecer a esta hora). Medido antes, em 2025, no aeroporto de Congonhas: a 6 h, erro de 3,10 °C repetindo o último valor, 2,20 com os análogos e 1,51 com o ciclo do dia. O ganho dos análogos em temperatura é, em boa parte, o ciclo do dia. A página passa a dizer isso.
- **Caça.** Critério: em 1.000 sopas novas, nenhuma nave e nenhum que pisca some da coleção; objetos lado a lado contam separados; pontos soltos não contam.

## 2026-12-23, noite: as respostas ficam, os experimentos saem

As seis perguntas têm resposta, e os experimentos delas saíram da página. No lugar ficou a aba **Respostas**. O código está no git, no commit 489517e (`fonte/atlas.js`, `fonte/seta.js`, `fonte/capacidades.js`, `fonte/dados_reais.js`, `dados/` e as partes das perguntas 1 e 4 em `fonte/nuncs.js`). Nada do que está escrito acima foi mudado.

**Última rodada, com o código antigo, antes de tirar:**

| pergunta | resultado | contra o critério |
|---|---|---|
| 1. tempo de dentro | com ordem: lei certa, seta e sentido certo em 60 de 60 lugares, \|τ\| 1,000. Mão dupla: lei certa em 60 de 60, seta em 0, sentido certo em 32 de 60. Controle: 0 leis em 60 | passa nos três |
| 2. pular o meio | 11 leis pulam (3 de 3 partidas cada); 5 não pulam (0 de 3): B34/S34, B2/S, B25/S4, B234/S, B345/S5 | igual à primeira rodada |
| 3. o tempo é desperdício? | pular as repetições pouparia de 0,2 a 0,6% do tique no hub (limite para valer: 2%) | não vale |
| 4. pensar sem tempo | sequência certa em 80, 80, 70 e 19 de 80 sacos com o relógio quebrado em 0, 30, 60 e 100%; relações, 80 de 80 sempre | passa |
| 5. até onde vai | 8 de 8 conferências repetem os números registrados: texto 0,65 e 0,76, células 1,00, economia 0,92, clima 0,19, causa 56,6% (z 1,09) | igual |
| 6. seta do tempo | duas setas em 336 e 397 de 400 mundos com momento simples; 0 de 400 no controle; contar células acesas: 0 de 400 | passa |

**Uma correção minha, na pergunta 4.** Na leitura de 23/12 eu disse que comparar qualquer par "custa 8 vezes mais" que confiar no relógio. Era uma rodada só, no celular (24 contra 188 conferências). Em 100 rodadas de 16 sacos, a mediana é **4,0 vezes** (90% delas entre 1,2 e 7,6; só 3 passam de 7,8). A página agora diz "em média 4 vezes".

**Conserto na página.** Uma lei com caso nunca visto mostrava no título o nome de outra lei. Agora o título diz o que falta: `B3/S23 (nunca viu: acesa com 8)`.

## 2026-12-23, noite: N.U.N.C. R10, a próxima pergunta

**Ajuda ir na direção certa, ou só se mexer?** Escrito antes de qualquer sessão com o R10. Dois arquivos foram fechados com data e hash antes dos dados: o pré-registro (`cc9babbe1152dbc4`, antes do código) e um adendo (`d8f7b25d7c5b21af`, depois da bancada calibrada). Aqui vai o conteúdo dos dois.

**O que estava errado, tudo meu:**

1. A frase deste documento "as duas metades têm o mesmo custo e a mesma quantidade de empurrões" era **falsa**. No celular, o placebo levou 0,717 empurrão por criatura·tique e o grupo de verdade, 0,449: 1,60 vez mais.
2. O placebo girado apontava sempre a pelo menos 90° da direção certa. Isso não é neutro: atrapalha.
3. Quem fugia para a A.R.C.A. contava como morte por fome (3 de 16 no celular).

**O placebo novo.** As duas metades decidem QUANDO empurrar pela mesma regra, com a memória verdadeira do lugar. COM vai para a direção que mais deu energia. SEM leva um desvio sorteado entre os últimos 64 desvios verdadeiros (de qualquer criatura) e fica com ele enquanto está no mesmo lugar.

**Como ele foi escolhido.** A primeira bancada que usei não reproduzia o defeito: nela o R9 dava 1,04 a 1,08, e não 1,60. As criaturas dela mudavam de rumo o tempo todo, e o movimento custava 12 vezes o do hub. A segunda foi calibrada: 108 mundos, e ficaram os 4 em que o R9 dá os números do celular (0,42 a 0,49 contra 0,68 a 0,75 empurrões; 690 a 858 lugares, contra 890). Quarenta sementes em cada um:

| desenho | dose SEM/COM: número · força | lugar sem informação: mortes por mil, COM × SEM | com pastos: COM × SEM |
|---|---|---|---|
| R9 | 1,62 · 1,18 | 0,165 × 0,130 (t 3,1: desvantagem falsa de COM) | 1,275 × 1,406 (t −4,5: quase tudo é o placebo atrapalhando) |
| girado, com a mesma regra | 1,01 · 0,99 | 0,152 × 0,152 (na primeira bancada dava vantagem falsa, t −7,2) | 1,286 × 1,305 |
| **copiado (R10)** | **1,04 · 1,07** | **0,156 × 0,149 (t 0,5)** | **1,288 × 1,297 (t −0,3)** |

A bancada tem o módulo de verdade, a velocidade e o custo de movimento do hub. Não tem a rede das criaturas, os outros gastos, comida de verdade nem sociedade. Serve para comparar desenhos.

**Regras:**

| id | regra | aposta |
|---|---|---|
| P-NUNC-1 | sem mudança: mortes por fome por criatura·tique, COM menor, z ≥ 2, com ≥ 40 mortes em cada metade; trava na primeira gravação que atingir o mínimo | 0,04 de confirmar |
| P-NUNC-2 | sem mudança: energia em 6 tiques, um voto por criatura, t ≥ 2, com ≥ 30 criaturas por metade | 0,04 de confirmar |
| P-NUNC-DOSE | com ≥ 60.000 criatura·tiques por metade, SEM/COM entre 0,85 e 1,15 em número e em força. Errada fora de 0,80 a 1,25 | 0,85 |
| P-NUNC-FUGA | fome + fuga daqui ≤ mortes do hub; fome daqui = fome da V.O.N.T.A.D.E., com 1 de tolerância | 0,90 |

- **Conta suspeita.** Se aparecer aqui mais fome do que mortes no hub, a sessão sai inteira da soma, com a parte já gravada e a trava que ela tiver feito. Até o R9 a parte já gravada ficava. Achei isso relendo o módulo, antes de qualquer sessão com o R10.
- **Por que 60.000.** Eu tinha escrito 2.000. Com tão pouco a razão é ruído: um placebo justo seria chamado de errado em mais da metade das leituras. Com 60.000 (umas 6 sessões, junto com a P-NUNC-1), na bancada: 94% na faixa e nenhuma condenação errada em 48. O defeito do R9 a mesma régua acusa com uma sessão em 98% das vezes.
- **Por que a aposta caiu.** No mundo calibrado com pastos, ir na direção certa quase não ajuda: 0,7% menos mortes. Com o dobro ou o triplo da força, cerca de 3%. E o teste do celular só enxerga um corte de 43%.
- **As contagens recomeçam.** A do R9 (COM 9 × SEM 7) fica guardada no aparelho e não entra na conta.
- **O que fazer com o resultado, escrito antes.** Se as duas derem nula com a dose na faixa, a recomendação é tirar o empurrão do hub. Se uma confirmar, repetir com contagem nova antes de usar.

**P-CAIXA-VIDA**, a página vive o bastante com a CAIXA-LOTE e o N.U.N.C. ligados? O teste da queda (P-QUEM-1) foi encerrado sem culpado e saiu do módulo; nada mais é desligado sozinho. O painel soma os minutos e as quedas desde o R10 e para na primeira linha cruzada. **Absolvida:** 44 min sem queda, 63 com uma, 82 com duas, 101 com três. **Suspeita forte:** 3 quedas em até 12 min, 4 em 31, 5 em 50, 6 em 69. Só vale com o celular reiniciado no dia, o que o painel não tem como saber. Fechar por conta própria não é queda. Aposta: absolvida (0,85).

## 2026-12-25: a mesma pergunta, com uma régua que enxerga (NUNC-R11, D-2026-12-25-05)

Escrito antes de qualquer sessão com o R11.

**O que já se viu.** A P-NUNC-1 e a P-NUNC-2 travaram NULAS em 24/12, com a dose na faixa (z 0,97 e t −0,13). Depois da trava a conta continuou andando: em 25/12, às 15:06, COM tinha 83 mortes por fome em 141.284 criatura·tiques e SEM 90 em 109.675, z 2,16. Isso não vale como prova: é a mesma contagem, olhada várias vezes. A P-NUNC-1 fica NULA.

**Desvio declarado.** Em 23/12 ficou escrito: "se as duas derem nula com a dose na faixa, a recomendação é tirar o empurrão do hub". Não estou seguindo essa linha agora, uma vez só. O motivo é a régua: com 40 mortes por metade, a P-NUNC-1 só enxergava um corte de 43% nas mortes, e o celular aponta uns 28%.

| id | regra | aposta |
|---|---|---|
| P-NUNC-4 | a conta da P-NUNC-1 (mortes por fome por criatura·tique, COM menor, z ≥ 2 confirma, z ≤ −2 é contrária, no meio é nula), contada do zero a partir da primeira carga do R11, com ≥ 140 mortes em cada metade. Olhada uma vez: trava na primeira gravação que atingir o mínimo | 0,25 de confirmar |

**Quanto a regra erra** (20.000 simulações por linha, parando quando as duas metades chegam ao mínimo):

| mínimo por metade | sem efeito: confirma por engano | corte de 20% | corte de 27% | corte de 43% |
|---|---|---|---|---|
| 40 (P-NUNC-1) | 1,7% | 18% | 32% | 75% |
| **140 (P-NUNC-4)** | **2,1%** | **48%** | **78%** | **99,8%** |

No ritmo de 25/12 (58 mortes por fome em 66 minutos), são umas 5 horas de simulação.

**O que fazer com o resultado.** Nula ou contrária: o empurrão sai do hub, sem terceira contagem. Confirmada: todas as criaturas passam a receber a direção certa, e a metade placebo acaba.

**Conserto.** Ao fechar a Platônia, o módulo pedia 128 MB duas vezes para apressar a limpeza da memória. No celular isso parou a página por 3,0 a 4,7 segundos, quatro vezes numa sessão. Passa a vir desligado; `window.nuncSoproOn = true` religa, para teste, e `nunc.soprar()` pede uma vez.

## 2026-12-25: a dúvida (`fonte/duvida.js`), o que falta para prever melhor?

Escrito em 2026-12-25, 20:38 UTC, com o motor pronto e **antes** de rodar a prova. O que já tinha sido visto: mundos plantados com outras sementes, o Lorenz e um ano de clima real (Jena, 2009), que serviram para montar e ajustar o motor. Os anos de 2010 a 2016 e os preços ficaram guardados, sem abrir, para isto aqui.

**A ideia.** Prever e medir o erro já existia. Faltava perguntar onde está o que falta. Cada coisa que pode faltar vira uma dúvida, e cada dúvida muda uma coisa no jeito de prever: quantos exemplos ouvir, o tamanho do trecho, a hora do ciclo, outra medida, esquecer o passado velho, o eco do último erro, quanto confiar em si. Uma ficha é repartida entre todas. A cada previsão, cada dúvida aposta que o jeito dela erra menos. Só vira certeza quem multiplica a ficha inteira por 20.

**Por que apostar.** Testar vinte ideias na mesma série e ficar com a melhor quase sempre acha uma que só teve sorte. Na aposta, o dinheiro é um só: vinte ideias dividem a mesma ficha, e a chance de alguém chegar a 20 fichas por sorte é de no máximo 1 em 20, por mais que se olhe no meio do caminho (Shafer, 2021; Henzi e Ziegel, 2022; Choe e Ramdas, 2024).

**As três voltas.** (1) O resultado de cada aposta decide o tamanho da seguinte. (2) Cada certeza muda o que ainda falta, e as dúvidas recomeçam a partir dela; se ela deixar de pagar, é desfeita. (3) O que cada tipo de dúvida prometeu e entregou numa série vira crédito e reparte a ficha na série seguinte.

| | pergunta | critério |
|---|---|---|
| P-DUV-1 | acha o que falta? | em 40 mundos novos de cada tipo (hora do dia, medida, memória comprida), a falta plantada vira certeza em ≥ 80% |
| P-DUV-2 | se engana? | em 400 mundos de pura sorte (200 a 1 passo, 200 a 6 passos), com medidas falsas à mão, aceita uma delas ou a hora do dia em ≤ 5% |
| P-DUV-3 | cumpre o que promete? | somando as certezas (com ≥ 50 previsões depois), entrega ≥ 60% do que prometeu, nos mundos plantados e no clima |
| P-DUV-4 | ajuda no mundo real? | clima de 2010 a 2016, 21 trechos de 60 dias, a 6 horas: nas últimas 900 previsões erra pelo menos 10% menos que o jeito fixo, em média, e menos em ≥ 17 dos 21 |
| P-DUV-5 | passa do rival simples? | nos mesmos trechos, a 6 horas, erra menos que o ciclo do dia, em média |
| P-DUV-6 | e no preço? | BTC e ETH, trechos de 1.000: melhora o jeito fixo (aprende a confiar menos em si), mas não passa de 1% além de repetir o último preço |
| P-DUV-7 | a promessa "mais passado" vale? | promete × entrega ao dobrar o passado: distância média ≤ 10 pontos, no Lorenz e no clima |
| P-DUV-8 | sabe quando duvidar? | a faixa de 80% cobre entre 75 e 85% das previsões do clima, e o terço mais duvidoso erra ≥ 1,3 vez o menos duvidoso |
| P-DUV-9 | aprende de uma série para a outra? | com o crédito de 12 séries do mesmo tipo, descobre antes nos três mundos plantados, com medidas falsas em ≤ 5% |

**Se falhar:** o que falhar fica escrito aqui do mesmo jeito, e a página diz o que a dúvida não sabe fazer.

**O que já se sabe que ela não faz bem.** Quando a lei do mundo troca no meio, ela quase nunca prova que é preciso esquecer: medido antes, naquele mundo esquecer vale só de 2 a 5%, porque os exemplos parecidos já vêm da lei nova.

A prova é `node platonia/testes/prova_duvida.mjs`.

**Emenda, no mesmo dia: a P-DUV-7 falhou na primeira prova, no Lorenz.** A promessa era de 70% e o dobro do passado entregou 36% (distância média de 34 pontos; o critério era 10). No clima passou: distância de 6,0 pontos a 6 horas e de 2,5 a 1 hora. O erro era da conta: eu seguia a curva em linha reta, e onde o erro já é pequeno isso promete cair quase tudo. A conta nova usa a razão entre um tamanho de passado e o outro, e desconta quando a curva vem perdendo força. **P-DUV-7b**, escrita antes de rodar: o mesmo critério (≤ 10 pontos), em 20 trechos do Lorenz e 14 trechos de clima que ainda não foram usados (começos 2900 e 5750 de cada ano).

### Resultado da prova da dúvida (25/12/2026)

| | critério | resultado | |
|---|---|---|---|
| P-DUV-1 | acha em ≥ 80% | hora do dia 40 de 40, medida 40 de 40, memória 39 de 40 | passa |
| P-DUV-2 | se engana em ≤ 5% | 0 de 200 a 1 passo e 0 de 200 a 6 passos | passa |
| P-DUV-3 | entrega ≥ 60% do que promete | mundos plantados: 97%, 87% e 131%; clima: 97% a 6 horas e 70% a 1 hora | passa |
| P-DUV-4 | a 6 horas, ≥ 10% menos erro que o jeito fixo, em ≥ 17 de 21 | 15,5% menos, em 21 de 21 (a 1 hora: 4,1% menos, em 17 de 21) | passa |
| P-DUV-5 | a 6 horas, erra menos que o ciclo do dia, em média | 3,9% menos em média, mas em só 11 dos 21 trechos | passa por pouco |
| P-DUV-6 | no preço, melhora o jeito fixo e não passa de 1% além de repetir o último preço | 4,6 a 7,3% menos erro que o jeito fixo, e 1,2 a 1,6% **mais** erro que repetir o último preço, em 38 trechos | passa |
| P-DUV-7 | promessa do passado a ≤ 10 pontos do que entrega | clima 6,0 e 2,5; Lorenz 33,8 | **falha** no Lorenz |
| P-DUV-7b | a conta nova, em dados novos | Lorenz 9,1 (promete 37%, entrega 34%); clima 5,8 e 2,7 | passa |
| P-DUV-8 | faixa de 80% cobre 75 a 85%; o terço mais duvidoso erra ≥ 1,3 vez | cobre 80,0% (de 77,9 a 82,0); 1,66 vez | passa |
| P-DUV-9 | com crédito, descobre antes | 43, 51 e 76 previsões antes (t de 3,0 a 5,8), nenhuma medida falsa em 90 séries | passa |

**O que ela disse sobre cada mundo.** No clima, o que faltava a 6 horas era quase sempre a hora do dia (18 dos 21 trechos); nenhuma das cinco medidas de fora (pressão, umidade, secura do ar, vento, ponto de orvalho) pagou a própria ficha, e mais passado não ajuda (é outra estação do ano). No Lorenz, faltavam exemplos: o dobro do passado tira um terço do erro. No preço, a única coisa que faltava era confiar menos em si, e de 70 a 90% do que acontece não está em nada do que ela vê.

**Nos 14 trechos de clima da prova 7b**, também novos para as outras perguntas: a 6 horas, 23,7% menos erro que o jeito fixo (14 de 14) e 11,2% menos que o ciclo do dia (13 de 14).
