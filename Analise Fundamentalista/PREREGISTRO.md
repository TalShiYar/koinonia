# Os Analistas: critérios escritos antes de rodar (26/12/2026, 18:33 UTC)

**Pergunta do operador:** as criaturas podem aprender análise fundamentalista?

**De onde parto.** Um estudo do mesmo dia, em Python, mediu aprendizes do tipo dos Gerentes lendo balanços da CVM. Notas de 0 a 100, em que 50 é cara ou coroa (AUC). Estudando só o Brasil, nas provas de 2016 a 2025: **62,5** na pergunta A e **79,2** na B. Refiz as duas contas antes de escrever isto e deram iguais.
As provas de 2016 a 2025 **já foram abertas** nesse estudo. A etapa 1 não é prova nova: é conferir se o motor novo, em JavaScript, faz no celular o que o Python fez no servidor.

**As perguntas.** A: o lucro sobre os ativos do próximo balanço vai ser maior que o deste? B: a empresa que lucrou vai dar prejuízo no próximo?
**Quem entra.** Empresas da CVM, sem bancos, seguradoras, previdência, securitizadoras, bolsas, arrendamento, intermediação, factoring e crédito; receita acima de zero; ativo de pelo menos 20 milhões de reais; consolidado quando existe; entrega até 200 dias depois do fim do ano.
**Aprendiz.** Congelado do estudo: genes (o que olha, ritmo, se dobra o olhar), cada balanço lido 8 vezes, correção dos pesos pelo erro. Sem troca de genes: a evolução quase não ajudou (+0,1 e +0,7). 5 casas de 8 por pergunta. Nota do ano = média das notas das 5 casas; cada casa responde pela média dos seus 8.
**Rivais.** INGÊNUO: na A, quem está acima da própria média cai; na B, quem lucra pouco dá prejuízo. CONTADOR: regressão logística com três números do lucro.
**Regra de ferro.** Uma resposta só entra na lição se já tinha sido publicada antes de o ano da prova começar.

## Etapa 1: a página

- **AN-1 (a nota).** No celular, A a até 1 ponto de 62,5 e B a até 1 ponto de 79,2.
- **AN-2 (o tempo).** A prova inteira, com o teste do embaralhado, em menos de 60 segundos de conta no celular.
- **AN-3 (a queda).** Página derrubada no meio e reaberta: continua de onde estava e termina com os mesmos números de quem não caiu.
- **AN-4 (o embaralhado).** Com as respostas trocadas ao acaso dentro do ano, a nota fica em 50 com folga de 3 erros-padrão: A entre 47 e 53, B entre 44,5 e 55,5.
- **AN-5 (não cola).** Estragar todos os balanços entregues depois de um ano não muda nenhum palpite até aquele ano.
- **AN-6 (é o mesmo aprendiz).** Com os genes sorteados pelo Python, o motor novo dá as mesmas notas do Python, com diferença menor que 0,01 ponto.

AN-1 e AN-2 só o celular do operador fecha. Aqui eu meço no servidor, com o processador freado, e digo que é só indício.

**Defeito achado antes de rodar.** Em 67 balanços, a CVM traz a mesma linha repetida, e o programa do estudo somava as cópias. O Coletor passa a ficar com a última cópia. A régua continua 62,5 e 79,2, mude o que mudar.

## Etapa 2: a prova ao vivo

As 40 criaturas de cada pergunta (5 casas de 8) estudam todas as respostas publicadas até hoje e palpitam sobre o **próximo** balanço de cada empresa, a partir do último entregue em 2026. O palpite é a média das 40. O arquivo é lacrado com sha256 e vai para o GitHub, que guarda a data do envio.

- **AN-7 PASSA** se a nota for pelo menos 55 na A **e** 70 na B, com a margem de 95 % inteira acima de 50 nas duas. **CAI** se alguma der 50 ou menos. No meio: INDEFINIDA.
- **Margem:** 2.000 sorteios de empresas com reposição, semente fixa.
- **Gabarito:** o próximo balanço anual na CVM (330 a 400 dias depois do último), com as mesmas regras de entrada. O lucro sobre ativos de hoje é o que está escrito no arquivo lacrado, mesmo que a empresa o reescreva depois.
- **Quando:** primeira correção em 30/04/2027; a definitiva em 31/08/2027, com os atrasados. Vale a definitiva.
- **Quem sumir** (sem balanço novo, ou fora das regras) sai da nota e é contado em voz alta.
- **Sem régua, só digo:** nota do ingênuo e do contador, lacrados junto; quantos dos 10 % mais apontados deram prejuízo. Um ano só não decide quem é melhor entre rivais próximos.
- O programa que corrige (`corrigir.mjs`) fica pronto e testado hoje, sobre anos passados.

