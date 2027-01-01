import sys,json,collections,statistics as st,math
R=[json.loads(l) for l in open(sys.argv[1]) if l.startswith('{')]; G=collections.defaultdict(list)
for r in R: G[r['alvo']].append(r)
Z=0;V=0
for a,L in G.items():
    c=[x for r in L for x in r['com']]; s=[x for r in L for x in r['sem']]; d=[st.mean(r['com'])-st.mean(r['sem']) for r in L]; m=st.mean(d); se=st.stdev(d)/math.sqrt(len(d)) if len(d)>1 else 9
    cap=max(c+s); print(f"{a:11} com {st.mean(c):5.1f} (formou {sum(x<cap for x in c)}/{len(c)}) | sem {st.mean(s):5.1f} ({sum(x<cap for x in s)}/{len(s)}) | dif {m:+.1f} ± {se:.1f} z {m/se if se else 0:+.1f} | {collections.Counter(x for r in L for x in r['regra']).most_common(3)}")

if len(sys.argv)>2:
    for a,L in G.items():
        F=collections.defaultdict(lambda:[0,0,0])
        for r in L:
            for k,v in r['fun'].items():
                for i in range(3): F[k][i]+=v[i]
        for k in sorted(F): print('  ',a,k.ljust(34),'propostas',F[k][0],'formou',F[k][1],f'{100*F[k][1]/F[k][0]:.1f}%','passou',F[k][2])
