# A formatura das salas: o que foi medido (2027-01-01)

Museu (`alexandria.js`), juiz (`ramanujan.js`) e `laurea.js` de verdade, em Node. Bitcoin e pulso são dados simulados; as outras salas são as do celular.

## 1. A régua + aprender com o erro: a parte que funciona

600 leis julgadas em 11 salas, 8 mundos (sementes 301 a 308). "Museu de antes" = as conjecturas antigas com a régua nova.

| sala | museu de antes | com a L.Á.U.R.E.A. (mediana de leis julgadas até formar) | campeã, antes → agora | corte simples |
|---|---|---|---|---|
| bitcoin (simulado) | 0 de 8 | 8 de 8 (24) | 62,8% → 82,4% | 72,7% |
| zeta | 0 de 8 | 8 de 8 (38) | 65,0% → 72,9% | 66,9% |
| collatz | 3 de 8 | 8 de 8 (18) | 68,1% → 89,6% | 64,5% |
| pulso (simulado) | 0 de 8 | 8 de 8 (38) | 65,6% → 78,3% | 70,0% |
| decifra | 0 de 8 | 8 de 8 (190) | — → 66,0% | 36,9% (vale 50%) |
| automatos | 0 de 8 | 4 de 8 (578) | — → 72,2% | 55,7% |
| mandelbrot | 0 de 8 | 0 de 8 | 84,4% → 88,1% | 75,9% |
| teto (alarme: a verdade É um corte só) | 0 de 8 | 0 de 8 | — | 73,9% |

As leis contam todas as salas juntas. Falsas no placebo e na regra 30: 0 de 1125 (antes: 0 de 883).

Mandelbrot: a campeã vence por mais de 10 pontos, mas os acertos vêm de poucos blocos grandes do mapa e a vantagem ainda cabe na sorte. Fica "comprovada".

## 2. O que se aprende numa sala ajuda em outra?

**Não provado.** Dois pré-registros com sementes novas (`PREREGISTRO.md`): conjunta +1,1 e +0,65 (negativo = ajuda).
- Há casos reais: a lei do Bitcoin, ao contrário, formou a sala dos primos em cerca de um terço das corridas.
- Nas salas de hoje uma criatura sozinha acha a lei em 1 a 8 propostas; quase não sobra o que economizar.
- Onde a pergunta certa é rara (`decifra`), a economia apareceu nas duas medidas (z −4,0 e −1,6), mas só a primeira passa de 2.
- A versão 1 atrapalhava em salas fáceis. Por isso a regra "primeiro sozinha": a biblioteca só abre conforme a sala resiste.

O placar ALUNA × AUTODIDATA continua no celular, em salas ainda não formadas, e desliga a transferência se ela atrapalhar (z ≤ −3 com 600 propostas).

## 3. Verificações

`bancada/testes.mjs`: 28 de 28.
- 72 mil previsões iguais às do juiz; 60 duelos iguais aos dele (acerto, diferença e z).
- Prova do futuro: resiste quando o efeito continua, não resiste quando some; sem efeito nenhum, 18 de 2000 passam (esperado 1%).
- Diploma vence quando o segredo muda; a lei já provada no celular é herdada; regra humana; prêmios; chaves de desligar; freio.

`bancada/chrome.cjs` (Chromium, tela de celular): 0 erros de página com os três arquivos novos, sem o `laurea.js`, e com os dois arquivos antigos.
Custo por proposta: 2 ms aqui. O freio limita a cerca de 3% do tempo.

## 4. O coletor do Bitcoin

| blocos novos por visita | buracos depois de 8 visitas, 1.7.2 | 1.7.3 |
|---|---|---|
| 37 (6 horas) | 176 | 0 |
| 150 (1 dia) | 1080 | 0 |
| 400 (quase 3 dias) | 3080 | 800, tapados nas horas seguintes |

Contra a mempool.space de verdade (1º de janeiro): memória com 60 buracos e 40 blocos de atraso; 7 páginas depois, 0 buracos e em dia.

## 5. A prova do futuro com blocos reais do Bitcoin

4500 blocos reais (978125 a 982624). As criaturas aprenderam só com os blocos até 21/12/2026; a lei campeã foi congelada pelo próprio módulo;
os 10 dias seguintes (22 a 31/12, 1360 intervalos reais e 1360 do relógio falso) julgaram uma vez. 8 mundos, 80 leis julgadas em cada um.

| | acerto |
|---|---|
| lei delas no futuro | 80,6% a 82,0% |
| melhor corte simples, no mesmo futuro | 69,9% |
| veredito | RESISTIU em 8 de 8 (z de 14 a 22) |

A lei é sempre a mesma, com números vizinhos: "é bloco de verdade se demorou menos de 7 ou mais de 13 minutos". Formou entre a 2ª e a 12ª lei julgada.
**Não é descoberta nova**: a humanidade sabe que os blocos saem ao acaso (Poisson), e um relógio não. É a escola funcionando com dados de verdade.

## 6. A Sala do Tempo (1.1.0)

Ver `PREREGISTRO_SALA_DO_TEMPO.md`. Exames do Hardy até formar: 1 (bitcoin, zeta, collatz, pulso), contra 18 a 38 leis julgadas na busca normal (contadas em todas as salas juntas).
Collatz: 96,9% (antes 89,6%). `testes.mjs`: 50 de 50. Chromium com Worker de verdade (`camara_chrome.cjs`): 0 erros de página.
