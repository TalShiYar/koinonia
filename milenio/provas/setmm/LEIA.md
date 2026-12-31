# As provas das criaturas para a set.mm

> **Atualização (31/12, noite).** O pedido #5693 foi aberto e revisado no mesmo dia. O revisor mostrou que a regra da `set.mm` conta primeiro os **passos** comprimidos, e não o tamanho dos nomes das peças. Por essa regra ficaram **13 das 53** (223 passos viram 155). O `encurtamentos.diff` e o `PR_set.mm.md` já são os da versão com 13; a resposta está em `RESPOSTA_1.md`. O resto deste arquivo conta a 1ª versão.
> Para refazer: `../bancada/refaz_setmm.sh TalShiYar com35,conax1k,pm2.01i,peirce,looinv,ibir,ancrd,anim1d,biantr,abab,orsild,orsird,3albii`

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
| `encurtamentos.diff` | a mudança na `set.mm` (commit `62ea0aa21811` do ramo `develop`), assinada TalShiYar |
| `PR_set.mm.md` | o título e o texto do pedido, em inglês |
| `../bancada/refaz_setmm.sh` | refaz tudo com o nome certo: monta, comprime no `metamath.exe` e confere de novo |

## Como mandar

A `set.mm` recebe mudanças por pedido no GitHub (pull request), sempre no ramo `develop`. Outro colaborador precisa aprovar.

**Pelo celular (recomendado):**
1. ✅ O fork: a cópia `TalShiYar/set.mm` existe, no mesmo commit (`62ea0aa21811`) em que tudo foi conferido.
2. ✅ O nome: TalShiYar. A `set.mm` aceita apelido: há mais de 100 teoremas assinados "metakunt", por exemplo.
3. ⏳ O ramo `shorten-53-proofs` está pronto e conferido, mas o GitHub recusou o envio: o aplicativo do Claude não tem acesso à sua cópia. Instale o Claude GitHub App em `TalShiYar/set.mm` pela página `claude.ai/connect-github`. Depois eu envio o ramo.
4. Você abre https://github.com/metamath/set.mm/compare/develop...TalShiYar:set.mm:shorten-53-proofs, toca em **Create pull request** e cola o texto do `PR_set.mm.md`.

Eu não abro o pedido por você: ele sai no seu nome, e meu acesso ao GitHub vale só para o `koinonia`.

**Por um computador:** na sua cópia, crie um ramo a partir do `develop`, aplique o `encurtamentos.diff` com `patch set.mm encurtamentos.diff` sobre o `set.mm` do `develop`, faça o commit e abra o pedido.

## O que pode acontecer

- **O `develop` muda todo dia.** Se algum desses teoremas mudar antes do envio, o `refaz_setmm.sh` refaz tudo em menos de um minuto.
- **Os 24 da família `simp1l` … `simp3r3`.** Cada um ganha só 3 letras. O texto do pedido oferece separar esses 24 ou deixá-los de fora.
- **7 teoremas já têm "(Proof shortened by …)" de outra pessoa.** As regras de comentário da `set.mm` deixam um selo a mais só para encurtamentos importantes. Num encurtamento de 1 ou 2 letras, eles podem pedir para tirar o seu selo. O texto já oferece isso.
