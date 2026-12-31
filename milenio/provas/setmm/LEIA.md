# As provas das criaturas para a set.mm

São 53 provas menores de teoremas que a `set.mm` já tem: 52 da lógica proposicional e o `3albii`, da lógica de predicados.

## O que mudou desde a primeira conta

Na primeira entrega eu disse "21 vitórias". Essa conta usava os passos do formato normal, inclusive os passos que só escrevem as fórmulas.

Os mantenedores medem de outro jeito: pelo tamanho da prova comprimida que fica guardada no arquivo. É a mesma conta que o programa oficial (`metamath.exe`) mostra quando tenta encurtar uma prova. Medi as 23 provas daquela entrega no programa oficial:
- 12 eram menores de verdade;
- 11 ficavam iguais ou maiores.

Ensinei essa régua ao juiz, e ela bate letra por letra com o programa oficial. Depois rodei de novo a bancada grande com a régua nova. Ela achou 52 provas menores na lógica proposicional, entre elas muitas que a régua antiga não via. Somando o `3albii`, são 53.

## O que foi conferido

| teste | resultado |
|---|---|
| `metamath.exe` (o oficial): `verify proof *` | todas as provas da `set.mm` passam |
| `metamath.exe`: `verify markup` (as regras de forma da `set.mm`) | 0 avisos |
| `metamath-knife` 0.3.9 (independente) | 0 diagnósticos |
| tamanho no arquivo | as 53 ficaram menores; juntas, de 1 976 para 1 734 letras |
| axiomas e definições usados (`show trace_back /axioms`) | os mesmos de antes, nas 53 |
| peças desencorajadas (o arquivo `discouraged`) | idêntico: nenhuma foi usada |
| teoremas com "(Proof modification is discouraged.)" | nenhum dos 53 |

A maior é a do `abab`: a prova guardada tinha 102 letras, e a das criaturas tem 32.

## Os arquivos

| arquivo | o que é |
|---|---|
| `provas_das_criaturas.json` | as 53 provas, como as criaturas escreveram (formato normal), e os tamanhos |
| `encurtamentos.diff` | a mudança na `set.mm` (commit `62ea0aa21811` do ramo `develop`), com `NOME` no lugar de quem assina |
| `PR_set.mm.md` | o título e o texto do pedido, em inglês |
| `../bancada/refaz_setmm.sh` | refaz tudo com o nome certo: monta, comprime no `metamath.exe` e confere de novo |

## Como mandar

A `set.mm` recebe mudanças por pedido no GitHub (pull request), sempre no ramo `develop`. Outro colaborador precisa aprovar.

**Pelo celular (recomendado):**
1. Abra `github.com/metamath/set.mm` e toque em **Fork**. Isso cria uma cópia da `set.mm` na sua conta.
2. Me diga com que nome assinar: seu nome, ou o apelido `TalShiYar`. A `set.mm` aceita os dois: há mais de 100 teoremas assinados "metakunt", por exemplo.
3. Eu ligo a sua cópia a esta sessão, ponho as 53 provas num ramo e confiro tudo de novo.
4. Você abre a sua cópia no GitHub, toca em **Compare & pull request** e cola o texto do `PR_set.mm.md`.

Eu não abro o pedido por você: ele sai no seu nome, e meu acesso ao GitHub vale só para o `koinonia`.

**Por um computador:** faça o fork, troque `NOME` no `encurtamentos.diff`, aplique-o com `patch set.mm encurtamentos.diff` sobre o `set.mm` do `develop`, faça o commit e abra o pedido.

## O que pode acontecer

- **O `develop` muda todo dia.** Se algum desses teoremas mudar antes do envio, o `refaz_setmm.sh` refaz tudo em menos de um minuto.
- **Os 24 da família `simp1l` … `simp3r3`.** Cada um ganha só 3 letras. O texto do pedido oferece separar esses 24 ou deixá-los de fora.
- **7 teoremas já têm "(Proof shortened by …)" de outra pessoa.** As regras de comentário da `set.mm` deixam um selo a mais só para encurtamentos importantes. Num encurtamento de 1 ou 2 letras, eles podem pedir para tirar o seu selo. O texto já oferece isso.
