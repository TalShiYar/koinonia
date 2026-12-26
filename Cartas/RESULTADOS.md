# Cartas de Pokémon: o que o reconhecimento mostrou (26/12/2026)

**Há um padrão pequeno e constante: nota 57,5, só 2,5 pontos acima da melhor regra simples. Não passa na minha régua de 3 pontos. O 65,4 publicado antes era quase todo atraso do preço de mercado.**

> **Segunda correção (26/12/2026, 23:42 UTC): o 65,4 não era dinheiro.** O "preço de mercado" da fonte anda atrasado em relação aos anúncios. As criaturas aprenderam a prever esse atraso. Julgadas pelo **menor anúncio de hoje contra o menor anúncio de seis meses depois**, que é o que se paga e se cobra, as mesmas favoritas tiram **46,5** (acima de 50 em 2 de 17) e sobem 17 %, contra 26 % da carta do meio da fila. A "conta honesta" da segunda rodada também enganava: ela premia carta com pouca diferença entre os dois preços. Tudo o que vem abaixo da linha "O que mostrava a primeira versão" fica como registro, e não como conclusão.

## A conta que vale: menor anúncio contra menor anúncio

As criaturas estudam de novo, agora com essa resposta. Criada depois de ver os resultados anteriores; 17 compras de 6 meses.

| prova | criaturas | melhor regra simples | vantagem |
|---|---|---|---|
| decidindo com os preços do mesmo dia | 64,6 | "anúncio barato perto do mercado sobe" 63,9 | +0,7 (t 2,0 · 12 de 17): empate |
| **decidindo com os preços do mês anterior** | **57,5** (17 de 17; pior 54,6) | a mesma regra, 55,0 | **+2,5** (t 8,0 · 17 de 17) |
| o mesmo, só de US$ 20 para cima | 56,8 (17 de 17) | 53,3 | +3,5 (t 2,9 · 13 de 17) |
| o mesmo, guardando 1 mês | 55,8 (22 de 22) | 53,6 | +2,2 (t 4,3 · 18 de 22) |
| o mesmo, embaralhado | 48,7 | | |

A linha em negrito é a mais confiável: no mesmo dia, um anúncio muito baixo pode ser só uma carta gasta, que some da lista e dá a impressão de alta.

**Em dinheiro** (carta do meio da fila, 6 meses, média das 17 compras): favoritas +40 %, todas +26 %. Vendendo para loja a 70 %: −2 % contra −12 %. A 45 %: −37 %. O período foi de alta forte, e a vantagem varia de 0 a 31 pontos conforme a compra.

**O lacre de 25/01/2027** é do modelo antigo. Ele pode passar na régua escrita e mesmo assim não valer dinheiro: na prova de um mês, julgado pelo menor anúncio, tira 43,8. A correção mostrará as duas contas.

**No Brasil, por fotos, não dá para testar.** Com um padrão deste tamanho, seriam precisas umas 240 cartas em duas datas para separar de sorte.

## O que mostrava a primeira versão

> **Correção no mesmo dia.** A primeira versão dizia que elas ganhavam de 65 a 55 da melhor regra simples. Faltava um rival, criado depois: "carta cujo menor anúncio está perto do preço de mercado sobe". Sozinho ele tira 61,4. A vantagem delas cai para 4,0 pontos (t 4,6, 14 de 17), e para 2,4 na conta honesta.

17 compras simuladas, de fevereiro de 2025 a junho de 2026, entre 8.734 e 13.275 cartas e produtos de US$ 5 ou mais, cada uma guardada por 6 meses. Preços dos Estados Unidos (TCGplayer, via TCGCSV).

| critério | resultado |
|---|---|
| **CARTA-1** 3 pontos acima da melhor regra, acima de 50 em 14 de 17 | **passa**: nota **65,4**; "o que subiu continua" 55,1; "carta cara sobe" 48,5; "o que caiu volta" 44,9. Acima de 50 em 17 de 17 |
| **CARTA-2** embaralhado | 48,8 |
| Só as três compras que não se cruzam | 63,9 · 68,9 · 62,1 |

**Tentativas de derrubar.** O sentido que mais pesa é o menor anúncio comparado com o preço de mercado, e parte disso é preço atrasado.

| como | nota | melhor regra |
|---|---|---|
| sem esse sentido | 58,8 | 55,1 |
| decidindo com o preço do mês anterior | 61,8 | 53,3 |
| pagando o maior entre mercado e anúncio, e valendo o menor dos dois no fim | 65,8 | 57,2 |
| só coleções com mais de um ano | 66,0 | 54,1 |
| só de US$ 20 para cima | 67,1 | 54,1 |

**CARTA-3, o dinheiro, em 6 meses:**

| conta | favoritas delas | um pouco de todas |
|---|---|---|
| pelo preço de mercado, no papel | +72 % | +39 % |
| comprando no anúncio, valendo o menor anúncio (escolhidas para isso) | +10 % | −1 % |
| comprando no anúncio e vendendo para loja a 70 % | **−26 %** | −31 % |
| o mesmo, a 45 % | −53 % | |

Vendendo para loja a 70 %, só 12 em cada 100 favoritas deram lucro. **O que come o dinheiro é o desconto da loja, e não a escolha da carta.**

**Limites.** Menos de três anos, quase todos de alta forte (a carta do meio da fila subiu 25 % em 6 meses). O menor anúncio pode ser de carta gasta. Cartas em inglês, em dólar. Frete, taxa e imposto fora da conta. Critérios escritos antes no `PREREGISTRO.md`; os testes "sem esse sentido", "anúncio" e "antigas" foram criados depois de ver o primeiro resultado, para tentar derrubá-lo.

