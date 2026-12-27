"""FIIs: baixa da CVM os informes mensais e trimestrais, e do Banco Central a inflação e a Selic. Gera fii/dados/fundos.json, um retrato por fundo e por trimestre.
  python3 coletor_fii.py --cache PASTA            (pede pandas; baixa uns 25 MB, uma vez só)
  python3 coletor_fii.py --cache PASTA --confere  (compara os rendimentos dos vivos com o Yahoo)
Cada retrato leva a data em que o último dos seus quatro informes (três mensais e o trimestral) foi entregue. A CVM guarda só a última versão: quem reentregou depois fica com a data nova."""
import argparse, datetime, json, os, time, urllib.request, zipfile
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
import numpy as np, pandas as pd
AQUI = os.path.dirname(os.path.abspath(__file__)); DADOS = os.path.join(AQUI, 'fii', 'dados'); ANOS = range(2016, datetime.date.today().year + 1); UA = {'User-Agent': 'Mozilla/5.0 (estudo de FIIs)'}
TAB = [('mensal', 'geral'), ('mensal', 'complemento'), ('mensal', 'ativo_passivo'), ('trimestral', 'geral'), ('trimestral', 'complemento'), ('trimestral', 'imovel'), ('trimestral', 'resultado_contabil_financeiro'), ('trimestral', 'imovel_renda_acabado_inquilino')]
per = lambda s: pd.to_datetime(s, errors='coerce').dt.to_period('M')


def baixa(url, arq):
    if not os.path.exists(arq):
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90) as r, open(arq + '.tmp', 'wb') as f:
            f.write(r.read())
        os.replace(arq + '.tmp', arq)
    return arq


def le(a):
    cache, k, t, y = a; z = zipfile.ZipFile(os.path.join(cache, f'inf_{k}_fii_{y}.zip')); n = f'inf_{k}_fii_{t}_{y}.csv'
    if n not in z.namelist():
        return None
    d = pd.read_csv(z.open(n), sep=';', encoding='latin1', low_memory=False, quoting=3); d = d.rename(columns={next(c for c in d if c.startswith('CNPJ_Fundo')): 'id', next((c for c in d if c.startswith('Nome_Fundo')), '-'): 'nome'}); d['m'] = per(d.Data_Referencia); return d[d.m.notna()]


def macro(cache):
    S = {}
    for nome, n in (('ipca', 433), ('igpm', 189), ('selic', 4390)):
        with open(baixa(f'https://api.bcb.gov.br/dados/serie/bcdata.sgs.{n}/dados?formato=json&dataInicial=01/01/2015&dataFinal={datetime.date.today():%d/%m/%Y}', os.path.join(cache, f'bcb_{nome}_{datetime.date.today()}.json'))) as f:
            S[nome] = {x['data'][6:] + '-' + x['data'][3:5]: float(x['valor']) for x in json.load(f)}
    return S


