# Os Analistas: resultados (26/12/2026)

Critérios em [PREREGISTRO.md](PREREGISTRO.md), escritos antes de rodar. Nota de 0 a 100; 50 é cara ou coroa.

## Etapa 1: a página

7.177 balanços de 850 empresas da CVM, provas de 2016 a 2025. 40 criaturas por pergunta, em 5 casas de 8, estudando só o Brasil.

| pergunta | ingênuo | contador | profissional | **criaturas** | contra o ingênuo | contra o contador |
|---|---|---|---|---|---|---|
| **A.** O lucro sobre os ativos vai subir? | 58,9 | 62,1 | 61,7 | **62,7** | +3,7 · t 3,9 · 9 de 10 anos | **empate** (+0,5 · t 0,5) |
| **B.** Quem lucrou vai dar prejuízo? | 70,9 | 72,6 | 80,4 | **79,9** | +9,0 · t 6,3 · 10 de 10 | +7,3 · t 6,1 · 10 de 10 |

Na B, das empresas 10 % mais apontadas, 37 em 100 deram prejuízo; das 10 % menos apontadas, 1 em 100.

| critério | servidor | celular do operador |
|---|---|---|
| **AN-1** nota a até 1 ponto de 62,5 e 79,2 | sim: 62,7 e 79,9 | **sim: 62,7 e 79,9** |
| **AN-2** menos de 60 s de conta | sim: 2 s; 16 s com o processador freado 8 vezes | **sim: 26,9 s** |
| **AN-3** cair e continuar | sim: derrubada 3 vezes, números iguais; no motor, caindo a cada um dos 42 passos | **sim: fechou 1 vez, continuou, números iguais** |
| **AN-4** embaralhado perto de 50 | sim: 49,4 e 51,8 | sim: 49,4 e 51,8 |
| **AN-5** não cola | sim: 5.792 palpites conferidos depois de estragar o futuro, 0 mudaram | não precisa |
| **AN-6** é o mesmo aprendiz do Python | sim: 100 notas iguais até a 13ª casa | não precisa |

**A etapa 1 está fechada**: fotos do celular do operador, 26/12/2026, 17:18 a 17:20.

**Quem fez essa prova.** As 80 criaturas desta pasta, que nascem sem saber nada e estudam no próprio aparelho. As entidades que vivem no hub dos Pytronicos são a etapa 3, mais abaixo.

**O que a rodada corrigiu no estudo de antes**
- **Na pergunta A, estudando só o Brasil, as criaturas empatam com o contador.** A vitória sobre ele (+1,5, t 2,9) era de quem estudou também os Estados Unidos. Na B a vitória continua.
- A CVM repete linhas em alguns balanços, e 28 dos que entram tinham o ativo contado 2 ou 3 vezes. A régua de postos espiava, de leve, quais balanços teriam resposta. Corrigidos os dois, as notas do Python quase não mudaram: de 62,46 para 62,44 e de 79,20 para 79,24.
- Dos 32 sentidos, 4 são mudos no Brasil (recompra, emissão, lucros retidos, número de ações). Elas trabalham com 28.
- O arquivo de balanços tem 1 MB (442 KB comprimido), e não 165 KB: guardo as contas em reais, e não os sentidos já prontos, para a tela poder mostrar o balanço.

## Etapa 2: a prova ao vivo, lacrada

`palpites/2026-12-26.json`: 526 empresas na A, 389 na B (as que lucraram). sha256 `541a27cebdd02c64277b2025e4ce0185d62e6e377157d0f8f16ef6f539fc4b15`.
**Vale 26/12/2026.** Primeira correção em 30/04/2027, definitiva em 31/08/2027. **AN-7** passa com pelo menos 55 e 70, e a margem inteira acima de 50.

**Ensaio no passado.** Fingi estar em 26/12 de cada ano, de 2016 a 2025, lacrei e corrigi com o ano seguinte: passaria nos 10. A foi de 60,2 a 69,5; B, de 74,1 a 86,7. São os mesmos anos já abertos, então isto mostra que a régua é justa, não que vai passar.

## Etapa 2b: com os trimestres

