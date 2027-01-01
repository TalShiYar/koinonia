# Resultados: a escada de provas (MILENIO-R2 e R3, 31/12/2026)

> **Aviso (R3).** As "vitórias" das seções 3 a 5 usavam a régua da 1.0.0: passos do formato normal, inclusive os que só escrevem fórmulas. Medidas no `metamath.exe` oficial, 11 das 23 ficavam iguais ou maiores na prova comprimida que a `set.mm` guarda. A régua certa e as 53 provas que passam nela estão na seção 7.

O pedido: "Eu quero essas 3 coisas grandes, faça seu melhor, não aceito menos". As três coisas eram:
1. uma linguagem de provas checada por máquina;
2. a matemática escrita nela;
3. um juiz que confere provas.

## 1. A linguagem: Metamath, com um núcleo novo em JavaScript

**Por que Metamath e não Lean.** O Lean, com o Mathlib, tem mais matemática. Ele até já escreve a Hipótese de Riemann (`RiemannHypothesis`, em `Mathlib/NumberTheory/LSeries/RiemannZeta.lean`). Mas ele precisa de gigabytes e de um computador, e não roda num celular. Um verificador Metamath cabe em 25 KB de JavaScript, e a regra dele cabe numa página do livro "Metamath" (Megill e Wheeler, 2019).

**O núcleo (`metamath.js`).** Ele confere:
- escopos, hipóteses, axiomas e teoremas;
- provas normais e comprimidas;
- substituição;
- as restrições `$d` (variáveis que precisam ser distintas);
- as regras de formação, inclusive só aceitar ASCII.

**A evidência de que ele está certo:**

| teste | resultado |
|---|---|
| a `set.mm` inteira (commit `62ea0aa21811`, 52 MB) | 48 697 teoremas, 48 697 aceitos, em 12 a 15 s |
| 12 cópias com 1 800 provas estragadas de 5 jeitos, comparadas com o `metamath-knife` 0.3.9 (independente, em Rust) | os dois recusaram **exatamente** as mesmas 5 975 asserções, sem nenhuma diferença |
| as 192 provas que o meu juiz recusou na confirmação | o `metamath-knife` também recusou as 192 |
| as 86 provas que o meu juiz aceitou na confirmação | o `metamath-knife` também aceitou as 86 |
| a gramática nos 120 329 enunciados da `set.mm` | todos com leitura única, e cada árvore passa no núcleo |

O teste achou dois defeitos meus, e os dois foram corrigidos:
1. **Caractere fora do ASCII.** Meu núcleo aceitava acento, e a especificação proíbe. Achei porque o `metamath-knife` travou com o "í" de um cabeçalho que eu escrevi.
2. **Variáveis locais na gramática.** Seis enunciados com variáveis locais de bloco não eram lidos.

## 2. A matemática escrita nela

| arquivo | o que tem | tamanho |
|---|---|---|
| `logica.mm` | toda a lógica da `set.mm`, até antes do axioma da extensionalidade: **2 688 teoremas**, com as provas humanas e a marca "não use em provas novas" | 438 KB (102 KB comprimido) |
| `cume.mm` | a gramática da `set.mm` até a zeta (710 regras), a definição da zeta (`df-zeta`), os 5 enunciados que a `set.mm` deixou sem prova e a Hipótese de Riemann | 35 KB |

