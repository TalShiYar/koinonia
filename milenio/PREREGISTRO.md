# M.I.L.Ê.N.I.O. — pré-registro da 1ª rodada (curvas + zeta)

Escrito em 31/12/2026, **antes** de gerar os dados da confirmação. O commit deste arquivo vem antes do commit dos resultados (`RESULTADOS.md`), e a data do git é a prova da ordem.

Código lacrado (sha256, 16 primeiros dígitos):

| arquivo | sha256 |
|---|---|
| `milenio/milenio.js` 1.0.0 | `8ad6e94b6fa5f003` |
| `milenio/bancada/bancada.mjs` | `85954e892e1dcb06` |
| `milenio/bancada/ap.py` | `7fe97d6332e4eed1` |

## 1. O que já foi visto (exploração, não é prova)

Fui honesto com o que olhei antes de escrever isto:

- **Curvas:** rodei a bancada em 4 amostras de 10 000 curvas com condutor entre 10 000 e 40 000 (sementes 1, 11, 12, 13). Toda a faixa 10 000–40 000 já foi vista em parte.
- **Zeta:** rodei os zeros de 10 a 6000 (5 598 zeros) várias vezes, e uma vez de 10 a 1500. **O celular usa exatamente esses zeros.** Por isso o módulo agora põe um sal do aparelho no nome dos grupos: assim os guardados do celular não são os mesmos guardados da bancada. Os zeros em si, porém, são os mesmos.
- **Mudei o projeto depois de olhar.** Isso é o risco de "caminhos que se bifurcam" e precisa estar escrito:
  1. As constantes do compositor eram fixas (−24 a 60). Passaram a ser os quantis de cada termo nas linhas **vistas**, como a régua graduada do museu. Fiz isso porque o compositor quase não acertava os cortes.
  2. Na zeta, a forma tinha um termo por conjectura. Passou a ter **dois** termos, porque com um só nenhuma lei vencia Wigner.
  3. Entraram dois termos novos na zeta, `|oA + oB − 20|` e `|oA − 10|`. Vieram da ideia de "rigidez" (a soma de dois espaçamentos varia pouco), mas escolhi depois de ver os números.
  4. A sala `zeta_gue` era para ser um controle sem nada para achar. A bancada mostrou que **há** diferença: em t ≤ 6000 a variância dos espaçamentos dos zeros é 0,152, e a das matrizes GUE grandes é 0,176. Isso já é conhecido: Bogomolny, Bohigas, Leboeuf e Monastra (2006) mostraram que, em altura finita, os zeros desviam como matrizes unitárias **pequenas**. A sala virou "redescobrir 2006".

O que a exploração mostrou (para comparar depois, não para provar):

| sala | regra humana nos guardados | melhor do compositor (20 000 conjecturas) | vencem a regra com z ≥ 3 |
|---|---|---|---|
| curvas (4 amostras, 7 rodadas) | 0,808 a 0,812 | `2·oA + 3·oB > 4 ou 5`: 0,817 a 0,825 | de 0 a 52 leis, conforme a amostra (a melhor com z de 2,4 a 3,8) |
| zeta_par (formas finais) | 0,586 a 0,588 | dois termos com "e": 0,615 a 0,633 | 1 a 8 leis (a melhor com z de 5,2 a 7,5); com um termo só: 0 a 3 |
| zeta_gue | — | nenhuma passa a régua de 55% | — |

## 2. A confirmação (dados que ninguém viu)

- **Curvas novas:** condutor 40 000 a 60 000, uma curva por classe, 10 000 sorteadas com a semente 21 (`ap.py 40000 60000 10000 21 c60k.json 200`).
- **Zeros novos:** de t = 6000 a t = 12 000 (a fórmula prevê uns 6 900), com matrizes de semente 21 e o sal `conf` (`bancada.mjs … c60k.json 21 6000 12000 conf`).
- A régua é a do Hardy (R.A.M.A.N.U.J.A.N. 1.7.1). Uma lei só é aprovada numa sala com regra humana se acertar mais que a regra nos guardados com z ≥ 3 (jackknife por grupo). A bancada copia a divisão 60/40 por grupo do museu.