**Limites sabidos.** A CVM guarda só a última versão de cada balanço. Empresas do mesmo grupo não são independentes, então a margem de verdade é um pouco maior que a calculada. Os palpites usam só o balanço anual: três trimestres de 2026 já são públicos e elas não os leram.

Prever o balanço não é ganhar na bolsa: o preço costuma já saber. Isto é pesquisa, não recomendação de investimento.

## Emendas (18:34 UTC, antes de rodar o motor novo)

- **Espiada no futuro, minúscula, no programa do estudo.** A régua que diz "esta margem é maior que 92 de cada 100" era feita só com balanços que mais tarde tiveram resposta. Quem ainda não sabe o futuro não sabe quais são. A régua passa a usar todos os balanços já entregues. É preciso para a AN-5 valer.
- As linhas repetidas estragavam 28 dos 7.177 balanços que entram (ativo contado 2 ou 3 vezes), não 67; os outros caem fora pelas regras de entrada.
- Quatro dos 32 sentidos do estudo são **mudos no Brasil** (recompra, emissão de ações, lucros retidos e número de ações): a CVM não tem código fixo para eles. Ficam no motor, para ele ser o mesmo que foi medido, e a tela não os usa como explicação.
- `referencia.py` é o programa do estudo com essas duas correções. A AN-6 compara o motor novo com ele.

## Etapa 2b: os três trimestres (26/12/2026, 19:10 UTC, antes de calcular qualquer nota com trimestre)

**Pedido do operador:** elas podem ler também os três trimestres de 2026. Combinado: medir antes e, só se ajudar, lacrar um **segundo** conjunto. O primeiro lacre não muda, e o `motor.mjs`, que está citado nele, também não.

**O que muda na pergunta.** São as mesmas perguntas A e B, sobre as mesmas empresas, mas feitas em **26 de dezembro**, quando nove dos doze meses já costumam estar publicados. É muito mais fácil: parte da resposta já aconteceu. A nota com trimestres não se compara com 62,5 e 79,2, e a régua do primeiro lacre não serve para o segundo.

**Dados.** ITR da CVM, 2011 a 2026. De cada empresa entra o último trimestre entregue até 26/12 do ano em que saiu o balanço anual de partida. Trimestre reescrito depois dessa data não entra; vale o anterior a ele. As contas do ano passado vêm do mesmo documento. Quem não entregou trimestre fica na prova, com esses sentidos em branco.

**16 sentidos novos**, somados aos 32: lucro de 12 meses sobre os ativos; esse lucro menos o do último balanço; lucro do último trimestre; esse trimestre contra o mesmo do ano anterior; e, no ano até aqui contra a mesma parte do ano anterior, a mudança da margem, das vendas, da margem da operação, das despesas financeiras e do dinheiro da operação; lucro do ano que não virou dinheiro; e, desde o último balanço, a mudança da parte dos donos, do fôlego de curto prazo, do caixa, dos ativos, do que tem a receber e do estoque.

**Quem compete.** Provas de 2016 a 2025, cada uma feita em 26/12 daquele ano, só com o que já tinha saído. COM: criaturas com 48 sentidos. SEM: as mesmas criaturas (mesmos genes nos 32 sentidos, mesmo ritmo), mesmas lições, mesma data, sem trimestre. INGÊNUO DOS TRIMESTRES: na A, o lucro de 12 meses menos o do último balanço; na B, quem lucrou menos em 12 meses. CONTADOR DOS TRIMESTRES: regressão logística com os três números de antes e mais três (lucro de 12 meses, a mudança dele, lucro do último trimestre).

- **TRI-1 (ajuda?).** Em cada pergunta, COM menos SEM: diferença positiva, t ≥ 2 e pelo menos 7 dos 10 anos. Só a pergunta que passar é lacrada. Se nenhuma passar, não há segundo lacre.
- **TRI-2 (o embaralhado).** Com as respostas trocadas, A entre 47 e 53 e B entre 44,5 e 55,5.
- **TRI-3 (não cola).** Estragar todo balanço e todo trimestre entregue depois de 26/12 de um ano não muda nenhum palpite daquele ano.
- **TRI-4 (sem régua, só digo).** Contra o ingênuo e o contador que também leram os trimestres. Se elas empatarem ou perderem, está escrito aqui que eu vou dizer.
- **TRI-5 (a prova ao vivo).** Régua do segundo lacre: em cada pergunta, a pior nota dos dez anos, arredondada para baixo até um múltiplo de 5, com a margem de 95 % inteira acima de 50. Mesmas datas do primeiro: 30/04/2027 e, valendo, 31/08/2027. As notas dos dois lacres nas mesmas empresas saem lado a lado.

As respostas de 2016 a 2025 já foram abertas antes. O que nunca foi olhado é a ligação delas com os trimestres.