Mesmas perguntas, feitas em 26 de dezembro de cada ano, quando nove dos doze meses já costumam estar publicados. Média das provas de 2016 a 2025. Estas notas **não se comparam** com as da etapa 1.

| pergunta | sem trimestres | **com trimestres** | ingênuo que lê trimestres | contador que lê trimestres |
|---|---|---|---|---|
| **A.** O lucro sobre os ativos vai subir? | 63,8 | **88,3** | 85,9 | 88,8 |
| **B.** Quem lucrou vai dar prejuízo? | 80,5 | **92,6** | 85,0 | 90,5 |

| critério | resultado |
|---|---|
| **TRI-1** ajuda? | **sim, nas duas**: A +24,5 (t 21,6), B +12,1 (t 8,5), 10 de 10 anos em cada |
| **TRI-2** embaralhado perto de 50 | sim: 50,0 e 48,9 |
| **TRI-3** não cola | sim: 2.945 palpites conferidos depois de estragar o futuro, 0 mudaram |
| **TRI-4** contra o contador que lê trimestres | A: **empate** (−0,4 · t −1,1 · 3 de 10 anos). B: ganham (+2,1 · t 2,9 · 9 de 10) |
| **TRI-5** a prova ao vivo | régua: 80 na A (pior ano: 83,9) e 85 na B (pior ano: 89,4) |

Na pergunta do lucro, quase todo o ganho vem da informação, e não da esperteza: até o ingênuo, com os trimestres, chega a 85,9.
Na B, das empresas 10 % mais apontadas, 64 em 100 deram prejuízo; das 10 % menos apontadas, 1 em 100.

**O segundo lacre:** `palpites/2026-12-26-trimestres.json`, as mesmas 526 empresas (518 com trimestre). sha256 `cc1d065cde8d66cb62d33cf62076976222c78cae867502cb73e1cf28830a798c`. Mesmas datas de correção. O primeiro lacre não mudou.
**Ensaio.** Lacrei como se fosse 26/12 de 2019, 2022 e 2025 e corrigi com o que saiu depois: passaria nos três, com a mesma nota da prova (diferença menor que 0,001).

## Etapa 1c: os Estados Unidos

62.400 balanços de 7.738 empresas (SEC, com as que já sumiram da bolsa), provas de 2016 a 2025. As mesmas 80 criaturas, começando do zero, lendo só empresas americanas.

| pergunta | ingênuo | contador | **criaturas** | profissional | contra o ingênuo | contra o contador | contra o profissional |
|---|---|---|---|---|---|---|---|
| **A.** O lucro sobre os ativos vai subir? | 61,7 | 64,6 | **65,3** | 68,5 | +3,5 · t 2,9 · 8 de 10 | **empate** (+0,7 · t 0,7) | **perdem** (−3,2 · t −5,1 · 0 de 10) |
| **B.** Quem lucrou vai dar prejuízo? | 56,8 | 59,6 | **79,4** | 81,7 | +22,5 · t 17,2 · 10 de 10 | +19,8 · t 21,4 · 10 de 10 | **perdem** (−2,4 · t −7,4 · 0 de 10) |

Com os trimestres publicados até 30/09 de cada ano (para a maioria, 6 dos 12 meses):

| pergunta | sem trimestres | **com trimestres** | ingênuo que lê trimestres | contador que lê trimestres |
|---|---|---|---|---|
| **A** | 65,9 | **84,2** | 79,2 | 83,8 |
| **B** | 80,0 | **90,1** | 75,6 | 83,3 |

| critério | resultado |
|---|---|
| **EUA-1** nota a até 1 ponto de 65,2 e 79,5 | sim: 65,3 e 79,4 |
| **EUA-2** contra o ingênuo | sim, nas duas |
| **EUA-3** embaralhado | sim: 49,3 e 49,8; com trimestres, 49,7 e 50,5 |
| **EUA-4** não cola | sim: 23.148 palpites conferidos depois de estragar o futuro, 0 mudaram |
| **EUA-5** celular em menos de 5 minutos, continuando depois de cair | servidor: 10 s, derrubada 3 vezes, números iguais. **No celular do operador, falta** |
| **EUA-T1** trimestres ajudam? | **sim, nas duas**: A +18,3 (t 15,0), B +10,1 (t 9,0), 10 de 10 anos |
| contra o contador que lê trimestres | A: **empate** (+0,4 · t 1,8). B: ganham (+6,9 · t 10,4 · 10 de 10) |

