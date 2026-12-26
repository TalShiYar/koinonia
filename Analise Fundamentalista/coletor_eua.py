#!/usr/bin/env python3
"""COLETOR dos Estados Unidos: balanços anuais (10-K) e trimestrais (10-Q) enviados à SEC -> eua/dados/{balancos,trimestres,codigos}.json.

  pip install pyarrow pandas
  python3 coletor_eua.py --cache PASTA              baixa o que faltar (uns 170 MB) da versão fixada aqui embaixo e grava os três arquivos
  python3 coletor_eua.py --cache PASTA --de-novo    usa a versão mais nova da cópia pública (é assim que os balanços de 2026 entram)

Fonte: SEC, Financial Statement Data Sets (domínio público), na cópia organizada pela ZipLime (Apache-2.0), https://huggingface.co/ZipLime
Vale o número da PRIMEIRA publicação de cada período; correção posterior não entra.
"""
import argparse, datetime as dt, glob, json, os, urllib.request
from concurrent.futures import ThreadPoolExecutor
import pandas as pd, pyarrow.compute as pc, pyarrow.parquet as pq

AQUI = os.path.dirname(os.path.abspath(__file__)); HF = 'https://huggingface.co'
VERSAO = {'company-fundamentals': '33eee0dea4d236454a3f726bb3e90f37249c5747', 'security-master': '3b922e657fe5140cf1de7a735a863276862d9c11', 'industry-classification': '2554deacee45e999754dcd9e701a6fbad50dead8'}
QUERO = {'company-fundamentals': ('data/fundamentals_wide/',), 'security-master': ('data/issuers/',), 'industry-classification': ('data/by_ticker/',)}
# conta lá -> nome curto do motor. As quatro últimas não existem na CVM.
CONTAS = {'ativo': 'total_assets', 'ativo_circ': 'current_assets', 'caixa': 'cash_and_equivalents', 'a_receber': 'accounts_receivable', 'estoque': 'inventory', 'intangivel': 'goodwill', 'passivo_circ': 'current_liabilities', 'patrimonio': 'total_equity',
          'receita': 'revenue', 'lucro_bruto': 'gross_profit', 'lucro_oper': 'operating_income', 'desp_fin': 'interest_expense', 'lucro_antes_ir': 'pretax_income', 'lucro': 'net_income', 'caixa_oper': 'operating_cash_flow', 'depreciacao': 'depreciation_amortization',
          'proventos': 'dividends_paid', 'investiu': 'capital_expenditure', 'recomprou': 'share_repurchase', 'emitiu': 'stock_issued', 'retidos': 'retained_earnings', 'acoes': 'shares_diluted_weighted'}
FOTO = ['ativo', 'ativo_circ', 'caixa', 'a_receber', 'estoque', 'passivo_circ', 'patrimonio']; FILME = ['receita', 'lucro_oper', 'desp_fin', 'lucro', 'caixa_oper']
ORDEM_TRI = FOTO + ['receita', 'receita_a', 'lucro_oper', 'lucro_oper_a', 'desp_fin', 'desp_fin_a', 'lucro', 'lucro_a', 'lucro_t', 'lucro_ta', 'caixa_oper', 'caixa_oper_a']


def baixa(cache, repo, versao):
    with urllib.request.urlopen(f'{HF}/api/datasets/ZipLime/{repo}/revision/{versao}?blobs=true', timeout=60) as r:
        arqs = [(s['rfilename'], s['size']) for s in json.load(r)['siblings'] if s['rfilename'].startswith(QUERO[repo]) and s['rfilename'].endswith('.parquet')]
    pasta = os.path.join(cache, repo, versao); os.makedirs(pasta, exist_ok=True); fim = []

    def um(a):
        nome, tam = a; p = os.path.join(pasta, nome.replace('/', '__')); fim.append(p)
        if os.path.exists(p) and os.path.getsize(p) == tam:
            return
        for tentativa in range(4):
            try:
                with urllib.request.urlopen(f'{HF}/datasets/ZipLime/{repo}/resolve/{versao}/{nome}', timeout=60) as r:
                    b = r.read()
                assert len(b) == tam
                with open(p, 'wb') as f:
                    f.write(b)
                return
            except Exception:
                if tentativa == 3:
                    raise
    with ThreadPoolExecutor(12) as e:
        list(e.map(um, arqs))
    return sorted(fim)


