# Os 7 Problemas do Milênio no Pytronicos: o que dá para fazer

Data: 2026-12-31. Base: o hub `Pytronicos_1.html` e o `DIARIO_PYTRONICOS.md` que você mandou hoje.
Nada foi construído ainda. Este arquivo é só o plano e as perguntas.

## Antes de tudo: o que é honesto prometer

Nenhum módulo do Pytronicos vai resolver um desses problemas. Seis seguem abertos, e o sétimo (Poincaré) foi resolvido por
Perelman em 2003. O que dá para fazer de verdade é uma destas três coisas, e para cada problema eu digo qual delas:

- **A. Redescobrir:** as criaturas acham sozinhas um fato numérico que os humanos já conhecem e que está ligado ao problema.
  Isso se testa com prova selada, como o Sextante e a Academia já fazem.
- **B. Usar como ferramenta:** a matemática por trás do problema resolve algo que o programa já precisa (ordenar, achar grupos,
  trancar comida, mover o meio do mundo).
- **C. Ir além:** procurar um padrão que ninguém publicou. Isso quase sempre dá negativo, e um negativo honesto também conta.

## O que o hub já tem (achei lendo os dois arquivos)

| Problema | O que já existe | Onde |
|---|---|---|
| Riemann | sala "zeta" do A.L.E.X.A.N.D.R.I.A.: 2469 zeros até t = 3000 por Riemann–Siegel, comparados com Poisson; a lei "oA > 2" passou com 61 % | `alexandria.js`, diário D-2026-11-2x (linhas 7000–7045) |
| P vs NP | universo P=NP com mercado de certificados; T.E.S.T.E.M.U.N.H.A. (verificar × resolver); sala Ramsey (cada recorde é um teorema) | `np_universe_manager.js`, `testemunha_np.js`, `alexandria.js`, diário D-2026-11-24-11 |
| Navier–Stokes | motor de fluidos S.T.Y.X., **desligado** em 2026-12-11 por ser decorativo (`window.STYX_LIGADO`) | hub, linha ~50892 |
| Yang–Mills | dados reais do CERN: picos J/ψ, Z, ψ(2S), Υ achados pelas criaturas | `cerne.js`, `sextante.js`, `magister.js`, `feixe.js` |
| Hodge | nada direto. Parentes: V.I.G.I.L. (homologia persistente β₁) | `vigil.js`, `vigil_census.js` |
| Poincaré | disco de Poincaré no universo C; curvatura "Riemanniana" do M.A.N.I.F.O.L.D.; curvatura de Ricci nos grafos do S.T.A.R.K. | hub ~30848, `manifold.js`, `stark.js` |
| Birch e Swinnerton-Dyer | nada direto. Parentes: primos, Ramanujan, OEIS, LLL | `eratosthenes_engine.js`, `ramanujan.js`, `oeis_*.js`, `lll.js` |

## O que pretendo fazer, problema por problema

### 1. Birch e Swinnerton-Dyer — tipo A e C (é o que eu mais recomendo)

O que diz: numa curva elíptica, quantos pontos racionais ela tem (o "posto") se lê no jeito como a função L dela se anula.

Por que cabe no celular: Birch e Swinnerton-Dyer acharam a conjectura em 1960 contando pontos módulo p num computador
(EDSAC) mais fraco que o celular. A conta é: para cada primo p, contar N_p pontos da curva; o produto de N_p/p cresce
como (log x) elevado ao posto.

- **Sala nova "curvas":** cada curva y² = x³ + ax + b vira uma coisa do mundo; as criaturas veem os números a_p = p + 1 − N_p
  e têm que adivinhar o posto (0, 1, 2…).
- **Prova selada:** curvas com posto conhecido, nunca vistas, sorteadas depois do pré-registro. Controle: as mesmas curvas
  com os a_p embaralhados (tem que cair no acaso).
- **Ir além (C):** as "murmurações" (He, Lee, Oliver e Pozdnyakov, 2022) foram achadas por aprendizado de máquina, não por
  humanos: a média dos a_p, separada por posto, faz uma onda. Meta: as criaturas acham a onda sem ninguém contar.
  Depois, procurar uma onda parecida numa família de curvas onde ninguém publicou.
