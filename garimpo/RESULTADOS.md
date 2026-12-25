# Garimpo: resultados de 25/12/2026

Pela régua do `PREREGISTRO.md`, **nenhuma regra valeu**.

- **Brasil** (02/2009 a 11/2026, custo 0,30%, dados do Yahoo, incompletos): um pouco de tudo 11,8% ao ano; MISTURA 18,5% (t 1,7; acima de 100% dos macacos; PROTEGE); BARATO 15,9% (t 1,6); CHATO 15,5% (t 0,7; PROTEGE); SUBINDO 13,6%; PENEIRA 12,8% (PROTEGE); CAIDO 3,4% (t -0,9). CDI 9,9%.
- **REITs** (02/2002 a 11/2026, sem os que morreram): um pouco de tudo 9,9%; SUBINDO 11,8% (t 0,7; PROTEGE); as outras abaixo.
- **EUA com os mortos** (sem custo): desde 1963, 1 dólar vira 674 no mercado, 863 nas mais calmas e 44 nas mais agitadas (t aritmético -0,7: o que as derruba é a composição). SUBINDO t 5,3 e BARATO valor t 3,3 passam a régua no período todo (desde 1926/27), mas desde 2000 caem para t 0,8 e 1,8.
- **G-3 (balanço)**: 8 de 12 ativos, t 1,2 (pedia 2): não vale. **G-4**: reequilibrar metade a metade ganhou em 4 de 12.

**Defeitos conhecidos.** Das 100 ações mais negociadas de 2012 na lista da B3, 51 não estão mais no Yahoo (quebraram, foram compradas ou trocaram de código). A B3 bloqueou o robô após 6 arquivos anuais; não se insistiu. O Yahoo tem cotações quebradas (OSXB3 em 03/2010, IVT em 09/2021); com teto de 60% por mês a MISTURA fica em 14,3% contra 7,5% (t 1,9) e a conclusão não muda. Imposto fora da conta. Mudar o mês de início dá t 1,7 a 1,9.

**Refazer.** `node testar.mjs` prova o motor. Os outros recebem a pasta dos dados: `reits.mjs`, `b3lista.mjs`, `brasil.mjs`, `eua.mjs`, `balanco.mjs`, `series.mjs`, `construir.mjs`.

**Janelas curtas (descritivo, `janelas.mjs`).** Brasil, 5 anos: MISTURA perdeu em 0% das janelas, ganhou do CDI em 87% e dobrou em 69%; CAIDO perdeu em 52%. As janelas se sobrepõem: em 18 anos só cabem uns 3 períodos de 5 anos independentes. Multiplicar por 5 em 5 anos: 3,8% dos casos; no quinto mais agitado, 6,6%, mas 34% deles perderam metade ou mais (e faltam as empresas que sumiram).
