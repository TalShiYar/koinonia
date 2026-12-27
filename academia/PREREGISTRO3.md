# Academia, terceira prova: a escola e o debate com poucas medições

Escrito em 2026-12-27, depois do exame de 120 leis e antes de rodar qualquer uma das 12 leis daqui.

## Por que outra prova

No exame, com poucas medições, a escola não ajudou (83 com ela, 84 sem) e o debate ganhou 5 e perdeu 2, o que pode ser acaso. Quase todas aquelas leis eram fáceis: sobrou pouco espaço para ver diferença. Além disso, a escola tinha dois defeitos, achados no treino:

1. Ao vestir um molde, a turma mexia nos números que já vinham certos. Um 4 virava 3,999 e passava a custar caro. Agora o molde é provado primeiro **intacto**.
2. Os moldes erravam a potência de dez quando as unidades mudavam.

Mudou também o preço: um desenho conhecido custa menos que soletrar tudo de novo.

## As leis

12 "ciências gêmeas" (`gemeas.mjs`). Cada uma tem o mesmo desenho de uma lei de treino, com outras grandezas, outras potências e outros números. Exemplo: a viscosidade do vidro é gêmea da pressão do vapor.

**Isto favorece a escola de propósito.** A prova responde "ela reconhece um desenho que já viu?", e não "ela ajuda em qualquer ciência?". No treino, tirando o molde da própria lei, ela empatou (65 contra 63 de 106).

## Como roda

12 leis × 4 sementes (301 a 304) × 4 braços (debate sim/não, escola sim/não). Medições com 2% de erro; a turma compra 3 por grandeza mais 5. Acerta quem descobre a forma: `formaCerta`, a mesma regra do exame.

## Regras

- **Escola ajuda:** nas 48 disputas com debate, com escola contra sem escola, contam só as que diferem. Precisa ganhar mais do que perde, com acaso menor que 5%, e ganhar em pelo menos 3 leis diferentes.
- **Debate ajuda:** a mesma regra, com debate contra sem debate, nos dois braços da escola somados (96 disputas).
- **Escola não atrapalha:** as 120 leis do exame, com poucas medições, no código novo. Ela pode perder no máximo 2 a mais do que ganha. Essas leis já foram vistas.

## Apostas

| aposta | confiança |
|---|---|
| a escola ajuda nas gêmeas | 85% |
| o debate ajuda nas gêmeas | 65% |
| a escola não atrapalha nas 120 | 80% |
