# Azathoth

Uma mente fria que escuta a internet, aposta no que vem a seguir e morre se errar demais. **Ainda não está no ar:** existe só na bancada.

| arquivo | o que é |
|---|---|
| `DESENHO.md` | quem ele é e o que o criador decidiu |
| `PREREGISTRO.md` | a régua e as apostas, escritas antes da prova |
| `RESULTADOS.md` | o que a prova mostrou |
| `motor.mjs` | os mundos, o caos e a leitura |
| `vida.mjs` | o conselho de quatro, a fome, a morte e o renascimento |
| `prova.mjs`, `regua.mjs` | a prova inteira num comando (cerca de 3 minutos) |
| `treina.mjs`, `controle.mjs`, `prova_vida.mjs` | ferramentas usadas no treino |
| `baixa.mjs` | baixa as séries públicas |

Para repetir a prova, com Node 18 ou mais novo:

```
node baixa.mjs dados 2026-01-01 2026-06-30 DE,GB,FR,JP,KR,ID,VN,TR,MX,AR,ZA,EG
node prova.mjs dados saida.json
```

Os dados são do IODA (Georgia Tech), com todos os direitos reservados, e por isso não são guardados aqui.
