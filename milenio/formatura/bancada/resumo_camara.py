import json,sys,glob,collections
F=collections.defaultdict(list); V=collections.defaultdict(list); ms=te=fa=0; N=0
for d in sys.argv[1:]:
    o=json.load(open(d)); ms+=o['ms']; te+=o['testes']; fa+=o['falsas']
    for i,x in o['salas'].items(): F[i].append(x['formou']); V[i]+=x['v']; N+=len(x['v'])
for i in F: print(f"{i:10s} formou {sum(1 for f in F[i] if f)}/{len(F[i])} na viagem {F[i]} | teses {sum('calada' not in v and v!='repetida' for v in V[i])}/{len(V[i])} |", ' ; '.join(v[:70] for v in V[i][:3]))
print('viagens',N,'ms/viagem',round(ms/N),'testes/viagem',round(te/N),'falsas',fa)
