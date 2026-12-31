import re, random, sys, json
src = open('dados/set.mm').read()
seed, n, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
R = random.Random(seed)
# teoremas reais (fora de comentário): "rotulo $p" no início de linha, prova comprimida
reais = set(open('reais.txt').read().split())
cands = [m for m in re.finditer(r'(?m)^ {2,}([A-Za-z0-9._-]+) \$p ', src) if m.group(1) in reais]
R.shuffle(cands)
edits = []  # (ini, fim, novo, desc)
usados = []
def longe(p):
    return all(abs(p - q) > 20000 for q in usados)
kinds = ['letra', 'troca_rotulos', 'sem_Z', 'simbolo', 'sem_d']
for m in cands:
    if len(edits) >= n: break
    if not longe(m.start()): continue
    lab = m.group(1); ini = m.start(); fim = src.index('$.', ini) + 2; bloco = src[ini:fim]
    k = kinds[len(edits) % len(kinds)]
    mm = re.search(r'\$=\s+\(', bloco)
    if not mm: continue
    eq = mm.start(); fp = bloco.index(')', eq)
    if k == 'letra':
        pos = [i for i in range(fp + 1, len(bloco)) if 'A' <= bloco[i] <= 'T']
        if not pos: continue
        i = R.choice(pos); c = bloco[i]; novo_c = R.choice([x for x in 'ABCDEFGHIJKLMNOPQRST' if x != c])
        nb = bloco[:i] + novo_c + bloco[i+1:]
    elif k == 'troca_rotulos':
        labs = bloco[mm.end():fp].split()
        if len(labs) < 4: continue
        a, b = R.sample(range(len(labs)), 2)
        if labs[a] == labs[b]: continue
        labs[a], labs[b] = labs[b], labs[a]
        nb = bloco[:mm.end()] + ' ' + ' '.join(labs) + ' ' + bloco[fp:]
    elif k == 'sem_Z':
        pos = [i for i in range(fp + 1, len(bloco)) if bloco[i] == 'Z']
        if not pos: continue
        i = R.choice(pos); nb = bloco[:i] + bloco[i+1:]
    elif k == 'simbolo':
        st = bloco[:eq]
        trocas = [('->', '<->'), ('/\\', '\\/'), ('=', 'C_'), ('e.', 'C_'), ('A.', 'E.')]
        R.shuffle(trocas); feito = False
        for a, b in trocas:
            toks = st.split(' ')
            idx = [i for i, t in enumerate(toks) if t == a]
            dec = re.search(r'\$c[^$]*?\s' + re.escape(b) + r'\s', src)
            if idx and dec and dec.start() < ini:
                toks[R.choice(idx)] = b; nb = ' '.join(toks) + bloco[eq:]; feito = True; break
        if not feito: continue
    elif k == 'sem_d':
        # o $d mais próximo antes do teorema, dentro de 3000 caracteres
        j = src.rfind('$d ', max(0, ini - 3000), ini)
        if j < 0: continue
        e = src.index('$.', j) + 2
        if '$(' in src[j:e]: continue
        edits.append((j, e, '', k, lab)); usados.append(m.start()); continue
    edits.append((ini, fim, nb, k, lab)); usados.append(m.start())
edits.sort()
o = []; p = 0
for a, b, t, k, lab in edits:
    o.append(src[p:a]); o.append(t); p = b
o.append(src[p:])
open(out, 'w').write(''.join(o))
json.dump([(k, lab) for a, b, t, k, lab in edits], open(out + '.json', 'w'))
print(len(edits), {k: sum(1 for e in edits if e[3] == k) for k in kinds})