Na B com trimestres, das empresas 10 % mais apontadas, 66 em 100 deram prejuízo; das 10 % menos apontadas, menos de 1 em 100.
Os 32 sentidos conferem com as contas do estudo em todos os balanços (`motor_eua.mjs`: os quatro mudos no Brasil aqui falam).

**O lacre:** `eua/palpites/2026-12-26.json`, 3.446 empresas (2.170 na pergunta do prejuízo; 2.931 em bolsa grande). sha256 `16a91eb02b52c35708364ce88c6cbfdaea403ee0982446237f473f8624401cf1`. Passa com pelo menos 55 e 70 pelo balanço anual, e 75 e 85 com os trimestres. Correção em 31/05/2027 e, a que vale, 31/10/2027.
**Ensaio.** Lacrei como se fosse 30/09/2023 e corrigi com o que saiu depois: passaria nos dois, com a mesma nota da prova (diferença de 0,0006).

**Quem ficou fora do lacre.** Quem fecha o ano em setembro ou outubro, como a Apple e a Disney: o balanço de 2026 já pode ter saído, e os meus dados param em 30/09/2026. Palpite sobre o que já saiu não vale.

**E o dinheiro?** Medido na etapa 5a, logo abaixo.

## Etapa 5a: dinheiro no passado (Estados Unidos)

**Nenhuma carteira passou.** Dez compras, em 30/09 de 2016 a 2025, guardadas por um ano, com as empresas que sumiram. Preço sem dividendos; custo de 0,4 ponto por ano só das criaturas.

| carteira (10 % favoritas) | rendeu ao ano | contra um pouco de todas do mesmo grupo | macacos que perdem | vale? |
|---|---|---|---|---|
| **DIN-A** quem prevê lucro | 11,5 % | +1,6 · t 0,7 · 7 de 10 | 95,1 em 100 | **não** (pedia t 2,9) |
| **DIN-B** quem prevê prejuízo | 9,4 % | −0,2 · t 0,0 · 6 de 10 | 61,7 em 100 | **não** |
| **DIN-AB** as duas filas | 7,6 % | −1,8 · t −0,6 · 6 de 10 | 7,1 em 100 | **não** |
| um pouco de todas · das que lucravam · SPY | 9,7 % · 9,1 % · 13,4 % | | | |

- **Também não protegem**: a pior compra da DIN-B foi −21,5 %, contra −16,3 % do grupo.
- **As 10 % mais apontadas para prejuízo renderam 2,6 pontos a MAIS que o grupo** (t 0,6): saber quem vai mal não serviu para fugir de queda na bolsa. O preço já sabia.
- **Tentativas de derrubar** a DIN-A: quem some perde 30 %, +1,4; três meses depois, +3,9 (t 1,0); só US$ 5 e 100 fundos, +0,2; com dividendos, +1,3; sem cotação que salta e volta, +1,5. Nenhuma chega perto de t 2,9.
- **Preço:** 13F da SEC (`precos_eua.py`). Contra o Yahoo, 96,4 % dos rendimentos de 12 meses a até 5 pontos (1.042 rendimentos, 132 empresas com balanço). Na primeira amostra, que incluía fundos e outros papéis que não são empresa, deu 94,9 %.
- **Corrigido depois de ver:** o SPY do 13F tinha uma cotação quebrada (30/09/2021) e passou a vir do Yahoo.
- **Limite:** dez compras só enxergam vantagens de uns 4 pontos por ano para cima. Não provou não é o mesmo que não existe.

## Etapa 4a: REITs

O estudo dizia que a base americana não identifica REIT. **Errado:** são 312, uns 210 balanços por ano.

