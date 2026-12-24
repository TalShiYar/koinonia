# A linha do hub

1. Copie `siona.js` e `siona_nucleo.js` para `js/modules/OMEGA/` (os dois na mesma pasta).
2. No HTML do hub, dentro de `modulesToLoad`, procure `nuncModule` (aparece uma vez como nome de módulo; linha 49672 na versão recebida em 24/12/2026).

ANTES
```js
{ name: 'nuncModule', path: './js/modules/OMEGA/nunc.js', isClass: false }
```

DEPOIS
```js
{ name: 'nuncModule', path: './js/modules/OMEGA/nunc.js', isClass: false }, { name: 'sionaModule', path: './js/modules/OMEGA/siona.js', isClass: false }
```

O resto da linha, inclusive o comentário `// [NUNC-R1]`, fica como está. O botão **♛ Abrir S.I.O.N.A.** aparece logo abaixo do botão do N.U.N.C. (ou do TO-DO).

Desfazer: apague o trecho acrescentado, da vírgula até `isClass: false }`.