**Brasil.** A Liga Pokémon barra robôs, e não contornei. Não achei lista oficial de preço sugerido da Copag aberta na internet.

**Refazer.** `python3 coletor.py PASTA` e `node cartas.mjs PASTA [opções]`; as opções estão no topo do arquivo.

## Segunda rodada (26/12/2026): cartas japonesas e resposta em um mês

Conta honesta: paga o maior entre mercado e menor anúncio; no fim, vale o menor dos dois.

| prova | criaturas | melhor das três regras combinadas | regra do anúncio (acrescentada depois) | rendimento das favoritas · de todas |
|---|---|---|---|---|
| inglesas, 6 meses | 65,8 | 57,2 | 63,4 (+2,4 · t 6,3 · 16 de 17) | +10 % · −1 % |
| **CARTA-4** japonesas, 6 meses | **66,4** | 58,8 | 65,7 (**empate**: +0,7 · t 1,1 · 12 de 17) | 0 % · −10 % |
| **CARTA-6** inglesas, 1 mês | **78,6** | 60,6 | 69,3 (+9,3 · t 9,6 · 22 de 22) | **−9 %** · −26 % |
| japonesas, 1 mês | 77,1 | 56,5 | 63,5 (+13,6 · t 10,8 · 22 de 22) | −9 % · −23 % |

- **CARTA-4 e CARTA-6 passam na régua escrita antes.** Contra a regra do anúncio, que é mais esperta, a CARTA-4 só empata.
- **O 78,6 de um mês não é um 78,6 de lucro.** Boa parte é adivinhar em quais cartas a diferença entre comprar e vender é menor. Em um mês, nem as favoritas empatam. Só pelo preço de mercado, sem essa diferença, a nota de um mês é 67,5, contra 59,8 de "o que subiu continua".
- **CARTA-5:** soltas 61,3 e produtos fechados 55,1 (inglesas, 6 meses, conta honesta).
- Embaralhado, um mês: 48,0.
- Os preços japoneses só começam para valer em fevereiro de 2025; as primeiras compras não têm passado para olhar.

- **Nas cartas de US$ 20 ou mais** (6 meses, preço de mercado), a vantagem sobre a regra do anúncio é de só 1,4 ponto (t 2,0 · 9 de 17): empate.
- **Quanto é preciso receber na venda.** Na conta honesta, a favorita inglesa rende em média 10 % em 6 meses. Para não perder, é preciso vender por uns 91 % do preço do dia, já descontados frete e taxa.

**O lacre:** `palpites/2026-12-26.json`, 15.220 produtos em inglês e 6.734 japoneses, com os preços de 25/12/2026. sha256 `e690aa77a28b6981ca7a4b2a34716dc9b8a98ecf5df9bcc372cc3e7f2d0fb7c1`. Corrige em **25/01/2027** com `node lacre.mjs corrige PASTA`. Passa com 75 nas inglesas (o pior mês da prova foi 75,1); cai com 50 ou menos. A correção também mostra a regra do anúncio.

**Para o coletor das japonesas:** é a mesma coisa com a categoria 85 no lugar da 3, em `PASTA/jp`.

**Conferência feita depois do lacre.** Os preços usados na prova saíram de um rascunho do coletor que trazia, junto, a coleção de número 3 (ou 85) de outros jogos: 35.172 linhas em 72 arquivos, nenhuma de produto do catálogo Pokémon. O `coletor.py` já não as traz. Refeito tudo com os arquivos limpos: as notas são as mesmas e os 21.954 palpites do lacre são idênticos. Por isso o `precos_sha256` escrito no lacre (dos arquivos do rascunho) não bate com o do coletor; os arquivos limpos de 25/12/2026 têm `3b934d4a3deb49a8` (inglês) e `95eab8268a638cc9` (japonês).

## Leilões da Liga, vistos nas fotos do operador (26/12/2026, 19:52)

Dólar a R$ 5,64. Preço dos Estados Unidos sem frete nem imposto. O lance é o do momento, não o preço final.

| item | lance · compra direta | mesma carta nos EUA, solta | dá para comparar? |
|---|---|---|---|
| Gengar Prime 94/102, Triumphant (2010) | R$ 4.500 · 6.500 | R$ 4.092 (era US$ 365 em janeiro, hoje US$ 725) | sim; conservação não informada |
| Pikachu ex 234/193, japonesa | R$ 2.500 | R$ 655 (era US$ 271 em julho, hoje US$ 116) | sim, se não for graduada |
| 27 cartas dos parceiros iniciais, 9 caixas japonesas | R$ 2.500 | cerca de R$ 1.750 (8 caixas com preço somam R$ 1.576; a nona é estimada) | mais ou menos |
| Mega Gengar, Umbreon e Mega Dragonite japonesas, PSA 10 | R$ 5.500 · 5.000 · 3.700 | R$ 1.267 · 1.646 · 748 | **não**: a fonte só tem carta solta |
| Venusaur 15/102 em português | R$ 5.000 · 6.000 | sem preço para português | não |
| Rocket's Mewtwo ex 99/109, inglesa e portuguesa | R$ 3.000 · 4.500 | sem preço hoje na fonte | não |

**Atenção:** existe uma reimpressão da Gengar Prime com o **mesmo número 94/102**, na coleção 30th Celebration, a uns R$ 207.