| pergunta, só nos REITs, com trimestres | criaturas | contador | ingênuo | regra da renda |
|---|---|---|---|---|
| O lucro vai subir? | 85,4 | 85,7 (**empate**) | 82,0 (ganham, t 5,3, 10 de 10) | |
| Vai dar prejuízo? | 88,7 | 85,3 (ganham, t 3,2, 7 de 10) | 84,2 (+4,5, **t 1,7, 5 de 10: não passa**) | |
| **Vai pagar 10 % menos dividendos?** | **82,1** | 65,9 (t 6,3) | 69,3 (t 6,0) | 58,0 (t 9,4) · **10 de 10 contra todos** |

- **REIT-1:** passa no lucro, **não passa** no prejuízo. **REIT-2:** passa. **REIT-3:** embaralhado, 49,8.
- Do quinto mais apontado, 51 em 100 cortaram; do menos apontado, 3.
- **Tentativas de derrubar:** outras sete regras (dividendo sobre lucro, sobre caixa, queda anterior, tamanho…) ficam em 66 no máximo; só cortes de 25 % ou mais, 82,2; sem quem tinha pago dividendo extra, 81,9; estragar o futuro não mudou nenhum de 3.204 palpites.
- Vale para todas as empresas que pagam dividendos: 80,2 contra 64,9 do contador.
- **Posta à prova de novo na etapa 5b, por ação:** a resposta acima usa o total de dividendos do balanço, que em algumas empresas traz só o das ações preferenciais. Com o dividendo por ação ordinária, a nota é **80,2** (pior ano 70,0), contra 69,7 do ingênuo (t 2,7 · 8 de 10), 66,3 do contador, 60,8 da regra da renda (10 de 10 contra os dois) e 66,7 de "dividendo alto para o preço" (t 2,4 · 7 de 10). As duas respostas concordam em 91 de 100 casos. **A conclusão se mantém.**
- **O que falta:** ganho com venda de imóveis e vacância não estão nesses dados.

**O lacre da renda:** `eua/palpites-renda/2026-12-26.json`, 1.545 empresas, 149 REITs. sha256 `be3c45d78f3ae98b98ec6c96a3a9e5beef78dc396908f26b2ecd8b9e076e7c4a`. Passa com 70 nos REITs e 75 em todas. Mesmas datas do lacre americano. Ensaio com 2019 e 2023: passaria nos dois.

## Etapa 5b: fugir do corte de dividendo vale dinheiro?

**Não provou.** Dez compras em 30/09, de 2016 a 2025, de 132 a 152 REITs cada, com os que sumiram, contando preço **e** dividendos.

| carteira | rendeu ao ano | contra um pouco de todos | pior compra | vale? |
|---|---|---|---|---|
| **FUGIR** do quinto mais apontado | 5,1 % | +0,2 · t 0,2 · 6 de 10 | −20,9 % | **não** (pedia t 2,7) |
| **FIRMES**, só o quinto menos apontado | 4,6 % | −0,8 · t −0,4 · 4 de 10 | −19,8 % | **não** |
| um pouco de todos | 4,5 % | | −22,8 % | |
| só o quinto mais apontado | 1,7 % | −1,3 · t −0,4 · 4 de 10 | −30,5 % | |

- **Explicação provável, não provada:** o preço já sabia de boa parte. Nos 12 meses antes da compra, os mais apontados já tinham ido pior que o conjunto em 7 de 10 anos. Na compra de 2020, os mais apontados tinham caído 50 % nos 12 meses anteriores (o conjunto, 31 %) e subiram 76 % no ano seguinte (o conjunto, 51 %).
- **Macacos:** FUGIR ganha de 79,5 em 100; precisava de 95. Nenhuma das três regras simples vale também.
- **Tentativas de derrubar:** quem some perde 30 %, +0,5; três meses depois, +0,4; US$ 5 e 100 fundos, +0,4; sem dividendos, +0,2; dividendo da SEC para todos, +0,1; sem 2019, 0,0; embaralhado, −0,1; todas as empresas que pagam dividendo, −0,7. Nenhuma chega a t 1.
- **Protege o dinheiro?** Passa na letra da régua, por pouco: pior compra −20,9 % contra −22,8 %, e maior queda −32,3 % contra −34,5 %.
- **Protege a renda?** Passa na letra da régua, **por um fio**: a renda por ação da FUGIR caiu em média 1 % em 12 meses, contra 5 % de todos (+3,6 · t 2,2 · 8 de 10). **Mas não é mérito delas:** fugir do dividendo alto demais para o preço protegeu o dobro (+8,3 · 10 de 10; em parte é conta, porque dividendo extra não se repete), e o ingênuo e o contador empatam com elas. E fica abaixo de t 2 em quatro das seis tentativas de derrubar. Em dinheiro recebido dá quase no mesmo: 5,6 por ano em cada 100 investidos, contra 5,7.
- **Fontes:** preço dos REITs a até 5 pontos do Yahoo em 96,9 % de 1.346 casos. Dividendo do Yahoo para os vivos; para os que sumiram, da SEC, que só acerta a até 1 ponto em 84 de 100. Em 79 de 1.398 casos faltou algum trimestre, e entrou o rendimento do meio da fila.
- **Limite:** dez compras só mostram diferença grande.

