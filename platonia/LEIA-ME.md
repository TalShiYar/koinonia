# Platônia

Um universo pequeno onde o tempo não corre: só existem fotos (estados) e as relações entre elas. Lá vivem os **Nuncs**, que recebem fotos embaralhadas e sem data e tentam descobrir a lei que as liga. O que funciona lá vira técnica de programação aqui, e um sentido novo em metade das criaturas dos Pytronicos.

A ideia vem de *HPMOR*. No cap. 28, Harry faz a Transfiguração parcial pensando na varinha como algo que impõe uma **relação** entre realidades passadas e futuras separadas, em vez de **mudar** algo ao longo do tempo. No cap. 17, ele usa o Vira-Tempo para fatorar 181.429, e a resposta que volta é "NÃO BRINQUE COM O TEMPO".

## Abrir

- **No celular ou PC:** `platonia/index.html` é um arquivo só, sem dependências. Abre direto do disco, e pelo GitHub Pages quando o ramo estiver no `main`.
- **Montar de novo** depois de mexer em `fonte/`: `node platonia/construir.mjs`.
- **Testes:** `node platonia/testes/testar.mjs`, ou só uma parte: `lib`, `nuncs`, `caca`, `colecao`, `resto` ou `duvida`. O N.U.N.C. tem os dele: `node platonia/testes/nunc.mjs`.

## O que tem na página

| aba | o que faz |
|---|---|
| Universo | o bloco inteiro do espaço-tempo em 3D (arraste para girar). "Agora" só escolhe uma camada. O salto leva o universo 2^k gerações à frente sem calcular o meio. |
| Nuncs | a colônia: metade pensa em sequência e metade em relações. Leis provadas, relógios inventados, filhos mutantes. "Ler o futuro" usa a lei descoberta para prever 2^30 passos e confere com o real. |
| Respostas | o que cada uma das seis perguntas respondeu, em que virou, e a próxima pergunta. Os experimentos saíram da página em 23/12/2026; previsões, controles e números continuam no [pré-registro](PREREGISTRO.md), e o código está no git (commit 489517e). |
| Caça | Nuncs exploradores jogam sopas em leis vizinhas de Life e catalogam naves, piscas e parados, com nome canônico (apgcode), RLE e link "alguém já viu?" para o Catagolue. |
| Vira-Tempo | o laço do Harry com 181.429 (histórias que se fecham), o rho de Pollard, SAT (só o que mudou × recontar tudo; aceita DIMACS colado) e coloração de mapas com três cores. |
| Previsão | análogos × persistência × passado embaralhado: Lorenz, passeio aleatório, números colados, Binance, Open-Meteo. O botão **Duvidar** procura o que falta para errar menos (abaixo). |
| Biblioteca | a bancada do `atemporal.js`, que mede cada truque contra o jeito ingênuo neste aparelho. |
| Saída | caixa de saída, avisos, museu (`descobertas/` no GitHub) e futuros compartilhados pela Koinonia. |

## A dúvida (aba Previsão)

A previsão percorre a série prevendo antes de ver. A cada passo, a **dúvida** aposta no que pode estar faltando: ouvir mais ou menos exemplos, comparar trechos maiores, saber a hora do ciclo, ter outra medida, somar o eco do último erro, esquecer o passado velho, confiar menos em si.

- **A ficha é uma só**, repartida entre todas as dúvidas. Vira **certeza** quem multiplica a ficha inteira por 20. Por pura sorte isso acontece no máximo 1 vez em 20 (Shafer 2021, *Testing by betting*; Henzi e Ziegel 2022). A previsão muda na hora, e as apostas recomeçam a partir dela. Certeza que para de pagar é desfeita.
- **O que sobrou de erro** é separado em três: o que ela já sabe, o que é falta de exemplo e o que não está em nada do que ela vê.
- **O que ela pede:** mais passado (com uma promessa de quanto vai melhorar) ou outras medidas. Nada é buscado sem o seu toque. Se você der, ela confere se veio o que prometeu.
- **O que ela aprende:** o que cada tipo de dúvida prometeu e entregou numa série vira crédito e reparte a ficha na série seguinte. Nas séries ao vivo, o palpite fica guardado com data e é conferido quando você volta.

O que ela já mostrou, com critérios escritos antes: a 6 horas, em 21 trechos de clima de 2010 a 2016, 15,5% menos erro que o jeito fixo; em 400 mundos de pura sorte, nenhum engano. **No preço ela não ganha de repetir o último valor**, e diz isso na tela. As dez perguntas, com a que falhou, estão no [pré-registro](PREREGISTRO.md) (P-DUV).

## Regra de saída

**Nada sai do aparelho sem um toque seu.** Leis novas, naves e resultados entram sozinhos na caixa de saída, e cada item só sai pelo botão que você tocar:

- **Publicar no GitHub:** abre a página de arquivo novo do GitHub já preenchida em `descobertas/AAAA-MM-DD-nome.md`. Quem publica é você, no "Commit changes".
- **Compartilhar, Copiar, Baixar:** do jeito que o aparelho oferece.
- **Mural da Koinonia:** fica visível para os pares conectados enquanto você estiver conectado.
- **Avisos:** vibração e notificação no próprio aparelho, só se você ligar. Não mandam nada para fora.

## Futuros compartilhados (Koinonia)

Um par calcula para você o futuro de um universo, por exemplo 2^40 gerações de qualquer lei B/S, e manda 9 fotos (8 trechos). Você confere 3 trechos sorteados. Um trapaceiro que mente em 1 trecho é pego com chance de 3/8 por pedido, e a reputação dele cai no livro da Koinonia. O botão "Testar aqui mesmo" cria um par honesto e um trapaceiro dentro do aparelho e mede a taxa de captura.

