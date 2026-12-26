#!/usr/bin/env python3
"""TRIMESTRES: baixa os balanços trimestrais da CVM (ITR) e grava dados/trimestres.json. Rode depois do coletor.py, com a mesma pasta --cvm.

De cada empresa e de cada ano fica uma linha só: o último trimestre daquele ano que já estava entregue em 26 de dezembro.
  python3 trimestres.py [--cvm PASTA] [--de-novo] [--saida ARQUIVO]
"""
import argparse, bisect, datetime as dt, io, json, math, os, re, zipfile
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from coletor import AQUI, BASE, baixa, enxuga

FOTO = {'BPA': {'1': 'ativo', '1.01': 'ativo_circ', '1.01.01': 'caixa', '1.01.03': 'a_receber', '1.01.04': 'estoque'}, 'BPP': {'2.01': 'passivo_circ', '2.03': 'patrimonio'}}
FILME = {'DRE': {'3.01': 'receita', '3.05': 'lucro_oper', '3.06.02': 'desp_fin', '3.11': 'lucro'}, 'DFC_MI': {'6.01': 'caixa_oper'}, 'DFC_MD': {'6.01': 'caixa_oper'}}
# X = do começo do ano até o trimestre; X_a = a mesma parte do ano anterior, como está no mesmo documento; lucro_t e lucro_ta = só o último trimestre
CONTAS = ['ativo', 'ativo_circ', 'caixa', 'a_receber', 'estoque', 'passivo_circ', 'patrimonio', 'receita', 'receita_a', 'lucro_oper', 'lucro_oper_a',
          'desp_fin', 'desp_fin_a', 'caixa_oper', 'caixa_oper_a', 'lucro', 'lucro_a', 'lucro_t', 'lucro_ta']
EPOCA = dt.date(1970, 1, 1)
dia = lambda s: (dt.date.fromisoformat(s) - EPOCA).days


def le_ano(caminho):
    """{(cnpj, fim): {'entrega', 'con': {...}, 'ind': {...}}}, sem escolher nada ainda; linha repetida conta uma vez só (vale a última)."""
    z = zipfile.ZipFile(caminho); nomes = set(z.namelist()); ano = re.search(r'(\d{4})\.zip$', caminho).group(1); saida = {}

    def linhas(nome):
        t = io.TextIOWrapper(z.open(nome), encoding='latin1', newline=''); cab = {n: i for i, n in enumerate(next(t).rstrip('\r\n').split(';'))}
        return cab, (l.rstrip('\r\n').split(';') for l in t)
    cab, ls = linhas(f'itr_cia_aberta_{ano}.csv'); entrega, versoes = {}, {}
    for l in ls:
        k = (l[cab['CNPJ_CIA']], l[cab['DT_REFER']]); entrega[k + (l[cab['VERSAO']],)] = l[cab['DT_RECEB']]; versoes.setdefault(k, set()).add(l[cab['VERSAO']])
    for quadro, mapa in {**FOTO, **FILME}.items():
        for tipo in ('con', 'ind'):
            nome = f'itr_cia_aberta_{quadro}_{tipo}_{ano}.csv'
            if nome not in nomes:
                continue
            cab, ls = linhas(nome); ic, io_, ie, iv = (cab[k] for k in ('CD_CONTA', 'ORDEM_EXERC', 'ESCALA_MOEDA', 'VL_CONTA')); ik = [cab[k] for k in ('CNPJ_CIA', 'DT_REFER', 'VERSAO')]; ini = cab.get('DT_INI_EXERC'); periodo = {}
            for l in ls:
                campo = mapa.get(l[ic])
                if campo is None:
                    continue
                cnpj, fim, versao = (l[i] for i in ik); v = float(l[iv]) / (1 if l[ie] == 'MIL' else 1000); antes = l[io_] != 'ÚLTIMO'
                b = saida.setdefault((cnpj, fim), {'entrega': entrega.get((cnpj, fim, versao), '')}).setdefault(tipo, {})
                if quadro in FOTO:
                    if not antes:
                        b[campo] = v
                    elif campo == 'ativo':
                        b['ativo_a'] = v
                else:
                    periodo.setdefault((cnpj, fim, campo, antes), {})[l[ini]] = v
            for (cnpj, fim, campo, antes), p in periodo.items():  # o período mais comprido é o ano até aqui; o mais curto, o trimestre
                b = saida[cnpj, fim][tipo]; b[campo + ('_a' if antes else '')] = p[min(p)]
                if not antes and campo == 'lucro':
                    b['desde'] = min(p)
                if campo == 'lucro':
                    b['lucro_ta' if antes else 'lucro_t'] = p[max(p)]
    return int(ano), saida, sum(len(v) > 1 for v in versoes.values())