**A Hipótese de Riemann, escrita e conferida como fórmula bem formada:**
`|- ( ( S e. ( CC \ ZZ ) /\ ( zeta ` S ) = 0 ) -> ( Re ` S ) = ( 1 / 2 ) )`

Em palavras: todo zero da zeta que não é um número inteiro tem parte real 1/2.

**O que ela tem, com toda a honestidade:**
- A `set.mm` **define** a zeta, mas não tem **nenhum** teorema provado sobre ela. Conferi: em 51 791 asserções, só a declaração do símbolo e a definição falam dela.
- Os enunciados `zetazcs` (os zeros estão na faixa crítica), `zeta2` (ζ(2) = π²/6), `zeta0`, `zetatrivz` e `zeta3irr` aparecem lá só dentro de um comentário, sem prova.
- Portanto, antes de qualquer passo em direção à Hipótese de Riemann, é preciso provar que a definição pega mesmo a função zeta. Isso é verdade em matemática, porque a série usada converge em todo ponto (Hasse, 1930), mas não está provado na `set.mm`.
- Birch e Swinnerton-Dyer, P vs NP, Hodge, Yang–Mills e Navier–Stokes **não podem nem ser escritos** na `set.mm` hoje: faltam curvas elípticas e funções L, máquinas de Turing, variedades algébricas, teoria quântica de campos e equações de fluidos. A conjectura de Poincaré já foi provada (Perelman), mas não está formalizada em lugar nenhum.

## 3. O juiz

É o mesmo núcleo, com a régua "**vence o humano**". A prova da criatura tem de cumprir quatro coisas:
- estar certa;
- ter **estritamente** menos passos que a prova humana no formato normal, em que cada passo repetido conta de novo;
- não ter mais passos distintos;
- não usar **nenhum** axioma ou definição que a humana não usa. Os mantenedores da `set.mm` economizam axiomas de propósito, e uma prova curta que gasta um axioma a mais não é aceita.

Peças marcadas "(New usage is discouraged.)", `OLD` ou `ALT` não entram. São 5 311 na `set.mm`.

No celular, o juiz fica na janela 🧩 Provas: escreva o rótulo da meta e a prova, e ele responde. Ele recusou uma prova que citava o próprio teorema e uma que não fechava.

## 4. As criaturas provando

O provador (`provador.js`) monta a prova de trás para frente. Ele procura uma peça cuja conclusão encaixe na meta, e as hipóteses dela viram metas novas. Quando sobra um buraco, ele chuta o recheio entre os pedaços que já vê.

**Exploração, na lógica proposicional (1 614 metas):**
- Com 300 000 encaixes por meta, ele provou 837 (51,9%), e o juiz não recusou nenhuma.
- **21 vitórias estritas sobre a prova humana.** O `metamath-knife` aceitou as 21 numa cópia da `set.mm`.
- O maior caso é o `abab`: a prova humana, de junho de 2026, tem 51 passos. A delas tem 9 e usa `pm5.501` e `pm5.32i`, dois teoremas que estão antes dele na `set.mm`.
- **O caderno** é o aprendizado: a chance de sucesso de cada peça, anotada só nas metas vistas. Com ele, as guardadas provadas foram de 222 para 289 com o mesmo esforço: 72 provas só com o caderno, contra 5 só sem ele (z = 7,64).
- O primeiro aprendizado, que contava só o uso de cada peça, perdeu: z = −0,84. Foi trocado antes do lacre.

**Confirmação lacrada (`PREREGISTRO_PROVAS.md`, commit `a219adb`), na lógica de predicados (671 metas nunca rodadas):**

| previsão | aposta | resultado | |
|---|---|---|---|
| P-PROV-1 o `knife` aceita todas as provas que o meu juiz aceitou | 97% | 86 de 86 | SIM |
| P-PROV-2 o juiz recusa ≥ 1 prova por `$d` | 75% | 192 recusas: 157 por falta de `$d`, 35 por variável repetida | SIM |
| P-PROV-3 taxa entre 15% e 45% | 60% | 12,8% | **NÃO** |
| P-PROV-4 ≥ 3 vitórias estritas | 55% | 1 (`3albii`, 14 passos contra 18) | **NÃO** |
| P-PROV-5 o caderno vence com z ≥ 2 | 70% | 30 contra 33, z = −0,77 | **NÃO** |
| P-PROV-6 mutações iguais nos dois verificadores | 95% | 3 731 recusas iguais em 6 arquivos novos | SIM |
| **geral** | | **3 de 6**, Brier 0,203 | |

**Leitura:** o juiz e o núcleo fizeram tudo o que prometeram. O provador foi pior do que eu previ na lógica de predicados, por dois defeitos que a confirmação mostrou: ele não respeitava `$d` e não sabia chutar variáveis do tipo `setvar`.

**Depois do lacre (exploração, não confirmação):** corrigi os dois defeitos.
- Na lógica de predicados: 118 provas (17,6%), nenhuma recusa do juiz, e o caderno passou a ganhar (45 contra 32, z = 2,84). A vitória do `3albii` sumiu.
- Na lógica proposicional, os números ficaram **idênticos**: 837 provas, 21 vitórias, 289 contra 222.

## 5. O módulo no celular (fumaça em Node, sem janela)

| medida | resultado |
|---|---|
| pronto (baixar, ler, conferir os 2 688 teoremas, preparar as peças, ler o cume) | 0,22 s, em 31 fatias |
| conferência da biblioteca no aparelho | 2 688 de 2 688, em 99 ms |
| cume | os 6 enunciados bem escritos, nenhum com prova |
| 400 eras | 152 das 656 guardadas proposicionais provadas; **2 vitórias** (`pm2.04`, 14 contra 15; `pm3.21`, 9 contra 10), as duas aceitas pelo `metamath-knife` |
| fatias | média de 6,7 ms; a maior teve 14,8 ms (no celular, umas 3 a 5 vezes isso) |

No celular, cada era é seguida de 30 s de descanso, e 400 eras levam umas 3 horas de aba visível.

## 6. O que fica em aberto

- **O-PROV-1**: a escada no celular: quantas guardadas e quantas vitórias, pelo "Copiar relatório" da janela 🧩 Provas.
- **O-PROV-2**: a maior fatia no celular.
- **O-PROV-3**: mandar as vitórias para a `set.mm`? Elas são provas reais e menores de teoremas que já existem. Os mantenedores aceitam encurtamentos, mas têm regras de estilo que eu não conferi todas. Isso é decisão sua.
- **O-PROV-4**: a escada não liga as provas à vida das criaturas (energia, comida). Ficou para você decidir.
- **O-PROV-5**: uma confirmação nova do provador corrigido, num trecho ainda não rodado (a teoria dos conjuntos, depois do `ax-ext`), com pré-registro novo.

## 7. Rodada 3 (MILENIO-R3): a régua dos mantenedores, as provas para a `set.mm` e a comida trancada

O operador respondeu "Sim e sim" às duas decisões: mandar as vitórias aos mantenedores e ligar a escada à vida das criaturas.

### 7.1 A régua dos mantenedores
- **O que muda.** O juiz (`metamath.js` 1.1.0) passa a medir o tamanho da prova comprimida canônica: `nmbrSquishProof` mais `compressProof` do `metamath-exe`, o mesmo número de "bytes" que o `MINIMIZE_WITH` compara. Vence quem tem essa prova estritamente menor, sem axioma nem definição a mais.
- **Conferência.** A conta em JavaScript bateu letra por letra com o `metamath.exe` em:
  - 3 000 teoremas sorteados da `set.mm`, regravados com `save proof /compressed`: 3 000 iguais;
  - as 46 provas medidas à mão (as 23 humanas e as 23 das criaturas).
- **O núcleo depois da mudança:** 48 697 de 48 697 na `set.mm`, e o arquivo de mutações m11 continua com as mesmas 1 145 recusas que o `metamath-knife`.

### 7.2 A bancada de novo, com a régua nova
| trecho | provadas | vitórias (régua antiga) | vitórias (régua nova) |
|---|---|---|---|
| lógica proposicional (1 614 metas, 300 000 encaixes) | 837 | 21 | **52** |
| lógica de predicados (671 metas) | 118 | 0 | 0 |

A régua nova acha vitórias que a antiga não via: provas que não encurtam o formato normal, mas comprimem melhor. O `3albii` (14 contra 18) veio da confirmação de R2, antes da correção do provador, e também passa na régua nova (35 contra 39).

### 7.3 O pacote para a `set.mm` (`setmm/`)
53 provas: 52 proposicionais e o `3albii`. Todas passaram por:
| teste | resultado |
|---|---|
| `metamath.exe`, receita do CONTRIBUTING.md (`/rewrap`, `save proof */compressed/fast`, `verify markup */file_skip/top_date_skip`, `verify proof *`) | 0 avisos; todas as provas passam |
| `metamath-knife` 0.3.9 | 0 diagnósticos |
| tamanho no arquivo, antes e depois | as 53 menores; 1 976 para 1 734 letras (−242) |
| `show trace_back /axioms` | mesmos axiomas e definições nas 53 |
| arquivo `discouraged` regenerado | idêntico |
| "(Proof modification is discouraged.)" | em nenhuma |

A maior é o `abab`, de 102 para 32 letras. Da régua antiga, 12 das 23 entraram; as outras 11 ficaram de fora porque não eram menores na prova comprimida.

**Situação do envio.** As provas estão assinadas TalShiYar. O ramo `shorten-53-proofs` (commit `1b7a446`, sobre o `62ea0aa21811`) foi montado e conferido na cópia `TalShiYar/set.mm`. O GitHub recusou o envio do ramo, porque o aplicativo do Claude ainda não tem acesso a essa cópia. O pedido vai para o `develop` da `metamath/set.mm`, com o texto de `setmm/PR_set.mm.md`.

### 7.4 A comida trancada (`provas.js` 1.1.0)
- As criaturas do mundo provam. Treinar custa 1 de energia, e acertar devolve 3.
- Tentar um degrau custa 4. Provar dá a ração trancada (40), e vencer a prova humana dá um banquete (150).
- Ninguém é chamado nem levado abaixo de 50, e ninguém passa do teto.
- A filha herda os genes e metade do caderno da mãe. A **biblioteca do povo** junta as tentativas de todas.
- 1 criatura em 4 não herda nem lê a biblioteca (comparação).

**Bancada (exploração), num mundo de brinquedo** (12 criaturas no começo, metabolismo, comida ao acaso, parto com 45 % do teto, teto de 40 criaturas), 6 sementes de 400 eras. Cada linha é a média das 6.

| versão | população | nascimentos | mortes | energia ganha na escada | gasta | degraus provados | acerto no treino: lê e herda / comparação | z na 2ª metade |
|---|---|---|---|---|---|---|---|---|
| sem a comida (as provadoras do módulo) | 9,1 | 42 | 73 | — | — | 149 | — | — |
| comida e herança de metade | 9,7 | 97 | 135 | 4 699 | 3 214 | 110 | 9,3 % / 9,5 % | −2,0; 0,7; −1,0; −0,5; 1,4; 0,4 |
| comida e herança inteira | 10,1 | 102 | 143 | 4 725 | 3 181 | 110 | 8,6 % / 8,6 % | −0,2; −0,2; −2,3; 0,2; −0,3; 0,4 |
| **comida, metade e biblioteca do povo (a entregue)** | **10,6** | **104** | **136** | **5 594** | **3 374** | **127** | **20,2 % / 8,7 %** | **2,8; 3,7; 3,1; 2,0; 3,9; 2,4** |

**Leitura:**
- **A biblioteca funciona e a herança não.** Herdar o caderno da mãe, pela metade ou inteiro, não mudou o acerto, porque cada criatura vive pouco e tenta poucas vezes. A biblioteca do povo mais que dobrou o acerto, com z de 2,0 a 3,9 nas 6 sementes. Foi isto que entrou.
- **Com a comida, o mundo gira mais rápido.** Os nascimentos foram 2,5 vezes os do mundo sem ela, a população média subiu de 9,1 para 10,6, e as mortes subiram também. Quem prova come, e quem come pare.
- **As criaturas são piores matemáticas que as provadoras do módulo:** 127 degraus contra 149. As 8 do módulo nunca morrem e escolhem sempre a melhor. As criaturas morrem e recomeçam, mas comem o que provam.
- **Nenhuma criatura foi levada abaixo de 50 pela escada:** 0 violações em todas as rodadas, contadas a cada mexida na energia.
- **Custo.** A maior fatia foi de 14,5 ms (Node, máquina livre), e o que fica guardado no aparelho ocupa 206 KB.

Isto é um mundo de brinquedo: ele não tem o cérebro, a física e os 500 módulos do hub. O que vale é o celular (seção 7.5).

### 7.5 Previsões para o celular (MILENIO-R3)
| id | bate se | não bate se |
|---|---|---|
| P-VIDA-1 | em 60 eras com criaturas, pelo menos 1 linha "COMIDA" nos eventos | nenhuma |
| P-VIDA-2 | depois de 300 tentativas de treino de cada lado, o grupo com a biblioteca acerta mais que o de comparação, com z ≥ 2 | z < 2 |
| P-VIDA-3 | a escada alimenta mais do que cobra: "energia ganha" maior que "gasta" depois de 100 eras com criaturas | menor ou igual |
| P-VIDA-4 | a maior fatia continua ≤ 40 ms no celular | acima |

## 8. A revisão do pedido #5693 (31/12/2026, noite)

O revisor da `set.mm` citou a regra "Acceptable shorter proofs": na diferença pequena, valem os passos comprimidos (as letras depois do parêntese); no empate, menos rótulos diferentes; depois, menos símbolos na página. A régua da seção 7 somava também o tamanho dos nomes, e por isso contava como vitória trocar uma peça por outra de nome mais curto.

Das 53 provas: 12 têm menos passos; 26 empatam nos passos e têm menos rótulos; 10 empatam nos dois; 5 têm **mais** passos. As medidas batem com a tabela que o próprio revisor publicou. O pedido ficou com 13: as 12 e a `peirce` (empata nos passos, com um rótulo e um passo essencial a menos).

O `metamath.js` 1.2.0 mede assim: menor no arquivo **e** (menos passos, ou o mesmo número de passos com menos rótulos). Nessa régua, 38 das 53 vencem. As "52 vitórias" da seção 7.2 valem só para a régua antiga.

## 9. O celular julga a comida trancada, e o hábito (01/01/2027, `provas.js` 1.3.0)

| previsão da 7.5 | leitura no celular (01:47 a 01:57) | veredito |
|---|---|---|
| P-VIDA-1 | 88 rações | bate |
| P-VIDA-2 | biblioteca 156/858 (18,2 %), comparação 25/304 (8,2 %), z = 4,1 | bate |
| P-VIDA-3 | 166 eras: 2392 ganhos, 1817 gastos | bate |
| P-VIDA-4 | maior fatia 135,6 ms | **falha** (limite 40); causa não encontrada |

Herdar o caderno da mãe não ajuda: 101/556 com herança, 55/302 só com a biblioteca.

**O hábito esconde a vitória.** Dos 656 degraus guardados, 17 tinham prova menor que a humana já conhecida, e só um (`conax1k`, o 81º) fica no trecho por onde elas já passaram. Os outros começam no 229º, e quase todos ficam depois do 400º. Sem caderno, a busca acha a prova menor de `conax1k` em 8 de 8 tentativas. Com o caderno, ela vai primeiro a `a1d`, encontra a prova conhecida e para.

A 1.3.0 olha de novo cada degrau provado, uma vez, sem caderno nem biblioteca. Na bancada, partindo de 166 eras na versão antiga (83 a 93 degraus; o celular tinha 88), a vitória saiu entre a 17ª e a 27ª era em 8 de 8 corridas. Previsões para o celular: P-OLHAR-1 e 2 e P-PESO-1, na entrada D-2027-01-01-01.

### 9.1 A primeira vitória no celular (01/01/2027, 03:42)

A criatura 25 achou a prova menor de `conax1k` (30 letras contra 32) na era 190, uns 22 degraus olhados depois de instalar a 1.3.0: P-OLHAR-1 e P-PESO-1 (61 mil letras) batem. P-OLHAR-2 deve falhar: das eras 166 a 300 a própria bancada gasta mais do que ganha (uns 1800 contra 929 a 1407), porque os degraus ficam difíceis. Detalhes na entrada D-2027-01-01-02.

## 10. Insistir (01/01/2027, `provas.js` 1.4.0)

A ração que só cresce não faz provar mais (33,4 degraus novos contra 34,8 em 234 eras). O que faz é pensar mais: a cada fracasso, o dobro do esforço, mais chutes e, na 2ª e na 4ª vez, sem o hábito. Com a ração crescendo junto, em 8 mundos novos: 44,3 degraus contra 35,1, e saldo de energia de +283 contra -564. Tabelas e previsões na entrada D-2027-01-01-03.

## 11. A segunda revisão do pedido #5693 (01/01/2027)

O revisor (Wolf Lammen, autor do `abab`) aceita o `abab` e recusa trocas que só economizam letras, como `com35` e `conax1k`. Medi as linhas que o leitor vê na página (`show proof … /essential`, no `metamath.exe`). Das 13, só 4 têm menos linhas: `abab` (8 → 2), `orsild` e `orsird` (4 → 3) e `peirce` (3 → 2, mas com uma peça especializada e um pouco mais de símbolos). As outras 9 empatam. A nova versão tem 3 provas, com crédito só no `abab`; resposta em `setmm/RESPOSTA_2.md`.

Consequência para a escada: pela régua dele, a vitória de `conax1k` no celular não é uma contribuição matemática (2 linhas antes, 2 depois). A regra do banquete ainda é a antiga.

## 12. Vencer para quem lê, e a caçada (01/01/2027, `provas.js` 1.5.0)

O juiz conta as linhas da página da prova (iguais às páginas do `metamath.exe` nos 2686 teoremas da lógica). Vencer exige menos linhas, sem mais símbolos, além de ser menor no arquivo. Com a busca antiga só o `abab` vencia; a `provarCurta`, que reparte as linhas que sobram, achou mais seis, quatro delas novas: `darapti` (11 → 5), `fesapo` (7 → 5), `bamalip` (6 → 5) e `3anasss` (4 → 3). Detalhes na entrada D-2027-01-01-04.
