# O rival: Operon (pyoperon 0.6.2), programa humano que procura fórmulas em dados.
# python rival.py ciencias.json semente segundos_por_tentativa ids
# Seis tentativas por prova: três configurações × (y ou ln y). Recebe todas as medições de treino.
#   frente = acertou em QUALQUER fórmula da lista final de qualquer tentativa (regra generosa)
#   achou  = acertou na fórmula única escolhida pela mesma balança da Academia (erro robusto + 1,2 por peça)
import sys, json, warnings, numpy as np
warnings.filterwarnings('ignore')
from pyoperon.sklearn import SymbolicRegressor
D = {c['id']: c for c in json.load(open(sys.argv[1]))}; s = int(sys.argv[2]); T = int(sys.argv[3]); out = {'semente': s, 'braco': 'operon', 'r': {}}
S = {'a': 'add,sub,mul,div,constant,variable,square,exp,log,sqrt', 'c': 'add,sub,mul,div,constant,variable,pow,exp,log'}
CFG = [('a', 10, dict(objectives=['r2', 'length'], max_length=22)), ('a', 50, dict(objectives=['mse', 'length'], max_length=30, population_size=5000, pool_size=5000)), ('c', 50, dict(objectives=['mse', 'length'], max_length=30, population_size=5000, pool_size=5000))]
for cid in sys.argv[4].split(','):
    C = D[cid]; X = np.array([r['x'] for r in C['treino']], float); y = np.array([r['y'] for r in C['treino']]); rel = np.array([(r['s'] ** 2 + C['piso'] ** 2) ** .5 for r in C['treino']])
    Xc = np.array([r['x'] for r in C['cega']], float); yc = np.array([r['y'] for r in C['cega']]); G = np.array(C['grade'], float); v = np.log(np.array(C['v'])); todos = []
    for sim, it, kw in CFG:
        for ln in (0, 1):
            m = SymbolicRegressor(allowed_symbols=S[sim], max_time=T, n_threads=1, random_state=s, optimizer_iterations=it, max_evaluations=10**9, generations=10**6, uncertainty=[float(np.median(rel if ln else rel * y))], **kw)
            m.fit(X, np.log(y) if ln else y)
            for q in m.pareto_front_:
                f = lambda Z: (lambda p: p if ln else np.log(p))(np.asarray(m.evaluate_model(q['tree'], Z), float))
                with np.errstate(all='ignore'):
                    r = (np.log(y) - f(X)) / rel; nota = .5 * np.sum(np.log1p(r * r)) + 1.2 * q['tree'].Length; d = f(G) - v; d = np.where(np.isfinite(d), d, 99); e = np.abs(f(Xc) - np.log(yc)); e = np.where(np.isfinite(e), e, 9)
                todos.append((float(nota) if np.isfinite(nota) else 1e18, float(np.max(np.abs(d - np.median(d)))), float(np.median(e)), ('ln y = ' if ln else 'y = ') + m.get_model_string(q['tree'], 6)))
    b = min(todos); g = min(todos, key=lambda t: t[1])
    out['r'][cid] = dict(achou=b[1] < C['tol'], frente=g[1] < C['tol'], cega=float('%.3g' % b[2]), pior=float('%.3g' % b[1]), melhorDaFrente=float('%.3g' % g[1]), lei=b[3], leiFrente=g[3], medidas=len(y), seg=6 * T)
print(json.dumps(out))
