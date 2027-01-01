# Pré-registro da transferência (L.Á.U.R.E.A. 1.0.0) — 2027-01-01

Escrito antes de rodar. O código foi ajustado olhando as sementes 1 a 8, 11 a 18, 21 a 28 e 31 a 38. Nenhuma delas entra nesta medida.

**Pergunta.** Quem já estudou nas outras salas forma uma sala nova com menos propostas?

**Como.** Museu e juiz de verdade, rodando em Node. Para cada sala-alvo: 150 leis julgadas nas OUTRAS salas (a alvo fica trancada). Depois,
a partir da mesma biblioteca, 6 corridas na sala-alvo com criaturas ALUNAS (usam os moldes de fora) e 6 com AUTODIDATAS (mesmas linhas, mesmos
encaixes, sem os moldes). Conta-se quantas propostas até a sala se formar; quem não forma em 30 vale 31.

**Sementes.** 101 a 112. **Salas.** zeta, bitcoin, decifra, pulso, automatos, collatz. Fora: Mandelbrot (nenhum dos dois braços forma; não informa).

**Medidas.**
1. Principal: zeta (a aposta do projeto: a lei do Bitcoin, ao contrário, serve nos primos). Diferença média por semente, com z.
2. Conjunta: soma dos z das 6 salas dividida por √6.

**Leitura.** z ≤ −2 na principal: a transferência ajuda ali. Conjunta entre −2 e +2: não dá para dizer que ajuda em geral. Conjunta ≥ +2: atrapalha.
Salas em que o z passar de +2 são contadas como dano, pelo nome.

## Resultado da 1ª medida (sementes 101 a 112): a aposta principal FALHOU

| sala | com (propostas) | sem | diferença | z |
|---|---|---|---|---|
| zeta | 6,2 | 6,7 | −0,5 | −0,3 |
| bitcoin | 3,7 | 3,6 | +0,2 | +0,3 |
| decifra | 9,2 | 17,1 | −8,0 | −4,0 |
| pulso | 9,2 | 6,3 | +2,9 | +2,5 |
| automatos | 28,9 | 27,0 | +1,9 | +2,0 |
| collatz | 2,4 | 1,3 | +1,1 | +2,3 |

Conjunta: +1,1 (não dá para dizer que ajuda). O ganho no zeta visto nas sementes de ajuste era sorte. Ajudou numa sala em que a pergunta certa é
rara (decifra) e atrapalhou em salas fáceis ou sem parente na biblioteca: ali os moldes de fora tomavam o lugar da busca própria.

# 2º pré-registro — 2027-01-01, depois de UMA mudança

**Mudança.** "Primeiro sozinha": a biblioteca de fora só entra com chance f/(f+4), em que f é o número de propostas que já falharam naquela sala.
Conferido só nas sementes 41 a 48. Nada mais mudou.

**Medida.** A mesma, com as sementes 201 a 216 (nunca usadas).
1. Principal: a conjunta das 6 salas (soma dos z / √6).
2. Dano: salas com z ≥ +2, pelo nome.
3. Zeta sozinha: secundária.

**Leitura.** Principal ≤ −2: o que aprendem numa sala ajuda em outra, no conjunto. Entre −2 e +2: não provado. Não haverá 3ª mudança antes da entrega:
o que der aqui é o que vai escrito no diário.

## Resultado da 2ª medida (sementes 201 a 216): NÃO PROVADO

| sala | com (propostas) | sem | diferença | z |
|---|---|---|---|---|
| zeta | 6,1 | 7,3 | −1,1 | −1,0 |
| bitcoin | 3,7 | 3,2 | +0,5 | +1,3 |
| decifra | 14,0 | 17,1 | −3,1 | −1,6 |
| pulso | 7,8 | 7,2 | +0,6 | +0,5 |
| automatos | 26,9 | 26,5 | +0,4 | +0,4 |
| collatz | 1,5 | 1,3 | +0,2 | +2,0 |

Conjunta: **+0,65**. Dano: só `collatz`, de 1,3 para 1,5 propostas. Zeta: −1,0, não confirma.

Depois desta medida a régua da sala `decifra` foi corrigida: o corte simples dela acerta 36,9% nos guardados, menos que a moeda, e a régua passou a ser
no mínimo 50%. Refeita com as mesmas sementes: 14,4 contra 17,7 (−3,3, z −1,8). A conjunta vai a +0,57. A leitura não muda.
