# Academia, segunda rodada: resultados

Regras e apostas: `PREREGISTRO2.md` (exame, rival, escada) e `PREREGISTRO3.md` (escola e debate). Data: 27/12/2026.

## Em uma linha

A turma achou **106 das 120 leis** do exame público SRSD-Feynman. O melhor programa publicado que encontrei acha 65.

## 1. O exame

| | 30 fáceis | 40 médias | 50 difíceis | total |
|---|---|---|---|---|
| **Academia, motor 2** | **30** | **39** | **37** | **106** |
| Academia, sem a segunda chance | 30 | 38 | 36 | 104 |
| MOSAIC-SR (2026, publicado) | 25 | 22 | 17 | 65 |
| PySR com medições normalizadas (publicado) | 27 | 25 | não mediram | — |
| PySR (2022, publicado) | 18 | 12 | 2 | 32 |
| Operon, nesta máquina, regra generosa para ele | 27 | 22 | 12 | 61 |

Os números publicados são médias arredondadas, por isso 25 + 22 + 17 não dá 65 certinho.

Pela regra corrigida (73 ou mais), é **vitória clara**. Ela também ganhou nos três grupos, contra o melhor programa de cada um.

### O maior defeito foi consertado?

Neste exame, sim. A turma só ganha ponto se a lei também acerta longe das medições, que é onde uma imitação se entrega. Das 91 leis que não se parecem com nada do treino, ela acertou 83.

### O que diminui essa vitória

- **Eu conheço as leis de Feynman e desenhei as especialistas.** Não posso provar que essa memória não me guiou. Isto é redescobrir leis conhecidas, não é física nova.
- **Os juízes são diferentes.** Os números publicados usam igualdade de símbolos e média de várias sementes. O meu usa erro de 1e-6 dentro e 1e-3 fora da faixa, uma semente e uma segunda chance. Sem a segunda chance são 104.
- **42 das leis são só produtos de potências**, que a turma fecha numa conta direta.
- 29 das 120 se parecem com alguma lei do treino (acertou 23).

### Erros meus no lacre

- Escrevi que o recorde era 32. Era 65. Corrigi antes de abrir o gabarito, o que tornou a vitória mais difícil.
- O programa lacrado escolhia entre a primeira e a segunda resposta olhando o erro nas medições de **teste**, que a turma não pode ver. Refiz a escolha só com as medições de treino (`escolhe_final.mjs`). Deu os mesmos 106.

### Erros do exame

São quatro questões. Conferi as 9000 linhas de cada uma. Pela regra, contam como erro meu.

- **i.34.14:** as medições foram feitas com a coluna `x1` no lugar da velocidade da luz. A lei da turma bate com as medições em 1e-16; o gabarito erra até 0,41.
- **bonus.13:** as medições ignoram a coluna `x0`. A lei da turma bate com erro máximo de 3e-7.
- **iii.15.12:** 7030 das 8000 medições de treino são zero, por arredondamento do computador de quem fez o exame. Ninguém conseguiria acertar.
- **iii.9.52:** o gabarito não bate com as medições, e a parte do seno é pequena demais para aparecer nelas.

## 2. O rival na mesma máquina

O Operon recebeu as mesmas medições, um núcleo e 60 segundos por lei.

- Resposta única: **59 de 120**. Pela regra generosa, em que vale qualquer fórmula da lista final dele: **61**.
- A turma acertou 45 leis que ele errou. Ele não acertou nenhuma que ela tenha errado.
- Ele foi julgado com régua mais frouxa que a dela (1e-4 e 1e-2).
- Na lei iii.14.14 o programa dele quebrou, porque só aceita números até 1e38. Consertei a favor dele, depois do lacre, e rodei de novo: errou.
- Comecei a rodar o rival uma vez, parei para usar a máquina e recomecei do zero. Não olhei as respostas antes de recomeçar.

## 3. A escada

| degrau | rodada 1 | agora, com escola | agora, sem escola |
|---|---|---|---|
| luas (Kepler) | 8 de 8 | 4 de 4 | 4 de 4 |
| luz do hidrogênio | 8 de 8 | 4 de 4 | 4 de 4 |
| luz antiga do universo | 6 de 8 | 4 de 4 | 4 de 4 |
| **pulsares** | **5 de 8** | **4 de 4** | **0 de 4** |
| 12 leis surpresa | 17 de 24 | 24 de 24 | não medi |

**Os quatro degraus foram aprovados.** Sem a escola, os pulsares falham nas quatro turmas: ela fica com `1/cos(e)³`, uma imitação.
Dois avisos. Todas são provas já vistas. E escolhi o peso da escola sabendo que ele resolvia os pulsares; como só existem 12 pares desse tipo, as quatro turmas veem os mesmos dados.

## 4. O debate e a escola

Aqui a turma recebe poucas medições (3 por grandeza, mais 5) e com 2% de erro.

**Primeira tentativa, código lacrado em 16109fd, nas 120 leis do exame: não provou nada.**

| | com escola | sem escola |
|---|---|---|
| **com debate** | 83 | 84 |
| **sem debate** | 82 | 82 |

