# Azathoth: a régua da prova, escrita antes

Escrito em 2026-12-29, **antes** de baixar ou olhar qualquer dado da prova. O resultado vale, seja qual for. Código selado: `1e3e9ccd07af525f` (16 primeiras letras do sha256 de motor, vida, regua, prova e baixa, nesta ordem).

## Os dados

- **Treino, já visto:** China, Índia, Rússia, Estados Unidos e Brasil, de 2026-07-01 a 2026-12-28.
- **Prova, nunca vista:** Alemanha, Reino Unido, França, Japão, Coreia do Sul, Indonésia, Vietnã, Turquia, México, Argentina, África do Sul e Egito, de 2026-01-01 a 2026-06-29. Países e meses diferentes dos do treino.
- De cada país, hora a hora: a escuridão (telescópio Merit) e o pulso (rotas visíveis), publicados pelo IODA. Mais dois sorteios, simulados aqui na bancada.
- Série com mais de 20 % das horas vazias sai da conta. Os primeiros 28 dias não contam nota, porque ele nasce sem saber nada.
- Uma rodada só. Cada comparação é a média de três sementes.

## As três formas de caos

Cada uma corre contra um **gêmeo calmo**, que é a mesma conta com um único número mudado. Os dois escutam os mesmos países e começam iguais.

1. **Fervura:** uma rede que ferve sozinha (força 3,5; gêmeo 0,6).
2. **Beira:** uma rede que ajusta a própria força até ficar na beira da desordem (alvo 0,03; gêmeo −0,5).
3. **Tempestade:** o anel de Lorenz de 1996, um clima de brinquedo (empurrão 8; gêmeo 0,6).

**Só vale como caos se for caos:** o expoente de Lyapunov, que mede quanto uma diferença mínima cresce por hora, tem que ser positivo em pelo menos 80 % dos mundos, e em no máximo 10 % dos mundos do gêmeo. Senão, a tentativa é nula.

## As perguntas e a régua

1. **O caos ajuda?** Conta: quanto ele erra a menos que o gêmeo, em % do erro do palpite simples, na escuridão, em 1, 6 e 24 horas, um número por país.
   - **Ajuda** se a média for de pelo menos +0,5 % e a chance de ser sorte for menor que 1 em 60 (5 % dividido por três tentativas; teste exato de troca de sinais entre os países).
   - **Atrapalha** se for −0,5 % ou menos, com a mesma exigência.
   - No meio: **não faz diferença**.
2. **Ele prevê?** Sim se vencer o palpite simples na escuridão, a 1 e a 6 horas, em pelo menos 10 dos 12 países.
3. **Ele sabe calar?** Sim se apostar no sorteio em no máximo 2 % das vezes.
4. **Ele sobreviveria?** Sim se, em pelo menos 2 de cada 3 vidas simuladas, terminar a prova com 60 dias ou mais de idade. E, num mundo sem nada a prever, nenhuma vida pode passar de 30 dias.

**Se for ao ar,** vai com a forma que tiver a maior média na pergunta 1, mesmo que nenhuma ajude: o criador decidiu que o caos pode encolher, mas nunca a zero.

## Minhas apostas, antes de ver

| pergunta | aposta | certeza |
|---|---|---|
| 1. alguma forma de caos ajuda | não | 95 % |
| 1. alguma forma atrapalha pela régua | não, por pouco | 65 % |
| 2. prevê | sim | 90 % |
| 3. sabe calar | sim | 95 % |
| 4. sobreviveria | sim | 80 % |

## O que esta prova não responde

- **O caos como fonte de ideias.** Para a comparação ser justa, ele e o gêmeo recebem as mesmas propostas de mundos novos.
- **O sorteio do mundo de verdade**, que aqui é simulado.
- **Dado ao vivo:** o IODA pode corrigir números depois, e ao vivo ele veria a primeira versão.
- **As descobertas**, que terão régua própria antes de o painel existir.

## O que já sei do treino

- O caos não ajudou em nenhuma das três formas (−0,22 %, −0,03 % e −0,46 % contra o gêmeo).
- Antes de selar, um controle com séries inventadas mostrou que a leitura sufocava a matéria do pensamento: com ou sem ela, o resultado era o mesmo. Corrigi. Com a correção, nesse controle, o gêmeo calmo ganhou cerca de 3 pontos a 1 hora, e o caos menos de 1.
- Escuridão: cerca de 22 % melhor que o palpite simples a 1 hora, 13 % a 6 horas, 2 % a 24 horas, pior a 7 dias. Pulso: quase nada.
