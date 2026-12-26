# Cartas de Pokémon: o que o reconhecimento mostrou (26/12/2026)

**Há um padrão, e as criaturas o acham. Vendendo para loja, ele não paga a conta.**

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

**Refazer.** `python3 coletor.py PASTA` e `node cartas.mjs PASTA [atraso|semanuncio|anuncio|antigas|caras|mexido]`.
