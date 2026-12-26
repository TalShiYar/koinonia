#!/usr/bin/env python3
"""Preços de cartas Pokémon (TCGplayer, Estados Unidos, em dólar), uma foto por mês, da cópia pública https://tcgcsv.com.

  pip install py7zr
  python3 coletor.py PASTA      baixa só o que falta (uns 160 MB na primeira vez) e deixa PASTA/p/<data>.json e PASTA/cat/

O site pede: nunca baixar o mesmo arquivo duas vezes, pausa entre pedidos e um User-Agent próprio. Os preços não vão para o repositório.
"""
import datetime as dt, glob, json, os, shutil, sys, time, urllib.request
from concurrent.futures import ProcessPoolExecutor
UA = {'User-Agent': 'KoinoniaEstudo/1.0.0'}


def pega(u, p):
    if not (os.path.exists(p) and os.path.getsize(p)):
        with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as r:
            b = r.read()
        with open(p, 'wb') as f:
            f.write(b)
        time.sleep(.25)


def abre(a):
    import py7zr
    raiz, d = os.path.dirname(os.path.dirname(a)), os.path.basename(a)[:-3]; sai, fim = f'{raiz}/x/{d}', f'{raiz}/p/{d}.json'
    if os.path.exists(fim):
        return
    os.makedirs(sai, exist_ok=True); L = []
    with py7zr.SevenZipFile(a) as z:
        nomes = [n for n in z.getnames() if '/3/' in n and n.endswith('prices') and '..' not in n and not n.startswith('/')]; z.extract(path=sai, targets=nomes)
    for n in nomes:
        with open(os.path.join(sai, n)) as f:
            L += [[int(n.split('/')[-2]), r['productId'], r['subTypeName'], r['marketPrice'], r['lowPrice']] for r in json.load(f)['results'] if r['marketPrice']]
    with open(fim, 'w') as f:
        json.dump(L, f)
    shutil.rmtree(sai)


if __name__ == '__main__':
    P = sys.argv[1]; [os.makedirs(f'{P}/{d}', exist_ok=True) for d in ('arq', 'cat', 'p')]; h = dt.date.today(); m = dt.date(2024, 3, 1)
    while m < h:
        pega(f'https://tcgcsv.com/archive/tcgplayer/prices-{m}.ppmd.7z', f'{P}/arq/{m}.7z'); m = (m + dt.timedelta(days=32)).replace(day=1)
    pega('https://tcgcsv.com/tcgplayer/3/groups', f'{P}/cat/groups.json')
    with open(f'{P}/cat/groups.json') as f:
        G = json.load(f)['results']
    for g in G:
        pega(f"https://tcgcsv.com/tcgplayer/3/{g['groupId']}/products", f"{P}/cat/{g['groupId']}.json")
    with ProcessPoolExecutor() as e:
        list(e.map(abre, sorted(glob.glob(f'{P}/arq/*.7z'))))
    print(len(os.listdir(f'{P}/p')), 'fotos de preço,', len(G), 'coleções')