## 3. As previsões lacradas

A probabilidade é o quanto eu aposto que a previsão acontece.

| id | previsão | aposta |
|---|---|---|
| **P-MIL-1** | Os a_p do módulo (JavaScript) são iguais aos da contagem independente (Python) em **todos** os pares (curva, primo < 200). Se algum divergir, a sala não pode ir para o celular. | 97% |
| **P-MIL-2** | O número de zeros achados entre 6000 e 12 000 fica a no máximo 2 do que a fórmula de Riemann–von Mangoldt prevê. Mais longe que isso, a busca perdeu zeros. | 95% |
| **P-MIL-3** | A regra de 1965 (Birch e Swinnerton-Dyer, com o corte escolhido nas vistas) acerta entre 0,74 e 0,82 nos guardados. Ela piora com condutor maior: foi 0,87 em 5 000–15 000 e 0,81 em 10 000–40 000. | 80% |
| **P-MIL-4** | A lei **fixa** `2·oA + 3·oB > 5` (corte escolhido na exploração, sem ajuste) vence a regra de 1965 com z ≥ 3. | 40% |
| **P-MIL-5** | Pelo menos 1 das 20 000 conjecturas do compositor vence a regra de 1965 com z ≥ 3. | 60% |
| **P-MIL-6** | A lei **fixa** `(|oA + oB − 20| < 7) e (|oA − oB| < 11)` vence Wigner com z ≥ 3 nos zeros novos. | 80% |
| **P-MIL-7** | A regra de Wigner (1957) acerta entre 0,57 e 0,61 nos guardados. | 80% |
| **P-MIL-8** | A lei **fixa** `|oA + oB − 20| < 7` separa zeros de matrizes GUE grandes melhor que o acaso, com z ≥ 3. | 60% |
| **P-MIL-9** | Na `zeta_gue`, nenhuma das 20 000 conjecturas passa a régua (55% e z ≥ 3). O efeito de 2006 existe, mas é pequeno demais para 55%. | 85% |
| **P-MIL-10** | A variância dos espaçamentos dos zeros novos fica entre 0,148 e 0,168: um pouco maior que 0,152, porque o tamanho efetivo da matriz cresce com log t, mas ainda bem abaixo de 0,178 (GUE grande). | 85% |

**O que derruba a rodada:** se P-MIL-1 ou P-MIL-2 falharem, a conta do módulo está errada e ele não vai para o celular até ser consertado. As outras previsões podem falhar sem derrubar nada: elas medem o quanto dá para vencer os humanos, não se o módulo funciona.

## 4. O que se espera no celular (observação, depois de instalar)

Isso vai ser lido no botão "Copiar relatório" da janela 🏆 Milênio:

| id | o que deve aparecer | aposta |
|---|---|---|
| **O-MIL-1** | As três salas montam. A zeta monta em menos de 2 min com a aba visível. A sala das curvas monta depois dos 22 blocos, mais ou menos 8 min de aba visível, se o Worker já tiver a rota `/curvas`. | 85% |
| **O-MIL-2** | Na sala das curvas, aparecem mais leis ABAIXO_DA_TEORIA (vencem o acaso, mas não a regra de 1965) do que SALA_COMPROVADA. | 90% |
| **O-MIL-3** | Em até 6 eras da `zeta_par`, o Hardy aprova pelo menos uma lei, ou seja, uma lei que vence Wigner. | 50% |
| **O-MIL-4** | Em até 6 eras da `zeta_gue`, nenhuma lei é aprovada. | 85% |
| **O-MIL-5** | A maior fatia de conta no celular fica em até 25 ms. Nada roda por quadro. | 80% |
