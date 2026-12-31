# Confere o espelho do Hugging Face com conta própria: o sinal da equação funcional (w) tem de ser (-1)^posto.
import numpy as np, pyarrow.parquet as pq, sys, os
from ap import ap_all
t=pq.read_table(os.environ.get('CREMONA', 'curves.parquet')).to_pandas()
s=t[(t.conductor>=int(sys.argv[1]))&(t.conductor<int(sys.argv[2]))&(t.curve_number==1)].sample(n=int(sys.argv[3]),random_state=7)
def an_list(ap, primes, N, M):
    a=np.zeros(M+1); a[1]=1
    apd=dict(zip(primes,ap))
    # crivo multiplicativo
    spf=np.zeros(M+1,dtype=int)
    for i in range(2,M+1):
        if spf[i]==0:
            for j in range(i,M+1,i):
                if spf[j]==0: spf[j]=i
    for n in range(2,M+1):
        p=spf[n]; m=n; k=0
        while m%p==0: m//=p; k+=1
        pk=n//m
        if m>1: a[n]=a[pk]*a[m]; continue
        # n = p^k
        if k==1: a[n]=apd[p]
        elif N%p==0: a[n]=a[n//p]*apd[p]
        else: a[n]=apd[p]*a[n//p]-p*a[n//(p*p)]
    return a
ok=0; ruins=[]
for _,r in s.iterrows():
    N=int(r.conductor); M=int(12*np.sqrt(N))+10
    primes=[p for p in range(2,M+1) if all(p%q for q in range(2,int(p**.5)+1))]
    ap=ap_all([int(r.a1),int(r.a2),int(r.a3),int(r.a4),int(r.a6)],primes)
    a=an_list(ap,primes,N,M); n=np.arange(1,M+1); an=a[1:]
    A=lambda tt: (an/n*np.exp(-2*np.pi*n*tt/np.sqrt(N))).sum()
    t1,t2=1.3,1.0/1.1
    w=(A(t1)-A(t2))/(A(1/t2)-A(1/t1))
    esp=(-1)**int(r['rank'])
    if abs(w-esp)<0.05: ok+=1
    else: ruins.append((N,r.iso_class,int(r['rank']),round(w,3)))
print('conferidas',len(s),'w = (-1)^posto em',ok, 'falhas',ruins[:10])
# 2ª conferência: com w = +1, L(E,1) = 2·A(1): posto 0 tem L(1) longe de zero; posto 2 tem L(1) ≈ 0.
s2=t[(t.conductor>=int(sys.argv[1]))&(t.conductor<int(sys.argv[2]))&(t.curve_number==1)&(t['rank']%2==0)]
s2=pd_concat=None
import pandas as pd
u=t[(t.conductor>=int(sys.argv[1]))&(t.conductor<int(sys.argv[2]))&(t.curve_number==1)]
amostra=pd.concat([u[u['rank']==0].sample(n=100,random_state=3),u[u['rank']==2].sample(n=100,random_state=3)])
res={0:[],2:[]}
for _,r in amostra.iterrows():
    N=int(r.conductor); M=int(12*np.sqrt(N))+10
    primes=[p for p in range(2,M+1) if all(p%q for q in range(2,int(p**.5)+1))]
    ap=ap_all([int(r.a1),int(r.a2),int(r.a3),int(r.a4),int(r.a6)],primes)
    a=an_list(ap,primes,N,M); n=np.arange(1,M+1); an=a[1:]
    res[int(r['rank'])].append(2*(an/n*np.exp(-2*np.pi*n/np.sqrt(N))).sum())
for k in (0,2): v=np.abs(res[k]); print('posto',k,'|L(1)| mínimo %.4f mediana %.4f máximo %.4f'%(v.min(),np.median(v),v.max()))