## Etapa 1c: os Estados Unidos (26/12/2026, 20:29 UTC, antes de calcular qualquer nota com este motor)

**Pedido do operador:** que elas analisem também as empresas americanas. Ele discorda da minha decisão de deixar os Estados Unidos de fora, e tem razão num ponto: o "+0,2 ponto por ano desde 2012" mediu **oito regras fixas de balanço**, não as escolhas das criaturas. Eu nunca medi se elas ganham dinheiro lá. Esta etapa também não mede: ela põe as criaturas para ler os balanços americanos. Preço é a etapa 5.

**O que já se sabia.** O estudo da manhã deu, com 45.712 balanços e provas de 2016 a 2025: criaturas **65,2** na A e **79,5** na B; ingênuo 61,8 e 56,8; contador 64,6 e 59,6; profissional 68,6 e 81,7. Os anos já foram abertos. Conferir o motor novo não é prova nova; a prova nova é a lacrada.

**Dados.** Relatórios anuais (10-K) e trimestrais (10-Q) enviados à SEC, na cópia pública da ZipLime (Apache-2.0; os dados da SEC são de domínio público), versão fixada no programa. Vale o número da **primeira** publicação. A cópia vai até **30/09/2026**.
**Quem entra.** As mesmas regras do estudo: ativo de pelo menos 10 milhões de dólares, receita acima de zero, entrega até 200 dias depois do fim do ano. **Bancos entram**, ao contrário do Brasil, porque no estudo entraram.
**Quem aprende.** As mesmas 80 criaturas, com os mesmos genes, começando do zero e lendo só empresas americanas. O `motor.mjs` não muda. Os quatro sentidos mudos no Brasil (recompra, emissão de ações, lucros retidos, número de ações) aqui têm dado e falam. Valores arredondados a 4 algarismos, para o arquivo caber no celular; servidor e celular usam o mesmo arquivo.

- **EUA-1 (a nota).** A a até 1 ponto de 65,2 e B a até 1 ponto de 79,5.
- **EUA-2 (contra o ingênuo).** Diferença positiva, t ≥ 2 e pelo menos 7 dos 10 anos, nas duas.
- **EUA-3 (o embaralhado).** Folga de 3 erros-padrão, menor que a do Brasil porque há mais empresas: A entre 48,8 e 51,2; B entre 47,9 e 52,1.
- **EUA-4 (não cola).** Estragar o que saiu depois de um ano não muda palpite nenhum até aquele ano.
- **EUA-5 (o celular).** A prova dos Estados Unidos em menos de 5 minutos de conta no celular, continuando depois de uma queda, com os números do servidor. Para poupar bateria, o embaralhado só roda no servidor.
- **Sem régua, só digo:** contador e profissional. O estudo diz que o profissional ganha delas nos 10 anos; se ganhar de novo, vai estar na tela.

**Trimestres.** Mesmos 16 sentidos e mesmas regras do Brasil, com uma diferença: a prova de cada ano é feita em **30 de setembro**, porque é até aí que os dados de 2026 vão. Para a maioria das empresas, isso são 6 dos 12 meses, e não 9. A nota não se compara com a brasileira.
- **EUA-T1.** COM menos SEM: positiva, t ≥ 2 e pelo menos 7 de 10 anos. Só a pergunta que passar é lacrada com trimestres. **EUA-T2 e EUA-T3:** embaralhado e não cola, com as folgas de cima.

**A prova ao vivo.** Um arquivo só, com os palpites pelo balanço anual e pelos trimestres.
- **Só entra quem ainda não respondeu.** Como os meus dados param em setembro, uma empresa cujo ano fechou em outubro já pode ter publicado o balanço sem eu ver. Só entra quem tem o próximo ano fechando em 20/12/2026 ou depois.
- **Passa** com o balanço anual: pelo menos 55 na A e 70 na B. Com trimestres: a pior nota dos dez anos, arredondada para baixo até um múltiplo de 5. Nos dois, a margem de 95 % inteira acima de 50.
- **Quando:** primeira correção em 31/05/2027; a definitiva em 31/10/2027, quando já saíram os que fecham o ano no meio de 2027.

## Etapa 5a: dinheiro, no passado (escrito em 26/12/2026, antes de calcular qualquer rendimento)

Pedido do operador: algo mais instantâneo do que esperar um ano. Dinheiro de papel; nada real.

**Preço.** Os fundos americanos contam à SEC, a cada trimestre, quantas ações têm e quanto valem (formulário 13F). Valor dividido por quantidade dá o preço do último dia do trimestre, inclusive de empresas que depois sumiram. Cópia pública da ZipLime, versão fixada em `precos_eua.py`. Desdobramento e grupamento são desfeitos pela mudança do número de ações nas mãos dos mesmos fundos. Antes de usar, confiro com o Yahoo numa amostra de empresas vivas: pelo menos 95 em 100 rendimentos de 12 meses a até 5 pontos.

