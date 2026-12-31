# M.I.L.Ê.N.I.O. — resultados da 1ª rodada (curvas + zeta)

31/12/2026. As previsões estão em `PREREGISTRO.md`, que foi para o repositório (commit `0bbe7b1`) **antes** de os dados da confirmação existirem.

## 1. Placar das previsões lacradas

Dados da confirmação, que ninguém tinha visto: 10 000 curvas de condutor 40 000 a 60 000 (semente 21) e 6 922 zeros de ζ entre t = 6000 e t = 12 000, com matrizes de semente 21 e sal `conf`.

| id | previsão | aposta | o que deu | |
|---|---|---|---|---|
| P-MIL-1 | a_p do módulo = a_p do Python em todos os pares | 97% | 460 000 de 460 000 iguais | ✅ |
| P-MIL-2 | zeros a no máximo 2 da fórmula | 95% | 6 922 achados, 6 921,3 previstos | ✅ |
| P-MIL-3 | regra de 1965 entre 0,74 e 0,82 | 80% | 0,768 | ✅ |
| P-MIL-4 | `2·oA + 3·oB > 5` vence a regra de 1965 com z ≥ 3 | 40% | 0,761, **perde** (z = −1,9) | ❌ |
| P-MIL-5 | ≥ 1 conjectura do compositor vence a regra de 1965 | 60% | 8 103 vencem o acaso, **0** vencem a regra | ❌ |
| P-MIL-6 | a lei de dois espaçamentos vence Wigner com z ≥ 3 | 80% | 0,604 contra 0,570, z = 5,0 | ✅ |
| P-MIL-7 | regra de Wigner entre 0,57 e 0,61 | 80% | 0,570 (no limite) | ✅ |
| P-MIL-8 | `|oA + oB − 20| < 7` separa zeros de GUE grande com z ≥ 3 | 60% | 0,524, z = 3,9 | ✅ |
| P-MIL-9 | nenhuma conjectura passa a régua na `zeta_gue` | 85% | 0 de 20 000 | ✅ |
| P-MIL-10 | variância dos espaçamentos entre 0,148 e 0,168 | 85% | 0,157 | ✅ |

8 de 10 acertaram. Nota de Brier: 0,089. Quanto menor, melhor; chutar 50% em tudo dá 0,25. As duas que erraram são as que eu menos apostava, e erraram para o mesmo lado: **nas curvas novas, ninguém venceu a regra de 1965.**

## 2. O que isso quer dizer

**A conta do módulo está certa.** Os a_p batem um por um com uma contagem feita em outra linguagem. Os zeros batem com a fórmula de Riemann–von Mangoldt. Isso era o que podia derrubar a rodada, e não derrubou.

**Curvas: a regra de Birch e Swinnerton-Dyer (1965) não foi vencida nos dados novos.** Na exploração, pesar mais os primos grandes (`2·oA + 3·oB`) ganhava da regra por pouco. Essa vantagem encolhe quando o condutor cresce:

| condutor | regra de 1965 nos guardados | `2·oA + 3·oB` contra a regra |
|---|---|---|
| 5 000 – 15 000 (exploração) | 0,872 | z de 3,7 a 6,0 |
| 10 000 – 40 000 (exploração) | 0,808 a 0,812 | z de 1,9 a 3,7 |
| 40 000 – 60 000 (confirmação) | 0,768 | z = −1,9 |

Uma explicação possível, **não testada**: os primos são sempre os mesmos (até 200), e o que importa é o primo dividido pelo condutor (as "murmurações" de 2022). Com condutor maior, todos os primos caem no começo dessa escala, e o peso extra deixa de ajudar. O celular usa 10 000 – 40 000, onde a vitória é possível, mas raspando. O mais provável é que lá apareçam muitas leis ABAIXO_DA_TEORIA e quase nenhuma aprovada.

**Zeta: a lei de dois espaçamentos vence Wigner em zeros novos** (z = 5,0). Isso é a "rigidez" de Dyson e Mehta: a soma de dois espaçamentos vizinhos varia menos nos zeros do que nas matrizes GOE. Mas o compositor sozinho não achou a lei nas 20 000 tentativas da confirmação: a melhor chegou a z = 3,0, sem passar. Na exploração, com os zeros até 6000, ele achou de 1 a 8. Então a lei existe, mas é difícil de achar. No celular, vai depender de sorte e de eras.

**zeta_gue: o efeito de 2006 aparece, mas é fraco demais para a régua do museu.** Os zeros têm espaçamentos mais regulares que as matrizes GUE grandes: variância 0,157 contra 0,182. Isso é o que Bogomolny, Bohigas, Leboeuf e Monastra (2006) explicaram: em altura finita os zeros se parecem com matrizes **pequenas**. A melhor lei acerta 52,4% (z = 3,9), mas a régua do museu pede 55%. Com as regras de hoje, **ninguém consegue vencer essa sala.** Ela fica como a sala do problema em aberto.

