# A mente que aprende

`consequencia.js` vai em `js/modules/OMEGA/` do hub.

- **Consequência:** cada criatura guarda uma tabela pequena com o que cada pensamento rendeu, e isso empurra de leve a decisão da rede dela.
- **Imaginação (1.1.0; desligada desde a 1.2.0):** antes de gastar um teste, ela confere a ideia nas próprias lembranças e procura uma que ligue duas coisas do mundo. Nasce desligada porque "boa ideia é a que liga duas coisas" é gosto de quem escreveu o módulo, não das criaturas.
- **Coragem (1.3.0):** a mente fica parada quando o sinal da rede não chega ao limiar do hub. Aqui, cada vez que vai pensar, a criatura sorteia uma coragem entre 7 níveis: um número só, igual para os 6 atos, sem preferir nenhum. O povo lembra quanto cada nível rendeu no corpo, e o que rende mais sai mais vezes. Metade delas tem coragem, 1 em 4 só sente (como na 1.2.0) e 1 em 4 vive sem nada, para comparar.

Só faz sentido junto com o trecho PREMIO-R1 do hub: com o prêmio antigo, ela aprende a copiar sem conferir.

- Janela: botão "🌱 APRENDE".
- Ligar a imaginação: `window.imaginacaoOff = false`.
- Desligar tudo: `window.consequenciaOff = true`.
- Desligar só a coragem: `window.coragemOff = true`, ou o botão na janela.
- Números para copiar: `window.consequencia.relatorio()`.
- Apagar o que aprenderam: `window.consequencia.apagar()`.
