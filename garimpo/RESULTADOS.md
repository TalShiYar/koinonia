# Garimpo: resultados de 25/12/2026

Pela régua do `PREREGISTRO.md`, **nenhuma regra valeu**.

- **Brasil** (02/2009 a 11/2026, custo 0,30%, dados do Yahoo, incompletos): um pouco de tudo 11,8% ao ano; MISTURA 18,5% (t 1,7; acima de 100% dos macacos; PROTEGE); BARATO 15,9% (t 1,6); CHATO 15,5% (t 0,7; PROTEGE); SUBINDO 13,6%; PENEIRA 12,8% (PROTEGE); CAIDO 3,4% (t -0,9). CDI 9,9%.
- **REITs** (02/2002 a 11/2026, sem os que morreram): um pouco de tudo 9,9%; SUBINDO 11,8% (t 0,7; PROTEGE); as outras abaixo.
- **EUA com os mortos** (sem custo): desde 1963, 1 dólar vira 674 no mercado, 863 nas mais calmas e 44 nas mais agitadas (t aritmético -0,7: o que as derruba é a composição). SUBINDO t 5,3 e BARATO valor t 3,3 passam a régua no período todo (desde 1926/27), mas desde 2000 caem para t 0,8 e 1,8.
- **G-3 (balanço)**: 8 de 12 ativos, t 1,2 (pedia 2): não vale. **G-4**: reequilibrar metade a metade ganhou em 4 de 12.

**Defeitos conhecidos.** Das 100 ações mais negociadas de 2012 na lista da B3, 51 não estão mais no Yahoo (quebraram, foram compradas ou trocaram de código). A B3 bloqueou o robô após 6 arquivos anuais; não se insistiu. O Yahoo tem cotações quebradas (OSXB3 em 03/2010, IVT em 09/2021); com teto de 60% por mês a MISTURA fica em 14,3% contra 7,5% (t 1,9) e a conclusão não muda. Imposto fora da conta. Mudar o mês de início dá t 1,7 a 1,9.

**Refazer.** `node testar.mjs` prova o motor. Os outros recebem a pasta dos dados: `reits.mjs`, `b3lista.mjs`, `brasil.mjs`, `eua.mjs`, `balanco.mjs`, `series.mjs`, `construir.mjs`.

**Janelas curtas (descritivo, `janelas.mjs`).** Brasil, 5 anos: MISTURA perdeu em 0% das janelas, ganhou do CDI em 87% e dobrou em 69%; CAIDO perdeu em 52%. As janelas se sobrepõem: em 18 anos só cabem uns 3 períodos de 5 anos independentes. Multiplicar por 5 em 5 anos: 3,8% dos casos; no quinto mais agitado, 6,6%, mas 34% deles perderam metade ou mais (e faltam as empresas que sumiram).

## Fora do Brasil (testes E e F)

- **E: FALHA.** 21 países, MISTURA +0,8% ao ano, t 0,7, positiva em 13 de 21. Nos 4 países sorteados: +4,4%, t 2,8; nos 17 da lista de memória: +0,1%, t 0,1.
- **F: MISTURA PASSA por pouco** (+3,3%, t 2,3, 5 de 6; pedia 2,24). **SUBINDO FALHA** (-1,0%, t -0,7, 3 de 6), embora tivesse ido bem no E (t 2,7, 20 de 21).
- **Tentativas de derrubar o F** (`derruba.mjs`): custo de 1% t 1,5; sem ativos de cotação quebrada t 1,5; começando 1 ou 2 meses depois t 1,8 e 1,7; sem ações paradas t 0,9; só acima de 1 na moeda local t 2,7. O "passa" é frágil.
- **O que resiste:** nos 27 testes a MISTURA teve queda máxima menor em 24 e retorno por balanço maior em 23. Rendeu mais em 18.
- **PENEIRA:** queda menor em 23 de 27, mas rendeu mais só em 11. Protege; não rende mais.
- **F-2, com os mortos, sem custo:** fator de alta recente desde 2007: desenvolvidos fora dos EUA 6,7% (t 2,6), emergentes 9,8% (t 3,8), Japão 0,0%. Inclui vender o que caiu, que a carteira daqui não faz.
- **Conclusão:** vantagem de retorno da MISTURA fora do Brasil não provada; os 6,7 pontos de vantagem no Brasil são, provavelmente, em boa parte sorte. Vale como regra de cair menos.
