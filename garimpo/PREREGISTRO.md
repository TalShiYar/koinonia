# Garimpo: critérios escritos antes de rodar (2026-12-25)

Pergunta: uma regra fixa acha ativos melhores que "comprar um pouco de tudo"?

**Universos.** (A) ações brasileiras, as 100 mais negociadas em cada data; (B) REITs americanos; (C) o balanço (ver abaixo).
**Regras (A e B).** A cada 3 meses, a quinta parte mais bem colocada, em partes iguais. Só se usa o que era conhecido na data. Exige 36 meses de história.
- BARATO: maior dividendo de 12 meses sobre o preço.
- CAIDO: maior queda em 36 meses.
- SUBINDO: maior alta de 12 meses, sem contar o último.
- CHATO: menor balanço mensal em 36 meses.
- MISTURA: média das posições em BARATO, SUBINDO e CHATO.
- PENEIRA (contraintuitiva): não escolhe nada; joga fora os 30% que mais balançam e fica com todo o resto.

**Rival.** Todos os ativos do universo em partes iguais, mesmas datas. Custo por real trocado: 0,30% no Brasil, 0,10% nos REITs, nos dois lados.
**Macacos.** 1.000 carteiras sorteadas do mesmo tamanho, sem pagar custo (isso os favorece).

**G-1.** Uma regra VALE se: vantagem anual sobre o rival > 0 com t >= 2,9 (12 provas ao todo), positiva nas duas metades do período, e acima de 95% dos macacos.
PROMISSORA: t >= 2 e positiva nas duas metades. O resto: NÃO VALE.
**G-2.** Mesmo sem render mais, uma regra PROTEGE se tiver retorno dividido por balanço maior que o rival E queda máxima menor, nas duas metades.

**Defeito conhecido.** Onde faltam as empresas que morreram, CAIDO sai inflado (só se vê quem voltou) e o que mais balança também; logo CHATO e PENEIRA saem prejudicados. Um "VALE" de CAIDO sem os mortos não conta.

**C. Balanço.** Não prevê direção. Fração investida = min(1, alvo / balanço dos últimos 21 dias), alvo = mediana do balanço até a data; o resto fica parado, sem render. Rival: fração fixa igual à média da outra. Custo 0,10%.
**G-3.** VALE se o retorno dividido por balanço for maior em pelo menos 2/3 dos ativos e a diferença somada tiver t >= 2.
**G-4 (Shannon).** Metade no ativo, metade parada, reequilibrando todo mês, contra a mesma metade sem nunca mexer. Só descritivo: conta em quantos ativos ganha.

Detalhes de C fixados antes de rodar: 12 ativos diários (BTC, ETH, SOL, BOVA11, PETR4, VALE3, SPY, VNQ, ouro GLD, petróleo USO, gás UNG, emergentes EEM); começa após 252 dias; a diferença é mensal, com as duas séries postas no mesmo balanço, tirada a média entre os ativos vivos no mês.

**Mudança antes de rodar o Brasil (25/12/2026).** A B3 bloqueou o robô depois de 6 anos de arquivos (2000, 2002, 2012, 2020, 2022, 2024). Logo o Brasil roda com preços do Yahoo, sobre as ações que estavam entre as 150 mais negociadas em algum desses anos (lista da B3, que inclui as que morreram), e conto quantas o Yahoo não tem mais. Sem os mortos, nenhum VALE do Brasil conta como VALE, só como PROMISSORA.

**D. EUA com os mortos.** Biblioteca de Kenneth French (todas as ações listadas, inclusive as que saíram). Quinta parte (ou dois décimos) de cada regra contra o mercado inteiro, sem custo: BARATO = dividendo/preço e valor contábil/preço; CAIDO = pior retorno de 60 a 13 meses; SUBINDO = 12 a 2 meses; CHATO = menor variância em 60 dias; LOTERIA = maior variância (o que a PENEIRA joga fora). Pesos por tamanho. Mesma régua da G-1 (t >= 2,9 e as duas metades), e olho à parte de 2000 para cá. "Rende igual com menos balanço" se vê pela razão retorno/balanço acima da renda fixa.

**G-5. Carteiras de mentira (congeladas em 25/12/2026, `carteiras/2026-12-25.json`).** Refeitas a cada 3 meses pela mesma regra, contra TUDO. Se a MISTURA tiver mesmo a vantagem do teste (t 1,7 em 17,8 anos), seriam precisos uns 25 anos para t = 2: meses de carteira de mentira NÃO provam que ela ganha. Servem para achar erro de conta, custo esquecido e dado impossível de obter na hora. Espera-se que CAIDO perca de TUDO no Brasil.
