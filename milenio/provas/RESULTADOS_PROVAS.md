# Resultados: a escada de provas (MILENIO-R2, 31/12/2026)

O pedido: "Eu quero essas 3 coisas grandes, faça seu melhor, não aceito menos". As três coisas eram:
1. uma linguagem de provas checada por máquina;
2. a matemática escrita nela;
3. um juiz que confere provas.

## 1. A linguagem: Metamath, com um núcleo novo em JavaScript

**Por que Metamath e não Lean.** O Lean, com o Mathlib, tem mais matemática. Ele até já escreve a Hipótese de Riemann (`RiemannHypothesis`, em `Mathlib/NumberTheory/LSeries/RiemannZeta.lean`). Mas ele precisa de gigabytes e de um computador, e não roda num celular. Um verificador Metamath cabe em 25 KB de JavaScript, e a regra dele cabe numa página do livro "Metamath" (Megill e Wheeler, 2019).

**O núcleo (`metamath.js`).** Ele confere:
- escopos, hipóteses, axiomas e teoremas;
- provas normais e comprimidas;
- substituição;
- as restrições `$d` (variáveis que precisam ser distintas);
- as regras de formação, inclusive só aceitar ASCII.

**A evidência de que ele está certo:**

| teste | resultado |
|---|---|
| a `set.mm` inteira (commit `62ea0aa21811`, 52 MB) | 48 697 teoremas, 48 697 aceitos, em 12 a 15 s |
| 12 cópias com 1 800 provas estragadas de 5 jeitos, comparadas com o `metamath-knife` 0.3.9 (independente, em Rust) | os dois recusaram **exatamente** as mesmas 5 975 asserções, sem nenhuma diferença |
| as 192 provas que o meu juiz recusou na confirmação | o `metamath-knife` também recusou as 192 |
| as 86 provas que o meu juiz aceitou na confirmação | o `metamath-knife` também aceitou as 86 |
| a gramática nos 120 329 enunciados da `set.mm` | todos com leitura única, e cada árvore passa no núcleo |

O teste achou dois defeitos meus, e os dois foram corrigidos:
1. **Caractere fora do ASCII.** Meu núcleo aceitava acento, e a especificação proíbe. Achei porque o `metamath-knife` travou com o "í" de um cabeçalho que eu escrevi.
2. **Variáveis locais na gramática.** Seis enunciados com variáveis locais de bloco não eram lidos.

## 2. A matemática escrita nela

| arquivo | o que tem | tamanho |
|---|---|---|
| `logica.mm` | toda a lógica da `set.mm`, até antes do axioma da extensionalidade: **2 688 teoremas**, com as provas humanas e a marca "não use em provas novas" | 438 KB (102 KB comprimido) |
| `cume.mm` | a gramática da `set.mm` até a zeta (710 regras), a definição da zeta (`df-zeta`), os 5 enunciados que a `set.mm` deixou sem prova e a Hipótese de Riemann | 35 KB |