- **Uso no mundo (B):** o posto pode ser o "preço" de uma comida: quem acerta o posto come mais. Assim a descoberta muda a vida,
  como você pediu no Leme.

### 2. Hipótese de Riemann — tipo A e C

A sala zeta já existe e já mostrou que os zeros se repelem (0,36 % de espaçamentos pequenos contra 18 % do Poisson).

- **Próximo degrau:** a lei de Montgomery–Odlyzko. O espaçamento entre zeros segue a mesma curva das matrizes aleatórias
  (GUE): 1 − (sen πx / πx)². Meta: as criaturas acham essa curva, não só "eles se repelem".
- **Controle duro:** zeros de uma função falsa com a mesma densidade (sem repulsão) e a sequência dos primos embaralhada.
- **Ligação com os primos:** o erro entre π(x) e li(x) depende dos zeros. As criaturas que veem os zeros preveem o erro
  melhor que as que não veem? Isso se mede.
- **Ir além (C):** pares de Lehmer (zeros quase colados) acima de t = 3000, que a sala ainda não calcula. Achar um par
  conhecido é redescoberta; um par novo exige ir muito alto em t, e eu preciso saber quanto custo o celular aguenta.

### 3. P vs NP — tipo B (ferramenta), com um pouco de C

O universo P=NP e a T.E.S.T.E.M.U.N.H.A. já separam verificar de resolver. O que falta, lendo o diário, é dificuldade real.

- **Comida trancada:** a comida vem presa num problema 3-SAT. Qualquer criatura confere uma resposta num instante;
  achar a resposta custa caro. O sorteio usa a razão 4,27 cláusulas por variável, onde os problemas ficam mais difíceis.
- **O que se mede:** surge divisão do trabalho (umas buscam, outras conferem, o mercado de certificados paga)? O tempo de
  busca das criaturas cresce com n como o de um algoritmo conhecido (WalkSAT), ou melhor?
- **Ir além (C):** as criaturas acham sozinhas um truque de busca? Isso não diz nada sobre P vs NP, mas diz algo sobre elas.
- **Ligação:** `desafio_preimagem.js`, `sha_escala.js` e `criptanalista.js` já fazem buscas difíceis em hash.

### 4. Navier–Stokes — tipo B

O S.T.Y.X. foi desligado por ser enfeite. Proposta: religar só se ele passar a importar.

- **Meio fluido de verdade:** o cheiro da comida e os avisos (Porta de Dois) viajam num fluido 2D (método "stable fluids"
  ou Lattice Boltzmann). Quem aprende a ler a correnteza acha comida antes.
- **Vigia da explosão:** medir a vorticidade máxima e a enstrofia a cada quadro. Em 2D a matemática garante que nada explode,
  então isso serve de régua: se o motor "explodir", o erro é do código, não do universo.
- **Limite honesto:** o problema do milênio é em 3D. 3D no celular é caro e eu não prometo.

### 5. Existência de Yang–Mills e lacuna de massa — tipo A

As criaturas já acham partículas nos dados do CERN. A "lacuna de massa" diz que a partícula mais leve da força forte
tem massa maior que zero.

- **Rede de calibre de brinquedo:** um modelo Z₂ ou U(1) em 2D numa grade pequena. As criaturas medem os laços de Wilson
  e descobrem a "lei da área" (confinamento: separar duas cargas custa cada vez mais).
- **Dados reais:** no CERN Open Data (já liberado na rede) há espectros de massa; meta: as criaturas acham que não existe nada
  abaixo do píon entre os hádrons, e só isso. Controle: espectro com os picos deslocados.
- **Limite honesto:** é a parte mais longe do problema real. Eu deixaria para depois de 1, 2 e 6.

### 6. Conjectura de Hodge — tipo B (só um parente distante)

O problema real fala de ciclos algébricos e não tem versão de brinquedo honesta. Mas a "decomposição de Hodge" num grafo
tem uso direto no programa:

- **HodgeRank** (Jiang, Lim, Yao e Ye, 2011): dados os duelos entre criaturas (ou entre leis na Academia e no P.O.L.Y.M.A.T.H.),
  separa o que é ranking de verdade (gradiente) do que é ciclo pedra-papel-tesoura (rotacional e parte harmônica).
