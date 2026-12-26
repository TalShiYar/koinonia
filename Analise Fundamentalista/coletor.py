#!/usr/bin/env python3
"""COLETOR: baixa os balanços anuais da CVM, limpa e grava dados/balancos.json e dados/codigos.json (códigos de bolsa). Só usa o que já vem no Python.

  python3 coletor.py                 baixa o que faltar para ./cvm e grava o arquivo
  python3 coletor.py --cvm PASTA     usa a pasta PASTA para os arquivos baixados
  python3 coletor.py --de-novo       baixa outra vez os dois últimos anos e o cadastro (é assim que os balanços novos entram)
"""
import argparse, csv, datetime as dt, io, json, os, re, sys, urllib.request, zipfile
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

BASE = 'https://dados.cvm.gov.br/dados/CIA_ABERTA'
AQUI = os.path.dirname(os.path.abspath(__file__))
# conta da CVM -> nome curto. A ordem de CONTAS é a ordem das colunas no arquivo.
MAPA = {
    'BPA': {'1': 'ativo', '1.01': 'ativo_circ', '1.01.01': 'caixa', '1.01.03': 'a_receber', '1.01.04': 'estoque', '1.02.04': 'intangivel'},
    'BPP': {'2.01': 'passivo_circ', '2.03': 'patrimonio'},
    'DRE': {'3.01': 'receita', '3.03': 'lucro_bruto', '3.05': 'lucro_oper', '3.06.02': 'desp_fin', '3.07': 'lucro_antes_ir', '3.11': 'lucro'},
    'DFC_MI': {'6.01': 'caixa_oper'}, 'DFC_MD': {'6.01': 'caixa_oper'},
    'DVA': {'7.04.01': 'depreciacao', '7.08.04.01': 'jcp', '7.08.04.02': 'dividendos'},
}
CONTAS = ['ativo', 'ativo_circ', 'caixa', 'a_receber', 'estoque', 'intangivel', 'passivo_circ', 'patrimonio', 'receita', 'lucro_bruto',
          'lucro_oper', 'desp_fin', 'lucro_antes_ir', 'lucro', 'caixa_oper', 'depreciacao', 'proventos', 'investiu']
FORA = re.compile('Banco|Segur|Previd|Securit|Bolsa|Arrendamento|Intermedia|Factoring|Crédito')  # outro plano de contas
INVESTIU = re.compile('imobilizado|intang', re.I)


def baixa(url, destino):
    parcial = destino + '.parcial'
    with urllib.request.urlopen(url, timeout=120) as r, open(parcial, 'wb') as f:
        while bloco := r.read(1 << 20):
            f.write(bloco)
    os.replace(parcial, destino)


def tabela(arquivo):
    linhas = csv.reader(io.TextIOWrapper(arquivo, encoding='latin1', newline=''), delimiter=';', quoting=csv.QUOTE_NONE)
    cab = {n: i for i, n in enumerate(next(linhas))}
    return cab, linhas


def le_ano(caminho):
    """{(cnpj, fim, 'con'|'ind'): {'nome', 'entrega', contas...}} de um ano; linha repetida conta uma vez só (vale a última)."""
    z = zipfile.ZipFile(caminho); nomes = set(z.namelist()); ano = re.search(r'(\d{4})\.zip$', caminho).group(1)
    cab, linhas = tabela(z.open(f'dfp_cia_aberta_{ano}.csv'))
    entrega = {(l[cab['CNPJ_CIA']], l[cab['DT_REFER']], l[cab['VERSAO']]): l[cab['DT_RECEB']] for l in linhas}
    saida, investiu, repetidas = {}, {}, set()
    for quadro, mapa in MAPA.items():
        for tipo in ('con', 'ind'):
            nome = f'dfp_cia_aberta_{quadro}_{tipo}_{ano}.csv'
            if nome not in nomes:
                continue
            cab, linhas = tabela(z.open(nome)); c = [cab[k] for k in ('CNPJ_CIA', 'DT_REFER', 'VERSAO', 'DENOM_CIA', 'ORDEM_EXERC', 'ESCALA_MOEDA', 'CD_CONTA', 'DS_CONTA', 'VL_CONTA')]
            for l in linhas:
                cnpj, fim, versao, empresa, ordem, escala, conta, descr, valor = (l[i] for i in c)
                if ordem != 'ÚLTIMO':
                    continue
                campo = mapa.get(conta); eh_inv = quadro == 'DFC_MI' and conta.startswith('6.02.') and INVESTIU.search(descr)
                if campo is None and not eh_inv:
                    continue
                chave = (cnpj, fim, tipo); v = float(valor) / (1 if escala == 'MIL' else 1000)  # tudo em milhares de reais
                b = saida.setdefault(chave, {'nome': empresa, 'entrega': entrega.get((cnpj, fim, versao), '')})
                if campo:
                    if campo in b:
                        repetidas.add(chave)
                    b[campo] = v
                if eh_inv:
                    investiu.setdefault(chave, {})[conta] = abs(min(v, 0.0))
    for chave, partes in investiu.items():
        saida[chave]['investiu'] = sum(partes.values())
    for b in saida.values():
        p = [b.pop(k) for k in ('jcp', 'dividendos') if k in b]
        if p:
            b['proventos'] = sum(p)
    return saida, len(repetidas)


