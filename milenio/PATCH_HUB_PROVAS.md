# A linha do hub: a escada de provas (MILENIO-R2)

Muda uma linha do hub, **a mesma do M.I.L.Ê.N.I.O.** Por isso, aplique antes o `PATCH_HUB.md` (MILENIO-R1). A contagem de linhas continua a mesma.

1. Copie estes 5 arquivos para `js/modules/OMEGA/`, todos juntos:
   - `provas.js`: o módulo;
   - `metamath.js`: o núcleo, que o módulo importa;
   - `provador.js`: o provador, que o módulo importa;
   - `logica.mm`: a lógica da `set.mm`, 438 KB;
   - `cume.mm`: a gramática até a zeta e a Hipótese de Riemann, 35 KB.
2. No hub, procure `name: 'milenioModule'` (aparece uma vez só) e troque a linha:

ANTES
```
        { name: 'lemeModule', path: './js/modules/OMEGA/leme.js', isClass: false }, { name: 'milenioModule', path: './js/modules/OMEGA/milenio.js', isClass: false },   // [LEME-R1 2026-12-30] o que elas aprendem no Sextante muda como vivem · desligar: window.lemeOff = true · [MILENIO-R1 2026-12-31] a ala dos problemas do milênio no museu (curvas + zeta) · desligar: window.milenioOff = true
```
DEPOIS
```
        { name: 'lemeModule', path: './js/modules/OMEGA/leme.js', isClass: false }, { name: 'milenioModule', path: './js/modules/OMEGA/milenio.js', isClass: false }, { name: 'provasModule', path: './js/modules/OMEGA/provas.js', isClass: false },   // [LEME-R1 2026-12-30] o que elas aprendem no Sextante muda como vivem · desligar: window.lemeOff = true · [MILENIO-R1 2026-12-31] a ala dos problemas do milênio no museu (curvas + zeta) · desligar: window.milenioOff = true · [MILENIO-R2 2026-12-31] a escada de provas (Metamath) no museu · desligar: window.provasOff = true
```

Aplicar duas vezes não funciona, de propósito: o ANTES deixa de existir.

Abra o painel 🏛 A.L.E.X.A.N.D.R.I.A. No título dele, ao lado do 🏆 Milênio, aparece **🧩 Provas**.
- Se os dois `.mm` não estiverem ao lado do módulo, ele busca a cópia pública do repositório, no ramo `main`. Isso só funciona depois de juntar este ramo na `main`.
- Sem os arquivos `.js`, o hub continua funcionando e só o botão não aparece.
- O S.O.B.R.E.V.I.D.A. pode deixar o módulo de fora numa sessão, como faz com qualquer outro.

**Desligar:** `window.provasOff = true`. **Tirar:** volte a linha para o ANTES.

## Os trechos em JSON (sha256[:16] 4ed718afb6c80908)

```json
[
 {
  "id": "MILENIO-R2-1",
  "procure": "name: 'milenioModule'",
  "antes": "        { name: 'lemeModule', path: './js/modules/OMEGA/leme.js', isClass: false }, { name: 'milenioModule', path: './js/modules/OMEGA/milenio.js', isClass: false },   // [LEME-R1 2026-12-30] o que elas aprendem no Sextante muda como vivem · desligar: window.lemeOff = true · [MILENIO-R1 2026-12-31] a ala dos problemas do milênio no museu (curvas + zeta) · desligar: window.milenioOff = true",
  "depois": "        { name: 'lemeModule', path: './js/modules/OMEGA/leme.js', isClass: false }, { name: 'milenioModule', path: './js/modules/OMEGA/milenio.js', isClass: false }, { name: 'provasModule', path: './js/modules/OMEGA/provas.js', isClass: false },   // [LEME-R1 2026-12-30] o que elas aprendem no Sextante muda como vivem · desligar: window.lemeOff = true · [MILENIO-R1 2026-12-31] a ala dos problemas do milênio no museu (curvas + zeta) · desligar: window.milenioOff = true · [MILENIO-R2 2026-12-31] a escada de provas (Metamath) no museu · desligar: window.provasOff = true"
 }
]
```
