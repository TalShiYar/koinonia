#!/usr/bin/env python3
"""PREÇOS dos Estados Unidos, trimestre a trimestre, com as empresas que sumiram -> eua/dados/precos.json (não vai para o repositório; este arquivo o refaz).

  python3 precos_eua.py --cache PASTA [--confere]     (--confere compara uma amostra com o Yahoo)

Fonte: formulários 13F da SEC (domínio público), na cópia da ZipLime (Apache-2.0). Preço = valor declarado / ações declaradas, somando todos os fundos, no último dia do trimestre.
"""
import argparse, json, os, random, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np, pandas as pd

AQUI = os.path.dirname(os.path.abspath(__file__)); HF = 'https://huggingface.co/datasets/ZipLime'
V13, VCA = 'b384881e1f8d6fe9870f11468f9293fd71d0cb1c', 'e812acec0079f078cfa1dd9658aaa4e36d335c13'
FATOR = np.array([1.5, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 40, 50] + [1 / n for n in (2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20, 25, 30, 35, 40, 50, 60, 75, 80, 100, 150, 200)])


def baixa(u, p):
    if not os.path.exists(p):
        with urllib.request.urlopen(u, timeout=60) as r:
            b = r.read()
        with open(p, 'wb') as f:
            f.write(b)
    return p


def painel(cache):
    os.makedirs(cache, exist_ok=True); anos = range(2013, 2027)
    with ThreadPoolExecutor(8) as e:
        arq = list(e.map(lambda y: baixa(f'{HF}/institutional-portfolio-13f/resolve/{V13}/data/features/knowledge_year={y}/part-0000.parquet', os.path.join(cache, f'f{y}.parquet')), anos))
    c = ['knowledge_date', 'ticker', 'cusip', 'issuer_cik', 'period_of_report', 'n_managers', 'shares_total', 'shares_change_qoq', 'value_usd_total']
    d = pd.concat([pd.read_parquet(a, columns=c).sort_values('knowledge_date', kind='stable').drop_duplicates(['ticker', 'period_of_report'], keep='last') for a in arq])
    d = d.sort_values('knowledge_date', kind='stable').drop_duplicates(['ticker', 'period_of_report'], keep='last'); d = d[(d.shares_total > 0) & (d.value_usd_total > 0) & d.cusip.notna()]
    d['p'] = d.period_of_report.astype(str); d['preco'] = d.value_usd_total.astype(float) / d.shares_total.astype(float); d['c6'] = d.cusip.str[:6]
    k = d.dropna(subset=['issuer_cik']); moda = lambda s: s.mode().iloc[0]
    d['cik'] = d.issuer_cik.fillna(d.cusip.map(k.groupby('cusip').issuer_cik.agg(moda))).fillna(d.c6.map(k.groupby('c6').issuer_cik.agg(moda)))
    return d.sort_values(['value_usd_total', 'ticker'], ascending=False).drop_duplicates(['cusip', 'p'])


def rendimentos(d, cache):
    s = pd.read_parquet(baixa(f'{HF}/corporate-actions/resolve/{VCA}/data/splits/part-00000.parquet', os.path.join(cache, 'splits.parquet')))
    sp = {}
    for c, r, a, b in zip(s.cik, s.ratio, s.detected_after.astype(str).str[:10], s.detected_before.astype(str).str[:10]):
        sp.setdefault(c, []).append((r, a, b))
    P = sorted(d.p.unique()); P = [p for p in P if p >= '2013-06-30']; por = {p: g.set_index('cusip') for p, g in d.groupby('p')}; do = {p: g.dropna(subset=['cik']).drop_duplicates('cik').set_index('cik').cusip for p, g in d.groupby('p')}; saida = []
    for a, b in zip(P[:-1], P[1:]):
        A, B = por[a], por[b]; M = do[a].rename('cusip').reset_index(); fica = M.cusip.isin(B.index); nb = np.where(fica, M.cusip, do[b].reindex(M.cik).values); ok = pd.notna(nb)
        for k, F, i, c in (('pa', A, M.cusip, 'preco'), ('sa', A, M.cusip, 'shares_total'), ('fundos', A, M.cusip, 'n_managers'), ('ticker', A, M.cusip, 'ticker'), ('pb', B, nb, 'preco'), ('sb', B, nb, 'shares_total'), ('ch', B, nb, 'shares_change_qoq')):
            M[k] = F[c].reindex(i).values
        pr = (M.pb / M.pa).values.astype(float); mud = np.where(ok & ~fica, M.sb / M.sa, M.sb / (M.sb - M.ch)).astype(float); mud = np.where(np.isfinite(mud) & (mud > 0), mud, (M.sb / M.sa).values.astype(float)); f = np.ones(len(M)); L = lambda v: abs(np.log(v))
        for i in range(len(M)):
            if not ok[i]:
                continue
            q = pr[i]
            # 1) desdobramento que a SEC mostra nessa janela e que o preço confirma
            c = [r for r, x, y in sp.get(M.cik.iat[i], ()) if x <= b and y >= a and L(q * r) < L(q) - .2 and L(q * r) < L(2.2)]
            # 2) a quantidade nas mãos dos mesmos fundos multiplicou, e o preço dividiu
            if not c and L(mud[i]) > L(1.7):
                n = FATOR[np.abs(np.log(FATOR) - np.log(mud[i])).argmin()]; c = [n] if L(mud[i] / n) < .18 and L(q * n) < L(q) - .2 and L(q * n) < L(2.2) else []
            # 3) o papel foi trocado e o preço multiplicou por 3 ou mais: grupamento com papel novo; sem como saber quanto rendeu, conta zero
            if not c and not fica.iat[i] and (q > 3 or q < 1 / 3):
                c = [1 / q]
            if c:
                f[i] = min(c, key=lambda r: L(q * r))
        M['f'] = f; M['r'] = np.where(ok, pr * f - 1, np.nan); M['de'], M['ate'] = a, b; saida.append(M[['cik', 'ticker', 'de', 'ate', 'pa', 'fundos', 'f', 'r']])
    return P, pd.concat(saida, ignore_index=True)


