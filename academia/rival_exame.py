# O rival no mesmo exame: Operon (pyoperon 0.6.2). python rival_exame.py pasta_srsd nível/arquivo semente segundos_no_total → JSON
# Recebe TODAS as 8000 medições de treino (a turma usa no máximo 3400), colunas organizadas por potências de dez como as da turma, e o mesmo tempo num núcleo só.
# Seis tentativas (três configurações × y ou ln y). A resposta única é a de menor erro em 1000 medições separadas; entre as que empatam em até 1e-9, a mais curta.
# Também vão todas as fórmulas das listas finais ("frente"), para a regra generosa: acerta se QUALQUER uma estiver certa.
import sys, json, time, warnings, numpy as np
warnings.filterwarnings('ignore')
from pyoperon.sklearn import SymbolicRegressor
pasta, q, s, seg = sys.argv[1], sys.argv[2], int(sys.argv[3]), float(sys.argv[4]); nivel, arq = q.split('/'); T = np.loadtxt(f'{pasta}/{nivel}/train/{arq}'); X, y = T[:, :-1], T[:, -1]
p10 = lambda v: (lambda m: 0 if abs(m) < 2 else round(m))(np.log10(np.median(np.abs(v[v != 0])))) if np.any(v != 0) else 0
ex = [int(p10(X[:, j])) for j in range(X.shape[1])]; ey = int(p10(y)); ey += max(0, int(np.ceil(np.log10(np.abs(y).max() / 10.0 ** ey) - 30)));  # ele só aceita números até 1e38 (acrescentado depois do lacre, a favor do rival)
Xs = X / 10.0 ** np.array(ex, float); ys = y / 10.0 ** ey; rng = np.random.default_rng(s); P = rng.permutation(len(y)); V, A = P[:1000], P[1000:]
S = {'a': 'add,sub,mul,div,constant,variable,square,sqrt,exp,log,sin,cos', 'c': 'add,sub,mul,div,constant,variable,pow,exp,log,sin,cos'}
CFG = [('a', 10, dict(objectives=['r2', 'length'], max_length=30)), ('a', 50, dict(objectives=['mse', 'length'], max_length=40, population_size=5000, pool_size=5000)), ('c', 50, dict(objectives=['mse', 'length'], max_length=40, population_size=5000, pool_size=5000))]
out, t0 = [], time.time(); pode = np.all(ys > 0)
for sim, it, kw in CFG:
    for ln in ((0, 1) if pode else (0,)):
        m = SymbolicRegressor(allowed_symbols=S[sim], max_time=max(1, int(seg / (6 if pode else 3))), n_threads=1, random_state=s, optimizer_iterations=it, max_evaluations=10**9, generations=10**6, **kw)
        try: m.fit(Xs[A], np.log(ys[A]) if ln else ys[A])
        except ValueError: continue  # números grandes demais para ele: pula só esta tentativa (acrescentado depois do lacre, a favor do rival)
        for f in m.pareto_front_:
            with np.errstate(all='ignore'):
                v = np.asarray(m.evaluate_model(f['tree'], Xs[V]), float); v = np.exp(v) if ln else v; e = np.abs(v / ys[V] - 1); e = np.where(np.isfinite(e), e, 99)
            out.append((float(np.median(e)), int(f['tree'].Length), ln, m.get_model_string(f['tree'], 17, [f'z{j}' for j in range(X.shape[1])])))
import re
def py(t): w = t[3].replace('^', '**'); w = re.sub(r'z(\d+)', lambda g: f'(x{g[1]}/1e{ex[int(g[1])]})', w); return f'(exp({w}))*1e{ey}' if t[2] else f'({w})*1e{ey}'
m0 = min(o[0] for o in out); b = min((o for o in out if o[0] <= max(1e-9, m0 * 1.0000001)), key=lambda o: o[1]); print(json.dumps(dict(q=q, semente=s, quem='operon', seg=round(time.time() - t0, 1), texto=py(b), erro=b[0], frente=[py(o) for o in sorted(out)[:60]])))
