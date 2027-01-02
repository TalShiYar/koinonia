# Pré-registro da Sala do Tempo (L.Á.U.R.E.A. 1.1.0) — 2027-01-02

Escrito antes de rodar. O código foi ajustado olhando as sementes 1, 2 e 3. Nenhuma entra aqui.

**Como.** `bancada/camara.mjs`, sementes 501 a 508, 4 viagens por sala. Museu, juiz e módulo de verdade. Bitcoin e pulso são simulados.

**Previsões.**
1. bitcoin, zeta, collatz e pulso se formam já na 1ª viagem em pelo menos 7 de 8 mundos, cada uma.
2. decifra se forma em até 4 viagens em pelo menos 6 de 8.
3. mandelbrot, automatos e prever não se formam (no máximo 2 de 8 cada).
4. Alarmes (placebo, regra 30 e a sala de teto, 96 viagens): no máximo 1 falsa.

Falhar em qualquer uma será dito pelo número.

## Resultado: as quatro previsões se confirmaram

| sala | formou | na viagem |
|---|---|---|
| bitcoin, zeta, collatz, pulso | 8 de 8 cada | sempre a 1ª |
| decifra | 6 de 8 | 1ª a 3ª |
| mandelbrot, automatos, prever | 0 de 8 | — |
| alarmes (96 viagens) | 0 falsas | — |

352 viagens; cada uma: uns 19,8 mil encaixes em 0,2 s de conta (Node). Dados em `bancada/medidas/camara_5*.json`.
Limites: bitcoin e pulso são simulados; zeta e collatz são os mesmos dados em todo mundo (os 8 mundos mudam só o acaso da busca).
Nas salas automatos a busca normal formou 4 de 8 em 600 leis; a Sala do Tempo, nenhuma. Por isso a busca normal continua ligada.
