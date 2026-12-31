# gera logica.mm: a set.mm do início até antes do ax-ext, sem comentários (fica só a marca "(New usage is discouraged.)")
# uso (numa pasta de trabalho com dados/set.mm): python3 recorte.py
import re
src = open('dados/set.mm').read()
fim = re.search(r'(?m)^\s+ax-ext \$a ', src).start()
prof = 0; ult0 = 0; dentro = False
for m in re.finditer(r'\S+', src):
    if m.start() >= fim: break
    t = m.group(0)
    if dentro:
        if t == '$)': dentro = False
        continue
    if t == '$(': dentro = True; continue
    if t == '${': prof += 1
    elif t == '$}': prof -= 1
    if (t == '$.' or t == '$}') and prof == 0: ult0 = m.end()
corte = src[:ult0]
saida = re.sub(r'\$\((?:(?!\$\)).)*\$\)', lambda m: ' $( (New usage is discouraged.) $) ' if '(New usage is discouraged.)' in m.group(0) else ' ', corte, flags=re.S)
saida = re.sub(r'[ \t]+', ' ', saida); saida = re.sub(r'\n\s*\n+', '\n', saida)
cab = "$( logica.mm: excerpt of set.mm (github.com/metamath/set.mm, branch develop, commit 62ea0aa21811, 2026-12-31), from the start up to just before ax-ext. Comments were removed except the marker (New usage is discouraged.). set.mm is public domain (CC0). $)"
open('logica.mm', 'w').write(cab + saida + '\n')
