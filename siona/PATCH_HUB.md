# A linha do hub: S.I.O.N.A. (SIONA-R1)

O hub (`Pytronicos_1.html`) não fica neste repositório. Muda uma linha dele, a do N.U.N.C. no manifesto de módulos; a contagem de linhas continua a mesma.

1. Copie `siona.js` e `siona_nucleo.js` para `js/modules/OMEGA/`, os dois juntos.
2. No hub, procure `nuncModule` (aparece uma vez só) e troque:

ANTES
```
{ name: 'nuncModule', path: './js/modules/OMEGA/nunc.js', isClass: false }   // [NUNC-R1]
```
DEPOIS
```
{ name: 'nuncModule', path: './js/modules/OMEGA/nunc.js', isClass: false }, { name: 'sionaModule', path: './js/modules/OMEGA/siona.js', isClass: false }   // [SIONA-R1 2026-12-25] S.I.O.N.A.: nomes vivos e painel. Ablação: window.sionaOff = true · [NUNC-R1]
```

Aplicar duas vezes não funciona, de propósito: o ANTES deixa de existir.

Abra o hub. Logo abaixo do botão do N.U.N.C. aparece **♛ Abrir S.I.O.N.A. (nomes vivos)**. Sem os dois arquivos, o hub continua funcionando e só o botão não aparece.

**Desligar:** `window.sionaOff = true`. **Tirar:** volte a linha para o ANTES.
