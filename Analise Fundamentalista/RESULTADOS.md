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

## Etapa 2b: com os trimestres

Mesmas perguntas, feitas em 26 de dezembro de cada ano, quando nove dos doze meses já costumam estar publicados. Média das provas de 2016 a 2025. Estas notas **não se comparam** com as da etapa 1.

| pergunta | sem trimestres | **com trimestres** | ingênuo que lê trimestres | contador que lê trimestres |
|---|---|---|---|---|
| **A.** O lucro sobre os ativos vai subir? | 63,8 | **88,3** | 85,9 | 88,8 |
| **B.** Quem lucrou vai dar prejuízo? | 80,5 | **92,6** | 85,0 | 90,5 |

| critério | resultado |
|---|---|
| **TRI-1** ajuda? | **sim, nas duas**: A +24,5 (t 21,6), B +12,1 (t 8,5), 10 de 10 anos em cada |
| **TRI-2** embaralhado perto de 50 | sim: 50,0 e 48,9 |
| **TRI-3** não cola | sim: 2.945 palpites conferidos depois de estragar o futuro, 0 mudaram |
| **TRI-4** contra o contador que lê trimestres | A: **empate** (−0,4 · t −1,1 · 3 de 10 anos). B: ganham (+2,1 · t 2,9 · 9 de 10) |
| **TRI-5** a prova ao vivo | régua: 80 na A (pior ano: 83,9) e 85 na B (pior ano: 89,4) |

Na pergunta do lucro, quase todo o ganho vem da informação, e não da esperteza: até o ingênuo, com os trimestres, chega a 85,9.
Na B, das empresas 10 % mais apontadas, 64 em 100 deram prejuízo; das 10 % menos apontadas, 1 em 100.

**O segundo lacre:** `palpites/2026-12-26-trimestres.json`, as mesmas 526 empresas (518 com trimestre). sha256 `cc1d065cde8d66cb62d33cf62076976222c78cae867502cb73e1cf28830a798c`. Mesmas datas de correção. O primeiro lacre não mudou.
**Ensaio.** Lacrei como se fosse 26/12 de 2019, 2022 e 2025 e corrigi com o que saiu depois: passaria nos três, com a mesma nota da prova (diferença menor que 0,001).

## Limites

- O primeiro lacre usa só o balanço anual. O segundo usa também os trimestres publicados até 26/12.
- Empresas do mesmo grupo andam juntas; a margem de verdade é maior que a calculada.
- A CVM guarda só a última versão de cada balanço.
- Metade das 526 não tem ação em bolsa, só dívida. A página filtra.
- Acertar balanço não é ganhar na bolsa. Preço não entrou em nada aqui.

## Arquivos

- `index.html`: a página, um arquivo só. Gerada por `construir.mjs`; não edite, edite `molde.html`.
- `coletor.py`: baixa da CVM e gera `dados/`. Balanço novo: `python3 coletor.py --de-novo`, depois `node selar.mjs` e `node construir.mjs`.
- `motor.mjs`: A.C.E.R.V.O., P.E.R.I.T.O., A.N.A.L.I.S.T.A. e P.R.O.V.A. **Mexer nele muda a impressão digital que está no lacre**; a versão lacrada fica no git.
- `trimestres.py`: baixa os ITR da CVM (uns 450 MB) e gera `dados/trimestres.json`. Rode depois do `coletor.py`.
- `motor_tri.mjs`: os 16 sentidos novos e a prova de 26 de dezembro. **Também está citado no segundo lacre.**
- `selar.mjs` e `selar_tri.mjs` lacram; `corrigir.mjs` corrige os dois lacres.
- `referencia.py`, `testar.mjs`, `testar_pagina.cjs`: a referência em Python e os testes (`node testar.mjs referencia.json ensaio`). `testar_tri.mjs`: os dos trimestres.

Isto é pesquisa, não recomendação de investimento.
