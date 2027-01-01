# Resposta 2 ao revisor do pedido #5693

Poste só depois que o ramo `shorten-53-proofs` tiver a versão com 3 provas.

## 1. O comentário

Thank you for explaining this. The book cover example made it very clear.

You are right. `com35` is the same proof in the other direction, and `conax1k` only trades a general theorem for a specialized one.

So this time the measure was what a reader sees on the page, the essential proof lines. Most of the 13 proofs have the same number of lines before and after. Only three stay:

- `abab`: 8 → 2 lines
- `orsild`: 4 → 3 lines
- `orsird`: 4 → 3 lines

The other 10 are reverted. `peirce` also saves a line, but only with a more specialized theorem, so it is out too.

About credit, I agree with you. The tag stays only on `abab`. I removed it from `orsild` and `orsird`, and I can drop those two if you think they are not worth it.

Made with the help of Claude Code.

## 2. O título novo

Shorten abab, orsild and orsird

## 3. O texto novo do pedido

This makes 3 proofs shorter. No statement or label changes.

It started with 53, then 13. After the review, only the ones that are visibly shorter for a reader stayed.

The proofs were found by the automated prover of my artificial life program, Pytronicos, running on a computer. Then they were checked with metamath.exe and metamath-knife: no warnings, and the same axioms.

| theorem | proof lines | compressed steps |
|---|---|---|
| abab | 8 → 2 | 41 → 9 |
| orsild | 4 → 3 | 21 → 11 |
| orsird | 4 → 3 | 21 → 11 |

Only abab has a "Proof shortened by" tag.

Made with the help of Claude Code.