**Compra.** Em 30/09 de cada ano, de 2016 a 2025, com os palpites da prova com trimestres (só o que estava publicado até esse dia). Guarda até 30/09 do ano seguinte. Dez compras, todas já terminadas. Candidatas: as empresas da prova com preço de pelo menos US$ 1 e 20 fundos. Mesmo valor em cada uma, sem mexer no meio.
**Quem some no caminho.** Fica com o último preço, em dinheiro; se esse preço já tinha caído mais da metade no trimestre, perde tudo.
**Custo.** 0,4 ponto por ano, só das criaturas.

| carteira | o que compra | contra quem |
|---|---|---|
| **DIN-A** | os 10 % mais apontados em "o lucro vai subir" | um pouco de todas as candidatas da pergunta A |
| **DIN-B** | os 10 % menos apontados em "vai dar prejuízo" | um pouco de todas as candidatas da pergunta B |
| **DIN-AB** | os 10 % com melhor média das duas filas | um pouco de todas as candidatas da pergunta B |

**Vale** se a vantagem média for positiva, t ≥ 2,9 (são três carteiras) e pelo menos 7 dos 10 anos, e se ganhar de 95 em 100 de mil macacos que sorteiam o mesmo número de empresas. **Protege** se a pior das dez compras e a queda no pior trimestre forem menores que as do conjunto, ainda que não renda mais.
**Só para descrever:** SPY (as 500 maiores), o ingênuo e o contador escolhendo do mesmo jeito, e as 10 % mais apontadas para prejuízo.
**Tentativas de derrubar o resultado:** quem some perde 30 %; comprar três meses depois; só ações de US$ 5 e 100 fundos; somar os dividendos do último balanço.
**Limite sabido:** dez compras só enxergam vantagens grandes, de uns 4 pontos por ano para cima. "Não provou" não quer dizer "não existe".

## Etapa 4a: REITs (escrito em 26/12/2026, antes de calcular)

REIT é o primo americano do FII. O estudo dizia que a base americana não os identifica: **errado**, a classificação por ramo identifica 312.

- **REIT-1.** As mesmas criaturas, sem treino novo, na prova com trimestres, corrigidas só nos REITs. Passa se ganhar do ingênuo com t ≥ 2 e 7 de 10 anos em cada pergunta. Ao lado, o contador.
- **REIT-2.** Pergunta nova, a que interessa a quem vive de renda: **o próximo balanço vai mostrar pelo menos 10 % menos dividendos pagos?** Criaturas novas, mesma receita, aprendem com todas as empresas que pagam dividendos e são corrigidas só nos REITs. Rival: a regra do contador de renda, "quem paga mais do que a operação gera, corta" (dividendos ÷ dinheiro da operação). Passa se ganhar dela com t ≥ 2 e 7 de 10 anos.
- **REIT-3.** Embaralhado entre 45 e 55 na pergunta nova.

### Lacre da renda (escrito depois da prova REIT-2 e antes de lacrar)

A prova deu 82,1 nos REITs (pior ano 73,5) e 80,2 em todas as que pagam dividendos (pior ano 77,8). O lacre vai em `eua/palpites-renda/`, com quem fecha o próximo ano em 20/12/2026 ou depois. **Passa** com pelo menos 70 nos REITs e 75 em todas (o pior ano, arredondado para baixo de 5 em 5) e pelo menos 100 REITs com resposta. **Cai** se uma das duas ficar em 50 ou menos. Correção junto com a do lacre americano: 31/05/2027 e, a que vale, 31/10/2027.

### Acrescentado ao teste com dinheiro DEPOIS de ver o resultado (só para conferir; não muda a régua)

O SPY saiu com −47 % e +98 % em dois anos seguidos: um fundo declarou a quantidade errada em 30/09/2021. O SPY passou a vir do Yahoo. E entrou uma quinta tentativa de derrubar: apagar cotações que saltam e voltam no trimestre seguinte.

## Etapa 5b: fugir do corte de dividendo vale dinheiro? (escrito em 27/12/2026, UTC, antes de calcular qualquer rendimento de REIT)

As criaturas apontam bem quais REITs vão pagar menos (82,1). Pergunta do teste: **quem fugisse dos mais apontados teria ganhado mais do que quem comprasse um pouco de todos?** O preço pode já saber do corte.

