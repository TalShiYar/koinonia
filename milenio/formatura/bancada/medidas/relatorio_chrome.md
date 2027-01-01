# L.Á.U.R.E.A. 1.0.0 — a formatura das salas (2027-01-01 14:19)

- ligada ao museu: sim · ligada ao Hardy: sim · sessões: 1 · energia dada: 260

## Salas

| sala | situação | campeã | acerto hoje | corte simples | futuro |
|---|---|---|---|---|---|
| o relógio do Bitcoin | 🎓 formada | `oV = ((oA > (9 + 4)) or (oA < 7))` | 83,3% | 72,8% | marcada: 0 de 4 dias novos |
| o universo computacional | 🎒 comprovada: está 15,5 pontos à frente do corte simples, mas com tão poucos grupos de dados isso ainda cabe na sorte (força 1,73, precisa de 3,24) | `oV = (((((oA % (5 * 2)) * 6) + 4) % (5 * 2) = oB % (5 * 2)) or ((oA - oB) > (7 * (9 + 4))))` | 71,2% | 55,7% | — |
| a música dos primos | 🎓 formada | `oV = ((oA < (9 + 8)) and (oA > 6))` | 71,6% | 66,9% | — |
| o conjunto de Mandelbrot | 🎒 comprovada: está 13,2 pontos à frente do corte simples, mas com tão poucos grupos de dados isso ainda cabe na sorte (força 1,67, precisa de 3,4) | `oV = ((((oA + (5 * 5)) * (oA + (5 * 5))) + (oB * oB)) < (5 * (5 * (5 * (5 * 4)))))` | 89,1% | 75,9% | — |
| o problema de Collatz | 🎓 formada | `oV = ((oA % 2 = 0) and ((oA % 2) != 1))` | 84,3% | 64,5% | — |
| o placebo (SHA-256) | alarme (nada deve passar) | — | — | — | — |
| a regra 30 | alarme (nada deve passar) | — | — | — | — |
| decifrar sem dicionário | 🎓 formada | `oV = ((((oA % (5 * 2)) * 6) + 4) % (5 * 2) = oB % (5 * 2))` | 64,5% | 50,0% | — |

## Quem ensinou quem

- o relógio do Bitcoin → a música dos primos (ao contrário): `oV = ((oA > (9 + 4)) or (oA < 7))` virou `oV = ((oA < (9 + 8)) and (oA > 6))` (71,6% contra 66,9%) · 2027-01-01 14:19

## Moldes

- o meio contra as pontas — `[X < · e X > ·]` · nasceu em o relógio do Bitcoin · ensinou 1 · tentativas que passaram da régua: bitcoin 4/8, zeta 1/14, regra30 0/3, automatos 1/1, mandelbrot 0/8
- `[(X % 2) != · e (X % 2) = ·]` · nasceu em o problema de Collatz · ensinou 0 · tentativas que passaram da régua: automatos 0/1, regra30 0/1
- `((((X % 10) * 6) - ·) % 10) != (Y % 10)` · nasceu em decifrar sem dicionário · ensinou 0 · tentativas que passaram da régua: nenhuma

## O que se aprende numa sala ajuda em outra?

- alunas (usam o que outras salas ensinaram): 55,6% (15 de 27) · autodidatas: 54,5% (6 de 11) · ainda é cedo: o veredito sai com 150 de cada lado
- caminhos (passaram da régua / propostas): acaso 5/33 · conserto 23/31 · molde 6/36 · afinar 3/6
- alarme (placebo e regra 30): 0 falsas em 153
- custo: 217 propostas nesta sessão, 2.05 ms cada, maior 9 ms; maior passo do relógio 1 ms

## Eventos

- 2027-01-01 14:19 [COMPROVADA] 🎒 o universo computacional: a primeira lei que vence o acaso é oV = (((((oA % (5 * 2)) * 6) + 4) % (5 * 2) = oB % (5 * 2)) or ((oA - oB) > (7 * (9 + 4)))) (71,2%). Daqui em diante a régua é oV = (oA < 170) (55,7%)
- 2027-01-01 14:19 [PRÊMIO] #8 +20 de energia por ensinar a música dos primos com a lei oV = ((oA > (9 + 4)) or (oA < 7))
- 2027-01-01 14:19 [PRÊMIO] #33 +60 de energia por formar a sala a música dos primos
- 2027-01-01 14:19 [FORMOU] 🎓 a música dos primos: oV = ((oA < (9 + 8)) and (oA > 6)) acerta 71,6% e vence a régua (66,9%, +4,7 pontos, z 5.64) · aprendeu com o molde de o relógio do Bitcoin, ao contrário
- 2027-01-01 14:19 [PRÊMIO] #29 +60 de energia por formar a sala decifrar sem dicionário
- 2027-01-01 14:19 [FORMOU] 🎓 decifrar sem dicionário: oV = ((((oA % (5 * 2)) * 6) + 4) % (5 * 2) = oB % (5 * 2)) acerta 64,5% e vence a régua (50,0%, +14,5 pontos, z 14.5)
- 2027-01-01 14:19 [MOLDE] 🧬 nasceu um molde em decifrar sem dicionário: ((((X % 10) * 6) - ·) % 10) != (Y % 10) (da lei oV = ((((oA % (5 * 2)) * 6) + 4) % (5 * 2) = oB % (5 * 2)))
- 2027-01-01 14:19 [COMPROVADA] 🎒 o conjunto de Mandelbrot: a primeira lei que vence o acaso é oV = ((((oA + (5 * 5)) * (oA + (5 * 5))) + (oB * oB)) < (5 * (5 * (5 * (5 * 4))))) (89,1%). Daqui em diante a régua é oV = (oB < 63) (75,9%)
- 2027-01-01 14:19 [PRÊMIO] #100 +60 de energia por formar a sala o problema de Collatz
- 2027-01-01 14:19 [FORMOU] 🎓 o problema de Collatz: oV = ((oA % 2 = 0) and ((oA % 2) != 1)) acerta 84,3% e vence a régua (64,5%, +19,8 pontos, z 37.44)
- 2027-01-01 14:19 [MOLDE] 🧬 nasceu um molde em o problema de Collatz: [(X % 2) != · e (X % 2) = ·] (da lei oV = ((oA % 2 = 0) and ((oA % 2) != 1)))
- 2027-01-01 14:19 [FUTURO] 🔭 o relógio do Bitcoin: a lei foi congelada. Vai ser julgada uma vez só, com 4 dias que ainda não nasceram
- 2027-01-01 14:19 [PRÊMIO] #8 +60 de energia por formar a sala o relógio do Bitcoin
- 2027-01-01 14:19 [FORMOU] 🎓 o relógio do Bitcoin: oV = ((oA > (9 + 4)) or (oA < 7)) acerta 83,3% e vence a régua (72,8%, +10,5 pontos, z 9.71)
- 2027-01-01 14:19 [MOLDE] 🧬 nasceu um molde em o relógio do Bitcoin: o meio contra as pontas (da lei oV = ((oA > (9 + 4)) or (oA < 7)))
- 2027-01-01 14:19 [COMPROVADA] 🎒 o relógio do Bitcoin: a primeira lei que vence o acaso é oV = ((oA - (5 * 2)) > 3) (60,6%). Daqui em diante a régua é oV = (oA < 6.7) (72,8%)