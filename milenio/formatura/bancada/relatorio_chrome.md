# L.Á.U.R.E.A. 1.0.1 — a formatura das salas (2027-01-02 02:42)

- ligada ao museu: sim · ligada ao Hardy: sim · sessões: 1 · energia dada: 420

## Salas

| sala | situação | campeã | acerto hoje | corte simples | futuro |
|---|---|---|---|---|---|
| o relógio do Bitcoin | 🎓 formada | `oV = ((oA < 7) or (oA > (9 + 4)))` | 83,3% | 72,8% | marcada: 0 de 4 dias novos |
| o universo computacional | 🎒 comprovada: está 5,7 pontos à frente do corte simples, mas a vantagem muda muito de um pedaço dos dados para outro e ainda cabe na sorte (força 0,77, precisa de 3,24) | `oV = (((oA * oA) + (oB * oB)) < (8 * (8 * (5 * (5 * (5 * 5))))))` | 61,4% | 55,7% | — |
| a música dos primos | 🎓 formada | `oV = ((oA > 6) and (oA < (5 * 4)))` | 72,0% | 66,9% | — |
| o conjunto de Mandelbrot | 🎒 comprovada: está 13,7 pontos à frente do corte simples, mas a vantagem muda muito de um pedaço dos dados para outro e ainda cabe na sorte (força 1,73, precisa de 3,4) | `oV = ((((oA + ((9 * 5) + 8)) * (oA + (9 + 4))) + (oB * oB)) < (5 * ((9 * ((9 * (7 * 3)) + 4)) + 4)))` | 89,6% | 75,9% | — |
| o problema de Collatz | 🎓 formada (4×) | `oV = ((((oB > 2) or ((oA % 4) < 1)) and ((oA % 4) < 3)) or ((oA % 2) != 1))` | 96,9% | 64,5% | — |
| o placebo (SHA-256) | alarme (nada deve passar) | — | — | — | — |
| a regra 30 | alarme (nada deve passar) | — | — | — | — |
| decifrar sem dicionário | 🎓 formada | `oV = (((oB % (5 * 2)) != ((oB // (5 * 2)) % (5 * 2))) and (oB % (5 * 2) = (((oA % (5 * 2)) * 6) + 4) % (5 * 2)))` | 63,2% | 50,0% | — |

## Quem ensinou quem

- ninguém ainda: já há 6 molde(s), mas nenhuma sala se formou com um molde vindo de outra

## Moldes

- o meio contra as pontas — `[X < · e X > ·]` · nasceu em o relógio do Bitcoin · ensinou 0 · tentativas que passaram da régua: mandelbrot 0/1, bitcoin 1/2, decifra 0/2, zeta 0/1, automatos 0/1
- `[(X % 4) < · ou Y > ·]` · nasceu em o problema de Collatz · ensinou 0 · tentativas que passaram da régua: decifra 0/2, collatz 0/1, automatos 1/1
- `[(X % 4) < · e [(X % 4) < · ou Y > ·]]` · nasceu em o problema de Collatz · ensinou 0 · tentativas que passaram da régua: automatos 6/6, decifra 0/1
- `[(X % 8) != · e [(X % 4) > · ou [(X % 4) > · e Y < ·]]]` · nasceu em o problema de Collatz · ensinou 0 · tentativas que passaram da régua: decifra 0/2
- `[(X % 2) != · ou [(X % 4) < · e [(X % 4) < · ou Y > ·]]]` · nasceu em o problema de Collatz · ensinou 0 · tentativas que passaram da régua: decifra 0/1
- `[(X % 10) != ((((Y % 10) * 6) - ·) % 10) ou (X % 10) = ((X // 10) % 10)]` · nasceu em decifrar sem dicionário · ensinou 0 · tentativas que passaram da régua: decifra 0/1

## O que se aprende numa sala ajuda em outra?

- alunas (usam o que outras salas ensinaram): 40,5% (15 de 37) · autodidatas: 60,0% (9 de 15) · ainda é cedo: o veredito sai com 150 de cada lado
- caminhos (passaram da régua / propostas): acaso 10/41 · afinar 3/5 · conserto 10/14 · molde 8/22
- alarme (placebo e regra 30): 0 falsas em 107
- custo: 169 propostas nesta sessão, 2.81 ms cada, maior 10.6 ms; maior passo do relógio 1 ms

## Eventos