**Conta.** O que se paga de verdade mais o que se recebe: preço de compra em 30/09, preço em 30/09 do ano seguinte e os dividendos por ação dos quatro trimestres, guardados em dinheiro. Dez compras, de 2016 a 2025. Preço dos formulários 13F, como na 5a, com quem sumiu. Candidatas: os REITs da prova REIT-2 com preço de pelo menos US$ 1 e 20 fundos. Mesmo valor em cada um.
**Dividendo.** Por ação ordinária, declarado à SEC, trimestre a trimestre (cópia da ZipLime, versão fixada no programa). Sem ele: total do balanço dividido pelas ações. Sem nenhum dos dois: o rendimento do meio da fila naquele ano; digo quantos são. **Antes de olhar as carteiras**, confiro com o Yahoo nos REITs vivos: pelo menos 90 em 100 rendimentos de dividendo de 12 meses a até 1 ponto. Se não der, conserto a fonte antes de seguir.
**Quem some:** fica com o último preço, em dinheiro; perde tudo se o preço já tinha caído mais da metade no trimestre.

| carteira | o que compra | custo por ano |
|---|---|---|
| **FUGIR** | todos, menos o quinto mais apontado para corte | 0,1 ponto |
| **FIRMES** | só o quinto menos apontado | 0,4 ponto |

**Vale** se a vantagem média sobre "um pouco de todos" for positiva, com t ≥ 2,7 (duas carteiras, dez compras), em pelo menos 7 dos 10 anos, e ganhar de 95 em 100 de mil macacos que sorteiam o mesmo número de REITs.
**O mérito é delas** só se a vantagem também for maior que a de três regras simples que fogem ou escolhem na mesma quantidade: o ingênuo da prova, "paga mais do que a operação gera" e "dividendo alto demais para o preço".
**Protege a renda** se o dividendo por ação da carteira FUGIR, nos 12 meses depois da compra contra os 12 meses antes, mudar para melhor que o de todos em pelo menos 7 de 10 anos, com t ≥ 2. Esta conta usa dividendo por ação, e não o total em dólares da prova REIT-2.
**Protege o dinheiro** se a pior das dez compras e a maior queda entre trimestres forem menores.

**Só para descrever:** quanto rendeu o quinto mais apontado; quanto ele já tinha caído nos 12 meses antes da compra; as mesmas carteiras com todas as empresas que pagam dividendos, e não só REITs.
**Tentativas de derrubar:** quem some perde 30 %; comprar três meses depois; só US$ 5 e 100 fundos; sem dividendos; dividendos do Yahoo nos vivos; sem a compra de 2019 (pandemia); palpites embaralhados, que têm de dar perto de zero.
**Limite sabido:** com dez compras, só aparece diferença grande. "Não provou" não quer dizer "não existe".

### Mudança na fonte dos dividendos (escrita antes de calcular qualquer carteira)

A cópia da SEC **não passou** na conferência: 80,5 em 100 a até 1 ponto do Yahoo e, depois de dois consertos, 83,7. Ela mistura valores de ação preferencial e de períodos diferentes. Em vez de ajustar regra até passar: **Yahoo para os REITs vivos** (59 % das candidatas de 2016 e 87 % das de 2025) e **SEC para os que sumiram**. Com 100 em 100 num grupo e uns 84 no outro, o conjunto fica acima dos 90 exigidos. A tentativa de derrubar "dividendos do Yahoo nos vivos" vira "SEC para todos".

**REIT-2 posta à prova de novo.** Achei balanços em que o campo de dividendos traz só os das ações preferenciais. Isso pode ter afetado o 82,1. Refaço a correção com o **dividendo por ação ordinária** (quatro trimestres do ano seguinte contra os quatro do ano conhecido, corte de 10 % ou mais), sem treinar de novo. A conclusão da REIT-2 **se mantém** se as criaturas ainda ganharem do ingênuo, do contador e da regra de renda, cada um com t ≥ 2 e em 7 de 10 anos.

### Acrescentado à etapa 5b DEPOIS de ver o resultado (não muda a régua)

As tentativas de derrubar a renda (só quem não sumiu, SEC para todos, sem 2019, sem 2020, US$ 5 e 100 fundos, três meses depois), a renda das regras simples, o dinheiro recebido em cada 100 investidos e o rival "dividendo alto para o preço" na REIT-2.

## Etapa 4b: FIIs · escrita em 27/12/2026, antes de calcular qualquer nota

**Pergunta:** nos quatro trimestres seguintes, o fundo vai distribuir **por cota** pelo menos 10 % menos do que nos quatro que acabaram de fechar?

**O que eu já sabia.** O estudo de 26/12 fez uma pergunta parecida, com menos sentidos, em 9 semestres: criaturas 64,5, contador 64,7. Os anos são quase os mesmos. Já vi quantos cortaram em cada trimestre (de 15 a 50 em 100) e a nota com as respostas embaralhadas (51,2). Não vi nenhuma nota de verdade com os sentidos novos.

