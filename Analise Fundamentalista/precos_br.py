#!/usr/bin/env python3
"""PREÇOS do Brasil no fim de cada mês, com as empresas e os FIIs que sumiram -> dados/precos_br.json (não vai para o repositório; este arquivo o refaz).

  python3 precos_br.py --cache PASTA colhe 2016 2017 ...    baixa e guarda só as ações e os FIIs das carteiras dos fundos (uma parte por ano)
  python3 precos_br.py --cache PASTA monta [--confere]      calcula preço, desdobramento e rendimento de cada mês; --confere compara com o Yahoo

Fonte: CVM, Dados Abertos, Composição e Diversificação das Aplicações (CDA): a carteira de cada fundo de investimento no fim do mês, com quantidade e valor.
Preço = valor / quantidade, no meio da fila dos fundos. Código da ação -> empresa: formulário cadastral (FCA) de cada ano. Os FIIs já vêm pelo CNPJ.
"""
import argparse, io, json, os, re, sys, time, urllib.request, zipfile
import numpy as np, pandas as pd

AQUI = os.path.dirname(os.path.abspath(__file__)); BASE = 'https://dados.cvm.gov.br/dados'; CDA = BASE + '/FI/DOC/CDA/DADOS/'
ACAO = re.compile(r'^[A-Z][A-Z0-9]{3}(3|4|5|6|7|8|11)$'); TIPO = ('Ação ordinária', 'Ação preferencial', 'Certificado de depósito de ações')


class Remoto(io.RawIOBase):  # o zip da CVM lido aos pedaços: só desce o que se usa
    def __init__(s, u):
        s.u, s.p, s.b = u, 0, {}
        with urllib.request.urlopen(urllib.request.Request(u, method='HEAD'), timeout=60) as r:
            s.n = int(r.headers['Content-Length'])

    def seekable(s): return True
    def readable(s): return True
    def tell(s): return s.p

    def seek(s, o, w=0):
        s.p = o if w == 0 else s.p + o if w == 1 else s.n + o
        return s.p

    def pega(s, a, b):
        for t in range(4):
            try:
                with urllib.request.urlopen(urllib.request.Request(s.u, headers={'Range': f'bytes={a}-{b}'}), timeout=120) as r:
                    if r.status != 206:
                        raise OSError('sem leitura aos pedaços')
                    return r.read()
            except Exception:
                if t == 3:
                    raise
                time.sleep(2 ** t)

    def readinto(s, v):
        T = 4 << 20; k = s.p // T
        if s.p >= s.n:
            return 0
        if k not in s.b:
            if len(s.b) > 3:
                s.b.pop(next(iter(s.b)))
            s.b[k] = s.pega(k * T, min(s.n, (k + 1) * T) - 1)
        x = s.b[k][s.p - k * T:][:len(v)]; v[:len(x)] = x; s.p += len(x)
        return len(x)


def colhe(ano, cache):
    urls = [CDA + f'HIST/cda_fi_{ano}.zip'] if ano <= 2022 else [CDA + f'cda_fi_{ano}{m:02d}.zip' for m in range(1, 13) if (ano, m) <= (2026, 11)]
    for u in urls:
        saida = os.path.join(cache, os.path.basename(u)[:-4] + '.parquet')
        if os.path.exists(saida):
            continue
        z = zipfile.ZipFile(io.BufferedReader(Remoto(u), 1 << 20)); P = []
        for n in z.namelist():
            b = 4 if 'BLC_4' in n else 2 if 'BLC_2' in n else 0
            if not b or not n.endswith('.csv'):
                continue
            with z.open(n) as f:
                cab = f.readline().decode('latin-1').strip().split(';')
            fundo = next(c for c in cab if c.startswith('CNPJ_FUNDO') and not c.endswith('COTA')); papel = 'CD_ATIVO' if b == 4 else next(c for c in cab if c.startswith('CNPJ_FUNDO') and c.endswith('COTA'))
            c = [fundo, 'DT_COMPTC', 'TP_APLIC', 'TP_ATIVO', 'QT_POS_FINAL', 'VL_MERC_POS_FINAL', papel]
            for d in pd.read_csv(z.open(n), sep=';', encoding='latin-1', dtype=str, usecols=c, chunksize=400000, quoting=3):
                d = d[d.TP_ATIVO.isin(TIPO) & ~d.TP_APLIC.str.contains('Obriga|termo|Termo', na=True) if b == 4 else d.TP_ATIVO.str.contains('Imobili', na=False)]
                d = pd.DataFrame({'m': d.DT_COMPTC.str[:7], 'f': d[fundo], 'a': d[papel].str.strip(), 'q': pd.to_numeric(d.QT_POS_FINAL, errors='coerce'), 'v': pd.to_numeric(d.VL_MERC_POS_FINAL, errors='coerce')})
                d = d[(d.q > 0) & (d.v > 0) & d.a.notna()]; P.append(d[d.a.str.match(ACAO)] if b == 4 else d)
        d = pd.concat(P); d = d.groupby(['m', 'f', 'a'], as_index=False)[['q', 'v']].sum(); d.to_parquet(saida + '.tmp'); os.replace(saida + '.tmp', saida); print(os.path.basename(u), len(d), 'posições', d.m.nunique(), 'meses', d.a.nunique(), 'papéis', flush=True)


