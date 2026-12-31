# Pré-registro: a escada de provas (MILENIO-R2)

**Data:** 31/12/2026. Escrito e commitado **antes** de rodar qualquer coisa no trecho de confirmação.

**O pedido do operador:** "Eu quero essas 3 coisas grandes, faça seu melhor, não aceito menos". São as três que faltavam para as criaturas tentarem provar:
1. uma linguagem de provas checada por máquina;
2. a matemática escrita nela;
3. um juiz que confere provas, e não acertos.

## O que foi feito e conferido antes deste lacre (exploração, declarada)

| peça | arquivo | sha256[:16] |
|---|---|---|
| núcleo Metamath (verificador) e gramática | `metamath.js` | 0b7748617246308e |
| provador das criaturas | `provador.js` | 44502e428bda1f7a |
| bancada | `bancada_provas.mjs` | d33fef4802602755 |
| a biblioteca: `set.mm`, ramo `develop`, commit `62ea0aa21811` | não vai ao repositório (52 MB) | 36f7e40d61227f1a |

- **O núcleo confere a `set.mm` inteira:** 48 697 teoremas, 48 697 aceitos, em 14 s.
- **O núcleo concorda com um verificador independente.** O `metamath-knife` 0.3.9 foi compilado do GitHub. Em 6 cópias da `set.mm`, 900 provas foram estragadas de 5 jeitos: letra trocada, rótulos trocados, passo guardado apagado, símbolo trocado no enunciado e `$d` apagado. Os dois recusaram exatamente as mesmas 2 244 asserções, sem nenhuma diferença.
- **A gramática** lê os 120 329 enunciados da `set.mm` com leitura única, e cada árvore passa no núcleo como prova de sintaxe.
- **A Hipótese de Riemann está escrita na linguagem e bem formada:** `|- A. s e. ( CC \ ZZ ) ( ( zeta ` s ) = 0 -> ( Re ` s ) = ( 1 / 2 ) )`. Ela usa o `df-zeta` da `set.mm`.
- **Exploração na lógica proposicional** (de `idi` a `ax-gen`: 1 614 metas não desencorajadas):
  - Com 300 000 encaixes por meta, o provador fechou 837 (51,9%). O juiz não recusou nenhuma prova.
  - **21 vitórias estritas sobre a prova humana.** As 21 provas foram trocadas numa cópia da `set.mm`, e o `metamath-knife` aceitou tudo.
  - O maior caso é o `abab`: 9 passos contra 51.
- **Mudanças feitas depois de olhar a exploração:**
  1. As peças desencorajadas (`(New usage is discouraged.)`, `OLD`, `ALT`) foram excluídas.
  2. A régua de vitória ficou estrita: passos normais estritamente menos, passos distintos não mais, e nenhum axioma ou definição que a prova humana não usa.
  3. O aprendizado trocou a contagem de uso, que perdeu (z = −0,84), pela chance de sucesso de cada peça, que ganhou: 289 contra 222 nas guardadas, z = 7,64.

## A régua (igual para tudo o que vem)

- **Meta:** um teorema da `set.mm` que não é desencorajado. A criatura só pode usar o que vem antes dele na base, e nunca ele mesmo.
- **Prova:** uma lista de rótulos que o núcleo confere do zero.
- **Vence o humano** se a prova da criatura cumprir quatro coisas:
  - estiver certa;
  - tiver estritamente menos passos no formato normal que a prova humana;
  - não tiver mais passos distintos;
  - não usar nenhum axioma ou definição que a humana não usa.
- **Vistas e guardadas:** 60% e 40%, pelo hash FNV-1a de `"provas#" + rótulo`. O aprendizado só olha as vistas.

## O trecho de confirmação (nunca rodado)

A lógica de predicados, de `ax-gen` até `ax-ext`: 671 metas não desencorajadas.

O comando é `node bancada_provas.mjs set.mm ax-gen ax-ext 300000 conf_pred.json 30000`. O provador não confere `$d`, que aparece neste trecho e não aparecia na lógica proposicional. Ele também não chuta recheio de variáveis do tipo `setvar`.

## Previsões lacradas

| id | previsão | aposta |
|---|---|---|
| P-PROV-1 | O `metamath-knife` aceita **todas** as provas aceitas pelo meu núcleo, trocadas numa cópia da `set.mm` | 97% |
| P-PROV-2 | O juiz recusa pelo menos 1 prova entregue pelo provador, por `$d` | 75% |
| P-PROV-3 | A taxa de metas provadas fica entre 15% e 45% | 60% |
| P-PROV-4 | Pelo menos 3 vitórias estritas sobre a prova humana | 55% |
| P-PROV-5 | Nas guardadas, com 30 000 encaixes, o aprendido vence o neutro com z ≥ 2 | 70% |
| P-PROV-6 | Nenhuma prova aceita pelo meu núcleo é recusada pelo `metamath-knife`, e nenhuma recusada pelo meu núcleo é aceita por ele: as mutações dão o mesmo resultado nos dois | 95% |

Para P-PROV-6, repito o teste de mutação (6 arquivos, sementes 11 a 16) depois da confirmação.

## O que este trabalho não é

Não é uma prova de nenhum problema do milênio. O cume da escada (a Hipótese de Riemann) está escrito e o juiz sabe conferir uma prova dele. Entre a lógica proposicional e o cume, há uns 26 000 teoremas de análise na `set.mm`, e a parte que ligaria a zeta aos zeros (`zetazcs`, `zeta2`, `zetann`, `zetatrivz`) **nem a `set.mm` tem**: ela aparece lá só como enunciado comentado, sem prova.
