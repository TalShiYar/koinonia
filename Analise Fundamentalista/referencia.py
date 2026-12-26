#!/usr/bin/env python3
"""REFERÊNCIA: o programa do estudo (Python), com as duas correções do PREREGISTRO. Serve para conferir o motor.mjs.
  OMP_NUM_THREADS=1 python3 referencia.py saida.json     (pede pandas, numpy e scikit-learn)
Grava os genes sorteados, as notas por ano, os rivais e o programa profissional (árvores com reforço)."""
import json, os, sys, warnings
import numpy as np, pandas as pd
from concurrent.futures import ProcessPoolExecutor
from sklearn.ensemble import HistGradientBoostingClassifier as HGB
from sklearn.linear_model import LogisticRegression as LR
from sklearn.metrics import roc_auc_score as auc
warnings.filterwarnings('ignore'); AQUI = os.path.dirname(os.path.abspath(__file__))

def carrega():
    d = json.load(open(os.path.join(AQUI, 'dados', 'balancos.json'))); b = pd.DataFrame({'e': d['empresa'], 'fim': d['fim'], 'entrega': d['entrega'], **{k: np.array(v, float) for k, v in zip(d['contas'], d['valores'])}})
    g = b.groupby('e'); L = lambda c, k=1: g[c].shift(k); gap = (b.fim - L('fim')).between(330, 400); A = b.ativo; X = pd.DataFrame(index=b.index); P = lambda c: L(c).where(gap)
    b['roa'] = b.lucro / A; g = b.groupby('e'); X['roa'] = b.roa; X['droa'] = b.roa - P('roa'); X['desvio'] = b.roa - pd.concat([L('roa', k) for k in (1, 2, 3)], axis=1).mean(axis=1)
    X['margem'] = b.lucro / b.receita; X['dmargem'] = X.margem - P('lucro') / P('receita'); X['giro'] = b.receita / A; X['dgiro'] = X.giro - P('receita') / P('ativo')
    X['alav'] = b.patrimonio / A; X['liquidez'] = b.ativo_circ / b.passivo_circ; X['acumulo'] = (b.lucro - b.caixa_oper) / A; X['caixaop'] = b.caixa_oper / A; X['capex'] = b.investiu / A
    X['cresc_ativo'] = A / P('ativo') - 1; X['cresc_receita'] = b.receita / P('receita') - 1; X['mbruta'] = b.lucro_bruto / b.receita; X['dmbruta'] = X.mbruta - P('lucro_bruto') / P('receita')
    X['mop'] = b.lucro_oper / b.receita; X['dmop'] = X.mop - P('lucro_oper') / P('receita'); X['deprec'] = b.depreciacao / A; X['caixa'] = b.caixa / A; X['dreceb'] = (b.a_receber - P('a_receber')) / A; X['destoque'] = (b.estoque - P('estoque')) / A
    X['divid'] = b.proventos.abs().fillna(0) / A; X['recompra'] = 0.; X['emissao'] = 0.; X['retido'] = np.nan; X['tamanho'] = np.log(A); X['juros'] = b.desp_fin / A; X['naoop'] = (b.lucro_antes_ir - b.lucro_oper) / A
    X['goodwill'] = b.intangivel.fillna(0) / A; X['imposto'] = (b.lucro_antes_ir - b.lucro) / A; X['dacoes'] = np.nan
    gn = (g.fim.shift(-1) - b.fim).between(330, 400); return X.replace([np.inf, -np.inf], np.nan), b.entrega, g.entrega.shift(-1).where(gn), g.roa.shift(-1).where(gn), b.roa

def postos(X, ref):
    R = np.zeros(X.shape)
    for j, c in enumerate(X.columns):
        q = np.nanquantile(ref[c], np.linspace(0, 1, 101)); v = X[c].values; r = np.searchsorted(q, v) / 50 - 1; R[:, j] = np.where(np.isnan(v), 0, np.clip(r, -1, 1))
    return R
