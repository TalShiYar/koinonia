#!/usr/bin/env python3
"""O PROFISSIONAL nos Estados Unidos: árvores com reforço, mesmas configurações do estudo, sobre os 32 sentidos do motor.
  python3 referencia_eua.py sentidos.json saida.json A     (pede numpy e scikit-learn; sentidos.json sai do comando que está no RESULTADOS.md)"""
import json, os, sys
import numpy as np
from sklearn.ensemble import HistGradientBoostingClassifier as HGB
from sklearn.metrics import roc_auc_score as auc
AQUI = os.path.dirname(os.path.abspath(__file__)); q = sys.argv[3]; d = json.load(open(os.path.join(AQUI, 'eua', 'dados', 'balancos.json'))); X = np.array(json.load(open(sys.argv[1]))['X'], float).T
e, f, g = (np.array(d[k]) for k in ('empresa', 'fim', 'entrega')); C = {k: np.array(d['valores'][d['contas'].index(k)], float) for k in ('lucro', 'ativo')}; roa = C['lucro'] / C['ativo']
tem = np.append((e[1:] == e[:-1]) & (f[1:] - f[:-1] >= 330) & (f[1:] - f[:-1] <= 400), False); prox = np.append(roa[1:], np.nan); pub = np.append(g[1:], 0); ok = tem & ~np.isnan(X[:, 1]) & ((q == 'A') | (roa > 0)); y = (prox > roa) if q == 'A' else (prox < 0); r = []
for ano in range(2016, 2026):
    h, h1 = ((np.datetime64(f'{a}-01-01') - np.datetime64('1970-01-01')).astype(int) for a in (ano, ano + 1)); tr = ok & (pub < h); te = ok & (g >= h) & (g < h1)
    m = HGB(max_iter=200, learning_rate=.05, max_leaf_nodes=15, min_samples_leaf=60, l2_regularization=5, random_state=0).fit(X[tr], y[tr]); r.append({'ano': ano, 'n': int(te.sum()), 'profissional': 100 * auc(y[te], m.predict_proba(X[te])[:, 1])})
json.dump(r, open(sys.argv[2], 'w')); print(q, [round(x['profissional'], 1) for x in r], 'média', round(np.mean([x['profissional'] for x in r]), 2), [x['n'] for x in r])