def codigos(caminho, cnpjs):
    """{cnpj: ['PETR3', 'PETR4']} das ações e units negociadas em bolsa, do formulário cadastral (FCA) do ano."""
    ano = re.search(r'(\d{4})\.zip$', caminho).group(1); cab, linhas = tabela(zipfile.ZipFile(caminho).open(f'fca_cia_aberta_valor_mobiliario_{ano}.csv')); r = {}
    for l in linhas:
        c = lambda k: l[cab[k]].strip()
        if c('CNPJ_Companhia') in cnpjs and c('Mercado') == 'Bolsa' and not c('Data_Fim_Negociacao') and re.match('Ações|Units', c('Valor_Mobiliario')) and re.fullmatch(r'[A-Z][A-Z0-9]{3}\d{1,2}', c('Codigo_Negociacao')):
            r.setdefault(c('CNPJ_Companhia'), set()).add(c('Codigo_Negociacao'))
    return {k: sorted(v) for k, v in sorted(r.items())}


def enxuga(v):
    if v is None:
        return None
    v = round(v, 3)
    return int(v) if v == int(v) else v


def monta(anos, cadastro):
    cab, linhas = tabela(open(cadastro, 'rb')); setor = {}
    for l in sorted(linhas, key=lambda l: l[cab['SIT']]):  # 'ATIVO' vem antes de 'CANCELADA'
        setor.setdefault(l[cab['CNPJ_CIA']], (l[cab['SETOR_ATIV']], l[cab['SIT']]))
    tudo, repetidas = {}, 0
    for dados, r in anos:
        tudo.update(dados); repetidas += r
    conta = dict(lidos=0, setor_fora=0, sem_ativo=0, pequena_ou_sem_receita=0, atrasada=0, ficaram=0, com_linha_repetida=repetidas); bons = []
    for cnpj, fim in sorted({k[:2] for k in tudo}):
        b = next((x for t in ('con', 'ind') if (x := tudo.get((cnpj, fim, t))) and x.get('ativo', 0) > 0), None); conta['lidos'] += 1
        if b is None:
            conta['sem_ativo'] += 1; continue
        if FORA.search(setor.get(cnpj, ('', ''))[0]):
            conta['setor_fora'] += 1; continue
        if b['ativo'] < 20000 or not b.get('receita', 0) > 0 or 'lucro' not in b:
            conta['pequena_ou_sem_receita'] += 1; continue
        dias = (dt.date.fromisoformat(b['entrega']) - dt.date.fromisoformat(fim)).days if b['entrega'] else 9999
        if not 1 <= dias <= 200:
            conta['atrasada'] += 1; continue
        conta['ficaram'] += 1; bons.append((cnpj, fim, b))
    empresas, pos = [], {}
    for cnpj, fim, b in bons:  # em ordem de data: fica o nome mais recente
        if cnpj not in pos:
            pos[cnpj] = len(empresas); s = setor.get(cnpj, ('', '?')); empresas.append([cnpj, '', s[0], s[1]])
        empresas[pos[cnpj]][1] = ' '.join(b['nome'].split())
    epoca = dt.date(1970, 1, 1); dia = lambda s: (dt.date.fromisoformat(s) - epoca).days
    return conta, {
        'fonte': 'CVM, Dados Abertos: demonstrações financeiras padronizadas (DFP) e cadastro de companhias abertas',
        'unidade': 'milhares de reais; datas em dias desde 1970-01-01', 'contas': CONTAS, 'empresas': empresas,
        'empresa': [pos[c] for c, _, _ in bons], 'fim': [dia(f) for _, f, _ in bons], 'entrega': [dia(b['entrega']) for _, _, b in bons],
        'valores': [[enxuga(b.get(k)) for _, _, b in bons] for k in CONTAS],
    }


def main():
    p = argparse.ArgumentParser(); p.add_argument('--cvm', default=os.path.join(AQUI, 'cvm')); p.add_argument('--de-novo', action='store_true')
    p.add_argument('--saida', default=os.path.join(AQUI, 'dados', 'balancos.json')); a = p.parse_args(); os.makedirs(a.cvm, exist_ok=True)
    hoje = dt.date.today(); anos = range(2010, hoje.year + 1); falta = []
    for ano in anos:
        d = os.path.join(a.cvm, f'dfp_cia_aberta_{ano}.zip')
        if not os.path.exists(d) or (a.de_novo and ano >= hoje.year - 1):
            falta.append((f'{BASE}/DOC/DFP/DADOS/dfp_cia_aberta_{ano}.zip', d))
    cad = os.path.join(a.cvm, 'cad_cia_aberta.csv')
    if not os.path.exists(cad) or a.de_novo:
        falta.append((f'{BASE}/CAD/DADOS/cad_cia_aberta.csv', cad))
    fca = os.path.join(a.cvm, f'fca_cia_aberta_{hoje.year}.zip')
    if not os.path.exists(fca) or a.de_novo:
        falta.append((f'{BASE}/DOC/FCA/DADOS/fca_cia_aberta_{hoje.year}.zip', fca))
    with ThreadPoolExecutor(4) as e:
        list(e.map(lambda x: baixa(*x), falta))
    lidos = max(dt.date.fromtimestamp(os.path.getmtime(os.path.join(a.cvm, f'dfp_cia_aberta_{y}.zip'))) for y in anos)
    with ProcessPoolExecutor(4) as e:
        conta, d = monta(list(e.map(le_ano, [os.path.join(a.cvm, f'dfp_cia_aberta_{y}.zip') for y in anos])), cad)
    d = {'coletado': lidos.isoformat(), **d}
    os.makedirs(os.path.dirname(a.saida), exist_ok=True)
    with open(a.saida, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
    cod = codigos(fca, {e[0] for e in d['empresas']})
    with open(os.path.join(os.path.dirname(a.saida), 'codigos.json'), 'w', encoding='utf-8') as f:
        json.dump(cod, f, separators=(',', ':'))
    print(len(cod), 'empresas com ação em bolsa')
    print(json.dumps(conta), len(d['empresas']), 'empresas,', os.path.getsize(a.saida) // 1024, 'KB, coletado em', d['coletado'])


if __name__ == '__main__':
    main()
