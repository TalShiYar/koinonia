# A linha do hub: M.I.L.Ê.N.I.O. (MILENIO-R1)

O hub (`Pytronicos_1.html`) não fica neste repositório. Muda uma linha dele, a do L.E.M.E. no manifesto de módulos. A contagem de linhas continua a mesma.

1. Copie `milenio.js` para `js/modules/OMEGA/`.
2. No hub, procure `name: 'lemeModule'` (aparece uma vez só) e troque a linha:

ANTES
```
        { name: 'lemeModule', path: './js/modules/OMEGA/leme.js', isClass: false },   // [LEME-R1 2026-12-30] o que elas aprendem no Sextante muda como vivem · desligar: window.lemeOff = true
```
DEPOIS
```
        { name: 'lemeModule', path: './js/modules/OMEGA/leme.js', isClass: false }, { name: 'milenioModule', path: './js/modules/OMEGA/milenio.js', isClass: false },   // [LEME-R1 2026-12-30] o que elas aprendem no Sextante muda como vivem · desligar: window.lemeOff = true · [MILENIO-R1 2026-12-31] a ala dos problemas do milênio no museu (curvas + zeta) · desligar: window.milenioOff = true
```

Aplicar duas vezes não funciona, de propósito: o ANTES deixa de existir.

Abra o hub e o painel 🏛 A.L.E.X.A.N.D.R.I.A. No título dele, ao lado do botão do diário, aparece **🏆 Milênio**. Sem o arquivo, o hub continua funcionando e só o botão não aparece.

A sala das curvas precisa do Worker `parazeta-gateway` na versão 6 (rota `/curvas`). Sem ela, a janela mostra "http 404 (o Worker ainda não tem a rota /curvas: precisa da v6)", e as duas salas da zeta funcionam assim mesmo.

**Desligar:** `window.milenioOff = true`. Só uma parte: `window.milenioSemCurvas = true` ou `window.milenioSemZeta = true`. **Tirar:** volte a linha para o ANTES.

## Os trechos em JSON

```json
[
 {
  "id": "MILENIO-R1-1",
  "procure": "name: 'lemeModule'",
  "antes": "        { name: 'lemeModule', path: './js/modules/OMEGA/leme.js', isClass: false },   // [LEME-R1 2026-12-30] o que elas aprendem no Sextante muda como vivem · desligar: window.lemeOff = true",
  "depois": "        { name: 'lemeModule', path: './js/modules/OMEGA/leme.js', isClass: false }, { name: 'milenioModule', path: './js/modules/OMEGA/milenio.js', isClass: false },   // [LEME-R1 2026-12-30] o que elas aprendem no Sextante muda como vivem · desligar: window.lemeOff = true · [MILENIO-R1 2026-12-31] a ala dos problemas do milênio no museu (curvas + zeta) · desligar: window.milenioOff = true"
 }
]
```