def monta(anos, D):
    pos = {e[0]: i for i, e in enumerate(D['empresas'])}; anual = {}
    for e, f, a in zip(D['empresa'], D['fim'], D['valores'][D['contas'].index('ativo')]):
        anual.setdefault(e, []).append((f, a))
    conta = dict(lidos=0, de_quem_interessa=0, depois_de_26_12=0, sem_conta=0, ficaram=0, consolidado=0, com_duas_versoes=sum(v for _, _, v in anos)); fica = {}
    for ano, dados, _ in anos:
        limite = dia(f'{ano}-12-26')
        for (cnpj, fim), b in dados.items():
            conta['lidos'] += 1
            if cnpj not in pos or not b['entrega']:
                continue
            conta['de_quem_interessa'] += 1; e, f, g = pos[cnpj], dia(fim), dia(b['entrega'])
            if g > limite:
                conta['depois_de_26_12'] += 1; continue
            ops = [(t, b[t]) for t in ('con', 'ind') if t in b and b[t].get('ativo', 0) > 0 and 'lucro' in b[t]]
            if not ops:
                conta['sem_conta'] += 1; continue
            h = anual.get(e, []); k = bisect.bisect_left(h, (f, 0)) - 1  # consolidado ou só a empresa? o que bater com o último balanço anual
            if len(ops) == 2 and k >= 0:
                ops.sort(key=lambda o: round(abs(math.log(o[1].get('ativo_a', 1e-9) / h[k][1])) if o[1].get('ativo_a', 0) > 0 else 99, 2))
            t, c = ops[0]
            if (e, ano) not in fica or fica[e, ano][0] < f:
                fica[e, ano] = (f, g, t, c)
    linhas = sorted(((e, *v) for (e, _), v in fica.items()), key=lambda x: x[:2])
    conta['ficaram'] = len(linhas); conta['consolidado'] = sum(l[3] == 'con' for l in linhas)
    return conta, {'fonte': 'CVM, Dados Abertos: informações trimestrais (ITR)', 'unidade': 'milhares de reais; datas em dias desde 1970-01-01; empresa = posição em balancos.json', 'balancos': f"{D['coletado']}/{len(D['fim'])}", 'contas': CONTAS,
                   'empresa': [l[0] for l in linhas], 'fim': [l[1] for l in linhas], 'entrega': [l[2] for l in linhas], 'desde': [dia(l[4]['desde']) for l in linhas], 'valores': [[enxuga(l[4].get(k)) for l in linhas] for k in CONTAS]}


def main():
    p = argparse.ArgumentParser(); p.add_argument('--cvm', default=os.path.join(AQUI, 'cvm')); p.add_argument('--de-novo', action='store_true'); p.add_argument('--saida', default=os.path.join(AQUI, 'dados', 'trimestres.json')); a = p.parse_args()
    D = json.load(open(os.path.join(AQUI, 'dados', 'balancos.json'), encoding='utf-8')); hoje = dt.date.today(); anos = range(2011, hoje.year + 1); f = lambda y: os.path.join(a.cvm, f'itr_cia_aberta_{y}.zip'); os.makedirs(a.cvm, exist_ok=True)
    with ThreadPoolExecutor(4) as e:
        list(e.map(lambda y: baixa(f'{BASE}/DOC/ITR/DADOS/itr_cia_aberta_{y}.zip', f(y)), [y for y in anos if not os.path.exists(f(y)) or (a.de_novo and y >= hoje.year - 1)]))
    with ProcessPoolExecutor(4) as e:
        conta, d = monta(list(e.map(le_ano, map(f, anos))), D)
    d = {'coletado': max(dt.date.fromtimestamp(os.path.getmtime(f(y))) for y in anos).isoformat(), **d}
    with open(a.saida, 'w', encoding='utf-8') as g:
        json.dump(d, g, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps(conta), os.path.getsize(a.saida) // 1024, 'KB, coletado em', d['coletado'])


if __name__ == '__main__':
    main()