**Quem entra:** fundos em bolsa, com 100 cotistas ou mais e algum rendimento nos 12 meses. De 86 a 309 por trimestre. A decisão é dois meses depois do fim do trimestre. **Só entra quem já tinha entregado tudo** (12 mensais e 4 trimestrais) antes dessa data. Quem reentregou depois fica fora, porque a CVM só guarda a última versão.

**A resposta certa.** Três campos da CVM dizem quanto foi distribuído, e nenhum é confiável sozinho. Vale o valor que dois confirmam (até 7 % de diferença); sem isso, o declarado no informe trimestral. Conferi com o Yahoo, só fundos vivos e desde o fim de 2022: **89,7 em 100** respostas iguais, e **92,6** quando o corte não está perto do limite de 10 %. Não chega a 90 na conta mais dura, por 0,3. Por isso há uma rodada só com as confirmadas por dois campos (91,4 e 95,0).

**As criaturas:** 40, o mesmo aprendiz de sempre, sem nenhum ajuste. Mudam os sentidos: 50, no módulo S.Í.N.D.I.C.O. (`motor_fii.mjs`): dinheiro que entrou contra o que foi distribuído, reserva, vacância, atraso, contratos que vencem, inquilinos, dívida, papel ou tijolo, inflação e Selic. A cada trimestre estudam as respostas que acabaram de sair.

**Rivais:**
- **Contador:** regressão com seis números que um contador olharia: cobertura em 12 meses e no trimestre, reserva, crescimento em um ano, último trimestre e último mês contra a média.
- **Ingênuo:** quem já está pagando menos no último trimestre vai cortar.
- **Regra da renda:** quem distribui mais do que gera vai cortar.

**FII-1 passa** se as criaturas ganham **dos três**, cada um com t ≥ 2 e em pelo menos 5 de 6 anos. Provas de 2020 a 2025, quatro datas por ano; a nota do ano é a média das quatro.
**FII-2 passa** se, com as respostas embaralhadas, a nota fica entre 45 e 55.

**Tentativas de derrubar:** só respostas confirmadas por dois campos; corte de 25 % ou mais; quem sumiu conta como corte, e depois como não corte; sem 2020; só as datas de junho, que não se sobrepõem; tijolo e papel separados; só fundos de R$ 100 milhões e 1.000 cotistas; outras sementes; apagar o futuro (os palpites não podem mudar); cada um dos 50 sentidos sozinho, escolhido depois de ver.

**O que faço com o resultado:** se passar, lacro palpites de hoje e ponho na página. Se não passar, **não lacro nem mostro palpites**, só o resultado.

**Dinheiro não entra nesta etapa.** O histórico de preços da B3, que tem os fundos que sumiram, bloqueou parte dos meus downloads. Não vou contornar.

**Limites conhecidos:** são só seis anos, e um deles é o da pandemia. Em 2024 e 2025 sumiram de 44 a 57 fundos por trimestre, por fusões e pela saída dos Fiagros.

### Acrescentado à etapa 4b DEPOIS de ver o resultado (não muda a régua)

Os quintos da regra simples. E a rodada "meio ano": ela estava no programa enviado antes de calcular, mas esqueci de pôr na lista acima. Por isso conto como pista, e não como resultado.

## P-FII-1: o meio ano dos FIIs, ao vivo · escrita em 27/12/2026, antes de gerar os palpites

O operador disse sim a este lacre. Ele nasce de uma **pista**, a única de 13 rodadas da etapa 4b a ganhar dos três rivais, e não de uma prova vencida.

**Pergunta:** de outubro de 2026 a março de 2027, o fundo vai pagar por cota um ritmo pelo menos 10 % menor do que o dos 12 meses até setembro de 2026?

**Quem palpita:** as mesmas 40 criaturas da etapa 4b, sem treinar de novo e sem ajuste. Elas estudaram a pergunta de 12 meses, porque foi assim que a pista apareceu. Os três rivais vão no mesmo arquivo.

**O que já é público:** os informes de outubro e novembro de 2026 já saíram. As criaturas não os leram: os dados delas param em setembro. Eu também não olhei. Quem quiser conferir roda o programa, cuja impressão digital está no lacre.

**Correção: 31/05/2027**, com os informes de março. Precisa de pelo menos 150 fundos com resposta. Quem sumir fica fora e é contado.

| veredito | condição |
|---|---|
| **PASSA NESTA DATA** | nota ≥ 65, na frente dos três rivais, e pelo menos 3 pontos acima do ingênuo |
| **CAI** | atrás ou empatada com o ingênuo, ou nota ≤ 50 |
| **INDEFINIDA** | o resto |

**Uma data não prova.** Nas 24 datas do passado, a vantagem sobre o ingênuo foi em média +3,7, mas foi de −9,8 a +12,8. Elas ficaram na frente em 19 e atrás em 5; em 12 teriam passado por esta régua. Se fossem só iguais ao ingênuo, passariam por sorte mais ou menos uma vez em quatro.

