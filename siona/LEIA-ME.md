# S.I.O.N.A.: o DNS do Pytronicos

**S**istema de **I**dentidades **O**cultas e **N**omes **A**nimados. A senha não abre uma porta: ela calcula *qual mundo* você vê. Senha certa, o seu; qualquer outra, um mundo inteiro que nunca existiu.

> Este repositório é público. Nunca escreva aqui a senha, o `SIONA_DONO`, o `SIONA_SEMENTE`, a âncora nem o endereço do DNS para o Chrome.

| Arquivo | O que é | Onde vai |
|---|---|---|
| `siona_nucleo.js` | senha, envelopes, nomes vivos, mundo-espelho | hub (`js/modules/OMEGA/`), servidor e computador |
| `siona.js` | módulo e painel do hub | hub (`js/modules/OMEGA/`) |
| `siona_worker.js` | o servidor cego | Cloudflare (publicado por `../wrangler.siona.toml`) |
| `siona_dns.js` | a língua do DNS | servidor e computador |
| `siona_pc.mjs` | a parte do computador; em Android e Termux ela sai na hora | computador, Node 20 ou mais novo |
| `PATCH_HUB.md` | a única linha que muda no hub | |
| `testes/` | os testes | |

## O servidor

No ar desde 25/12/2026: <https://siona.caio-marciahelena.workers.dev/saude> mostra `ok`. Quando algo em `siona/` ou o `wrangler.siona.toml` muda no `main`, a Cloudflare publica sozinha; outros ramos não publicam. Os dois segredos (`SIONA_DONO` e `SIONA_SEMENTE`) moram só lá e sobrevivem às publicações.

Para montar de novo do zero, em outra conta:

1. Cloudflare → **Workers & Pages** → **Create application** → **GitHub** → repositório `koinonia`, nome `siona`, Build command vazio, Deploy command `npx wrangler deploy -c wrangler.siona.toml`. Em **Settings** → **Build**, desligue as publicações de outros ramos.
2. `/saude` deve mostrar `{"erro":"sem-dono"}`.
3. No hub: **♛ Abrir S.I.O.N.A.** → senha → **LINK START** → **Fundação, Chrome e âncora** → copie os dois valores.
4. Cloudflare → `siona` → **Settings** → **Variables and Secrets** → **Add**, tipo **Secret**: `SIONA_DONO` e `SIONA_SEMENTE` → **Deploy**. Agora `/saude` mostra `ok`.
5. **É o meu selo: publicar** logo em seguida: enquanto o mundo está vazio, a senha certa responde "vazio" e as erradas mostram um espelho, e isso diferencia uma da outra.

## Computador

```
node siona_pc.mjs
```

Precisa de terminal de administrador (Windows) ou `sudo` (Linux, Mac), por causa da porta 53. Só depois de aparecer "Ligado em 127.0.0.1", aponte o DNS:

| | ligar | desfazer |
|---|---|---|
| Windows (PowerShell, administrador) | `Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ServerAddresses 127.0.0.1,::1` | `Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ResetServerAddresses` |
| Linux com systemd-resolved | `sudo resolvectl dns wlan0 127.0.0.1` e `sudo resolvectl domain wlan0 '~.'` | `sudo resolvectl revert wlan0` |
| Mac | `sudo networksetup -setdnsservers Wi-Fi 127.0.0.1` | `sudo networksetup -setdnsservers Wi-Fi empty` |

Endereços: `http://platonia.lugar.siona.internal/` (com `http://` e a barra no fim).

## Desligar no hub

`window.sionaOff = true` para as criaturas; tirar a linha do `PATCH_HUB.md` remove tudo.

## O que mudou na 1.0.2 (só o `siona.js` do hub; o servidor é o mesmo)

- **Sugestão de bloqueio só com o computador ligado.** Até a 1.0.1 o módulo escutava os pedidos da própria página e apontava as fontes do hub (NOAA, Wikipédia, NASA) como relógio suspeito. Agora todo endereço que a página chama entra na lista "da casa" e nunca é sugerido; um bloqueio antigo de um deles aparece com ⚠ e o botão **liberar**.
- **Lei que vale em qualquer mundo não ganha nome nem cadeira.** Cada lei é testada também em 16 mundos misturados (cada sentido vem de uma criatura e de um momento diferentes). Verdadeira em 80% ou mais deles, sai: `E > 0` sai, `T × T = A × A × A` fica.
- **Cadeira só para lei testada 4 vezes ou mais e certa em 60% ou mais.** Sem nenhuma assim no assunto, a cadeira fica vazia.
- **Segredo não fica na tela.** Os valores aparecem como `••••••••••`; **copiar** funciona sem mostrar, e **mostrar** dura 20 segundos. Com o mundo já fundado, o painel não oferece mais sortear outra semente.
- **Por dentro** mostra os erros, quantas vezes publicou e em quanto tempo o selo apareceu.

## O que o módulo não pode fazer no hub

Ele lê as criaturas e as leis provadas, e testa leis com a `sondaPura`. Quando falta um sentido no contexto da sonda, o avaliador do hub o anota em `__semFonte`, e com 3 anotações o gerador para de usá-lo. Por isso a sonda roda com esse caderno (e com a tipagem do E.R.G.O.) guardado à parte, e a N.A.V.A.L.H.A. é consultada sem a criatura, para não medir. A única escrita na simulação é o crédito em `externo` na T.H.E.M.I.S. quando o operador aprova ou recusa uma sugestão. `testes/hub_real.cjs` confere isso.

## Testes

```
node siona/testes/testar.mjs                      # regras, servidor, DNS, computador
node siona/testes/espelho.mjs 200                 # o mundo-espelho engana?
SIONA_BASE=http://127.0.0.1:8787 node siona/testes/tempo.mjs 300   # o relógio denuncia? (com wrangler dev ligado)
node siona/testes/hub.cjs                         # o painel no navegador (precisa do Playwright)
node siona/testes/hub_real.cjs Pytronicos_1.html  # não mexe no hub? usa a criatura e o gerador verdadeiros (ver o cabeçalho)
node siona/testes/hub_pelado.cjs                  # aguenta um hub sem peças, criatura defeituosa e sonda que quebra?
```
