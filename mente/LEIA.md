# A mente que aprende

`consequencia.js` vai em `js/modules/OMEGA/` do hub.

- **Consequência:** cada criatura guarda uma tabela pequena com o que cada pensamento rendeu, e isso empurra de leve a decisão da rede dela.
- **Imaginação (1.1.0):** antes de gastar um teste, ela confere a ideia nas próprias lembranças e procura uma que ligue duas coisas do mundo.

Só faz sentido junto com o trecho PREMIO-R1 do hub: com o prêmio antigo, ela aprende a copiar sem conferir.

- Janela: botão "🌱 APRENDE".
- Desligar só a imaginação: `window.imaginacaoOff = true`.
- Desligar tudo: `window.consequenciaOff = true`.
- Apagar o que aprenderam: `window.consequencia.apagar()`.
