# L.U.P.A.: a ponte entre os balanços e as entidades do hub

| arquivo | o que é |
|---|---|
| `lupa.js` | o exame |
| `lupa_hub.js` | no aparelho: quem faz o exame, quando, a soma guardada, o botão e o painel |
| `embutir.mjs` | põe os dois e os dados no fim de `platonia/pytronicos/nunc.js` |
| `resultado.json` | as 960 notas da bancada |
| `dados.txt` | 5.160 balanços já respondidos, em lugares de −9 a 9. Feito por `node hub/dados.mjs` |

Critérios em `../PREREGISTRO.md`, resultados em `../RESULTADOS.md`. A bancada usa o hub do operador, que é particular e não está aqui.

No console do hub: `lupa.aparelho.abrir()`, `lupa.aparelho.leitura()`. Desligar: `window.lupaOff = true`, ou o botão Pausar do painel.