- **Uso:** dizer quando um ranking das criaturas é mentiroso porque há ciclos, e mostrar onde eles estão. A parte harmônica
  conversa com o β₁ que o V.I.G.I.L. já mede.
- Eu não chamaria isso de "Hodge resolvido" em nenhuma janela.

### 7. Conjectura de Poincaré — tipo A e B

Já é teorema (Perelman, por fluxo de Ricci).

- **Mundo de forma escondida (A):** o mundo ganha uma topologia secreta (plano, toro, esfera, garrafa de Klein). As criaturas
  andam laços e descobrem se todo laço encolhe a um ponto. Isso é exatamente a pergunta de Poincaré, em 2D, onde a resposta
  é conhecida e dá para dar nota.
- **Fluxo de Ricci nos grafos (B):** a curvatura de Ollivier–Ricci já aparece no S.T.A.R.K. Usada como fluxo, ela separa
  comunidades (Ni et al., 2019): ajuda a achar os povos do `nos.js` sem ninguém dizer quem é de qual povo.

## Ordem que eu sugiro (você decide)

1. Birch e Swinnerton-Dyer (sala "curvas" + murmurações) — novo, real, barato, com chance de "ir além".
2. Riemann (GUE na sala zeta que já existe).
3. Poincaré (mundo de forma escondida) e Ricci para os povos.
4. P vs NP (comida trancada).
5. Hodge (HodgeRank) — se você quiser rankings honestos.
6. Navier–Stokes (meio fluido) — só se o S.T.Y.X. voltar a importar.
7. Yang–Mills — por último.

## Módulos que preciso ver (não os tenho; só tenho o hub e o diário)

Para cada um, o motivo. Mande só os dos problemas que você escolher.

**Riemann e Birch e Swinnerton-Dyer**
- `js/modules/OMEGA/alexandria.js` — onde mora a sala zeta e onde entraria a sala "curvas".
- `js/modules/cognitive_accelerator/eratosthenes_engine.js` — primos para os a_p e para π(x).
- `js/modules/cognitive_accelerator/ramanujan.js` — o Hardy que julga as leis de número.
- `js/modules/OMEGA/oeis_generating_kernel.js` e `oeis_theorem_diffusion.js` — talvez já tenham sequências de curvas.
- `js/modules/OMEGA/lll.js` — pode achar pontos racionais (ajuda a conferir o posto).
- `js/modules/OMEGA/censo.js` — a régua (para a prova selada).

**P vs NP**
- `js/modules/np_universe_manager.js` e `js/modules/testemunha_np.js`.
- `js/modules/OMEGA/desafio_preimagem.js`, `sha_escala.js`, `criptanalista.js`.
- `js/modules/OMEGA/despensa.js` — se a comida trancada passar por ela.

**Navier–Stokes**
- O bloco do S.T.Y.X. está no próprio hub; não preciso de outro arquivo, a não ser `js/modules/chaos_greenhouse.js` e
  `js/modules/Sobrevivencia/espaco_latente_gazitel/ecossistema/SOMA/boltzmann.js`, se forem do meio do mundo.
- `js/modules/OMEGA/porta_de_dois.js` — para os avisos viajarem no fluido.

**Yang–Mills**
- `js/modules/OMEGA/cerne.js`, `js/modules/OMEGA/sextante.js`, `js/modules/OMEGA/magister_b.js` (e o `magister.js` do diário, se for outro arquivo: o hub só carrega o `magister_b.js`).

**Hodge**
- `js/modules/Sobrevivencia/beyond_gazitel/vigil.js` e `vigil_census.js`.
- `js/modules/polymath.js` e a Academia (`academia/` no repositório, já tenho).

**Poincaré**
- `js/modules/Sobrevivencia/beyond_gazitel/manifold.js`, `js/modules/Los_Espadas/stark.js`, `js/modules/OMEGA/topos.js`,
  `js/modules/OMEGA/nos.js`.

## Perguntas

Estão na mesma ordem na conversa. Responda pelo número.

1. **Qual o lugar disso no mundo?** (a) uma sala nova do A.L.E.X.A.N.D.R.I.A., como zeta e Ramsey; (b) a Academia
   (degraus, times, debate); (c) um módulo novo só dos 7 problemas, com janela própria no hub.
