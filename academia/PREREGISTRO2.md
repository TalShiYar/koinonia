# Academia, segunda rodada: critérios lacrados antes da prova

Data: 27/12/2026. Este arquivo e o código (motor 2) entram no mesmo commit, antes de qualquer prova julgada.

## A pergunta

Na primeira rodada a turma empatou com um programa humano (Operon), falhou nos pulsares, e nem o debate nem a escola ajudaram.
O maior defeito era este: ela se apaixonava por imitações, fórmulas erradas que quase acertam.
O motor 2 foi feito para consertar isso. Consertou?

## O exame

SRSD-Feynman (Matsubara e outros, 2022, arXiv 2206.10540): 120 leis das Lições de Física de Feynman, em unidades reais, 30 fáceis, 40 médias e 50 difíceis. É público e foi feito por outras pessoas.
Recorde publicado nesse artigo: PySR, 32 de 120 leis exatas (60%, 30%, 4%). Depois uDSR, 24 de 120. Eles tiveram até 24 horas por lei.

## O que já vi antes de lacrar

- Treinei em 54 leis minhas de química, biologia, engenharia e física, mais as 16 provas da primeira rodada. No treino, a turma fecha 53 das 54. Na primeira passada, antes de eu mexer, eram 19 de 32.
- Do exame, vi só as respostas de duas questões fáceis (i.12.1 e i.12.4), usadas para testar o programa que corrige. Nenhuma outra foi aberta, e o motor não rodou em nenhuma outra.
- **Eu conheço as leis de Feynman, como qualquer estudante de física, e fui eu que desenhei as especialistas.** Escolhi ferramentas gerais (razões, somas, exponenciais, senos, diferenças), mas não posso provar que essa memória não me guiou. Os autores dos outros programas também conheciam essas leis.
- Debate e escola, no treino (53 leis, umas 14 medições, 2% de erro): o debate ganhou 12 e perdeu 1. A escola ganhou 1 e perdeu 0, ou seja, quase nada.
- Pulsares: com a escola a turma acerta, sem a escola erra. O peso da escola foi escolhido sabendo disso. Só existem 12 pulsares desse tipo, então turmas diferentes recebem os mesmos dados.

## Provas

1. **Exame completo.** Cada lei: medições de treino do exame, sem erro de medida, 60 segundos, um núcleo de processador. Uma resposta só. Quando a turma sabe que não fechou (ela confere em medições de treino que não usou), tem uma segunda chance de 60 segundos, com os moldes das leis que ela mesma fechou.
2. **Rival na mesma máquina.** Operon, as mesmas medições, 60 segundos, um núcleo.
3. **Poucas medições.** As mesmas 120 leis, com 3 medições por variável + 5 e 2% de erro. Quatro braços: com e sem debate, com e sem escola.
4. **Escada antiga.** Kepler, hidrogênio, luz antiga e pulsares, turmas 201 a 204, com e sem escola; e as 12 surpresas da primeira rodada, turmas 201 e 202. São provas já vistas: medem só se o resultado se repete.

## O que é acertar

- Exame completo: erro relativo até 1e-6 em 95% das medições de teste **e** erro até 1e-3 em 99% de 2000 pontos numa faixa 3 vezes mais larga para cada lado, fora de onde houve medição. Imitação cai aí.
- O rival é julgado com régua mais frouxa (1e-4 e 1e-2) e com a regra generosa: vale qualquer fórmula da lista final dele.
- Poucas medições: a forma está certa se, reajustando só os números, ela fica exata nas medições de teste (95% dos erros abaixo de 1e-5).
- O recorde publicado usa outro juiz (igualdade simbólica, a menos de uma constante). O meu é parecido e, onde difere, mais severo comigo.

## Regras do placar

- **Vitória clara** sobre o recorde: 40 leis ou mais. **Apertada**: 33 a 39. **Sem vitória**: 32 ou menos.
- **Vitória sobre o Operon local**: pelo menos 10 leis a mais, contra a regra generosa dele.
- **O debate ajuda** se, nas 240 comparações casadas, ele ganha mais do que perde com chance de acaso menor que 5% (teste do sinal). A mesma regra vale para a escola.
- **Degrau aprovado** na escada: 4 de 4 turmas, com escola.

## Apostas

1. Exame completo: 33 ou mais, 97%. 60 ou mais, 75%. 80 ou mais, 40%.
2. Mais leis que o Operon generoso, por 10 ou mais: 85%.
3. O debate ajuda: 85%. A escola ajuda nas poucas medições: 30%.
4. A escola fecha pelo menos uma lei na segunda chance que o controle sem escola não fecha: 50%.
5. Escada: os quatro degraus aprovados, 90%.

## Limites

- As leis do exame são conhecidas há décadas. Ganhar aqui é redescobrir melhor que os outros programas do artigo, não descobrir física nova.
- O artigo é de 2022. Programas mais novos podem ter ido além de 32; procurei pouco e não achei uma tabela comparável.
- Ganhar de um programa feito por humanos não é ganhar dos humanos.
