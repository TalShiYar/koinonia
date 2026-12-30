# A mente que aprende

`consequencia.js` vai em `js/modules/OMEGA/` do hub.

- **Consequência:** cada criatura guarda uma tabela pequena com o que cada pensamento rendeu, e isso empurra de leve a decisão da rede dela.
- **Imaginação (1.1.0; desligada desde a 1.2.0):** antes de gastar um teste, ela confere a ideia nas próprias lembranças e procura uma que ligue duas coisas do mundo. Nasce desligada porque "boa ideia é a que liga duas coisas" é gosto de quem escreveu o módulo, não das criaturas.

Só faz sentido junto com o trecho PREMIO-R1 do hub: com o prêmio antigo, ela aprende a copiar sem conferir.

- Janela: botão "🌱 APRENDE".
- Ligar a imaginação: `window.imaginacaoOff = false`.
- Desligar tudo: `window.consequenciaOff = true`.
- Apagar o que aprenderam: `window.consequencia.apagar()`.