sig = lambda z: 1 / (1 + np.exp(-np.clip(z, -30, 30)))
class Criatura:
    def __init__(s, p, rng): s.ve = rng.random(p) < rng.uniform(.3, .9); s.lr = 10 ** rng.uniform(-3, -1.3); s.dobra = rng.random() < .5; s.w = np.zeros(3 * p + 1)
    def olha(s, R): V = R * s.ve; return np.hstack([V, (V * V - .33 * s.ve) * s.dobra, (V * R[:, [0]]) * s.dobra, np.ones((len(R), 1))])
    def diz(s, R): return sig(s.olha(R) @ s.w)
    def aprende(s, R, y, lote=32):
        F = s.olha(R)
        for _ in range(8):
            for i in range(0, len(y), lote): f = F[i:i + lote]; s.w -= s.lr * (f.T @ (sig(f @ s.w) - y[i:i + lote])) / len(f) * 4
def t(e): e = np.array(e); return f"{100*e.mean():+.1f} pontos, t {e.mean()/e.std(ddof=1)*len(e)**.5:.1f}, {int((e>0).sum())} de {len(e)}"

def roda(q):
    X, ent, pub, prox, roa = carrega(); dia = lambda a: (pd.Timestamp(a, 1, 1) - pd.Timestamp(1970, 1, 1)).days
    I = X.droa.notna() & ((roa > 0) if q == 'B' else True); X, ent, pub, prox, roa = X[I], ent[I], pub[I], prox[I], roa[I]; y = ((prox < 0) if q == 'B' else (prox > roa)).astype(int).values; tem = prox.notna().values
    casas = [[Criatura(32, np.random.default_rng(500 + 10 * k + m)) for m in range(8)] for k in range(5)]; visto = np.zeros(len(y), bool); anos = []
    for a in range(2016, 2026):
        tr = tem & (pub < dia(a)).values; te = tem & ((ent >= dia(a)) & (ent < dia(a + 1))).values; ref = X[(ent < dia(a)).values]; nv = np.where(tr & ~visto)[0]; nv = nv[np.argsort(pub.values[nv], kind='stable')]; visto |= tr
        R, Rt = postos(X.iloc[nv], ref), postos(X[te], ref); notas = []
        for casa in casas:
            for v in casa: v.aprende(R, y[nv])
            notas.append(auc(y[te], np.mean([v.diz(Rt) for v in casa], axis=0)))
        c = ['roa', 'droa', 'desvio']; x = X[te]
        anos.append(dict(ano=a, n=int(te.sum()), sim=y[te].mean(), ingenuo=auc(y[te], -(x.desvio if q == 'A' else x.roa)), contador=auc(y[te], LR(tol=1e-10, max_iter=1000).fit(postos(X[tr][c], ref[c]), y[tr]).predict_proba(postos(x[c], ref[c]))[:, 1]),
            profissional=auc(y[te], HGB(max_iter=200, learning_rate=.05, max_leaf_nodes=15, min_samples_leaf=60, l2_regularization=5, random_state=0).fit(X[tr], y[tr]).predict_proba(x)[:, 1]), casas=notas))
    return dict(genes=[[dict(ve=v.ve.astype(int).tolist(), lr=v.lr, dobra=bool(v.dobra)) for v in casa] for casa in casas], anos=anos, pesos=[float(v.w.sum()) for casa in casas for v in casa])

if __name__ == '__main__':
    with ProcessPoolExecutor(2) as e: r = dict(zip('AB', e.map(roda, 'AB')))
    for q in 'AB':
        T = pd.DataFrame(r[q]['anos']); T['criaturas'] = [np.mean(c) for c in T.casas]; print(q, {c: round(100 * T[c].mean(), 2) for c in ('sim', 'ingenuo', 'contador', 'profissional', 'criaturas')}, *(f"| × {o}: {t(T.criaturas - T[o])}" for o in ('ingenuo', 'contador', 'profissional')))
    if len(sys.argv) > 1: json.dump(r, open(sys.argv[1], 'w'))
