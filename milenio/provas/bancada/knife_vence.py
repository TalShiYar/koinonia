import json, re, subprocess, sys
src = open('dados/set.mm').read(); V = json.load(open(sys.argv[1]))
for v in V:
    m = re.search(r'(?m)^(\s+)' + re.escape(v['rot']) + r' \$p ', src)
    ini = m.start(); eq = src.index('$=', ini); fim = src.index('$.', eq)
    src = src[:eq] + '$= ' + ' '.join(v['prova']) + ' ' + src[fim:]
open('mut/vence.mm', 'w').write(src)
out = subprocess.run(['./knife/bin/metamath-knife', '--verify', 'mut/vence.mm'], capture_output=True, text=True)
print(len(V), 'provas trocadas;', re.sub(r'\x1b\[[0-9;]*m', '', (out.stdout + out.stderr)).strip().splitlines()[-1])