**O que fica:** elas apontam **quem vai cortar** melhor que uma leitura simples do preço, o dividendo alto demais (80 contra 67), e isso não se transformou em ganho. Serve para não ser pego de surpresa, e não para lucrar.

## Etapa 4b: FIIs

**Não passou.** As criaturas ganham do contador e empatam com a regra mais simples.

Pergunta: nos quatro trimestres seguintes, o fundo vai pagar **por cota** pelo menos 10 % menos? 24 datas, de 2020 a 2025, de 95 a 276 fundos com resposta em cada uma.

| quem | nota | criaturas contra ele |
|---|---|---|
| **criaturas** | **69,6** | |
| ingênuo: quem já está pagando menos no último trimestre | 69,0 | +0,6 · t 0,4 · 3 de 6 · **empate** |
| contador, com seis números | 66,4 | +3,2 · t 2,4 · 5 de 6 · ganham |
| regra da renda: quem distribui mais do que gera | 54,8 | +14,8 · t 6,2 · 6 de 6 · ganham |

- **FII-1 não passa** (pedia t ≥ 2 e 5 de 6 anos contra os três). **FII-2 passa:** embaralhado, 51,2.
- Do quinto mais apontado por elas, 59 em 100 cortaram; do menos apontado, 14. A regra simples separa quase igual: 60 no quinto mais apontado, 23 na média dos outros.
- **Onde elas perdem:** fundos de R$ 100 milhões e 1.000 cotistas, 63,6 contra 69,8 do ingênuo (t −1,5); só respostas confirmadas por dois campos, 67,4 contra 71,1 (t −1,1). Nenhuma das duas diferenças é firme.
- **Onde elas ficam na frente do ingênuo, sem passar:** corte de 25 % ou mais, 76,1 contra 70,5 (t 1,9 · 5 de 6); tijolo, 72,7 contra 69,3 (t 1,7 · 4 de 6).
- **Uma pista:** perguntando só pelo **meio ano** seguinte, 71,0 contra 67,5 do ingênuo (t 2,8), 65,6 do contador e 56,0 da regra, em 6 de 6 anos contra os três. Foi a única de 13 rodadas a passar nos três. Com tanta tentativa, uma pode passar por sorte. Só uma prova ao vivo decide.
- **Outras rodadas:** quem sumiu conta como corte, +2,9 sobre o ingênuo; como não corte, +0,1; sem 2020, +1,0; só junho, +1,7; papel, +1,2; outras sementes, +0,3 e 0,0. Apagar o futuro não mudou nenhum de 596 palpites.
- **Cada sentido sozinho:** nenhum dos 50 passa dos 69,0 do ingênuo, que é um deles. Área vazia sozinha, 61,7.
- **Fonte:** as respostas batem com o Yahoo em 89,7 de 100 (92,6 longe do limite), só em fundos vivos e desde o fim de 2022.
- **O que não medi:** dinheiro. O histórico de preços da B3 bloqueou parte dos downloads.

**O que fica:** como a régua mandava, não lacrei nem mostro palpites de FII. Para o rendimento do ano seguinte, comparar os últimos três meses com a média de 12 vale tanto quanto as criaturas.