## A biblioteca (`fonte/atemporal.js`)

Um módulo ES sem dependências, para usar em qualquer projeto JavaScript.

```js
import { Bloco, SoOndeMuda, Agenda, Reta, saltarAfim, saltarCiclo, resolverSAT, lerRegra } from './atemporal.js';
```

- **`Bloco`:** o "filme no rolo" (HashLife). Pula 2^k passos de qualquer autômato B/S. Lança `Estouro` quando o mundo não se repete, e isso é a resposta: ali não há atalho.
- **`SoOndeMuda`:** planilha reativa. Recalcula só o que depende do que mudou e corta a propagação quando o valor novo é igual ao velho.
- **`Agenda` + `Reta`:** o tempo só passa nos acontecimentos. Um valor que muda em linha reta não precisa de tique: basta marcar quando ele cruza o limite.
- **`saltarAfim`:** recorrência linear em O(log T) (Fibonacci, juros, matrizes). **`saltarCiclo`:** detecta o ciclo e pula.
- **`resolverSAT`:** busca local que mantém só as cláusulas tocadas pela variável que virou.

A bancada mostra também onde o truque **perde**. Com acontecimentos frequentes, a agenda fica mais lenta que o tique a tique.

## Arquivos

- `index.html`: gerado; não edite, edite `fonte/` e rode `construir.mjs`.
- `fonte/`:
  - `atemporal.js`: a biblioteca.
  - `nuncs.js`: os seres, a lei que cada um descobre e a colônia.
  - `caca.js`: caça, separação dos objetos, coleção e apgcode.
  - `viratempo.js`: o laço do Harry, fatoração, SAT, cores.
  - `previsao.js`: previsão por análogos, contra a persistência, o ciclo do dia e o passado embaralhado; e o que cada fonte pode dar quando a dúvida pede.
  - `duvida.js`: o motor da dúvida (as apostas, as certezas, o exame do que sobrou, a promessa de mais passado, o crédito). `tela_duvida.js`: a tela dela.
  - `bancada.js`: a bancada da biblioteca.
  - `trabalhador.js`: o Worker.
  - `pagina.js` e `saida.js`: a tela.
  - `molde.html`: o molde da página.
- `sw.js`: guarda a página para abrir sem rede e leva o toque na notificação de volta à página.
- `pytronicos/nunc.js`: o módulo N.U.N.C. dos Pytronicos. No Painel Avançado do Administrador ficam os botões "◷ Abrir N.U.N.C. (Platônia)", "📊 Os Analistas" (vem do GitHub, precisa de internet; `window.analistasOff = true` tira; as janelas ficam numa shadow root, para a varredura do hub não esbarrar nelas) "🔎 L.U.P.A." (as criaturas do hub leem balanços e fazem prova; sem rede; vem de `Analise Fundamentalista/hub`, `window.lupaOff = true` desliga) e "🌌 Abrir a Platônia" (a página abre por cima da simulação, sem rede). No console: `nunc.abrir()` e `nunc.platonia()`. O `construir.mjs` coloca uma cópia de `index.html` dentro dele (linha `PAGINA_PLATONIA`). Dentro do hub, a página entra em **modo leve** (a janela se chama `platonia-no-hub`): a caça e a colônia só rodam com a aba delas aberta, o HashLife tem teto de 2^19 pedaços e as tarefas pesadas de uma vez só rodam num trabalhador descartável. O painel tem uma **caixa-preta**: a cada 5 s o módulo anota onde a sessão estava, e se a página cair, a sessão seguinte mostra o último estado.
  - **O experimento** (R10; no R11 a contagem da P-NUNC-4 começa do zero, com 140 mortes por metade): metade das criaturas é empurrada para a direção que já deu mais energia naquele lugar; a outra metade leva a mesma dose para um lado sem relação com o lugar. O painel mostra a dose, as mortes por fome (sem as fugas para a A.R.C.A.) e quanto a página vive com tudo ligado (P-CAIXA-VIDA). Regras no `PREREGISTRO.md`.
- `termux/copo.mjs`: o C.O.P.O. mede o hub por fora, do Termux do próprio celular: o peso do processo da página, a memória livre e o motivo que o Android deu para cada queda. Um arquivo, sem instalar nada; nada sai do aparelho. `node copo.mjs laudo` responde em UMA sessão quem matou a página, o que encheu, quem guarda e se as novidades têm culpa (P-LAUDO-1 no `PREREGISTRO.md`), e deixa o relatório na pasta Download; `node copo.mjs vigia` deixa um medidor rodando dentro do shell do Android, que continua com o Termux fechado e grava na pasta Download; `node copo.mjs porque` copia para a pasta Download o laudo que o Android guarda quando a página aborta sozinha (rode antes de reiniciar o celular); `node copo.mjs celular` só lê e diz o que mudou no aparelho (versão e data do navegador interno, apps atualizados, memória, disco) e quanto a página pesava em cada queda; `node copo.mjs mortes` mostra só as quedas passadas; `node copo.mjs` mede ao vivo; `node copo.mjs resumo` mostra a tabela.
- `PREREGISTRO.md`: previsões e critérios.
- `testes/testar.mjs`: os testes da página. `testes/prova_duvida.mjs`: a prova da dúvida (mundos com a falta plantada em `testes/mundos.mjs`). `testes/nunc.mjs`: os do N.U.N.C. (só conta morte do mundo vivo, fuga não é fome, o placebo leva a mesma dose, a soma entre sessões, a P-NUNC-4, a P-CAIXA-VIDA).
