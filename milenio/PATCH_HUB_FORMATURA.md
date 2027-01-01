# A linha do hub: a formatura das salas (LAUREA-R1)

1. Copie os três arquivos, **juntos**:
   - `laurea.js` (novo) para `js/modules/OMEGA/`
   - `alexandria.js` 1.7.3 para `js/modules/OMEGA/` (substitui a 1.7.2)
   - `ramanujan.js` 1.8.8 para `js/modules/cognitive_accelerator/` (substitui a 1.8.7)
2. No hub, procure `{ name: 'provasModule', path: './js/modules/OMEGA/provas.js', isClass: false },` (aparece uma vez só) e troque:

ANTES
```
{ name: 'provasModule', path: './js/modules/OMEGA/provas.js', isClass: false },
```
DEPOIS
```
{ name: 'provasModule', path: './js/modules/OMEGA/provas.js', isClass: false }, { name: 'laureaModule', path: './js/modules/OMEGA/laurea.js', isClass: false },
```

Cole **uma vez só**: o ANTES continua existindo dentro do DEPOIS.

O botão **🎓 Formatura** aparece no painel 🏛 A.L.E.X.A.N.D.R.I.A., ao lado do 🧩 Provas (ou do 🏆 Milênio, se o Provas não estiver lá).
Sem o `laurea.js`, o museu e o Hardy funcionam como antes.

**Desligar:** `window.laureaOff = true`. Só os moldes de fora: `window.laureaSemTransferencia = true`. **Tirar:** volte a linha para o ANTES.