def confere(R, P, E):  # amostra de empresas com balanço que ainda existem, 12 meses de 30/09 a 30/09, contra o Yahoo (preço ajustado só por desdobramento)
    vivos = R[(R.de == P[-2]) & (R.fundos >= 20) & R.cik.isin(E)]; random.seed(7); am = random.sample(sorted(vivos.ticker), 140); dif = []; R = R.set_index(['cik', 'de']).sort_index(); cik = vivos.set_index('ticker').cik

    def um(t):
        try:
            q = urllib.request.Request(f'https://query1.finance.yahoo.com/v8/finance/chart/{t}?period1=1467244800&period2=1791072000&interval=1d', headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(q, timeout=30) as r:
                x = json.load(r)['chart']['result'][0]
            return t, {time.strftime('%Y-%m-%d', time.gmtime(s)): c for s, c in zip(x['timestamp'], x['indicators']['quote'][0]['close']) if c}
        except Exception:
            return t, None
    with ThreadPoolExecutor(6) as e:
        Y = dict(e.map(um, am))
    for t, y in Y.items():
        if not y:
            continue
        dias = sorted(y); fim = lambda p: next((y[d] for d in reversed(dias) if p[:8] <= d <= p), None)
        for a in range(2016, 2026):
            q = [p for p in P if f'{a}-09-30' <= p < f'{a + 1}-09-30']
            try:
                L = [R.loc[(cik[t], p)] for p in q]
            except KeyError:
                continue
            u, v = fim(f'{a}-09-30'), fim(f'{a + 1}-09-30')
            if u and v and L[0].pa >= 1 and L[0].fundos >= 20 and all(x.r == x.r for x in L):
                dif.append((abs(np.prod([1 + x.r for x in L]) - v / u), t, a, np.prod([1 + x.r for x in L]) - 1, v / u - 1))
    d = np.array([x[0] for x in dif]); print(f'Yahoo: {len({x[1] for x in dif})} empresas, {len(d)} rendimentos de 12 meses; a até 5 pontos: {100 * np.mean(d <= .05):.1f}%; diferença média com sinal {100 * np.mean([x[3] - x[4] for x in dif]):.2f} ponto'); print('piores:', [(t, a, round(x, 2), round(y, 2)) for _, t, a, x, y in sorted(dif, reverse=True)[:12]])


def main():
    a = argparse.ArgumentParser(); a.add_argument('--cache', default=os.path.join(AQUI, 'sec', '13f')); a.add_argument('--confere', action='store_true'); a = a.parse_args()
    d = painel(a.cache); P, R = rendimentos(d, a.cache); print(len(R), 'rendimentos de trimestre,', int((R.f != 1).sum()), 'com desdobramento,', int(R.r.isna().sum()), 'sumiram')
    with open(os.path.join(AQUI, 'eua', 'dados', 'balancos.json'), encoding='utf-8') as f:
        E = {e[0]: i for i, e in enumerate(json.load(f)['empresas'])}
    q = {p: i for i, p in enumerate(P)}; r4 = lambda v: None if v != v else float(f'{v:.4g}'); S = {}
    for c, de, pa, n, r in zip(R.cik, R.de, R.pa, R.fundos, R.r):
        if c in E:
            S.setdefault(E[c], []).append([q[de], r4(pa), int(n), r4(r)])
    spy = R[R.ticker == 'SPY']; O = {'fonte': '13F da SEC, cópia da ZipLime ' + V13[:12], 'trimestres': P, 'empresas': {str(k): S[k] for k in sorted(S)}, 'SPY': [[q[x], r4(z)] for x, z in zip(spy.de, spy.r)]}
    p = os.path.join(AQUI, 'eua', 'dados', 'precos.json')
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(O, f, separators=(',', ':'))
    print('precos.json', os.path.getsize(p) // 1024, 'KB,', len(S), 'empresas com balanço e preço')
    if a.confere:
        confere(R, P, E)


if __name__ == '__main__':
    main()