- 2027-01-02 02:42 [COMPROVADA] 🎒 o universo computacional: a primeira lei que vence o acaso é oV = (((oA * oA) + (oB * oB)) < (8 * (8 * (5 * (5 * (5 * 5)))))) (61,4%). Daqui em diante a régua é oV = (oA < 170) (55,7%)
- 2027-01-02 02:42 [PRÊMIO] #6 +60 de energia por formar a sala decifrar sem dicionário
- 2027-01-02 02:42 [FORMOU] 🎓 decifrar sem dicionário: oV = (((oB % (5 * 2)) != ((oB // (5 * 2)) % (5 * 2))) and (oB % (5 * 2) = (((oA % (5 * 2)) * 6) + 4) % (5 * 2))) acerta 63,2% e vence a régua (50,0%, +13,3 pontos, z 13.25)
- 2027-01-02 02:42 [MOLDE] 🧬 nasceu um molde em decifrar sem dicionário: [(X % 10) != ((((Y % 10) * 6) - ·) % 10) ou (X % 10) = ((X // 10) % 10)] (da lei oV = (((oB % (5 * 2)) != ((oB // (5 * 2)) % (5 * 2))) and (oB % (5 * 2) = (((oA % (5 * 2)) * 6) + 4) % (5 * 2))))
- 2027-01-02 02:41 [PRÊMIO] #52 +60 de energia por formar a sala o problema de Collatz
- 2027-01-02 02:41 [FORMOU] 🎓 o problema de Collatz: oV = ((((oB > 2) or ((oA % 4) < 1)) and ((oA % 4) < 3)) or ((oA % 2) != 1)) acerta 96,9% e vence a régua (94,9%, +2,0 pontos, z 14.43)
- 2027-01-02 02:41 [MOLDE] 🧬 nasceu um molde em o problema de Collatz: [(X % 2) != · ou [(X % 4) < · e [(X % 4) < · ou Y > ·]]] (da lei oV = ((((oB > 2) or ((oA % 4) < 1)) and ((oA % 4) < 3)) or ((oA % 2) != 1)))
- 2027-01-02 02:41 [PRÊMIO] #36 +60 de energia por formar a sala o problema de Collatz
- 2027-01-02 02:41 [FORMOU] 🎓 o problema de Collatz: oV = ((((oB > 2) or ((oA % 4) < 1)) and ((oA % 4) < 3)) or (oA % 8 = 6)) acerta 94,9% e vence a régua (92,7%, +2,2 pontos, z 9.99)
- 2027-01-02 02:41 [MOLDE] 🧬 nasceu um molde em o problema de Collatz: [(X % 8) != · e [(X % 4) > · ou [(X % 4) > · e Y < ·]]] (da lei oV = ((((oB > 2) or ((oA % 4) < 1)) and ((oA % 4) < 3)) or (oA % 8 = 6)))
- 2027-01-02 02:41 [PRÊMIO] #25 +60 de energia por formar a sala a música dos primos
- 2027-01-02 02:41 [FORMOU] 🎓 a música dos primos: oV = ((oA > 6) and (oA < (5 * 4))) acerta 72,0% e vence a régua (66,9%, +5,1 pontos, z 5.55)
- 2027-01-02 02:41 [PRÊMIO] #44 +60 de energia por formar a sala o problema de Collatz
- 2027-01-02 02:41 [FORMOU] 🎓 o problema de Collatz: oV = (((oB > 2) or ((oA % 4) < 1)) and ((oA % 4) < 3)) acerta 92,7% e vence a régua (68,8%, +23,8 pontos, z 63.88)
- 2027-01-02 02:41 [MOLDE] 🧬 nasceu um molde em o problema de Collatz: [(X % 4) < · e [(X % 4) < · ou Y > ·]] (da lei oV = (((oB > 2) or ((oA % 4) < 1)) and ((oA % 4) < 3)))
- 2027-01-02 02:41 [PRÊMIO] #28 +60 de energia por formar a sala o problema de Collatz
- 2027-01-02 02:41 [FORMOU] 🎓 o problema de Collatz: oV = ((oB > 2) or ((oA % 4) < 1)) acerta 68,8% e vence a régua (64,5%, +4,4 pontos, z 16.27)
- 2027-01-02 02:41 [MOLDE] 🧬 nasceu um molde em o problema de Collatz: [(X % 4) < · ou Y > ·] (da lei oV = ((oB > 2) or ((oA % 4) < 1)))
- 2027-01-02 02:41 [COMPROVADA] 🎒 a música dos primos: a primeira lei que vence o acaso é oV = (oA > 6) (65,3%). Daqui em diante a régua é oV = (oA ≥ 6) (66,9%)
- 2027-01-02 02:41 [FUTURO] 🔭 o relógio do Bitcoin: a lei foi congelada. Vai ser julgada uma vez só, com 4 dias que ainda não nasceram
- 2027-01-02 02:41 [PRÊMIO] #64 +60 de energia por formar a sala o relógio do Bitcoin
- 2027-01-02 02:41 [FORMOU] 🎓 o relógio do Bitcoin: oV = ((oA < 7) or (oA > (9 + 4))) acerta 83,3% e vence a régua (72,8%, +10,5 pontos, z 9.71)
- 2027-01-02 02:41 [MOLDE] 🧬 nasceu um molde em o relógio do Bitcoin: o meio contra as pontas (da lei oV = ((oA < 7) or (oA > (9 + 4))))
- 2027-01-02 02:41 [COMPROVADA] 🎒 o relógio do Bitcoin: a primeira lei que vence o acaso é oV = (oA < 8) (70,3%). Daqui em diante a régua é oV = (oA < 6.7) (72,8%)
- 2027-01-02 02:41 [COMPROVADA] 🎒 o problema de Collatz: a primeira lei que vence o acaso é oV = (oB > 2) (64,5%). Daqui em diante a régua é oV = (oB ≥ 3) (64,5%)