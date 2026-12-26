# Os Analistas: critérios escritos antes de rodar (26/12/2026, 18:33 UTC)

**Pergunta do operador:** as criaturas podem aprender análise fundamentalista?

**De onde parto.** Um estudo do mesmo dia, em Python, mediu aprendizes do tipo dos Gerentes lendo balanços da CVM. Notas de 0 a 100, em que 50 é cara ou coroa (AUC). Estudando só o Brasil, nas provas de 2016 a 2025: **62,5** na pergunta A e **79,2** na B. Refiz as duas contas antes de escrever isto e deram iguais.
As provas de 2016 a 2025 **já foram abertas** nesse estudo. A etapa 1 não é prova nova: é conferir se o motor novo, em JavaScript, faz no celular o que o Python fez no servidor.

**As perguntas.** A: o lucro sobre os ativos do próximo balanço vai ser maior que o deste? B: a empresa que lucrou vai dar prejuízo no próximo?
**Quem entra.** Empresas da CVM, sem bancos, seguradoras, previdência, securitizadoras, bolsas, arrendamento, intermediação, factoring e crédito; receita acima de zero; ativo de pelo menos 20 milhões de reais; consolidado quando existe; entrega até 200 dias depois do fim do ano.
**Aprendiz.** Congelado do estudo: genes (o que olha, ritmo, se dobra o olhar), cada balanço lido 8 vezes, correção dos pesos pelo erro. Sem troca de genes: a evolução quase não ajudou (+0,1 e +0,7). 5 casas de 8 por pergunta. Nota do ano = média das notas das 5 casas; cada casa responde pela média dos seus 8.
**Rivais.** INGÊNUO: na A, quem está acima da própria média cai; na B, quem lucra pouco dá prejuízo. CONTADOR: regressão logística com três números do lucro.
**Regra de ferro.** Uma resposta só entra na lição se já tinha sido publicada antes de o ano da prova começar.

## Etapa 1: a página

- **AN-1 (a nota).** No celular, A a até 1 ponto de 62,5 e B a até 1 ponto de 79,2.
- **AN-2 (o tempo).** A prova inteira, com o teste do embaralhado, em menos de 60 segundos de conta no celular.
- **AN-3 (a queda).** Página derrubada no meio e reaberta: continua de onde estava e termina com os mesmos números de quem não caiu.
- **AN-4 (o embaralhado).** Com as respostas trocadas ao acaso dentro do ano, a nota fica em 50 com folga de 3 erros-padrão: A entre 47 e 53, B entre 44,5 e 55,5.
- **AN-5 (não cola).** Estragar todos os balanços entregues depois de um ano não muda nenhum palpite até aquele ano.
- **AN-6 (é o mesmo aprendiz).** Com os genes sorteados pelo Python, o motor novo dá as mesmas notas do Python, com diferença menor que 0,01 ponto.

AN-1 e AN-2 só o celular do operador fecha. Aqui eu meço no servidor, com o processador freado, e digo que é só indício.

**Defeito achado antes de rodar.** Em 67 balanços, a CVM traz a mesma linha repetida, e o programa do estudo somava as cópias. O Coletor passa a ficar com a última cópia. A régua continua 62,5 e 79,2, mude o que mudar.

## Etapa 2: a prova ao vivo

As 40 criaturas de cada pergunta (5 casas de 8) estudam todas as respostas publicadas até hoje e palpitam sobre o **próximo** balanço de cada empresa, a partir do último entregue em 2026. O palpite é a média das 40. O arquivo é lacrado com sha256 e vai para o GitHub, que guarda a data do envio.

- **AN-7 PASSA** se a nota for pelo menos 55 na A **e** 70 na B, com a margem de 95 % inteira acima de 50 nas duas. **CAI** se alguma der 50 ou menos. No meio: INDEFINIDA.
- **Margem:** 2.000 sorteios de empresas com reposição, semente fixa.
- **Gabarito:** o próximo balanço anual na CVM (330 a 400 dias depois do último), com as mesmas regras de entrada. O lucro sobre ativos de hoje é o que está escrito no arquivo lacrado, mesmo que a empresa o reescreva depois.
- **Quando:** primeira correção em 30/04/2027; a definitiva em 31/08/2027, com os atrasados. Vale a definitiva.
- **Quem sumir** (sem balanço novo, ou fora das regras) sai da nota e é contado em voz alta.
- **Sem régua, só digo:** nota do ingênuo e do contador, lacrados junto; quantos dos 10 % mais apontados deram prejuízo. Um ano só não decide quem é melhor entre rivais próximos.
- O programa que corrige (`corrigir.mjs`) fica pronto e testado hoje, sobre anos passados.

**Limites sabidos.** A CVM guarda só a última versão de cada balanço. Empresas do mesmo grupo não são independentes, então a margem de verdade é um pouco maior que a calculada. Os palpites usam só o balanço anual: três trimestres de 2026 já são públicos e elas não os leram.

Prever o balanço não é ganhar na bolsa: o preço costuma já saber. Isto é pesquisa, não recomendação de investimento.

## Emendas (18:34 UTC, antes de rodar o motor novo)

- **Espiada no futuro, minúscula, no programa do estudo.** A régua que diz "esta margem é maior que 92 de cada 100" era feita só com balanços que mais tarde tiveram resposta. Quem ainda não sabe o futuro não sabe quais são. A régua passa a usar todos os balanços já entregues. É preciso para a AN-5 valer.
- As linhas repetidas estragavam 28 dos 7.177 balanços que entram (ativo contado 2 ou 3 vezes), não 67; os outros caem fora pelas regras de entrada.
- Quatro dos 32 sentidos do estudo são **mudos no Brasil** (recompra, emissão de ações, lucros retidos e número de ações): a CVM não tem código fixo para eles. Ficam no motor, para ele ser o mesmo que foi medido, e a tela não os usa como explicação.
- `referencia.py` é o programa do estudo com essas duas correções. A AN-6 compara o motor novo com ele.