2. **A descoberta tem que mudar a vida delas?** No Sextante você aceitou que sim (o Leme). Aqui: (a) sim, sempre — cada
   sala paga comida ou energia; (b) só nas salas onde isso faz sentido (curvas, SAT, fluido); (c) não, é só ciência.
3. **Birch e Swinnerton-Dyer precisa de curvas com posto conhecido.** O LMFDB (lmfdb.org) tem milhões, mas não está na lista
   da rede deste ambiente nem passa pelo seu Worker. Prefere (a) que eu calcule umas 2000 curvas aqui e grave a tabela dentro
   do módulo; (b) liberar o lmfdb.org e uma rota nova no `parazeta_gateway.js`; (c) as duas: tabela embutida para a prova
   selada e o LMFDB para "ir além"?
4. **Quanto custo por quadro você aceita para a nova sala ou módulo?** O Hilbert ficou em 1,4–1,9 ms e o Feixe em ~5 ms.
   (a) até 2 ms; (b) até 5 ms; (c) mais, se rodar só de vez em quando (como o relógio do Hilbert).
5. **O que conta como vitória no placar contra humanos?** (a) só redescobrir o que já se sabe, com prova selada;
   (b) bater um método humano conhecido no mesmo tempo (ex.: WalkSAT no SAT, regressão nas murmurações);
   (c) só um padrão não publicado conta, sabendo que quase sempre vai dar negativo.
6. **Navier–Stokes:** você quer o S.T.Y.X. de volta, agora como meio onde cheiro e avisos viajam, ou deixo Navier–Stokes
   de fora até ter um uso que não seja enfeite?
7. **Comida trancada em SAT (P vs NP):** pode ser comida de verdade (uma criatura que não resolve passa fome), ou só um prêmio
   extra para não arriscar mortes? Você já escolheu antes que "nenhuma criatura muda a física para todas"; aqui ninguém muda,
   mas a fome pode subir.
8. **Mundo de forma escondida (Poincaré):** posso mudar a forma do mundo de um universo inteiro (ex.: o universo C vira toro),
   ou só numa sala à parte, sem mexer no chão onde elas vivem?
9. **Hodge:** onde o ranking honesto (HodgeRank) seria mais útil para você: (a) nos duelos das criaturas; (b) nas leis da
   Academia e do P.O.L.Y.M.A.T.H.; (c) no mercado (preferências que andam em ciclo)?
10. **Quantos problemas por rodada?** O protocolo costuma fazer um módulo por vez e medir no celular. (a) um por rodada, na
    ordem acima; (b) os dois primeiros juntos (curvas + zeta, que usam os mesmos primos); (c) outra ordem — qual?
11. **Onde fica o resultado?** Como o Azathoth e a Academia (no repositório, com pré-registro e resultados), ou como os módulos
    recentes (só arquivos `.js` inteiros + trechos do hub + entrada do diário, sem guardar no repositório)?

## Respostas do operador (31/12/2026) e o que fiz com elas

| # | resposta | o que virou |
|---|---|---|
| 1 | C, com o botão dentro do pop-up do Alexandria | módulo novo `milenio.js` com janela própria; o botão "🏆 Milênio" aparece no título do painel 🏛 A.L.E.X.A.N.D.R.I.A. As salas entram dentro do museu |
| 2 | B | a vida muda pelo caminho que já existe: o Hardy paga energia só pela lei que ele aprova. Numa sala com regra humana, só aprova quem vence a regra. Não criei pagamento novo |
| 3 | B | **mudou no caminho.** O LMFDB não manda CORS e, depois de 3 consultas, pediu "não sou um robô". A rota `/curvas` do Worker lê a mesma base (Cremona) pelo espelho no Hugging Face. Conferi o espelho: 3 064 705 curvas, as de posto 2 e 3 famosas batem, e a paridade bate em 300 de 300 |
| 4 | C | nada por quadro; contas em fatias de até 8 ms a cada 40 ms, só com a aba visível |
| 5 | B | curvas contra a regra de Birch e Swinnerton-Dyer (1965); zeta contra a suposição de Wigner (1957) |
| 6 | deixar de fora | fora. Li o `styx.js`: ele não é um fluido, é um motor de bits (fome, símbolos) que se espalha em blocos de 32. Não há onde pôr Navier–Stokes sem inventar um fluido do zero |
| 7 | "Comida trancada num problema SAT (P vs NP)"; depois: "Sim, quem não resolve passa fome, pode ser sim" | comida de verdade: quem não resolve passa fome. Para a rodada do P vs NP |
| 8 | pode mudar a forma de um universo inteiro | para a rodada de Poincaré |
| 9 | B e C | HodgeRank nas leis da Academia e do P.O.L.Y.M.A.T.H. e no mercado (os `plutus_*.js` chegaram), numa rodada futura |
| 10 | B | curvas + zeta juntas: esta 1ª rodada |
| 11 | no repositório | `milenio/PREREGISTRO.md`, `milenio/RESULTADOS.md` e `milenio/bancada/` |