def curto(v, mil=True):  # milhares, com 4 algarismos que valem
    if v is None or v != v:
        return None
    v = float(f'{v / (1000 if mil else 1):.4g}'); return int(v) if v == int(v) else v


def coluna(s, mil=True):
    return [curto(v, mil) for v in s.astype(float).tolist()]


def main():
    p = argparse.ArgumentParser(); p.add_argument('--cache', default=os.path.join(AQUI, 'sec')); p.add_argument('--de-novo', action='store_true'); p.add_argument('--saida', default=os.path.join(AQUI, 'eua', 'dados')); a = p.parse_args(); arq = {}
    for r, v in VERSAO.items():
        if a.de_novo:
            with urllib.request.urlopen(f'{HF}/api/datasets/ZipLime/{r}', timeout=60) as x:
                v = json.load(x)['sha']
        arq[r] = baixa(a.cache, r, v); VERSAO[r] = v
    cols = ['cik', 'accession_number', 'period_end', 'quarters', 'form', 'filed_date', 'currency', *CONTAS.values()]; t = []
    for f in arq['company-fundamentals']:
        q = pq.ParquetFile(f).read(columns=cols); q = q.filter(pc.and_(pc.equal(q['currency'], 'USD'), pc.and_(pc.is_in(q['form'], value_set=__import__('pyarrow').array(['10-K', '10-K/A', '10-KT', '10-KT/A', '10-Q'])), pc.is_in(q['quarters'], value_set=__import__('pyarrow').array([1, 2, 3, 4], q['quarters'].type)))))
        t.append(q.to_pandas())
    d = pd.concat(t, ignore_index=True).rename(columns={v: k for k, v in CONTAS.items()}); ep = pd.Timestamp('1970-01-01')
    for k, c in (('fim', 'period_end'), ('entrega', 'filed_date')):
        d[k] = (pd.to_datetime(d[c]) - ep).dt.days
    for c in CONTAS:
        d[c] = d[c].astype(float)
    ate = int(d.entrega.max()); conta = {}
    # ---- anuais
    b = d[d.form.str.startswith('10-K') & (d.quarters == 4)]; conta['anuais_lidos'] = len(b)
    b = b[(b.entrega - b.fim).between(1, 200) & (b.ativo >= 1e7) & (b.receita > 0) & b.lucro.notna()].sort_values(['cik', 'fim', 'entrega', 'accession_number'], kind='stable').drop_duplicates(['cik', 'fim']); conta['anuais_ficaram'] = len(b)
    # empresa com um balanço só, sem vizinho, não ensina nem é palpitada: sai, para o arquivo caber no celular
    viz = lambda k: (b.cik == b.cik.shift(k)) & (b.fim - b.fim.shift(k)).abs().between(330, 400)
    b = b[viz(1) | viz(-1)]; conta['anuais_com_vizinho'] = len(b)
    nomes = pd.read_parquet(arq['security-master'][0]).set_index('cik'); ramo = pd.read_parquet(arq['industry-classification'][0]); ramo['is_current'] = ramo.is_current == True  # noqa: E712
    setor = ramo.sort_values(['is_current', 'valid_to']).drop_duplicates('cik', keep='last').set_index('cik').industry.to_dict(); bolsa = ramo[ramo.is_current & ramo.exchange.isin(['NASDAQ', 'NYSE', 'CBOE', 'NYSEAMERICAN'])].groupby('cik').ticker.apply(set).to_dict()
    ciks = sorted(b.cik.unique()); pos = {c: i for i, c in enumerate(ciks)}; texto = lambda x: x if isinstance(x, str) else ''
    empresas = [[c, ' '.join((texto(nomes.name.get(c)) or 'CIK ' + c.lstrip('0')).split()), texto(setor.get(c))] for c in ciks]
    cod = {}
    for c in ciks:
        if c in bolsa:
            v = [x for x in texto(nomes.all_tickers.get(c)).split(',') if x in bolsa[c] and '-' not in x[1:] and not (len(x) == 5 and x[-1] in 'WRU')] or [x for x in texto(nomes.all_tickers.get(c)).split(',') if x in bolsa[c] and '-P' not in x] or sorted(bolsa[c]); cod[c] = v[:3]
    D = {'coletado': str((ep + pd.Timedelta(days=ate)).date()), 'fonte': 'SEC, Financial Statement Data Sets, na cópia pública da ZipLime (Apache-2.0)', 'versao_da_copia': VERSAO['company-fundamentals'], 'unidade': 'milhares de dólares (ações: milhares), 4 algarismos; datas em dias desde 1970-01-01', 'contas': list(CONTAS), 'empresas': empresas,
         'empresa': [pos[c] for c in b.cik], 'fim': b.fim.tolist(), 'entrega': b.entrega.tolist(), 'valores': [coluna(b[c]) for c in CONTAS]}
    # ---- trimestrais: em cada documento, o "ano até aqui" que acaba na data do documento, o mesmo pedaço do ano anterior e o trimestre sozinho
    q = d[(d.form == '10-Q') & d.quarters.between(1, 3) & d.cik.isin(pos) & d.lucro.notna()]; conta['linhas_10q'] = len(q); atual = q.groupby('accession_number').fim.transform('max'); chave = ['cik', 'accession_number', 'entrega']
    agora = q[q.fim == atual]; ano = agora.sort_values(['quarters'], kind='stable').drop_duplicates(chave, keep='last').set_index('accession_number'); tri = agora[agora.quarters == 1].drop_duplicates('accession_number').set_index('accession_number').lucro
    v = q[(atual - q.fim).between(350, 380)]; v = v.assign(k=v.accession_number + '/' + v.quarters.astype(int).astype(str)).drop_duplicates('k').set_index('k'); k = ano.index + '/' + ano.quarters.astype(int).astype(str); T = ano[['cik', 'fim', 'entrega', 'quarters', *FOTO, *FILME]].copy()
    for c in FILME:
        T[c + '_a'] = v[c].reindex(k).values
    T['lucro_t'] = tri.reindex(T.index).values; T['lucro_ta'] = v.lucro.reindex(T.index + '/1').values; T['desde'] = T.fim - (T.quarters.astype(int) * 91.3125).round().astype(int) + 1
    T = T[(T.ativo > 0) & (T.entrega - T.fim).between(1, 200)].sort_values(['cik', 'fim', 'entrega'], kind='stable').drop_duplicates(['cik', 'fim'])  # primeira publicação
    # só o que a prova de 30/09 pode usar: o último trimestre entregue até 30/09 do ano da entrega
    dia = pd.to_datetime(T.entrega, unit='D'); T = T[(dia.dt.month <= 9) & (dia.dt.year >= 2010)]; T['a'] = pd.to_datetime(T.entrega, unit='D').dt.year; conta['trimestres_no_prazo'] = len(T)
    T = T.sort_values(['cik', 'fim'], kind='stable').groupby(['cik', 'a']).tail(2); conta['trimestres_ficaram'] = len(T)
    Q = {'coletado': D['coletado'], 'fonte': D['fonte'] + ', relatórios trimestrais (10-Q)', 'unidade': D['unidade'] + '; empresa = posição em balancos.json', 'balancos': f"{D['coletado']}/{len(D['fim'])}", 'contas': ORDEM_TRI, 'empresa': [pos[c] for c in T.cik], 'fim': T.fim.tolist(), 'entrega': T.entrega.tolist(), 'desde': T.desde.astype(int).tolist(), 'valores': [coluna(T[c]) for c in ORDEM_TRI]}
    os.makedirs(a.saida, exist_ok=True)
    for n, o in (('balancos', D), ('trimestres', Q), ('codigos', cod)):
        with open(os.path.join(a.saida, n + '.json'), 'w', encoding='utf-8') as f:
            json.dump(o, f, ensure_ascii=False, separators=(',', ':'))
        print(n, os.path.getsize(f.name) // 1024, 'KB')
    print(json.dumps(conta), len(ciks), 'empresas,', len(cod), 'com ação em bolsa; dados até', D['coletado'])


if __name__ == '__main__':
    main()
