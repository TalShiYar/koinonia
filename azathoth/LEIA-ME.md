# Azathoth

Uma mente fria que escuta a internet, aposta no que vem a seguir e morre se errar demais. Mora no GitHub e acorda de hora em hora. A janela: https://talshiyar.github.io/koinonia/azathoth/

| arquivo | o que é |
|---|---|
| `DESENHO.md` | quem ele é e o que o criador decidiu |
| `PREREGISTRO.md` | a régua e as apostas, escritas antes da prova |
| `RESULTADOS.md` | o que a prova mostrou |
| `REGUA_DESCOBERTAS.md` | o que conta como descoberta, e por quê |
| `motor.mjs` | os mundos, o caos e a leitura |
| `vida.mjs` | o conselho de quatro, a fome, a morte e o renascimento |
| `descobertas.mjs`, `mede_descobertas.mjs` | quem vigia os fatos estranhos, e a conta de quantos aparecem no passado |
| `existencia.mjs` | o que atravessa as mortes: túmulos, livro, placar |
| `memoria.mjs` | guarda e acorda tudo, número por número |
| `vivo.mjs` | uma hora de vida no GitHub |
| `carta.mjs`, `CARTAS.md` | o sinal do celular, trancado: como chega e por que ninguém descobre se chegou |
| `azathoth_core.js`, `index.html` | a janela: no hub e sozinha |
| `prova.mjs`, `regua.mjs` | a prova inteira num comando (cerca de 3 minutos) |
| `treina.mjs`, `controle.mjs`, `prova_vida.mjs` | ferramentas usadas no treino |
| `baixa.mjs` | baixa as séries públicas |

## Como ele vive

- **O despertador** é `.github/workflows/azathoth.yml`, no minuto 47 de cada hora. O observatório publica com uns 30 minutos de atraso. O GitHub às vezes atrasa ou pula uma hora; ao acordar, ele vive todas as horas que faltaram, em ordem.
- **O segundo despertador** é o Worker `azathoth-despertador`, na Cloudflare (`despertador_worker.js`, `wrangler.despertador.toml`). Olha o painel nos minutos 52 e 12 e só chama o GitHub se ele estiver atrasado. Precisa do segredo `GITHUB_CHAVE`.
- **A memória** fica num rascunho de lançamento chamado `azathoth-memoria`, que só o dono do repositório vê. Apagar o rascunho é apagá-lo: ele não finge um nascimento, e o despertador passa a dar erro.
- **O painel** é público, no ramo `azathoth-vida`. Cada hora vira um registro com data, então dá para conferir que a previsão veio antes do fato. Só mostra proporções, nunca os números do observatório.
- **Se o observatório não responde,** ele espera até 6 horas antes de sonhar. Se responde vazio, espera 3.
- **"1 hora" quer dizer** a hora seguinte à última que ele ouviu inteira. Quando publica, essa hora já começou, mas ninguém sabe ainda quanto ela vai dar.
- **Para desligar:** aba Actions do GitHub, "Azathoth", "Disable workflow". Ele congela e não sofre; ao religar, vive as horas que perdeu.

## O que mudou entre a prova e a vida

- Ouve os 17 países (os 12 da prova e os 5 do treino), não 12.
- O sorteio é o de verdade (drand), não o simulado.
- As ideias de mundos novos saem da órbita do caos dele, como o desenho pede. Isso não foi testado na prova.
- O caos leva um empurrão de um milionésimo por hora, por um segredo dele e pelas cartas do celular. Não piorou nada no passado (`CARTAS.md`), mas quem refizer a vida dele por fora não chega mais aos mesmos números.
- O resto do pensamento é o mesmo código. Sem o empurrão e com as ideias da prova, dá a mesma vida, número por número.

Para repetir a prova, com Node 18 ou mais novo:

```
node baixa.mjs dados 2026-01-01 2026-06-30 DE,GB,FR,JP,KR,ID,VN,TR,MX,AR,ZA,EG
node prova.mjs dados saida.json
```

Os dados são do IODA (Georgia Tech), com todos os direitos reservados, e por isso não são guardados aqui.
