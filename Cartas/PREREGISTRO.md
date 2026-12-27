# Cartas de Pokémon: o reconhecimento

Escrito em 26/12/2026, depois de baixar os preços e **antes** de calcular qualquer acerto ou rendimento.

**Pergunta do operador:** humanos dão valor a cada coisa; será que as criaturas acham um padrão nas cartas também?

**Dados.** Preço de mercado do TCGplayer (Estados Unidos, em dólar), pela cópia pública do TCGCSV: uma foto por mês, de fevereiro de 2024 a dezembro de 2026. Produto = carta e acabamento, ou produto fechado. Só entra quem custava US$ 5 ou mais no dia da compra. A Liga Pokémon barra robôs, então **preço brasileiro não entra aqui**.

**Pergunta da prova (CARTA-1).** Daqui a 6 meses, esta carta vai ter rendido mais que a do meio da fila, entre todas as compradas no mesmo dia? (Cara ou coroa = 50. Assim "tudo subiu" não conta como acerto.)

**Quem responde.** Quarenta criaturas novas, a mesma receita dos Analistas, que só veem o que já se sabia no dia: preço, altas de 1, 3 e 6 meses, distância do ponto mais alto, sobe e desce, idade da coleção, raridade, se é produto fechado, acabamento, diferença entre o menor preço anunciado e o de mercado, tamanho da coleção, e se é um Pokémon famoso.

**Como.** Compras no dia 1º de cada mês, de fevereiro de 2025 a junho de 2026 (17). Em cada uma, elas só estudaram compras cuja resposta de 6 meses já tinha saído. Como as janelas se sobrepõem, para o t conto só as que não se cruzam: fevereiro e agosto de 2025, e fevereiro de 2026 (3), e digo que são poucas.

**Rivais.** "O que subiu continua subindo", "o que caiu volta" e "carta cara sobe".

**CARTA-1 passa** se a nota média ficar 3 pontos acima do melhor rival e acima de 50 em pelo menos 14 das 17 compras. **CARTA-2:** embaralhado entre 47 e 53.

**CARTA-3, o dinheiro.** As 10 % favoritas rendem quanto, em 6 meses, contra um pouco de todas? E o que sobra na venda, com a regra do operador: a loja paga de 45 % a 70 % do menor preço. Para empatar vendendo a 70 %, a carta precisa subir 43 %; a 45 %, 122 %. Conto quantas favoritas passaram de cada marca.

**É um reconhecimento.** Menos de três anos de história, um mercado só, e um período de alta forte. Mesmo que passe, só um lacre para a frente vale como prova.

## Segunda rodada (escrita em 26/12/2026, antes de calcular)

Respostas do operador: vende para loja ou para outra pessoa, **quem pagar mais**; cartas soltas e produtos fechados; português e inglês. Mandou quatro fotos de leilões da Liga.

**Conta honesta**, usada como principal daqui em diante: paga o maior entre o preço de mercado e o menor anúncio, e no fim vale o menor dos dois.

- **CARTA-4, um mercado que elas nunca viram.** As criaturas estudam só cartas em inglês, como antes, e são julgadas nas cartas **japonesas** (US$ 5 ou mais), nas mesmas 17 compras de 6 meses. Passa se, na conta honesta, a nota ficar 3 pontos acima da melhor das três regras e acima de 50 em pelo menos 14 das 17.
- **CARTA-5, só para descrever:** a nota separada em cartas soltas e produtos fechados.
- **CARTA-6, resposta rápida.** A mesma prova com guarda de **1 mês** em vez de 6: 22 compras, de fevereiro de 2025 a novembro de 2026, que não se cruzam. Conta honesta. Passa se ficar 3 pontos acima da melhor regra, com t ≥ 2 e acima de 50 em pelo menos 17 das 22.
- **Se a CARTA-6 passar,** lacro os palpites com os preços de 25/12/2026, para corrigir com os de 25/01/2027. O lacre **passa** com nota de pelo menos o pior mês da prova, arredondado para baixo de 5 em 5 (nunca menos de 52), e **cai** com 50 ou menos.

## Acrescentado depois de ver os resultados (26/12/2026, 23:42 UTC)

- Opção `menor`: estudar e julgar pelo menor anúncio do dia contra o menor anúncio do fim. Criada ao conferir se um teste por fotos no Brasil funcionaria; derrubou a conclusão das duas primeiras rodadas.
- Rival "anúncio longe do mercado (barato)". É o contrário de um que já existia.
- `lacre.mjs corrige` passa a mostrar também a nota pelo menor anúncio, só para informar. A régua do lacre não mudou.