**O lacre do meio ano (P-FII-1):** `fii/palpites/2026-12-27.json`, 330 fundos, outubro de 2026 a março de 2027. sha256 `99b4283ce551dee0e8cf60d431bc274d4067f08951e2609f8a82e6ed9c1f15bf`. Corrige em 31/05/2027; passa nesta data com nota 65, na frente dos três rivais e 3 pontos acima do ingênuo. Uma data não prova: são precisas duas. Para corrigir: `python3 coletor_fii.py --cache PASTA_NOVA`, depois `node corrigir.mjs`.

## Etapa 3: as entidades do hub (L.U.P.A.)

27/12/2026. Bancada com o arquivo real do hub: 16 mundos de criaturas recém-nascidas, 960 exames (`hub/resultado.json`). **Não é a população do operador**: a dela sai no painel do aparelho (P-LUPA-1).

| pergunta | balanço certo | balanço trocado | diferença | **dado** | ingênuo | contador | criaturas da página |
|---|---|---|---|---|---|---|---|
| **A.** O lucro sobre os ativos vai subir? | **59,1** | 49,7 | +9,4 · t 10,9 · 10 de 10 anos | 60,7 | 58,9 | 62,1 | 62,7 |
| **B.** Quem lucrou vai dar prejuízo? | **73,5** | 50,5 | +23,0 · t 23,0 · 10 de 10 | 76,6 | 70,9 | 72,3 | 79,9 |

| critério | resultado |
|---|---|
| **LUPA-1** a régua do estudo | **PASSA nas duas perguntas** |
| **LUPA-2** o fiscal | **PASSA**: 49,7 e 50,5 |
| **LUPA-3** não mexe na vida | **PASSA**: em 9 de 10 sementes a bancada se repete sozinha, e nas 9 a história é a mesma com e sem a L.U.P.A., de 416 a 465 mil sorteios |
| **LUPA-4** não pesa | **PASSA**: mediana de 3,7 ms por fatia, a maior 12,7 ms |

**O que isso quer dizer**
- **As entidades do hub conseguem ler balanço.** As frases que elas escrevem acertam em empresas que nunca viram, e só quando o balanço é o certo.
- **A mente delas não é o que acerta.** O dado, que sorteia frases do tipo "A é maior que B" no lugar da criatura, acerta mais: 1,6 a mais na A (t 5,0) e 3,1 a mais na B (t 5,3). Quem faz o trabalho é a L.U.P.A., ao guardar as frases que funcionam. A gramática delas gasta tentativas com frases compridas.
- **Uma criatura sozinha não prova que ganha do ingênuo**: +0,2 na A (t 0,2) e +2,6 na B (t 1,7). Contra o contador, −3,0 na A (t −4,2) e +0,9 na B (t 0,7). *Corrigido em 27/12:* eu tinha escrito contador 72,3 e +1,2, por medir a B com a régua da A. O certo é 72,6, igual ao da página.
- **Juntas elas melhoram**: o voto das 16 dá 61,5 na A e 78,1 na B. O bando do dado dá 61,8 e 77,9, ou seja, empate. As criaturas da página seguem na frente.
- As palavras que mais aparecem nos cadernos: na A, lucro sobre os ativos, margem de lucro, lucro que não virou dinheiro; na B, dividendos, lucro sobre os ativos, imposto sobre o lucro.

Das minhas apostas, acertei as três: passa nas duas, perde do dado, o bando não chega às da página.

**O que o ensaio consertou antes da prova:** três jeitos de a L.U.P.A. encostar no hub (o cache de frases, o filtro de lixo com os contadores, e o contexto do quadro). E o relógio de mentira da bancada, que andava a cada leitura e fazia duas vidas iguais parecerem diferentes.

## Etapa 5c: dinheiro no Brasil, ações

**Nenhuma carteira passou.** Nove compras, no fim de dezembro de 2016 a 2024, guardadas por 12 meses, com 91 a 172 empresas por vez na fila do prejuízo. Preço mais dividendos, menos o custo.

