# Os Analistas: resultados (26/12/2026)

Critérios em [PREREGISTRO.md](PREREGISTRO.md), escritos antes de rodar. Nota de 0 a 100; 50 é cara ou coroa.

## Etapa 1: a página

7.177 balanços de 850 empresas da CVM, provas de 2016 a 2025. 40 criaturas por pergunta, em 5 casas de 8, estudando só o Brasil.

| pergunta | ingênuo | contador | profissional | **criaturas** | contra o ingênuo | contra o contador |
|---|---|---|---|---|---|---|
| **A.** O lucro sobre os ativos vai subir? | 58,9 | 62,1 | 61,7 | **62,7** | +3,7 · t 3,9 · 9 de 10 anos | **empate** (+0,5 · t 0,5) |
| **B.** Quem lucrou vai dar prejuízo? | 70,9 | 72,6 | 80,4 | **79,9** | +9,0 · t 6,3 · 10 de 10 | +7,3 · t 6,1 · 10 de 10 |

Na B, das empresas 10 % mais apontadas, 37 em 100 deram prejuízo; das 10 % menos apontadas, 1 em 100.

| critério | servidor | celular do operador |
|---|---|---|
| **AN-1** nota a até 1 ponto de 62,5 e 79,2 | sim: 62,7 e 79,9 | **falta** |
| **AN-2** menos de 60 s de conta | sim: 2 s; 16 s com o processador freado 8 vezes | **falta** |
| **AN-3** cair e continuar | sim: derrubada 3 vezes, números iguais; no motor, caindo a cada um dos 42 passos | **falta** |
| **AN-4** embaralhado perto de 50 | sim: 49,4 e 51,8 | sai junto |
| **AN-5** não cola | sim: 5.792 palpites conferidos depois de estragar o futuro, 0 mudaram | não precisa |
| **AN-6** é o mesmo aprendiz do Python | sim: 100 notas iguais até a 13ª casa | não precisa |

**O que a rodada corrigiu no estudo de antes**
- **Na pergunta A, estudando só o Brasil, as criaturas empatam com o contador.** A vitória sobre ele (+1,5, t 2,9) era de quem estudou também os Estados Unidos. Na B a vitória continua.
- A CVM repete linhas em alguns balanços, e 28 dos que entram tinham o ativo contado 2 ou 3 vezes. A régua de postos espiava, de leve, quais balanços teriam resposta. Corrigidos os dois, as notas do Python quase não mudaram: de 62,46 para 62,44 e de 79,20 para 79,24.
- Dos 32 sentidos, 4 são mudos no Brasil (recompra, emissão, lucros retidos, número de ações). Elas trabalham com 28.
- O arquivo de balanços tem 1 MB (442 KB comprimido), e não 165 KB: guardo as contas em reais, e não os sentidos já prontos, para a tela poder mostrar o balanço.

## Etapa 2: a prova ao vivo, lacrada

`palpites/2026-12-26.json`: 526 empresas na A, 389 na B (as que lucraram). sha256 `541a27cebdd02c64277b2025e4ce0185d62e6e377157d0f8f16ef6f539fc4b15`.
**Vale 26/12/2026.** Primeira correção em 30/04/2027, definitiva em 31/08/2027. **AN-7** passa com pelo menos 55 e 70, e a margem inteira acima de 50.

**Ensaio no passado.** Fingi estar em 26/12 de cada ano, de 2016 a 2025, lacrei e corrigi com o ano seguinte: passaria nos 10. A foi de 60,2 a 69,5; B, de 74,1 a 86,7. São os mesmos anos já abertos, então isto mostra que a régua é justa, não que vai passar.

## Limites

- Só o balanço anual. Os três primeiros trimestres de 2026 já eram públicos em 26/12 e elas não leram.
- Empresas do mesmo grupo andam juntas; a margem de verdade é maior que a calculada.
- A CVM guarda só a última versão de cada balanço.
- Metade das 526 não tem ação em bolsa, só dívida. A página filtra.
- Acertar balanço não é ganhar na bolsa. Preço não entrou em nada aqui.

## Arquivos

- `index.html`: a página, um arquivo só. Gerada por `construir.mjs`; não edite, edite `molde.html`.
- `coletor.py`: baixa da CVM e gera `dados/`. Balanço novo: `python3 coletor.py --de-novo`, depois `node selar.mjs` e `node construir.mjs`.
- `motor.mjs`: A.C.E.R.V.O., P.E.R.I.T.O., A.N.A.L.I.S.T.A. e P.R.O.V.A. **Mexer nele muda a impressão digital que está no lacre**; a versão lacrada fica no git.
- `selar.mjs` e `corrigir.mjs`: lacram e corrigem.
- `referencia.py`, `testar.mjs`, `testar_pagina.cjs`: a referência em Python e os testes (`node testar.mjs referencia.json ensaio`).

Isto é pesquisa, não recomendação de investimento.