**Só conto como provado com duas datas que não se sobrepõem:** na frente dos três rivais nas duas, e vantagem média sobre o ingênuo de 3 pontos ou mais. A segunda é lacrada no dia da correção da primeira, com os informes de março de 2027, e corrigida em 30/11/2027. Se a primeira der CAI, paro aqui.

**Ensaio:** fingi lacrar em quatro datas do passado, só com o que existia, e corrigi com o que veio depois. As notas são as mesmas da prova: 69,1 (cai), 79,6, 71,1 e 79,2 (passam).

Acertar isto não é ganhar dinheiro: preço não entra.

## Etapa 3: as entidades do hub leem balanços (L.U.P.A.) · escrita em 27/12/2026, antes de calcular qualquer nota

O estudo mandava esperar as fotos do painel, porque o hub está congelado. O operador mandou fazer todas as etapas que faltam. Então a L.U.P.A. **não muda uma linha do hub**: ela vai dentro do `nunc.js`, que o hub já carrega, e usa palavras que ele já tem, oA a oH ("o que se vê").

**O que a L.U.P.A. faz.** Uma criatura do hub escreve frases com o gerador e a mutação dela. A L.U.P.A. troca só as palavras do mundo (energia, campos) por palavras do balanço, mostra balanços já respondidos e guarda num caderno, de no máximo 20, as frases que acertam em duas amostras separadas. Depois as frases votam nas empresas de um ano que ela nunca viu. O programa é `hub/lupa.js`, e os números são: 240 frases por exame, 120 balanços na primeira amostra (corte 0,10), 600 na segunda (corte 0,04), 8 dos 28 sentidos por frase.

**Dados.** 5.160 balanços brasileiros da CVM, os mesmos da página (`hub/dados.txt`, sha256 dos números `71ef6dc9503f7bd4…`). O ano da prova vai de 2016 a 2025, e a criatura só estuda o que já tinha resposta antes dele. Os 4 sentidos que nunca funcionaram ficam de fora.

**As duas metades.** COM: o balanço certo. SEM: o balanço de outra empresa entregue no mesmo ano, no estudo e na prova.

**Onde eu meço.** Na bancada: o arquivo real do hub, aberto num navegador, com criaturas recém-nascidas que vivem 60 quadros. **Não é a população do operador.** Ela só pode ser medida no aparelho dele. São 16 mundos (sementes 401 a 416). Em cada um, para cada pergunta e cada ano, uma criatura faz o exame COM e SEM, com o mesmo sorteio: 640 exames. Mais 320 do "dado".

| critério | passa se |
|---|---|
| **LUPA-1** (a régua do estudo) | em cada pergunta, a média COM menos SEM dos 10 anos tem t ≥ 2, e COM ganha em 8 anos ou mais. Só numa pergunta: **PASSA EM PARTE**. Em nenhuma: **CAI** |
| **LUPA-2** (o fiscal) | a nota média de SEM fica entre 47 e 53 nas duas. Fora disso há vazamento, e nada vale |
| **LUPA-3** (não mexe na vida) | mundos com e sem a L.U.P.A. têm a mesma história até o último sorteio, em todas as sementes em que a bancada se repete sozinha (mínimo de 6) |
| **LUPA-4** (não pesa) | nenhuma fatia passa de 50 ms no computador da bancada, e a mediana fica em até 4 ms |

**Contra quem comparo (não decide o veredito):** o ingênuo (58,9 e 70,9), o contador (62,1 e 72,6), as criaturas da página (62,7 e 79,9) e o **dado**, que é a mesma L.U.P.A. com frases sorteadas ("A é maior que B") no lugar da mente da criatura. O dado responde à pergunta mais importante: **a mente delas ajuda, ou quem faz o trabalho é a escolha das frases?** Se COM não ganhar do dado (t ≥ 2 nos 10 anos), escrevo que a mente do hub não acrescentou nada aqui. Também conto o voto do bando, que é a soma das 16.

**Minha aposta:** LUPA-1 passa nas duas (85 %). COM perde do dado (70 %): no ensaio com regra plantada, o dado fez 89 e elas 85. O bando não chega às criaturas da página (90 %).

**O que eu já tinha visto ao escrever isto:** as notas da página, o ensaio com respostas inventadas (regra plantada: COM 85, SEM 49; respostas sorteadas: 50 e 51) e o custo por exame. Nenhuma nota do hub com resposta verdadeira.

### P-LUPA-1: a população do operador

No aparelho, cada criatura viva sorteia uma metade, uma pergunta e um ano, e faz um exame. O painel mostra a média das duas metades. **Passa** com pelo menos 30 exames em cada metade, COM acima de SEM com t ≥ 2, e SEM entre 45 e 55. **Cai** com 200 em cada metade e t < 2.