# códigos antigos que o formulário cadastral (que só traz código desde 2018) não cobre: raiz -> CNPJ, conferidos pelo nome em dados/balancos.json
ANTIGOS = {'KROT': '02.800.026/0001-40', 'CSNA': '33.042.730/0001-04', 'BRPR': '06.977.751/0001-49', 'AMAR': '61.189.288/0001-89', 'CMIN': '08.902.291/0001-15', 'ELPL': '61.695.227/0001-93', 'SMLE': '15.912.764/0001-20', 'TBLE': '02.474.103/0001-19',
           'ARTR': '02.919.555/0001-67', 'LVTC': '05.917.486/0001-40', 'VAGR': '05.799.312/0001-20', 'MBRF': '03.853.896/0001-40'}


def mapa(cache, E):  # código -> índice da empresa em dados/balancos.json
    M, raiz = {}, {}
    for y in range(2018, 2027):
        p = os.path.join(cache, f'fca_cia_aberta_{y}.zip')
        if not os.path.exists(p):
            urllib.request.urlretrieve(f'{BASE}/CIA_ABERTA/DOC/FCA/DADOS/fca_cia_aberta_{y}.zip', p)
        z = zipfile.ZipFile(p); d = pd.read_csv(z.open(next(n for n in z.namelist() if 'valor_mobiliario' in n)), sep=';', encoding='latin-1', dtype=str)
        for c, e in zip(d.Codigo_Negociacao.fillna('').str.upper().str.strip(), d.CNPJ_Companhia):
            if ACAO.match(c):
                M[c] = e; raiz.setdefault(c[:4], set()).add(e)
    def de(c):
        e = M.get(c) or ANTIGOS.get(c[:4]) or (next(iter(raiz[c[:4]])) if len(raiz.get(c[:4], ())) == 1 else None)
        return E.get(e)
    return de


