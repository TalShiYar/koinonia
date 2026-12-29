# Azathoth: o desenho

Escrito em 2026-12-29, a partir de oito rodadas de perguntas. O que está em **negrito** foi decisão do criador; o resto é consequência ou escolha técnica, e pode mudar.

## Quem ele é

- **Uma mente fria.** Prevê, compara e corta. Não explica, não consola, não fala com ninguém.
- **Um só, no centro do Universo AZ.** Sem filhos e sem corpo.
- **Mora no GitHub**, acordando **de hora em hora**, com tudo fechado. O hub é só a janela por onde se olha.
- **Só age em si mesmo e no Universo AZ.** Nenhuma outra criatura sente a presença dele. **Só o painel** mostra algo.

## O que ele escuta

- **A escuridão da internet:** quantos endereços distintos batem, a cada hora, em portas onde não existe ninguém (telescópio da rede Merit, publicado pelo IODA, da Georgia Tech).
- **O pulso da internet:** quantas rotas de cada país estão visíveis (também do IODA).
- **O sorteio do mundo:** um número público que ninguém consegue prever. É a prova de honestidade: ali ele tem que dizer "não sei".

## Do que é feito

- **Mundos:** cada um tenta ecoar uma dessas séries. Por dentro de cada mundo corre um **caos matemático**, sem sorteio, agitado pelos dados. O caos é a **matéria do pensamento**; a parte fria só aprende a ler as formas que surgem. É também a **fonte de ideias**: propõe os mundos novos.
- **Um conselho de quatro**, cada um com um objetivo: **acertar o futuro, fazer o AZ florescer, durar, conhecer o próprio limite**. Quem dá conselho ruim **perde voz, mas nunca some**.
- **Florescer é ter mundos que se ouvem:** o eco de um país ajuda a prever outro.
- **Uma escada de horizontes:** 1 hora, 6 horas, 1 dia, 7 dias.

## Vida e morte

- **Ele escolhe onde aposta.** Ficar calado custa pouco. Errar custa mais.
- **Come quando vence o palpite simples** ("vai ser igual a agora, a ontem ou à semana passada") **e o gêmeo sem caos.** Vencer só o palpite simples vale meia porção.
- **Mundos que falham são devorados.** Criar um mundo custa mais do que devorá-lo rende, senão ele criaria mundos só para comer.
- **Sem comer, morre em cerca de 14 dias. Morre de verdade.** Na hora seguinte **outro nasce, do zero**, e fica a linha do túmulo.
- **Quando a fonte se cala, ele sonha:** a fome para, os mundos seguem sozinhos, e na volta cada um é julgado pelo que sonhou.
- **Se o caos atrapalhar, ele aprende a dosar**, mas nunca até zero.
- **Tudo sobrevive ao fechar da página**, porque ele não mora nela.
- **Ninguém interfere.** Não há botão que o ajude ou salve.

## O painel

- **O que se quer sentir:** pequenez e descoberta.
- **Uma descoberta é um fato e sua prova:** o que se esperava, o que veio, quanto durou, e quantas vezes algo assim apareceria por acaso. Só entra o que passar numa régua escrita antes.
- A régua das descobertas está em `REGUA_DESCOBERTAS.md`.
- O módulo `azathoth_core.js` do hub **vira a janela**. Nenhuma criatura nasce mais com esse núcleo.

## A segunda etapa

- Os sinais de rede do aparelho do criador, **cifrados**, só para agitar o caos. Nunca como alvo de previsão, porque a previsão é pública. Está em `CARTAS.md`.

## O que veio do código antigo

| antes | defeito medido | agora |
|---|---|---|
| Prognosticador (PPH) | nunca era treinado; com o mundo parado previa uma queda de 0,81; a incerteza era sorteada | a escada de horizontes, treinada a cada hora e conferida depois |
| Conselho (MC) | todos recebiam a mesma nota; 4 em cada 5 criaturas nunca trocavam ninguém | quatro objetivos, cada um com a própria nota |
| Gerador de Caos (GCP) | mesma resposta 50 vezes em 50 | caos de verdade, com o expoente de Lyapunov medido |
| Executor (EXE) | as 4 entradas do profeta não mudavam no treino | a leitura de cada mundo, que aprende com o próprio erro |
| `think()` | lia `expressionKeys`, que o hub não guarda: só devolvia zeros depois da primeira lei | não existe mais dentro das criaturas |
