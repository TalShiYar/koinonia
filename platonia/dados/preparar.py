# Dados reais da pergunta 5 -> fonte/dados_reais.js. Só prepara; quem ordena e aponta causas é fonte/capacidades.js.
# Uso: python3 platonia/dados/preparar.py PASTA   (precisa de numpy, rdata e internet para o npm)
#   PASTA/cdt        : cdt-0.6.0 (PyPI) aberto            -> Tuebingen_pairs.csv
#   PASTA/statsmodels: statsmodels (PyPI) aberto          -> datasets/elnino, datasets/macrodata
#   PASTA/lpsdata.rda: bioconductor-tscan 1.48.0 (bioconda)-> células do GEO GSE48968
import sys, os, io, re, csv, json, base64, tarfile, urllib.request, warnings
import numpy as np
pasta = sys.argv[1]; aqui = os.path.dirname(os.path.abspath(__file__)); warnings.filterwarnings('ignore')
b64 = lambda a: base64.b64encode(np.asarray(a, '<u2').tobytes()).decode()
def col16(X):  # cada coluna vira 0..65535 (a escala não importa: tudo é padronizado depois)
    X = np.asarray(X, float); lo = X.min(0); amp = np.where(X.max(0) > lo, X.max(0) - lo, 1); return np.round((X - lo) / amp * 65535)
ordem = []
# 1. versões de um texto: o maior arquivo NOME.js de cada versão estável; até 40 versões espaçadas; verdade = data de publicação
def baixa(u): return urllib.request.urlopen(u, timeout=60).read()
from concurrent.futures import ThreadPoolExecutor
def texto(nome, grupo):
    j = json.loads(baixa('https://registry.npmjs.org/' + nome)); vs = sorted((v for v in j['versions'] if '-' not in v), key=lambda v: j['time'][v])
    if len(vs) > 40: vs = [vs[round(i * (len(vs) - 1) / 39)] for i in range(40)]
    with ThreadPoolExecutor(6) as ex: pac = dict(zip(vs, ex.map(lambda v: baixa(j['versions'][v]['dist']['tarball']), vs)))
    T, dt = [], []
    for v in vs:
        with tarfile.open(fileobj=io.BytesIO(pac[v])) as t:
            m = max((m for m in t.getmembers() if m.isfile() and os.path.basename(m.name) == nome + '.js'), key=lambda m: m.size, default=None)
            if m is None: continue
            L = frozenset(l.strip() for l in t.extractfile(m).read().decode('utf8', 'replace').splitlines() if l.strip())
        if L in T: continue
        T.append(L); dt.append(j['time'][v][:10])
    D = [1 - len(T[a] & T[b]) / len(T[a] | T[b]) for a in range(len(T)) for b in range(a)]
    return (dict(nome=nome + '.js', grupo=grupo, tipo='D', n=len(T), data=[int(d.replace('-', '')) for d in dt], b=b64(np.round(np.array(D) * 65535))))
for nome in ['underscore', 'jquery', 'lodash', 'backbone', 'moment', 'mustache']: ordem.append(texto(nome, 'texto'))
# programas novos para a 2ª tentativa (lista e regra gravadas antes de baixar): os 6 primeiros com pelo menos 20 versões diferentes
novos = 0
for nome in ['async', 'axios', 'handlebars', 'redux', 'marked', 'vue', 'preact', 'immutable']:
    c = texto(nome, 'texto novo') if novos < 6 else None
    if c and c['n'] >= 20: ordem.append(c); novos += 1
    elif c: print('fora:', nome, c['n'])
# 2. células: os 60 genes que mais variam; verdade = estágio (0 h ou 6 h de estímulo)
import rdata
x = rdata.read_rda(pasta + '/lpsdata.rda')['lpsdata']; nomes = [str(c) for c in x.coords[x.dims[1]].values]; X = np.asarray(x.values, float).T
if X.max() > 50: X = np.log2(X + 1)
X = X[:, np.sort(np.argsort(-X.var(0))[:60])]
ordem.append(dict(nome='células dendríticas', grupo='células', tipo='corr', n=len(X), m=60, data=[0 if c.startswith('Unst') else 6 for c in nomes], b=b64(np.round((X - X.min()) / (X.max() - X.min()) * 65535))))
# 3. economia e clima
def tabela(f, fora): r = list(csv.reader(open(f))); return np.array([[float(v) for v in l[fora:]] for l in r[1:]])
for nome, grupo, f, fora in [('economia dos EUA, 1959–2009, por trimestre', 'economia', 'macrodata/macrodata.csv', 2), ('temperatura do Pacífico (El Niño), 1950–2010, por ano', 'clima', 'elnino/elnino.csv', 1)]:
    M = tabela(f'{pasta}/statsmodels/datasets/{f}', fora); ordem.append(dict(nome=nome, grupo=grupo, tipo='euclid', n=len(M), m=M.shape[1], data=list(range(len(M))), b=b64(col16(M))))
# 4. causa e efeito: 150 pontos por par; lado da causa sorteado; família = pares que dividem uma mesma medida
rnd = np.random.default_rng(20261222); csv.field_size_limit(10 ** 9); P = [(r['SampleID'], np.array(r['A'].split(), float), np.array(r['B'].split(), float)) for r in csv.DictReader(open(pasta + '/cdt/data/resources/Tuebingen_pairs.csv'))]
pai = list(range(len(P))); acha = lambda i: i if pai[i] == i else acha(pai[i]); dono = {}
for i, (_, a, b) in enumerate(P):
    for c in (a, b):
        k = np.sort(np.round(c, 6)).tobytes()
        if k in dono: pai[acha(i)] = acha(dono[k])
        dono.setdefault(k, i)
pares, blocos = [], []
for i, (nome, a, b) in enumerate(P):
    s = rnd.choice(len(a), 150, replace=len(a) < 150); v = 1 if rnd.random() < 0.5 else -1; C = col16(np.stack([a[s], b[s]], 1)); blocos += [C[:, 0], C[:, 1]] if v == 1 else [C[:, 1], C[:, 0]]; pares.append(dict(id=nome, f=acha(i), v=v))
dados = dict(ordem=ordem, causa=dict(m=150, pares=pares, b=b64(np.concatenate(blocos))))
open(os.path.join(aqui, '../fonte/dados_reais.js'), 'w').write('// Gerado por dados/preparar.py: não edite à mão. Origem e licenças: dados/LEIA-ME.md\nexport const DADOS5 = ' + json.dumps(dados, ensure_ascii=False, separators=(',', ':')) + ';\n')
for c in ordem: print(c['nome'], c['n'])
print(len(pares), 'pares em', len({p['f'] for p in pares}), 'famílias;', os.path.getsize(os.path.join(aqui, '../fonte/dados_reais.js')), 'bytes')
