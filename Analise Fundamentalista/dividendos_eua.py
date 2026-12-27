#!/usr/bin/env python3
"""DIVIDENDOS por ação ordinária, trimestre a trimestre, com as empresas que sumiram -> eua/dados/dividendos.json (não vai para o repositório; este arquivo o refaz).

  python3 dividendos_eua.py --cache PASTA [--confere]     depois do precos_eua.py, com a mesma PASTA; --confere compara os REITs vivos com o Yahoo (só baixa uma vez)

Fonte: balanços entregues à SEC (domínio público), na cópia da ZipLime (Apache-2.0). Só valem entregas de até 200 dias depois do período, para não misturar desdobramento feito mais tarde. Entre vários valores, o que combina com os trimestres vizinhos e com o balanço; sem nenhum, o total do balanço dividido pelas ações.
Cada linha: [trimestre, dividendo por ação], na mesma numeração de trimestres do precos.json. O dividendo do trimestre t é o que foi declarado depois do dia t e até o dia t + 1.
"""
import argparse, json, os, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
import pandas as pd
from precos_eua import AQUI, HF, VCA, baixa

DADOS = os.path.join(AQUI, 'eua', 'dados')


def candidatos(g):  # {fim do trimestre: [valores possíveis]}; a mesma entrega traz classes e períodos misturados, e quem escolhe é a referência do balanço
    f, c = {}, {}
    for fim, q, v in zip(g.period_end, g.quarters, g.amount_per_share):
        f.setdefault((pd.Period(fim, 'M'), int(q)), []).append(v)
    for (m, n), V in f.items():
        if n == 1:
            c.setdefault(m, []).extend(V)
        else:
            c.setdefault(m, []).extend(V)  # há entrega que põe o valor do trimestre no acumulado
            c[m].extend(round(v - w, 6) for v in V for w in f.get((m - 3, n - 1), []) if v - w > -.005)
            if n == 4:  # ano inteiro: vale também um quarto dele em cada trimestre que não tem outro valor
                for k in range(4):
                    c.setdefault(m - 3 * k, []).extend(v / 4 for v in V if (m - 3 * k, 1) not in f)
    return c


