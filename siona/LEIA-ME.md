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

## Publicar (uma vez)

1. Cloudflare → **Workers & Pages** → **Create application** → **GitHub** → repositório `koinonia`.
2. Nome do projeto: `siona`. Build command: vazio. Deploy command:
   ```
   npx wrangler deploy -c wrangler.siona.toml
   ```
3. **Save and Deploy**. Depois, <https://siona.caio-marciahelena.workers.dev/saude> deve mostrar `{"erro":"sem-dono"}`.
4. No hub: **♛ Abrir S.I.O.N.A.** → senha → **LINK START** → **Fundação, Chrome e âncora** → copie os dois valores.
5. Cloudflare → `siona` → **Settings** → **Variables and Secrets** → **Add**, tipo **Secret**: `SIONA_DONO` e `SIONA_SEMENTE` → **Deploy**. Agora `/saude` mostra `ok`.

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

## Testes

```
node siona/testes/testar.mjs                      # regras, servidor, DNS, computador
node siona/testes/espelho.mjs 200                 # o mundo-espelho engana?
SIONA_BASE=http://127.0.0.1:8787 node siona/testes/tempo.mjs 300   # o relógio denuncia? (com wrangler dev ligado)
node siona/testes/hub.cjs                         # o painel no navegador (precisa do Playwright)
```
