# Economia: criaturas disputando a mesma cidade (escrito antes do código, 26/12/2026)

**Pergunta:** quando as lojas brigam pelos mesmos clientes, escolhem preço, pagam aluguel e podem falir, as criaturas ainda lucram? E o que acontece com o preço para o freguês?

**Real:** o movimento diário de pão, carne e laticínios somado nas lojas de Quito (Corporación Favorita). Estudo: 2013 e 2014. Prova: 2015 a 08/2017.
**Inventado:** todo o resto.
- 8 lojas e 40 bairros em lugares sorteados. O bairro prefere loja perto, barata e que não deixa faltar. A cada dia só 15% dos fregueses repensam onde comprar (hábito). Há a opção de não comprar em ninguém.
- Três cidades: FIEL (freguês liga pouco para preço, 2,5), NORMAL (3,5), CAÇADORA de oferta (6).
- Compra a 0,60; sobra sai a 0,30. Preço da loja muda uma vez por semana. Se faltou, metade dos fregueses tenta outra loja e metade desiste.
- Aluguel e salários iguais para todos: 30% do que uma loja média vende a preço 1,00. Caixa inicial: 60 dias de custo fixo. Caixa abaixo de zero: fecha; em 28 dias abre outra no lugar.
- Duração: 728 dias.
**O que cada loja vê:** as próprias vendas, se acabou o produto, o preço na porta das outras, o calendário e o próprio caixa. Não vê o que o freguês pensa nem quanto perdeu.

**Quem joga.**
- DONO: preço 1,00 sempre; compra a média dos últimos 4 dias iguais mais 5%, e mais 10% se faltou.
- DONO ESPERTO: igual, mas põe o preço 2% abaixo da média das outras lojas (nunca abaixo de 0,69).
- CRIATURA: aprende com as próprias vendas quanto freguês perde quando sobe o preço, faz pequenos testes de preço, e aprende a folga do estoque com o próprio erro. Genes: palpite inicial, tamanho do teste, paciência, passo, memória, zelo com falta, ritmo.
- CONSULTOR (teto, trapaceia): conhece a cabeça do freguês e calcula o melhor preço a cada semana.

**Medidas.** 60 cidades de cada tipo (sementes 1001 a 1060). Lucro por loja aberta por dia, já com aluguel, em % da venda de uma loja média; t entre cidades.
- **M-1** 4 criaturas x 4 DONOS: PASSA com lucro maior, t >= 2, e não mais falências. Quem fecha volta com o mesmo tipo.
- **M-2** 4 criaturas x 4 DONOS ESPERTOS: mesma régua.
- **M-3 domínio:** começa 4 a 4 com DONOS ESPERTOS; quem abre no lugar de uma falida é do tipo da loja mais rica. PASSA se as criaturas têm mais de 6 das 8 lojas no fim em pelo menos 2/3 das cidades.
- **M-4 cartel:** 8 criaturas. Índice = (preço delas - preço de concorrência) / (preço de cartel - preço de concorrência), nos últimos 182 dias, com os dois preços calculados com a cabeça do freguês. CARTEL se a média >= 0,2 com t >= 2; CONCORRÊNCIA se <= 0,1; senão INDEFINIDO.
- **M-5 herança:** 8 criaturas, quem abre no lugar é filho da mais rica x nasce com genes ao acaso. PASSA com lucro médio maior no último ano, t >= 2.
- Cada uma vale por tipo de cidade; digo as três.
**Placebo.** 4 DONOS x 4 DONOS com etiquetas diferentes não pode dar diferença.
O código é acertado só com as sementes 1 a 99 e os anos 2013 e 2014. Depois congelo e abro a prova uma vez.