def monta(cache):
    d = pd.concat([pd.read_parquet(os.path.join(cache, f)) for f in sorted(os.listdir(cache)) if f.endswith('.parquet')], ignore_index=True); d = d.drop_duplicates(['m', 'f', 'a']); d['p'] = d.v / d.q; d['f'] = d.f.astype('category').cat.codes
    g = d.groupby(['a', 'm']); P = g.agg(p=('p', 'median'), n=('p', 'size'), v=('v', 'sum')).reset_index(); meses = sorted(d.m.unique()); pos = {m: i for i, m in enumerate(meses)}; assert len(meses) == (int(meses[-1][:4]) - int(meses[0][:4])) * 12 + int(meses[-1][5:]) - int(meses[0][5:]) + 1, 'falta mês'
    d['k'] = d.m.map(pos); P['k'] = P.m.map(pos)
    # quantas vezes a quantidade mudou, nos fundos que tinham o papel nos dois meses: com desdobramento, muitos mudam pelo mesmo número
    a = d[['k', 'a', 'f', 'q']]; b = a.copy(); b['k'] -= 1; j = a.merge(b, on=['k', 'a', 'f'], suffixes=('', '2')); j['r'] = (j.q2 / j.q); j['l'] = np.round(np.log(j.r) * 200).astype(int)  # faixas de 0,5 %
    c = j.groupby(['a', 'k']).agg(comuns=('r', 'size'), parados=('l', lambda v: (v == 0).sum())); mm = j[j.l.abs() > 4].groupby(['a', 'k', 'l']).agg(t=('r', 'size'), r=('r', 'median')).reset_index().sort_values('t', ascending=False).drop_duplicates(['a', 'k']).set_index(['a', 'k'])
    P = P.set_index(['a', 'k']).sort_index(); prox = P[['p', 'n']].copy(); prox.index = pd.MultiIndex.from_arrays([prox.index.get_level_values(0), prox.index.get_level_values(1) - 1], names=['a', 'k']); P = P.join(prox.rename(columns={'p': 'p2', 'n': 'n2'})).join(c).join(mm[['t', 'r']])
    q = P.p2 / P.p; L = lambda v: np.abs(np.log(v)); vale = (P.t >= 2) & (P.t >= .25 * P.comuns) & (L(q * P.r) < L(q) - np.minimum(.15, .5 * L(P.r))) & (L(q * P.r) < .7); vale |= (P.t >= 5) & (P.t >= .08 * P.comuns) & (P.t > 2 * P.parados) & (L(P.r) < .7) & (L(q * P.r) < .35)  # bonificação: ninguém fica parado
    vale |= (P.t >= 3) & (P.t >= .05 * P.comuns) & (L(P.r) > np.log(1.4)) & (L(q * P.r) < .35) & (L(q * P.r) < .5 * L(q)); fii = P.index.get_level_values(0).str.contains('/'); vale &= ~fii | (L(P.r) > np.log(1.8))  # FII não dá bonificação: quantidade que cresce junto, sem o preço cair, é subscrição
    P['f'] = np.where(vale, P.r, 1.0)
    # poucos fundos em comum: aceita só fatores redondos que o preço confirma sozinho
    F = np.array([2, 3, 4, 5, 6, 7, 8, 10, 20, 25, 50, 100]); F = np.concatenate([F, 1 / F]); s = (~vale) & (L(q) > np.log(1.8)) & (P.comuns.fillna(0) < 8)
    if s.any():
        x = np.abs(np.log(q[s].values[:, None] * F[None])); i = x.argmin(1); P.loc[s, 'f'] = np.where(x[np.arange(len(i)), i] < .12, F[i], 1.0)
    P['r1'] = q * P.f - 1
    return meses, P.reset_index()[['a', 'k', 'p', 'n', 'v', 'f', 'r1']]


def fator(cache, meses, ids):
    """fii/dados/fundos.json guarda o rendimento na unidade da cota mais antiga. Este fator (a mesma regra do coletor_fii.py) devolve cada mês à cota daquele mês: rendimento de verdade = guardado / fator."""
    from coletor_fii import baixa, le
    anos = range(2016, int(meses[-1][:4]) + 1)
    for y in anos:
        baixa(f'https://dados.cvm.gov.br/dados/FII/DOC/INF_MENSAL/DADOS/inf_mensal_fii_{y}.zip', os.path.join(cache, f'inf_mensal_fii_{y}.zip'))
    C = pd.concat([le((cache, 'mensal', 'complemento', y)) for y in anos]).sort_values(['id', 'm', 'Versao']).drop_duplicates(['id', 'm'], keep='last'); M = pd.period_range('2016-10', meses[-1], freq='M')
    num = lambda v: C[C.id.isin(ids)].pivot(index='id', columns='m', values=v).reindex(columns=M).apply(pd.to_numeric, errors='coerce').astype(float); cot, pl = num('Cotas_Emitidas'), num('Patrimonio_Liquido')
    rc = cot / cot.shift(1, axis=1); rp = pl / pl.shift(1, axis=1); F = rc.where(((rc > 1.8) | (rc < .55)) & (rp > .8) & (rp < 1.25) & np.isfinite(rc), 1.).fillna(1.).cumprod(axis=1); pos = {m: i for i, m in enumerate(meses)}
    return {i: [[pos[str(m)], float(f'{v:.6g}')] for m, v, a in zip(M, l, [1.] + list(l[:-1])) if v != a] for i, l in zip(F.index, F.values.tolist()) if any(v != 1 for v in l)}  # só os meses em que muda


