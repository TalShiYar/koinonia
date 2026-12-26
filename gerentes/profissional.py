# Rival profissional: árvores com reforço, quantil do lucro, retreinadas a cada 84 dias só com o passado. Uso: python3 profissional.py dados.bin inicio fim custo sobra saida libs
import sys; a=sys.argv; sys.path.insert(0,a[7])
import numpy as np, json; from sklearn.ensemble import HistGradientBoostingRegressor as H
c,s=float(a[4]),float(a[5]); cr=(1-c)/(1-s); X=np.fromfile(a[1]).reshape(-1,25); t=X[:,0]; d=X[:,5]; b=X[:,6]; Z=np.column_stack([X[:,2:5],np.log(X[:,7:13]/b[:,None]+1e-6),np.log(b),X[:,14:]]); y=np.log(np.maximum(d,.3*b*0+1e-3)/b).clip(-2,2); q=np.zeros(len(d)); ini,fim=int(a[2]),int(a[3])
for k in range(ini,fim,84):
    tr=t<k; te=(t>=k)&(t<min(fim,k+84))
    if te.any(): q[te]=b[te]*np.exp(H(loss='quantile',quantile=cr,max_iter=250,learning_rate=.05,max_leaf_nodes=31,min_samples_leaf=60,l2_regularization=1,categorical_features=[0,2],random_state=0).fit(Z[tr],y[tr],sample_weight=np.sqrt(b[tr])).predict(Z[te]))
m=(t>=ini)&(t<fim); lucro=np.minimum(q,d)-c*q+s*np.maximum(0,q-d); nb=(fim-ini)//28; bl=((t-ini)//28).astype(int); r=[float(lucro[m&(bl==i)].sum()) for i in range(nb)]; p=[float((d*(1-c))[m&(bl==i)].sum()) for i in range(nb)]
print('PROFISSIONAL % do perfeito', round(100*sum(r)/sum(p),1)); json.dump({'bloco':r,'perfeito':p},open(a[6],'w'))
