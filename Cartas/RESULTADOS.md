# Cartas de Pokémon: o que o reconhecimento mostrou (26/12/2026)

**Há um padrão, mas quase todo ele cabe numa regra simples: anúncio perto do preço de mercado. Vendendo para loja, ele não paga a conta.**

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

**O lacre:** `palpites/2026-12-26.json`, 15.220 produtos em inglês e 6.734 japoneses, com os preços de 25/12/2026. sha256 `e690aa77a28b6981ca7a4b2a34716dc9b8a98ecf5df9bcc372cc3e7f2d0fb7c1`. Corrige em **25/01/2027** com `node lacre.mjs corrige PASTA`. Passa com 75 nas inglesas (o pior mês da prova foi 75,1); cai com 50 ou menos. A correção também mostra a regra do anúncio.

**Para o coletor das japonesas:** é a mesma coisa com a categoria 85 no lugar da 3, em `PASTA/jp`.