## 1ª rodada (MILENIO-R1): o que saiu

- `milenio.js` 1.0.0: três salas novas no museu.
  - **curvas**: o posto das curvas, contra Birch e Swinnerton-Dyer (1965).
  - **zeta_par**: a rigidez dos zeros, contra Wigner (1957).
  - **zeta_gue**: os zeros contra matrizes GUE grandes. Não tem regra humana: é a pergunta da altura finita.
- `parazeta_gateway.js` v6: a rota `/curvas?de=N`, no ar desde 31/12/2026.
- `PATCH_HUB.md`: uma linha do hub.
- Placar: 8 de 10 previsões lacradas acertaram. A regra de 1965 **não** foi vencida nas curvas novas. A lei de dois espaçamentos **venceu** Wigner nos zeros novos (z = 5,0). Detalhes em `RESULTADOS.md`.

## Próximas rodadas (na ordem combinada)

1. Ler o celular: O-MIL-1 a 5 (`PREREGISTRO.md`).
2. Poincaré: mudar a forma de um universo inteiro (resposta 8). Preciso de `manifold.js`, `stark.js`, `topos.js` e `nos.js`.
3. P vs NP: comida trancada em SAT, comida de verdade (resposta 7). Preciso de `np_universe_manager.js` e `testemunha_np.js`.
4. Hodge: HodgeRank nas leis (Academia, P.O.L.Y.M.A.T.H.) e no mercado (`plutus_*.js`, já recebidos).
5. Curvas, se o operador quiser: a vantagem sobre 1965 encolhe com o condutor. Uma sala de condutor menor (2 000 a 10 000) seria mais vencível, mas precisa de um pré-registro novo.

## 2ª rodada (MILENIO-R2): a escada de provas

O pedido: "Eu quero essas 3 coisas grandes, faça seu melhor, não aceito menos". As três coisas eram uma linguagem de provas, a matemática escrita nela e um juiz de provas. Tudo está em `milenio/provas/`:
- `metamath.js`: o núcleo e a gramática. Ele confere os 48 697 teoremas da `set.mm` e concorda com o `metamath-knife` em 5 975 recusas.
- `logica.mm` e `cume.mm`: a lógica da `set.mm` (2 688 teoremas) e, no cume, a Hipótese de Riemann escrita e bem formada.
- `provador.js` e `provas.js`: as provadoras e a janela 🧩 Provas, com o juiz.
- Placar lacrado: 3 de 6. Detalhes em `provas/RESULTADOS_PROVAS.md`.

## 3ª rodada (MILENIO-R3): a régua dos mantenedores e a comida trancada

O operador disse "Sim e sim": mandar as vitórias para a `set.mm` e ligar a escada à vida das criaturas.
- **A régua.** O juiz (`metamath.js` 1.1.0) mede a prova comprimida do jeito do `metamath.exe`. Pela régua certa, a bancada achou 52 provas menores na lógica proposicional.
- **O pacote para a `set.mm`.** Está em `provas/setmm/`, com 53 provas conferidas pelo `metamath.exe` e pelo `metamath-knife`. Falta o nome de quem assina e o fork.
- **A comida trancada.** As criaturas provam, pagam o pensar e comem o degrau que provam (`provas.js` 1.1.0). A biblioteca do povo dobrou o acerto no mundo de brinquedo; a herança da mãe não ajudou.
- Detalhes em `provas/RESULTADOS_PROVAS.md`, seção 7, e na entrada D-2026-12-31-07.