| carteira | rendeu ao ano | contra um pouco de todas do mesmo grupo | macacos que perdem | vale? |
|---|---|---|---|---|
| **DIN-A** 10 % de quem prevê lucro | 13,6 % | +0,2 · t 0,0 · 5 de 9 | 58,8 em 100 | **não** (pedia t 3,2) |
| **DIN-B** 10 % de quem prevê prejuízo | 7,6 % | −6,9 · t −1,5 · 2 de 9 | 5,5 em 100 | **não** |
| **DIN-AB** as duas filas | 12,6 % | −2,7 · t −0,7 · 4 de 9 | 30,8 em 100 | **não** |
| **FUGIR** todas, menos o quinto mais apontado | 16,1 % | +1,0 · t 1,0 · 7 de 9 | 95,5 em 100 | **não** |
| um pouco de todas · CDI · Ibovespa | 15,0 % · 8,8 % · 11,6 % | | | |

- **FUGIR foi a melhor, e não provou.** Fugir pelo ingênuo dá o mesmo +1,0; pelo contador, +0,6. O mérito não é das criaturas.
- **Protegeu um pouco**, pela régua escrita antes: pior compra −10,5 %, contra −12,7 % do grupo; maior queda −33,2 %, contra −35,7 %. São nove compras, e a diferença é pequena.
- **As 10 % mais apontadas para prejuízo renderam 7,7 a menos** (t −1,3, 3 de 9). Nos Estados Unidos foi o contrário, 2,6 a mais. Nenhum dos dois está provado.
- **As mais seguras foram a pior escolha** (DIN-B). Empresa com cara de segura costuma já estar cara.
- **Tentativas de derrubar a FUGIR:** quem some perde 30 %, +1,2; sem dividendos, +0,6; só quem está vivo, +1,1; sem 2020, +1,2; três meses depois, **−0,3**; só papéis maiores, **−0,4**. Embaralhada: −0,3.
- **Dividendos:** em 668 de 2.603 vezes (as duas filas somadas) a empresa não está no Yahoo e recebeu o rendimento do meio da fila do ano.

## Etapa 5d: dinheiro no Brasil, FIIs

**Nenhuma passou.** 24 datas, seis anos, 56 a 174 fundos por vez.

| carteira | rendeu ao ano | contra um pouco de todos | macacos que perdem | vale? |
|---|---|---|---|---|
| **FUGIR** todos, menos o quinto mais apontado para corte | 3,9 % | +0,3 · t 0,8 · 4 de 6 | 99,0 em 100 | **não** (pedia t 3,2) |
| **FIRMES** o quinto menos apontado | 3,9 % | +0,4 · t 0,7 · 4 de 6 | 82,3 em 100 | **não** |
| um pouco de todos · CDI | 3,6 % · 10,5 % | | | |

- **O ingênuo foi melhor**: +0,7 fugindo e +1,5 nos firmes. Também não provou (t 2,3 e 1,7).
- **Não protegem**: a pior compra da FUGIR foi −10,6 %, contra −8,7 % do grupo.
- **Um pouco de cada FII perdeu do CDI**, na média dos seis anos. É descrição do período, não previsão.
- Os mais apontados para corte renderam 1,8 a menos (t −1,0).
- **Tentativas de derrubar:** de +0,1 a +0,9, nenhuma perto de t 3,2; a maior foi sem 2020, FUGIR +0,7 com t 2,3. Embaralhada: −0,2 e +1,0.
- **"Quem some"**, aqui, é o FII que nenhum fundo tem mais: 241 de 3.032. Nem todos saíram da bolsa.

**Errei e corrigi depois de ver o resultado.** Na primeira conta, os FIIs rendiam 8,9 % ao ano. Uma linha estava certinha demais (t −15), e fui olhar: eu dividia o rendimento, guardado na unidade da cota mais antiga, pelo preço de hoje. O HGLG11, que desdobrou 1 para 10, parecia pagar dez vezes mais. Com a unidade certa, o rendimento do meio da fila é 11,3 % aqui e no Yahoo, e 93,2 em 100 ficam a até 5 pontos (1.340). O veredito é o mesmo nas duas contas: não. A prova da etapa 4b e o lacre dos FIIs não mudam, porque comparam cada fundo com ele mesmo.

**Escolhas minhas que não estavam na régua:** rendimento de 12 meses limitado a 40 % do preço, contra número errado; e a correção acima.
**Minha aposta** acertou: nenhuma das seis vale, e a de maior chance era a FUGIR nas ações.

