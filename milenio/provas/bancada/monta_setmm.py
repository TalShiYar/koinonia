# monta a set.mm com as provas das criaturas (régua dos mantenedores) e o selo "(Proof shortened by NOME, 31-Dec-2026.)"
# uso (numa pasta com dados/set.mm do commit 62ea0aa21811 e pacote/): python3 monta_setmm.py "NOME" [lista,de,rotulos]
# depois: o metamath.exe comprime e confere (veja refaz_setmm.sh)
import json, re, sys
nome = sys.argv[1]
src = open('dados/set.mm').read()
import os
V = [{"rot": v['rotulo'], "prova": v['prova_normal'].split()} for v in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'setmm', 'provas_das_criaturas.json')))]
if len(sys.argv) > 2: V = [v for v in V if v['rot'] in sys.argv[2].split(',')]
info = []
for v in V:
    m = re.search(r'(?m)^(\s+)' + re.escape(v['rot']) + r' \$p ', src)
    ini = m.start(); eq = src.index('$=', ini); fim = src.index('$.', eq)
    src = src[:eq] + '$= ' + ' '.join(v['prova']) + ' ' + src[fim:]
    c1 = src.rfind('$)', 0, ini); c0 = src.rfind('$(', 0, c1); com = re.sub(r'\s+', ' ', src[c0:c1])
    tags = re.findall(r'\((?:Proof shortened|Revised) by [^)]*\)', com)
    info.append({"rot": v['rot'], "tagsAntes": tags, "modDesenc": 'Proof modification is discouraged' in com})
    src = src[:c1].rstrip() + '  (Proof shortened by ' + nome + ', 31-Dec-2026.) ' + src[c1:]
open('pacote/set.mm', 'w').write(src)
json.dump(info, open('pacote/info.json', 'w'), indent=1)
print(len(V), 'trocadas;', sum(i['modDesenc'] for i in info), 'com "Proof modification is discouraged"')
