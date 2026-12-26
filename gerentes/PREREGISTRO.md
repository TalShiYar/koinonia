# Gerentes: criaturas tocando supermercados (critérios escritos antes de ter os dados, 26/12/2026)

**Pergunta do operador:** eles podem dominar a economia e a arte do lucro?

**Dados.** Corporación Favorita, Equador: 54 supermercados, venda real por dia e por família de produto, 2013 a agosto de 2017. Uso 7 famílias que estragam: pão, laticínios, frios, ovos, carnes, aves, comida pronta.
**O jogo.** Toda noite o gerente decide quanto comprar de cada família para amanhã. Vende a 1,00; compra a 0,60; o que sobra sai por 0,30 no dia seguinte. Lucro = vendido x 1 - comprado x 0,60 + sobra x 0,30. **Estes preços são inventados**; repito com outros dois: padaria (custo 0,35, sobra vai para o lixo) e aperto (custo 0,75, sobra a 0,50).
**O que ele sabe:** vendas até ontem, dia da semana, dia do mês, promoções marcadas para amanhã, feriados. Nada do futuro.

**Rivais.** SEMANA: igual ao mesmo dia da semana passada. DONO: média dos últimos 4 iguais. DONO COM FOLGA: a média vezes a folga que teria dado mais lucro nos últimos 60 dias (o rival difícil). PERFEITO: sabe o futuro; é o teto.
**Criatura.** Cada loja tem 8 aprendizes; cada um tem genes (quais sentidos usa, quanta memória, quão rápido aprende) e pesos que aprende com o próprio erro em dinheiro. A cada 28 dias o que mais lucrou em 56 dias vira o gerente, e os 3 piores dão lugar a novos.
**Metade e metade.** Em cada rodada, 27 lojas sorteadas conversam (2 dos 3 novos são cópias mutantes de gerentes de outras lojas que conversam, 1 é mutante da própria casa) e 27 são sozinhas (3 mutantes da própria casa). 20 rodadas com sorteios diferentes.
**Controle sem evolução.** Um único aprendiz com todos os sentidos, que aprende mas não troca de genes.

**Estudo e prova.** 2013 e 2014 servem para eu acertar o código. A prova é de 01/01/2015 em diante e é aberta UMA vez.
Medida: lucro da região em blocos de 28 dias, dividido pelo lucro perfeito do bloco; t sobre os blocos.
- **L-1** ganham do DONO: t >= 2 e mais lucro em pelo menos 2/3 das lojas.
- **L-2** ganham do DONO COM FOLGA: mesma régua.
- **L-3** conversar dá mais lucro que aprender sozinho: t >= 2 e em pelo menos 60% das lojas.
- **L-4** a evolução ganha do controle sem evolução: t >= 2.
- **L-5 "dominam a arte do lucro"**: passam L-1 e L-2 e recuperam pelo menos 25% do que o DONO deixa na mesa em relação ao PERFEITO.
Falhou é falhou; não mudo a régua depois.

**Limites sabidos.** Venda não é procura: se faltou produto na loja de verdade, o dado não mostra. As lojas não disputam clientes entre si. Não há aluguel nem salário.