def yahoo(cods, arq):
    if os.path.exists(arq):
        with open(arq) as f:
            return json.load(f)
    from concurrent.futures import ThreadPoolExecutor

    def um(t):
        try:
            u = urllib.request.Request(f'https://query1.finance.yahoo.com/v8/finance/chart/{t}.SA?period1=1451606400&period2=1798243200&interval=1d&events=div%2Csplit', headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(u, timeout=30) as r:
                x = json.load(r)['chart']['result'][0]
            fim = {}
            for s, c in zip(x['timestamp'], x['indicators']['quote'][0]['close']):
                if c:
                    fim[time.strftime('%Y-%m', time.gmtime(s))] = c
            return t, {'p': fim, 'd': [[time.strftime('%Y-%m-%d', time.gmtime(v['date'])), v['amount']] for v in x.get('events', {}).get('dividends', {}).values()]}
        except Exception:
            return t, None
    with ThreadPoolExecutor(6) as e:
        Y = dict(e.map(um, cods))
    with open(arq, 'w') as f:
        json.dump(Y, f)
    return Y


def confere(meses, P, Y, nome, minimo, mes='12', so=None):  # mes: em que mês do ano começam os 12 meses; so: (papel, mês) que entram na prova
    dif = []; parado = 0; w = P.sort_values(['a', 'k']).set_index(['a', 'k'])
    for t, y in Y.items():
        if not y or t not in w.index.get_level_values(0):
            continue
        h = w.loc[t]
        for k in range(0, len(meses) - 12):
            if meses[k][5:] not in mes or (so is not None and (t, meses[k]) not in so) or k not in h.index or h.n[k] < minimo or h.p[k] < 1 or meses[k] not in y['p'] or meses[k + 12] not in y['p'] or not all(x in h.index for x in range(k, k + 13)):
                continue
            if any(y['p'].get(meses[x]) == y['p'].get(meses[x + 1]) for x in range(k, k + 12)):  # Yahoo congelado: não serve de conferência
                parado += 1; continue
            a = float(np.prod(1 + h.r1.loc[k:k + 11])) - 1; b = y['p'][meses[k + 12]] / y['p'][meses[k]] - 1; dif.append((abs(a - b), t, meses[k], a, b))
    d = np.array([x[0] for x in dif]); print(f'{nome}: {len({x[1] for x in dif})} papéis, {len(d)} rendimentos de 12 meses contra o Yahoo; a até 5 pontos: {100 * np.mean(d <= .05):.1f}%; a até 10: {100 * np.mean(d <= .1):.1f}%; diferença média com sinal {100 * np.mean([x[3] - x[4] for x in dif]):.2f}; {parado} fora porque o Yahoo estava congelado'); return sorted(dif, reverse=True)


if __name__ == '__main__':
    p = argparse.ArgumentParser(); p.add_argument('--cache', required=True); p.add_argument('--fii', help='pasta com os informes mensais dos FIIs, se já baixados'); p.add_argument('--confere', action='store_true'); p.add_argument('modo'); p.add_argument('anos', nargs='*', type=int); a = p.parse_args(); os.makedirs(a.cache, exist_ok=True)
    if a.modo == 'colhe':
        for y in a.anos:
            colhe(y, a.cache)
    else:
        with open(os.path.join(AQUI, 'dados', 'balancos.json'), encoding='utf-8') as f:
            E = {e[0]: i for i, e in enumerate(json.load(f)['empresas'])}
        with open(os.path.join(AQUI, 'fii', 'dados', 'fundos.json'), encoding='utf-8') as f:
            FII = {x[0]: x[2] for x in json.load(f)['fundos']}
        meses, P = monta(a.cache); de = mapa(a.cache, E); P['e'] = [('F' + x if x in FII else None) if '/' in x else de(x) for x in P.a]; fora = P[P.e.isna() & ~P.a.str.contains('/')]; print('ações sem empresa com balanço:', f'{100 * fora.v.sum() / P[~P.a.str.contains("/")].v.sum():.1f}% do valor'); P = P[P.e.notna()]
        r4 = lambda v: None if v != v else float(f'{v:.5g}'); A, Fi, principal = {}, {}, {}
        for e, g in P.groupby('e'):
            if isinstance(e, str):
                Fi[e[1:]] = [[int(k), r4(p), int(n), r4(r)] for k, p, n, r in zip(g.k, g.p, g.n, g.r1)]
            else:  # empresa com mais de um papel: em cada mês vale o que os fundos mais têm
                h = g.sort_values('v', ascending=False).drop_duplicates('k').sort_values('k'); A[int(e)] = [[int(k), r4(p), int(n), r4(r), c] for k, p, n, r, c in zip(h.k, h.p, h.n, h.r1, h.a)]; principal[int(e)] = h.a.iloc[-1]
        Y = yahoo(sorted({c for v in A.values() for _, _, _, _, c in v}), os.path.join(a.cache, 'yahoo_acoes.json')); YF = yahoo(sorted({FII[c] for c in Fi if FII[c]}), os.path.join(a.cache, 'yahoo_fii.json')); print('no Yahoo:', sum(1 for v in Y.values() if v), 'de', len(Y), 'ações;', sum(1 for v in YF.values() if v), 'de', len(YF), 'FIIs')
        so = None; cand = os.path.join(a.cache, 'cand_fii.json')  # quem entra na prova dos FIIs em cada data (node dinheiro_br.mjs candidatos)
        if os.path.exists(cand):
            with open(cand) as f:
                so = {(FII[c], m) for m, v in json.load(f).items() for c in v}
        ruins = confere(meses, P, Y, 'ações', 10); ruinsF = confere(meses, P.assign(a=[FII.get(x) if '/' in x else None for x in P.a]).dropna(subset=['a']).sort_values('v').drop_duplicates(['a', 'k'], keep='last'), YF, 'FIIs', 3, ('02', '05', '08', '11'), so)
        if a.confere:
            for r in (ruins, ruinsF):
                print('\n'.join(f'   {t} {m} fundos {100 * x:.1f}% Yahoo {100 * y:.1f}%' for _, t, m, x, y in r[:14]))
        def pega(u, cab={'User-Agent': 'Mozilla/5.0'}):
            with urllib.request.urlopen(urllib.request.Request(u, headers=cab), timeout=60) as r:
                return json.load(r)
        CDI = {x['data'][6:] + '-' + x['data'][3:5]: float(x['valor']) / 100 for x in pega('https://api.bcb.gov.br/dados/serie/bcdata.sgs.4391/dados?formato=json&dataInicial=01/01/2016&dataFinal=30/11/2026', {})}  # rende no mês
        i = pega('https://query1.finance.yahoo.com/v8/finance/chart/%5EBVSP?period1=1451606400&period2=1798243200&interval=1d')['chart']['result'][0]; IBOV = {}
        for t, c in zip(i['timestamp'], i['indicators']['quote'][0]['close']):
            if c:
                IBOV[time.strftime('%Y-%m', time.gmtime(t))] = round(c)
        FAT = fator(a.fii or a.cache, meses, set(Fi)); O = {'fii_fator': FAT, 'yahoo_fii': {c: YF[FII[c]] for c in Fi if YF.get(FII[c])}, 'cdi': CDI, 'ibov': IBOV, 'fonte': 'CVM, carteiras dos fundos (CDA)', 'meses': meses, 'empresas': A, 'fiis': Fi, 'yahoo': {c: Y[c]['d'] for v in A.values() for c in {x[4] for x in v} if Y.get(c)}, 'yahoo_p': {c: Y[c]['p'] for v in A.values() for c in {x[4] for x in v} if Y.get(c)}}
        with open(os.path.join(AQUI, 'dados', 'precos_br.json'), 'w', encoding='utf-8') as f:
            json.dump(O, f, separators=(',', ':'))
        print('precos_br.json', len(A), 'empresas,', len(Fi), 'FIIs,', meses[0], 'a', meses[-1])