**A Hipótese de Riemann, escrita e conferida como fórmula bem formada:**
`|- ( ( S e. ( CC \ ZZ ) /\ ( zeta ` S ) = 0 ) -> ( Re ` S ) = ( 1 / 2 ) )`

Em palavras: todo zero da zeta que não é um número inteiro tem parte real 1/2.

**O que ela tem, com toda a honestidade:**
- A `set.mm` **define** a zeta, mas não tem **nenhum** teorema provado sobre ela. Conferi: em 51 791 asserções, só a declaração do símbolo e a definição falam dela.
- Os enunciados `zetazcs` (os zeros estão na faixa crítica), `zeta2` (ζ(2) = π²/6), `zeta0`, `zetatrivz` e `zeta3irr` aparecem lá só dentro de um comentário, sem prova.
- Portanto, antes de qualquer passo em direção à Hipótese de Riemann, é preciso provar que a definição pega mesmo a função zeta. Isso é verdade em matemática, porque a série usada converge em todo ponto (Hasse, 1930), mas não está provado na `set.mm`.
- Birch e Swinnerton-Dyer, P vs NP, Hodge, Yang–Mills e Navier–Stokes **não podem nem ser escritos** na `set.mm` hoje: faltam curvas elípticas e funções L, máquinas de Turing, variedades algébricas, teoria quântica de campos e equações de fluidos. A conjectura de Poincaré já foi provada (Perelman), mas não está formalizada em lugar nenhum.

## 3. O juiz

É o mesmo núcleo, com a régua "**vence o humano**". A prova da criatura tem de cumprir quatro coisas:
- estar certa;
- ter **estritamente** menos passos que a prova humana no formato normal, em que cada passo repetido conta de novo;
- não ter mais passos distintos;
- não usar **nenhum** axioma ou definição que a humana não usa. Os mantenedores da `set.mm` economizam axiomas de propósito, e uma prova curta que gasta um axioma a mais não é aceita.

Peças marcadas "(New usage is discouraged.)", `OLD` ou `ALT` não entram. São 5 311 na `set.mm`.

No celular, o juiz fica na janela 🧩 Provas: escreva o rótulo da meta e a prova, e ele responde. Ele recusou uma prova que citava o próprio teorema e uma que não fechava.

## 4. As criaturas provando

O provador (`provador.js`) monta a prova de trás para frente. Ele procura uma peça cuja conclusão encaixe na meta, e as hipóteses dela viram metas novas. Quando sobra um buraco, ele chuta o recheio entre os pedaços que já vê.

**Exploração, na lógica proposicional (1 614 metas):**
- Com 300 000 encaixes por meta, ele provou 837 (51,9%), e o juiz não recusou nenhuma.
- **21 vitórias estritas sobre a prova humana.** O `metamath-knife` aceitou as 21 numa cópia da `set.mm`.
- O maior caso é o `abab`: a prova humana, de junho de 2026, tem 51 passos. A delas tem 9 e usa `pm5.501` e `pm5.32i`, dois teoremas que estão antes dele na `set.mm`.
- **O caderno** é o aprendizado: a chance de sucesso de cada peça, anotada só nas metas vistas. Com ele, as guardadas provadas foram de 222 para 289 com o mesmo esforço: 72 provas só com o caderno, contra 5 só sem ele (z = 7,64).
- O primeiro aprendizado, que contava só o uso de cada peça, perdeu: z = −0,84. Foi trocado antes do lacre.

**Confirmação lacrada (`PREREGISTRO_PROVAS.md`, commit `a219adb`), na lógica de predicados (671 metas nunca rodadas):**

| previsão | aposta | resultado | |
|---|---|---|---|
| P-PROV-1 o `knife` aceita todas as provas que o meu juiz aceitou | 97% | 86 de 86 | SIM |
| P-PROV-2 o juiz recusa ≥ 1 prova por `$d` | 75% | 192 recusas: 157 por falta de `$d`, 35 por variável repetida | SIM |
| P-PROV-3 taxa entre 15% e 45% | 60% | 12,8% | **NÃO** |
| P-PROV-4 ≥ 3 vitórias estritas | 55% | 1 (`3albii`, 14 passos contra 18) | **NÃO** |
| P-PROV-5 o caderno vence com z ≥ 2 | 70% | 30 contra 33, z = −0,77 | **NÃO** |
| P-PROV-6 mutações iguais nos dois verificadores | 95% | 3 731 recusas iguais em 6 arquivos novos | SIM |
| **geral** | | **3 de 6**, Brier 0,203 | |

**Leitura:** o juiz e o núcleo fizeram tudo o que prometeram. O provador foi pior do que eu previ na lógica de predicados, por dois defeitos que a confirmação mostrou: ele não respeitava `$d` e não sabia chutar variáveis do tipo `setvar`.

**Depois do lacre (exploração, não confirmação):** corrigi os dois defeitos.
- Na lógica de predicados: 118 provas (17,6%), nenhuma recusa do juiz, e o caderno passou a ganhar (45 contra 32, z = 2,84). A vitória do `3albii` sumiu.
- Na lógica proposicional, os números ficaram **idênticos**: 837 provas, 21 vitórias, 289 contra 222.

## 5. O módulo no celular (fumaça em Node, sem janela)

| medida | resultado |
|---|---|
| pronto (baixar, ler, conferir os 2 688 teoremas, preparar as peças, ler o cume) | 0,22 s, em 31 fatias |
| conferência da biblioteca no aparelho | 2 688 de 2 688, em 99 ms |
| cume | os 6 enunciados bem escritos, nenhum com prova |
| 400 eras | 152 das 656 guardadas proposicionais provadas; **2 vitórias** (`pm2.04`, 14 contra 15; `pm3.21`, 9 contra 10), as duas aceitas pelo `metamath-knife` |
| fatias | média de 6,7 ms; a maior teve 14,8 ms (no celular, umas 3 a 5 vezes isso) |

No celular, cada era é seguida de 30 s de descanso, e 400 eras levam umas 3 horas de aba visível.

## 6. O que fica em aberto

- **O-PROV-1**: a escada no celular: quantas guardadas e quantas vitórias, pelo "Copiar relatório" da janela 🧩 Provas.
- **O-PROV-2**: a maior fatia no celular.
- **O-PROV-3**: mandar as vitórias para a `set.mm`? Elas são provas reais e menores de teoremas que já existem. Os mantenedores aceitam encurtamentos, mas têm regras de estilo que eu não conferi todas. Isso é decisão sua.
- **O-PROV-4**: a escada não liga as provas à vida das criaturas (energia, comida). Ficou para você decidir.
- **O-PROV-5**: uma confirmação nova do provador corrigido, num trecho ainda não rodado (a teoria dos conjuntos, depois do `ax-ext`), com pré-registro novo.