## Limites

- O primeiro lacre usa só o balanço anual. O segundo usa também os trimestres publicados até 26/12.
- Empresas do mesmo grupo andam juntas; a margem de verdade é maior que a calculada.
- A CVM guarda só a última versão de cada balanço.
- Metade das 526 não tem ação em bolsa, só dívida. A página filtra.
- Acertar balanço não é ganhar na bolsa. O preço só entra nas etapas 5a a 5d, com dinheiro de papel.

## Arquivos

- `index.html` e `eua/index.html`: as páginas. Geradas por `construir.mjs`; não edite, edite `molde.html`.
- `coletor.py`: baixa da CVM e gera `dados/`. Balanço novo: `python3 coletor.py --de-novo`, depois `node selar.mjs` e `node construir.mjs`.
- `motor.mjs`: A.C.E.R.V.O., P.E.R.I.T.O., A.N.A.L.I.S.T.A. e P.R.O.V.A. **Mexer nele muda a impressão digital que está no lacre**; a versão lacrada fica no git.
- `trimestres.py`: baixa os ITR da CVM (uns 450 MB) e gera `dados/trimestres.json`. Rode depois do `coletor.py`.
- `motor_tri.mjs`: os 16 sentidos novos e a prova de 26 de dezembro. **Também está citado no segundo lacre.**
- **Estados Unidos:** `coletor_eua.py` (pede `pyarrow` e `pandas`; baixa uns 150 MB e gera `eua/dados/`), `motor_eua.mjs` e `motor_tri_eua.mjs` (usam os dois motores lacrados sem mudá-los), `provar_eua.mjs` (quatro partes, ao mesmo tempo), `referencia_eua.py` (o profissional), `lacre_eua.mjs` e `selar_eua.mjs` (lacram), `testar_eua.mjs`. A página é `eua/index.html`; os balanços ficam em `eua/balancos.js` e só são baixados quando elas vão estudar. Os dois arquivos grandes de `eua/dados/` não vão para o repositório: o coletor os refaz iguais, e o sha256 deles está no lacre. Para a `referencia_eua.py`, grave antes os sentidos: `{"X": acervo(D).X}`, com `null` no lugar de `NaN`.
- **Dinheiro e REITs:** `precos_eua.py --confere` (baixa uns 110 MB e gera `eua/dados/precos.json`, que não vai para o repositório), `bolsa_eua.mjs` (`palpita`, `dinheiro`, `reits`, `lacra`) e `lacre_renda.mjs`. **Etapa 5b:** `dividendos_eua.py --confere` e `renda_eua.mjs` (`fontes`, `confere`, `prova`).
- **FIIs:** `coletor_fii.py` (pede `pandas`; baixa uns 25 MB da CVM e do Banco Central e gera `fii/dados/`, que não vai para o repositório), `motor_fii.mjs` (S.Í.N.D.I.C.O.: os 50 sentidos e a prova) e `fii.mjs` (`confere`, `ensaio`, `prova`, `derruba`). `lacre_fii.mjs` lacra e corrige o meio ano; **ele, o `motor.mjs`, o `motor_tri.mjs` e o `motor_fii.mjs` estão citados nesse lacre**.
- **Dinheiro no Brasil:** `precos_br.py` (`colhe ANOS` baixa da CVM as carteiras dos fundos; `monta` gera `dados/precos_br.json`, que não vai para o repositório) e `dinheiro_br.mjs` (`palpita`, `acoes`, `fiis`). Os resultados ficam em `dados/dinheiro_acoes.json` e `dados/dinheiro_fiis.json`.
- **Hub:** a pasta `hub/` tem a L.U.P.A.; leia `hub/LEIA.md`.
- `selar.mjs` e `selar_tri.mjs` lacram; `corrigir.mjs` corrige os quatro lacres (para o americano, rode antes `python3 coletor_eua.py --de-novo`).
- `referencia.py`, `testar.mjs`, `testar_pagina.cjs`: a referência em Python e os testes (`node testar.mjs referencia.json ensaio`). `testar_tri.mjs`: os dos trimestres.

Isto é pesquisa, não recomendação de investimento.