O debate ganhou 5 disputas e perdeu 2 (acaso 23%). A escola ganhou 1 e perdeu 2. Na segunda chance do exame ela também não fechou nada que o controle sem escola não fechasse.

**O conserto.** No treino apareceram dois defeitos da escola: a turma mexia nos números que o molde já trazia certos, e o molde errava a potência de dez quando as unidades mudavam. Consertei e lacrei de novo (`PREREGISTRO3.md`, commit 93156fa) antes de rodar 12 leis inéditas, as "ciências gêmeas": outra ciência, outras grandezas, mas o desenho de uma lei já estudada.

| acertos em 48 | com escola | sem escola |
|---|---|---|
| **com debate** | **29** | 17 |
| **sem debate** | 21 | 14 |

- **A escola ajuda:** ganhou 13 disputas e perdeu 1 (acaso 0,1%), com vantagem em 4 leis.
- **O debate ajuda:** ganhou 12 e perdeu 1 (acaso 0,2%), com vantagem em 4 leis.
- **A escola não atrapalha:** nas 120 leis do exame, no código novo, fez 86 contra 84.

**O que isto não prova.** As gêmeas foram feitas para a escola: mostram que ela reconhece um desenho que já viu, não que ajuda em qualquer ciência. No treino, tirando o molde da própria lei, ela empatou (65 contra 63 em 106). As quatro sementes repetem as mesmas leis, então a conta do acaso é otimista. E quatro das 12 gêmeas ninguém resolveu: reação que se acelera sozinha, altura do Sol, mola e fumaça.

## 5. Além dos livros: a beirada da elipse

Não existe fórmula exata e curta para o tamanho da volta de uma elipse. Dei à turma a volta calculada com 14 casas e pedi a melhor fórmula de cada tamanho. "Peças" são números, letras e contas. Ganha o menor erro **no pior caso**. Não houve aposta lacrada aqui.

| quem | peças | maior erro |
|---|---|---|
| Zafary: (4/π)^h | 3 | 0,13% |
| **turma: 1,273^(h^0,9881)** | **5** | **0,044%** |
| Ramanujan, 1914, a primeira | 6 | 0,42% |
| Ramanujan, 1914, a segunda | 14 | 0,040% |
| **turma** | **15** | **0,0040%** |
| **turma** | **19** | **0,00144%** |
| Ramanujan com o remendo de Cantrell | 20 | 0,00145% |
| ELIP curta, 2026 (arXiv 2610.28689), usa ln | 20 | 0,00068% |

Aqui, volta = π(a + b) · F, com h = ((a − b)/(a + b))². Todas as fórmulas estão em `resultado_elipse.json`.

- **Ganha de Ramanujan no pior caso.** Com 5 peças ela erra 9 vezes menos que a primeira dele. Com 15, erra 10 vezes menos que a segunda.
- **Perde para ele nas elipses quase redondas, e feio.** Num lado o dobro do outro, a segunda dele erra 0,00000005% e a de 15 peças da turma erra 0,003%.
- **Não é recorde.** Perto de 20 peças ela só empata com Cantrell e perde da ELIP. Com mais peças, já há fórmulas publicadas milhares de vezes mais exatas.
- **Não sei se é novidade.** A de 3 peças que ela achou (1,274^h) é quase a de Zafary. Procurei as outras em dois catálogos e em artigos recentes e não achei, mas isso não prova que ninguém as escreveu. A forma da fórmula de Zafary eu escrevi de memória; o catálogo que li só descreve o que ela faz nas pontas, e confere.

## 6. As apostas

| aposta | confiança | deu |
|---|---|---|
| 33 ou mais no exame | 97% | sim: 106 |
| 60 ou mais | 75% | sim |
| 80 ou mais | 40% | sim |
| 10 ou mais acima do Operon generoso | 85% | sim: 45 |
| o debate ajuda nas 120 | 85% | **não**: 5 a 2, pode ser acaso |
| a escola ajuda nas 120 | 30% | não: 1 a 2 |
| a escola fecha uma lei na segunda chance que o controle não fecha | 50% | **não** |
| os quatro degraus aprovados | 90% | sim |
| terceira prova: a escola ajuda nas gêmeas | 85% | sim: 13 a 1 |
| terceira prova: o debate ajuda nas gêmeas | 65% | sim: 12 a 1 |
| terceira prova: a escola não atrapalha nas 120 | 80% | sim: 86 contra 84 |

## 7. O que ainda está ruim

- 14 leis do exame continuam sem resposta. Quatro delas são defeito do exame.
- Na luz antiga do universo a turma às vezes pendura um enfeite, como `f^3,004` no lugar de `f³`. A regra conta como certo, mas não é bonito.
- A escola só ajuda quando o desenho já é conhecido. Ela ainda não junta dois desenhos para fazer um novo.
- Nada aqui é física nova. O próximo passo de verdade é uma pergunta sem resposta nos livros.

## Como conferir

As respostas estão em `provas2/`. O código do exame é o do commit 16109fd e o da terceira prova é o do 93156fa. O código de hoje, rodado de novo no exame, faz os mesmos 104 na primeira passada.