### Acrescentado à etapa 3 DEPOIS de ver o resultado da bancada (não muda a régua)

No aparelho, as metades saem em duplas sorteadas, uma de cada, para chegarem juntas aos 30. E a L.U.P.A. não usa os motores que só o aparelho tem (A.P.E.X., O.S.I.R.I.S. e S.E.K.H.M.E.T.): usa o caminho simples do próprio hub, o mesmo da bancada. Refiz um mundo inteiro depois da mudança, e as 60 notas saíram iguais.

## Etapa 5c e 5d: dinheiro no Brasil, no passado · escrita em 27/12/2026, antes de calcular qualquer carteira

Dinheiro de papel; nada real. Pergunta: **seguir as criaturas teria rendido mais do que comprar um pouco de todas?**

**Preço.** A B3 bloqueou meus downloads, e não contornei. Achei outra fonte pública: a CVM publica, todo mês, a carteira de cada fundo de investimento, com quantidade e valor. Valor dividido por quantidade dá o preço do fim do mês, **inclusive das empresas e dos FIIs que depois sumiram** (`precos_br.py`, 131 meses, de janeiro de 2016 a novembro de 2026). Desdobramento, grupamento e bonificação aparecem na quantidade, que muda igual em muitos fundos ao mesmo tempo.
**Conferência com o Yahoo, já feita** (a régua era 95 em 100 rendimentos de 12 meses a até 5 pontos): ações com 10 fundos ou mais, **97,7** de 1.251; FIIs que entram na prova, com 3 fundos ou mais, **98,7** de 1.794. Só em papéis vivos. Ficaram fora 86 e 479 janelas em que o preço do Yahoo estava congelado. Na primeira conta deu 94,3 nas ações; melhorei o jeito de achar desdobramento até passar, sem olhar carteira nenhuma.

**O que rende.** Preço mais dividendos, guardados em dinheiro. Ações: dividendos do Yahoo; empresa que não está lá recebe o rendimento do meio da fila daquele ano, e digo quantas são. FIIs: os rendimentos por cota da própria CVM.
**Quem some** fica com o último preço, em dinheiro; perde tudo se ele já tinha caído mais da metade em três meses.

### 5c: ações

Palpites da prova com trimestres, feitos em 26/12 de cada ano só com o que estava publicado. Compra no fim de dezembro, de 2016 a 2024, e guarda 12 meses: **nove compras**, todas terminadas. Candidatas: preço de R$ 1 ou mais e 10 fundos ou mais. Mesmo valor em cada uma.

| carteira | o que compra | custo por ano |
|---|---|---|
| **DIN-A** | os 10 % mais apontados em "o lucro vai subir" | 0,4 |
| **DIN-B** | os 10 % menos apontados em "vai dar prejuízo" | 0,4 |
| **DIN-AB** | os 10 % com melhor média das duas filas | 0,4 |
| **FUGIR** | todas, menos o quinto mais apontado para prejuízo | 0,1 |

**Vale** se a vantagem média sobre "um pouco de todas" do mesmo grupo for positiva, com t ≥ 3,2 (quatro carteiras, nove compras), em pelo menos 7 dos 9 anos, e ganhar de 95 em 100 de mil macacos.
**O mérito é delas** só se também ganhar do ingênuo e do contador escolhendo do mesmo jeito.
**Protege** se a pior compra e a maior queda entre trimestres forem menores que as do grupo.

### 5d: FIIs

Palpites da etapa 4b sobre o corte de rendimento. Compra no fim de fevereiro, maio, agosto e novembro, de 2020 a 2025, e guarda 12 meses. O ano é a média das quatro datas: **seis anos**. Candidatos: os da prova, com 3 fundos ou mais. **FUGIR**: todos, menos o quinto mais apontado para corte (custo 0,1). **FIRMES**: só o quinto menos apontado (custo 0,4).
**Vale** com vantagem positiva, t ≥ 3,2, pelo menos 5 dos 6 anos e 95 em 100 macacos. **O mérito é delas** só se ganhar também do ingênuo, da regra da renda, do contador e de "rendimento alto demais para o preço".

**Só para descrever:** o CDI e o Ibovespa nos mesmos períodos; quanto rendeu o grupo mais apontado para o mal.
**Tentativas de derrubar:** quem some perde 30 %; comprar três meses depois; só papéis maiores (R$ 5 e 30 fundos; FIIs com 10 fundos); sem dividendos; só quem está vivo no Yahoo (mostra quanto a falta dos mortos enganaria); sem 2020; palpites embaralhados, que têm de dar perto de zero.

**Minha aposta:** nenhuma das seis carteiras vale (85 %). FUGIR nas ações é a de maior chance.
**Limite sabido:** nove e seis períodos só mostram diferença grande. "Não provou" não quer dizer "não existe".
