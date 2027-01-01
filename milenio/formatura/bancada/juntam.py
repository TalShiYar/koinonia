import json,statistics as st
R=[json.loads(l) for l in open('museu.txt')]
for id in ['bitcoin','zeta','mandelbrot','automatos','collatz','pulso','decifra','teto']:
    o=[id.ljust(11)]
    for m in ('museu','laurea'):
        L=[r for r in R if r['modo']==m]; f=[r['forma'].get(id,601) for r in L]; H=[r['fim'][id][1] for r in L if r['fim'][id][1]]
        o.append(f"{m}: formou {sum(x<601 for x in f)}/{len(f)} mediana {st.median(f):.0f}"+(f" campeã {100*st.mean(H):.1f}%" if H else ''))
    print(' | '.join(o),'| corte',round(100*R[0]['fim'][id][2],1))
for m in ('museu','laurea'): L=[r for r in R if r['modo']==m]; print(m,'falsas',sum(r['falsas'] for r in L),'de',sum(r['ctrl'] for r in L),'bytes max',max(r['bytes'] for r in L),'moldes',max(r['moldes'] for r in L))
