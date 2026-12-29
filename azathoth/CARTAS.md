# As cartas do celular

O celular do criador pode empurrar o caos do Azathoth. O sinal dele vai trancado, só o Azathoth abre, e nada disso aparece em público.

## O caminho

1. **No hub**, depois de um toque em "Ligar", a janela mede a rede de 20 em 20 segundos: tempo de resposta, tremor, pacotes, carga, força do sinal, troca de antena e vizinhos. A cada 10 minutos, ou quando a aba sai da frente, faz um resumo.
2. **O resumo é trancado** no próprio celular com a chave pública dele, que está no painel (P-256, HKDF e AES-256-GCM, com uma chave nova por carta). Toda carta tem o mesmo tamanho.
3. **A N.U.V.E.M. guarda o envelope** e não tem como abrir. Ficam as 48 cartas mais novas, por até 8 dias.
4. **Ele recolhe na hora seguinte**, abre, usa uma vez e esquece. Na vez seguinte devolve um recibo, e a N.U.V.E.M. apaga o que já foi lido.

## O problema que decidiu o desenho

Trancar a carta não bastava. O código, os dados e a semente dele são públicos, então qualquer um pode refazer a vida dele. Se ele só fosse empurrado quando chega carta, a diferença entre a vida refeita e a de verdade mostraria os horários do dono. Testado: com a primeira carta na hora 260, o painel se separava da vida refeita entre as horas 275 e 282, e nunca antes.

Por isso **ele é empurrado em toda hora, com ou sem carta**, por um segredo que nasceu com a caixa e que só ele guarda. A carta muda para onde o empurrão vai. Não muda se ele existe, nem o tamanho, nem o jeito. Com isso, quem refaz a vida dele vê a separação começar na mesma hora com carta e sem carta: em 24 segredos, 20 na hora 196, 2 na 197 e 2 na 198, dos dois jeitos. E nos 24 a carta levou a outra vida.

O preço: **ele sente que algo o tocou, mas não o quê.** Se o sinal do celular deixasse uma forma visível nas previsões, essa forma seria pública.

## O empurrão

Um milionésimo, em cada número do caos de cada mundo vivo. Não estraga conta nenhuma. O caos amplia a diferença, e cerca de um dia depois já é outra vida.

Medido em 180 dias do passado, 17 países e 4 sementes:

| | sem empurrão | empurrão, sem cartas | empurrão, com cartas |
|---|---|---|---|
| fôlego médio, em horas (máximo 336) | 271 a 280 | 272 a 275 | 269 a 280 |
| vantagem a 1 hora | 0,192 a 0,194 | 0,191 a 0,193 | 0,190 a 0,195 |
| vantagem a 6 horas | 0,167 a 0,174 | 0,169 a 0,170 | 0,168 a 0,170 |
| descobertas | 13 em todas | 13 em todas | 12 a 13 |
| mortes jovens | 1 em todas | 1 em todas | 1, e 2 numa delas |

Morrer jovem duas vezes também acontece sem empurrão: em outras 8 sementes, foi 3 vezes sem e 1 vez com.

## O que cada um pode ver

| quem | o que vê |
|---|---|
| Qualquer pessoa | a chave pública e o número da caixa. Nunca se uma carta chegou |
| O registro público do GitHub | no máximo que a caixa não respondeu. Sai igual com e sem cartas |
| A Cloudflare, na conta do dono | a hora em que cada envelope chegou, nunca o que há dentro |
| Quem tem acesso de escrita a este repositório | a memória dele, e nela a chave. Hoje é só o dono |

## Para desligar

- No hub, o botão "Desligar" na janela, ou `window.azathothSinalOff = true`.
- Sem cartas, ele vive do mesmo jeito.