## 3. O que mais se mediu

- **Uma armadilha achada na bancada.** Na 1ª amostra, 130 de 460 000 a_p divergiram (curva 38577, cujo a6 = −759 521 756 940 597 799). O erro era da bancada, não do módulo: os coeficientes passavam de 2^53 e o JSON os lia como número com vírgula. Contando na mão, o Python estava certo. Por isso **o Worker manda os coeficientes como texto**, e o módulo usa BigInt quando o número é grande. Com texto: 100% iguais em 4 amostras.
- **A base de Cremona do espelho foi conferida.** Em 300 curvas sorteadas, o sinal da equação funcional, calculado na bancada, bate com a paridade do posto da tabela. L(E,1) dá 0,0000 nas de posto 2.
- **Tempo (Node, neste computador; o celular costuma ser 5 a 10 vezes mais lento):** 0,32 ms por curva (46 primos); zeros de 6000 a 12 000 em 278 ms; 6 900 espaçamentos de matrizes GOE e GUE em 426 ms.
- **Fumaça com o museu de verdade** (`alexandria.js` 1.7.2 em Node, Worker com um Hugging Face falso):
  - As três salas montam.
  - 1 200 leis do compositor, 400 por sala, saem bem escritas. Os termos escritos em símbolos dão a mesma conta que a bancada usa: 30 000 de 30 000.
  - A divisão vistos/guardados calculada pelo módulo é igual à do museu em todos os grupos.
  - 22 pedidos ao Worker para 22 blocos.

## 4. O que mudou no módulo depois do pré-registro

O `milenio.js` lacrado tinha sha `8ad6e94b6fa5f003`. O entregue tem sha `ab0c84c401bed534`. A fumaça achou três coisas, e nenhuma mexe na matemática que a bancada usa:

1. **Pedido repetido.** Um bloco de curvas já baixado, mas ainda na fila de contas, seria pedido de novo ao Worker a cada 20 s. Agora o módulo lembra o que está na fila.
2. **Fatia longa.** A montagem fazia tudo numa fatia só (48 ms em Node). Agora cada etapa pesada é uma fatia. A sala das curvas também é montada uma vez só, não duas, porque o módulo calcula a divisão do museu com o mesmo hash e confere depois.
   - A maior fatia caiu para 18 ms em Node. É a própria montagem do museu (`montarExterna`), que não dá para dividir daqui.
   - **Isso torna a previsão O-MIL-5 (≤ 25 ms no celular) provavelmente errada.** No celular, a montagem deve levar de 90 a 180 ms, uma vez por sala por sessão. A previsão fica como foi escrita.

3. **Bloco que sempre falha.** O módulo insistia no mesmo bloco, e a sala das curvas nunca abria. Agora ele passa ao próximo. Se só sobrarem blocos que falham, a sala abre com os que vieram (pelo menos 12), depois de 3 falhas seguidas.

A confirmação rodou de novo com o módulo das correções 1 e 2 e deu os mesmos números (só os tempos mudam). A correção 3 só mexe na escolha do bloco a pedir.

## 5. A rota do Worker contra o Hugging Face de verdade

Uma consulta real, com a sua licença: **o datasets-server recusa ordenar por duas colunas** (erro 422). A primeira versão da rota dependia disso. Sem ordem, uma página pode repetir ou pular curvas da outra.

A rota foi refeita (Worker sha `2d4f4c6f05e87d6a`):
- Ela pede janelas de 20 condutores, que quase sempre cabem numa página de 100 curvas. Uma janela cheia é dividida ao meio.
- Um condutor sozinho pode ter mais de 100 classes. Há 28 assim entre 10 000 e 40 000, e um com 754 na base. Esse vai em páginas ordenadas por `iso_class`, uma coluna só. Se o servidor recusar também isso, a rota lê sem ordem e só entrega o condutor se a conta de classes bater com o total informado pelo servidor.
- Testada contra um servidor falso estrito, que recusa a ordem dupla e embaralha as linhas a cada pedido:

| cenário | resultado |
|---|---|
| o servidor aceita a ordem de uma coluna | 301 de 301 blocos certos; máximo de 37 pedidos (o bloco 235 200, com 1 316 curvas) |
| o servidor recusa toda ordem e devolve sempre na mesma ordem | 301 de 301 certos; máximo de 39 pedidos |
| o servidor recusa toda ordem e embaralha | 272 de 301 entregues certos; os outros 29 recusados com erro, nenhum entregue errado |

**O que ainda não foi testado contra o servidor real:** o filtro `where` e a ordem de uma coluna. Abrir `/curvas?de=10000` depois de publicar responde as duas coisas.

## 6. O que ler no celular

Os itens O-MIL-1 a O-MIL-5 do pré-registro, pelo botão "Copiar relatório" da janela 🏆 Milênio. A sala das curvas só abre depois que o Worker tiver a rota `/curvas` (versão 6), e o Worker só é publicado a partir da `main`.