def escolhe(por, pref, ref, preco):  # {trimestre: valor}; por[t] = valores possíveis, pref = trimestres em que só a ação preferencial aparece, ref[t] = total do balanço / ações / 4
    perto = lambda a, b: abs(a - b) <= .12 * max(a, b); V = {t: sorted({max(0., v) for v in L if v <= .15 * preco[t]}, reverse=True) for t, L in por.items() if t in preco}; s = {}
    for t, L in V.items():  # vence quem aparece em mais trimestres vizinhos; o balanço vale por dois vizinhos; empate, o maior
        if L:
            s[t] = max(L, key=lambda v: sum(any(perto(v, w) for w in V.get(t + k, ())) for k in (-3, -2, -1, 1, 2, 3)) + 2 * bool(ref.get(t) and .6 <= v / ref[t] <= 1.25))
    raz = sorted(s[t] / ref[t] for t in s if ref.get(t)); serve = not raz or .5 <= raz[len(raz) // 2] <= 1.6  # o campo do balanço é mesmo o da ação ordinária nesta empresa?
    for t in preco:
        if t not in s:
            if t in pref:
                s[t] = 0.
            elif serve and ref.get(t) is not None and ref[t] <= .15 * preco[t]:
                s[t] = ref[t]
            elif t - 1 in V and t + 1 in V and V[t - 1] and V[t + 1]:
                s[t] = s[t - 1]
    return s


def main():
    a = argparse.ArgumentParser(); a.add_argument('--cache', default=os.path.join(AQUI, 'sec', '13f')); a.add_argument('--confere', action='store_true'); a = a.parse_args()
    d = pd.read_parquet(baixa(f'{HF}/corporate-actions/resolve/{VCA}/data/dividends/part-00000.parquet', os.path.join(a.cache, 'dividends.parquet')), columns=['cik', 'kind', 'security_class', 'period_start', 'period_end', 'quarters', 'amount_per_share', 'currency', 'is_subsequent_event', 'accepted_at'])
    d = d[(d.currency == 'USD') & ~d.is_subsequent_event & d.quarters.between(1, 4) & (d.amount_per_share >= 0)]
    with open(os.path.join(DADOS, 'balancos.json'), encoding='utf-8') as f:
        B = json.load(f)
    with open(os.path.join(DADOS, 'precos.json'), encoding='utf-8') as f:
        X = json.load(f)
    T = X['trimestres']; PR = {int(e): {x[0]: x[1] for x in v} for e, v in X['empresas'].items()}; E = {e[0]: i for i, e in enumerate(B['empresas'])}; dia = lambda x: (pd.Timestamp(x) - pd.Timestamp(0)).days; TD = [dia(x) for x in T]
    con = lambda k: B['valores'][B['contas'].index(k)]; bal = {}
    for e, fim, v, n in zip(B['empresa'], B['fim'], con('proventos'), con('acoes')):
        bal.setdefault(e, []).append((fim, abs(v) / n / 4 if v is not None and n else None))

    def ref(e, t):  # o balanço do ano que contém o trimestre; empresa que sumiu fica com o último
        L = bal.get(e, []); return next((v for f, v in L if TD[t + 1] - 45 <= f <= TD[t + 1] + 330), L[-1][1] if L and TD[t + 1] - L[-1][0] <= 460 else None)
    d = d[d.cik.isin(E)]; d = d[(pd.to_datetime(d.accepted_at).dt.tz_localize(None) - pd.to_datetime(d.period_end)).dt.days <= 200]; d = d.sort_values('accepted_at', kind='stable'); S = {}; TM = [pd.Period(t, 'M') for t in T]; G = {E[c]: g for c, g in d.groupby('cik', sort=False)}
    for e in PR:
        g = G.get(e); C = {}
        if g is not None:
            o = g[g.security_class == 'common']; C = candidatos(o[o.kind == 'cash_paid']); C.update(candidatos(o[o.kind == 'declared']))
        por = {}
        for m, V in C.items():
            k = next((k for k in range(len(TM) - 1) if TM[k] < m <= TM[k + 1]), None)
            if k is not None:
                por.setdefault(k, []).extend(V)
        q = {} if g is None else {pd.Period(m, 'M') for m in g.period_end[g.security_class == 'preferred']}; pref = {k for k in range(len(TM) - 1) if any(TM[k] < m <= TM[k + 1] for m in q)}; preco = {t: v for t, v in PR[e].items() if t < len(T) - 1}
        r = escolhe(por, pref, {t: ref(e, t) for t in preco}, preco); L = [[t, round(r[t], 6)] for t in sorted(r)]
        if L:
            S[str(e)] = L
    p = os.path.join(DADOS, 'dividendos.json')
    with open(p, 'w', encoding='utf-8') as f:
        json.dump({'fonte': 'SEC, cópia da ZipLime ' + VCA[:12], 'empresas': S}, f, separators=(',', ':'))
    print('dividendos.json', os.path.getsize(p) // 1024, 'KB,', len(S), 'empresas')
    if a.confere and not os.path.exists(os.path.join(DADOS, 'dividendos_yahoo.json')):  # dividendos por ação dos REITs vivos, no Yahoo (ajustados por desdobramento): [dia, valor]
        with open(os.path.join(DADOS, 'codigos.json'), encoding='utf-8') as f:
            C = json.load(f)
        R = [(E[e[0]], C[e[0]][0]) for e in B['empresas'] if e[2] == 'Real Estate Investment Trusts' and C.get(e[0])]

        def um(x):
            for k in range(3):
                try:
                    q = urllib.request.Request(f'https://query1.finance.yahoo.com/v8/finance/chart/{x[1]}?period1=1435708800&period2={int(time.time())}&interval=1d&events=div%2Csplit', headers={'User-Agent': 'Mozilla/5.0'})
                    with urllib.request.urlopen(q, timeout=25) as r:
                        j = json.load(r)['chart']['result'][0]
                    ev = j.get('events', {}); dia = lambda s: time.strftime('%Y-%m-%d', time.gmtime(s))
                    return x[0], {'codigo': x[1], 'div': sorted([dia(v['date']), v['amount']] for v in ev.get('dividends', {}).values()), 'desd': sorted([dia(v['date']), v['numerator'] / v['denominator']] for v in ev.get('splits', {}).values()), 'desde': dia(j['timestamp'][0])}
                except Exception as e:
                    er = str(e); time.sleep(1.5 * (k + 1))
            return x[0], {'codigo': x[1], 'erro': er}
        with ThreadPoolExecutor(5) as e:
            Y = {str(k): v for k, v in e.map(um, R)}
        with open(os.path.join(DADOS, 'dividendos_yahoo.json'), 'w', encoding='utf-8') as f:
            json.dump(Y, f, separators=(',', ':'))
        print('Yahoo:', sum('div' in v for v in Y.values()), 'REITs de', len(R), 'com código;', [v['codigo'] for v in Y.values() if 'erro' in v][:20])


if __name__ == '__main__':
    main()
