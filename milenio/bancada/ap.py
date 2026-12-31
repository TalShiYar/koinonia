import numpy as np, pyarrow.parquet as pq, sys, json, os
# Contagem INDEPENDENTE (Python/numpy) dos a_p, para conferir o milenio.js. Uso: CREMONA=curves.parquet python3 ap.py Nmin Nmax quantas semente saida.json pmax
P=[p for p in range(2,5001) if all(p%q for q in range(2,int(p**.5)+1))]
def ap_all(a, primes):
    a1,a2,a3,a4,a6=a; out=[]
    for p in primes:
        x=np.arange(p,dtype=np.int64)
        if p==2 or p==3:
            # brute force count y too
            cnt=0
            for xx in range(p):
                for y in range(p):
                    if (y*y+a1*xx*y+a3*y - (xx**3+a2*xx*xx+a4*xx+a6))%p==0: cnt+=1
            out.append(p-cnt); continue
        f=(x*x%p*x + (a2%p)*x%p*x + (a4%p)*x + a6%p)%p
        b=((a1%p)*x + a3%p)%p
        D=(b*b + 4*f)%p
        # legendre via table
        sq=np.zeros(p,dtype=np.int8); sq[(x*x)%p]=1
        leg=np.where(D==0,0,np.where(sq[D]==1,1,-1))
        cnt=p+leg.sum()   # sum over x of (1+leg)
        out.append(int(p-cnt))
    return out
if __name__=='__main__':
    t=pq.read_table(os.environ.get('CREMONA', 'curves.parquet')).to_pandas()
    nmin,nmax,lim,seed=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])
    s=t[(t.conductor>=nmin)&(t.conductor<nmax)&(t.curve_number==1)]
    s=s.sample(n=min(lim,len(s)),random_state=seed)
    B=[p for p in P if p<=int(sys.argv[6])]
    res=[]
    for _,r in s.iterrows():
        a=[int(r.a1),int(r.a2),int(r.a3),int(r.a4),int(r.a6)]
        res.append({'N':int(r.conductor),'c':r.iso_class,'a':[str(r.a1),str(r.a2),str(r.a3),str(r.a4),str(r.a6)],'r':int(r['rank']),'t':int(r.torsion_order),'ap':ap_all(a,B)})
    json.dump({'primes':B,'curvas':res},open(sys.argv[5],'w'))
    print(len(res))