def main():
    p = argparse.ArgumentParser(); p.add_argument('--cache', required=True); p.add_argument('--confere', action='store_true'); a = p.parse_args(); os.makedirs(a.cache, exist_ok=True); os.makedirs(DADOS, exist_ok=True)
    with ThreadPoolExecutor(3) as ex:
        list(ex.map(lambda x: baixa(f'https://dados.cvm.gov.br/dados/FII/DOC/INF_{x[0].upper()}/DADOS/inf_{x[0]}_fii_{x[1]}.zip', os.path.join(a.cache, f'inf_{x[0]}_fii_{x[1]}.zip')), [(k, y) for k in ('mensal', 'trimestral') for y in ANOS]))
    with ProcessPoolExecutor(4) as ex:
        L = list(ex.map(le, [(a.cache, k, t, y) for k, t in TAB for y in ANOS]))
    n = len(ANOS); R = {k[0] + '_' + t: pd.concat([x for x in L[i * n:(i + 1) * n] if x is not None]).sort_values(['id', 'm', 'Versao']) for i, (k, t) in enumerate(TAB)}
    um = lambda d: d.drop_duplicates(['id', 'm'], keep='last'); G = um(R['m_geral']); C = um(R['m_complemento']); A = um(R['m_ativo_passivo']); TG = um(R['t_geral']); TC = um(R['t_complemento']); TR = um(R['t_resultado_contabil_financeiro'])
    G['b'] = (G.Mercado_Negociacao_Bolsa.astype(str).str[0] == 'S') * 1.; z = G.merge(C[['id', 'm', 'Total_Numero_Cotistas']], on=['id', 'm']); I = sorted(z[(z.b == 1) & (z.Total_Numero_Cotistas >= 100)].id.unique())
    M = pd.period_range('2016-10', max(C.m), freq='M'); T = [m for m in M if m.month % 3 == 0 and m - 2 >= M[0] and m <= TG.m[TG.m.dt.month % 3 == 0].max()]
    mes = lambda d, v: d[d.id.isin(I)].pivot(index='id', columns='m', values=v).reindex(index=I, columns=M); num = lambda d, v: mes(d, v).apply(pd.to_numeric, errors='coerce').astype(float); tri = lambda d, v: pd.to_numeric(d.set_index(['id', 'm'])[v], errors='coerce').unstack().reindex(index=I, columns=T).astype(float); fimt = lambda x: x[T]
    vp, cot, dy, di = num(C, 'Valor_Patrimonial_Cotas'), num(C, 'Cotas_Emitidas'), num(C, 'Percentual_Dividend_Yield_Mes'), num(A, 'Rendimentos_Distribuir'); pl = num(C, 'Patrimonio_Liquido')
    # desdobramento: o número de cotas muda e o patrimônio não. F leva tudo para a cota de 2016.
    rc = cot / cot.shift(1, axis=1); rp = pl / pl.shift(1, axis=1); F = rc.where(((rc > 1.8) | (rc < .55)) & (rp > .8) & (rp < 1.25), 1.).fillna(1.).cumprod(axis=1); cb = cot / F
    por_a = dy.where(dy.abs() < .5) * vp * F; por_b = (di / cot * F).where(cot > 0); jt = lambda x, f: pd.DataFrame({m: f(x[[m - 2, m - 1, m]]) for m in T}); media = jt(cb, lambda x: x.mean(axis=1))
    # o declarado do trimestral é acumulado no semestre: em junho e dezembro, tira o trimestre anterior
    de = tri(TR, 'Rendimentos_Declarados'); semestre = lambda d: pd.DataFrame({m: d[m] if m.month in (3, 9) else d[m] - d[m - 3] if m - 3 in T else np.nan for m in T}); V = {}
    V['a'], V['an'], V['b'], V['bn'], V['c'] = jt(por_a, lambda x: x.sum(axis=1)), jt(por_a, lambda x: x.notna().sum(axis=1)), jt(por_b, lambda x: x.sum(axis=1)), jt(por_b, lambda x: x.notna().sum(axis=1)), semestre(de) / media
    V['a3'] = fimt(por_a); V['b3'] = fimt(por_b); V['zeros'] = jt(por_a.fillna(0), lambda x: (x <= 0).sum(axis=1)); V['cotas'], V['vp'], V['pl'], V['cotistas'], V['bolsa'] = media, fimt(vp * F), fimt(pl), fimt(num(C, 'Total_Numero_Cotistas')), fimt(num(G, 'b'))
    f = lambda k: tri(TR, k + '_Financeiro'); V['res'] = f('Resultado_Trimestral_Liquido'); V['resc'] = tri(TR, 'Resultado_Trimestral_Liquido_Contabil'); V['alug'], V['jur'], V['rtvm'], V['rimo'], V['liq_'] = f('Receita_Aluguel_Investimento'), f('Receita_Juros_TVM'), f('Resultado_Venda_TVM'), f('Receita_Venda_Investimento') + f('Custo_Investimento').fillna(0), f('Resultado_Liquido_Recurso_Liquidez')
    V['desp'] = f('Total_Receitas_Despesas'); V['taxa'] = f('Taxa_Administracao'); V['perf'] = f('Taxa_Desempenho')
    for k, cs in dict(imov=['Direitos_Bens_Imoveis'], cri=['CRI', 'CRI_CRA', 'LCI', 'LCI_LCA', 'LIG', 'Letras_Hipotecarias'], fof=['FII'], caixa=['Total_Necessidades_Liquidez'], areceber=['Contas_Receber_Aluguel'], divida=['Obrigacoes_Aquisicao_Imoveis', 'Obrigacoes_Securitizacao_Recebiveis'], passivo=['Total_Passivo'], spe=['Acoes_Sociedades_Atividades_FII', 'Cotas_Sociedades_Atividades_FII']).items():
        V[k] = sum(fimt(num(A, c)).fillna(0) for c in cs if c in A).where(V['pl'].notna())
    fx = [c for c in TC if c.startswith('Percentual_Vencimento_Receita_FII_Faixa_')]; soma = lambda nomes: sum(tri(TC, 'Percentual_Vencimento_Receita_FII_Faixa_' + x).fillna(0) for x in nomes); tot = sum(tri(TC, c).fillna(0) for c in fx); tem = lambda x: (x / tot).where(tot > .2)
    V['v12'] = tem(soma(['Ate_3Meses', '3a6Meses', '6a9Meses', '9a12Meses'])); V['v24'] = tem(soma(['12a15Meses', '15a18Meses', '18a21Meses', '21a24Meses'])); V['vind'] = tem(soma(['Indeterminado'])); V['igpm'] = tri(TC, 'Percentual_Indexador_Receita_FII_IGPM').clip(0, 1); V['ipca'] = tri(TC, 'Percentual_Indexador_Receita_FII_IPCA').clip(0, 1)
    v = R['t_imovel']; v = v[v.id.isin(I) & v.Classe.astype(str).str.contains('renda acab', case=False)].copy(); v = v[v.Versao == v.groupby(['id', 'm']).Versao.transform('max')]
    for c in ('Area', 'Percentual_Vacancia', 'Percentual_Inadimplencia', 'Percentual_Receitas_FII'):
        v[c] = pd.to_numeric(v[c], errors='coerce')
    v['w'] = v.Area.clip(lower=0).fillna(0); pond = lambda c: (lambda x: (x[c].clip(0, 1) * x.w).groupby([x.id, x.m]).sum() / x.w.groupby([x.id, x.m]).sum())(v[v[c].notna() & (v.w > 0)]); g = v.groupby(['id', 'm']); arr = lambda s: s.unstack().reindex(index=I, columns=T).astype(float)
    V['vac'], V['inad'], V['nimov'], V['maiorim'] = arr(pond('Percentual_Vacancia')), arr(pond('Percentual_Inadimplencia')), arr(g.size()), arr(g.Percentual_Receitas_FII.max()).clip(0, 1); q = R['t_imovel_renda_acabado_inquilino']; q = q[q.id.isin(I) & (q.Versao == q.groupby(['id', 'm']).Versao.transform('max'))]; V['maiorinq'] = arr(pd.to_numeric(q.Percentual_Receitas_FII, errors='coerce').groupby([q.id, q.m]).max()).clip(0, 1)
    # datas: o retrato só existe quando os quatro informes já foram entregues
    dias = lambda d: (pd.to_datetime(d.Data_Entrega, errors='coerce') - pd.Timestamp('1970-01-01')).dt.days; G['e'] = dias(G); TG['e'] = dias(TG); em = num(G, 'e'); et = tri(TG, 'e'); ent = pd.DataFrame({m: np.maximum(em[[m - 2, m - 1, m]].max(axis=1, skipna=False), et[m]) for m in T})
    ult = G[G.id.isin(I)].groupby('id').last(); cod = ult.Codigo_ISIN.astype(str).str.extract(r'^BR([A-Z0-9]{4})CTF')[0]; seg = mes(G, 'Segmento_Atuacao')[T]; man = mes(G, 'Mandato')[T]; ges = mes(G, 'Tipo_Gestao')[T]; ini = (pd.to_datetime(ult.Data_Funcionamento, errors='coerce') - pd.Timestamp('1970-01-01')).dt.days
    SEG = sorted({x for x in seg.values.ravel() if isinstance(x, str)}); MAN = sorted({x for x in man.values.ravel() if isinstance(x, str)}); V['seg'] = seg.map(lambda x: SEG.index(x) if x in SEG else np.nan); V['man'] = man.map(lambda x: MAN.index(x) if x in MAN else np.nan); V['ativa'] = ges.map(lambda x: 1. if str(x).startswith('Ativ') else 0. if isinstance(x, str) else np.nan)
    r5 = lambda x: None if x is None or not np.isfinite(x) else int(x) if float(x).is_integer() else float(f'{x:.6g}'); S = {}; vazio = ent.isna().values
    for k, d in V.items():
        S[k] = [[None if vazio[i, j] else r5(x) for j, x in enumerate(l)] for i, l in enumerate(d.reindex(index=I, columns=T).values)]
    X = {'coletado': str(datetime.date.today()), 'trimestres': [str(m) for m in T], 'segmentos': SEG, 'mandatos': MAN, 'fundos': [[i, ' '.join(str(ult.nome[i]).split()), None if pd.isna(cod[i]) else cod[i] + '11', None if pd.isna(ini[i]) else int(ini[i]), str(ult.m[i]) if 'm' in ult else None] for i in I], 'entrega': [[None if np.isnan(x) else int(x) for x in l] for l in ent.values], 'macro': macro(a.cache), 'v': S}
    txt = json.dumps(X, ensure_ascii=False, separators=(',', ':')); open(os.path.join(DADOS, 'fundos.json'), 'w', encoding='utf8').write(txt); print('fundos.json', len(txt) // 1024, 'KB,', len(I), 'fundos,', len(T), 'trimestres,', int((~vazio).sum()), 'retratos completos')
    if a.confere and not os.path.exists(os.path.join(DADOS, 'yahoo.json')):  # só baixa uma vez
        def y(k):
            try:
                with urllib.request.urlopen(urllib.request.Request(f'https://query1.finance.yahoo.com/v8/finance/chart/{k}.SA?period1=1467244800&period2={int(time.time())}&interval=1mo&events=div', headers={'User-Agent': 'Mozilla/5.0'}), timeout=20) as r:
                    return k, sorted([time.strftime('%Y-%m', time.gmtime(v['date'])), v['amount']] for v in json.load(r)['chart']['result'][0].get('events', {}).get('dividends', {}).values())
            except Exception:
                return k, []
        with ThreadPoolExecutor(6) as ex:
            json.dump({k: v for k, v in ex.map(y, sorted({f[2] for f in X['fundos'] if f[2]})) if v}, open(os.path.join(DADOS, 'yahoo.json'), 'w'))


if __name__ == '__main__':
    main()
