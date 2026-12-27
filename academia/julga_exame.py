# O juiz do exame. python -I julga_exame.py pasta_srsd pasta_gabarito respostas.jsonl [--operon] → uma linha por lei e o placar.
# O gabarito é texto baixado: nunca é executado; só passa por uma calculadora que aceita números, x0…x9, + - * / ** e funções conhecidas.
# "Descobriu" exige as duas coisas: (1) erro relativo ≤ 1e-6 em 95% das medições de TESTE do exame; (2) erro ≤ 1e-3 em 99% de 2000 pontos sorteados numa faixa 3 vezes mais larga
# para cada lado em cada variável (fora de onde a turma viu medições). Imitação cai na segunda.
# Para o rival (--operon) as duas réguas são mais frouxas (1e-4 e 1e-2), porque ele guarda números com menos casas, e vale também a regra generosa: acerta se QUALQUER fórmula da lista final passar.
import ast, json, sys, math, re, collections, numpy as np
F = dict(sin=np.sin, cos=np.cos, tan=np.tan, exp=np.exp, log=np.log, sqrt=np.sqrt, asin=np.arcsin, acos=np.arccos, atan=np.arctan, tanh=np.tanh, sinh=np.sinh, cosh=np.cosh, Abs=np.abs, abs=np.abs)
def conta(n, X):
    if isinstance(n, ast.Expression): return conta(n.body, X)
    if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)): return float(n.value)
    if isinstance(n, ast.Name):
        if n.id == 'pi': return math.pi
        if n.id == 'E': return math.e
        m = re.fullmatch(r'x(\d+)', n.id)
        if m: return X[int(m[1])]
    if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.USub, ast.UAdd)): v = conta(n.operand, X); return -v if isinstance(n.op, ast.USub) else v
    if isinstance(n, ast.BinOp):
        a, b = conta(n.left, X), conta(n.right, X); o = type(n.op).__name__
        if o == 'Add': return a + b
        if o == 'Sub': return a - b
        if o == 'Mult': return a * b
        if o == 'Div': return a / b
        if o == 'Pow': return np.power(a, b) if not (isinstance(a, float) and isinstance(b, float)) else a ** b
    if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id in F and len(n.args) == 1: return F[n.func.id](conta(n.args[0], X))
    raise ValueError('não sei ler: ' + ast.dump(n)[:80])
def lei_js(r, X):  # a resposta da Academia, na escrita dela
    L, e = r['L'], r['esc']; X = [np.asarray(x) / 10.0 ** p for x, p in zip(X, e['x'])]
    def mono(k): v = 1.0; [None for _ in ()]; return np.prod([np.power(x, p) for x, p in zip(X, k) if p] or [np.ones_like(X[0])], axis=0)
    def no(n):
        t = n[0]
        if t == 'm': return n[1] * mono(n[2])
        if t == 'f': a = no(n[2]); return {'exp': np.exp, 'ln': np.log, 'sen': np.sin, 'cos': np.cos, 'asen': np.arcsin, 'acos': np.arccos, 'atan': np.arctan}[n[1]](a)
        if t == '^': return np.power(no(n[1]), n[2])
        a, b = no(n[1]), no(n[2]); return a + b if t == '+' else a - b if t == '-' else a * b if t == '*' else a / b
    y = L['sg'] * math.exp(L['la']) * mono(L['k'])
    for g, p in zip(L['G'], L['e']):
        if p: y = y * np.power(no(g), p)
    return y * 10.0 ** e['y']
def pontos(T, larg, n, rng):
    C = []
    for x in T.T:
        a, b = x.min(), x.max()
        if a > 0: C.append(np.exp(rng.uniform(math.log(a / larg), math.log(b * larg), n)))
        elif b < 0: C.append(-np.exp(rng.uniform(math.log(-b / larg), math.log(-a * larg), n)))
        else: C.append(rng.uniform(a * larg if a < 0 else 0, b * larg, n))
    return C
def tab(f): return np.array([[float(v) for v in l.split()] for l in open(f) if l.strip()])
def julga(r, f, pasta, gab, t1=1e-6, t2=1e-3):
    nivel, arq = r['q'].split('/'); eq = ast.parse(gab[nivel][arq[:-4]]['sympy_eq_str'], mode='eval'); Te = tab(f'{pasta}/{nivel}/test/{arq}'); Tr = tab(f'{pasta}/{nivel}/train/{arq}'); o = dict(q=r['q'])
    with np.errstate(all='ignore'):
        X = list(Te[:, :-1].T); y = Te[:, -1]; g = np.broadcast_to(conta(eq, X), y.shape); o['gabarito_ok'] = float(np.nanpercentile(np.abs(g / y - 1), 95)); p = np.broadcast_to(f(X), y.shape); e = np.abs(p / y - 1); e = np.where(np.isfinite(e), e, 99); o['teste'] = float(np.percentile(e, 95)); o['r2'] = float(1 - np.sum(np.where(np.isfinite(p), y - p, y) ** 2) / np.sum((y - y.mean()) ** 2)); rng = np.random.default_rng(12345)
        for larg in (3.0, 1.5, 1.0):
            Z = pontos(Tr[:, :-1], larg, 2000, rng); g = np.broadcast_to(np.asarray(conta(eq, Z), float), (2000,)); ok = np.isfinite(g) & (np.abs(g) > 1e-280) & (np.abs(g) < 1e280)
            if ok.sum() >= 600: break
        p = np.broadcast_to(np.asarray(f(Z), float), (2000,)); e = np.abs(p[ok] / g[ok] - 1); e = np.where(np.isfinite(e), e, 99); o['larga'] = float(np.percentile(e, 99)); o['larg'] = larg
    o['descobriu'] = bool(o['teste'] <= t1 and o['larga'] <= t2); return o
if __name__ == '__main__':
    pasta, pg, resp = sys.argv[1:4]; gab = {n: json.load(open(f'{pg}/supp_{n}.json')) for n in ('easy', 'medium', 'hard')}; T = collections.defaultdict(lambda: collections.Counter()); out = []
    for l in open(resp):
        r = json.loads(l); n = r['q'].split('/')[0]
        try:
            if '--operon' in sys.argv:
                ps = []
                for t in [r['texto']] + r.get('frente', []): P = ast.parse(t, mode='eval'); ps.append(julga(r, lambda X, P=P: conta(P, X), pasta, gab, 1e-4, 1e-2))
                o = ps[0]; o['frente'] = any(p['descobriu'] for p in ps); o['texto_frente'] = next(([r['texto']] + r['frente'])[i] for i, p in enumerate(ps) if p['descobriu']) if o['frente'] else None
            else: o = julga(r, lambda X, r=r: lei_js(r, X), pasta, gab)
        except Exception as e: o = dict(q=r['q'], descobriu=False, erro=str(e)[:120])
        o['texto'] = r.get('texto'); o['quem'] = r.get('quem'); o['seg'] = r.get('seg'); out.append(o); T[n]['n'] += 1; T[n]['descobriu'] += o['descobriu']; T[n]['r2'] += o.get('r2', -9) > .999; T[n]['frente'] += o.get('frente', o['descobriu'])
        if '--so-placar' not in sys.argv: print('SIM' if o['descobriu'] else 'nao', o['q'], *(f"{k}={o[k]:.1e}" for k in ('gabarito_ok', 'teste', 'larga') if k in o), o.get('erro', ''), '|', (r.get('texto') or '')[:110])
    print({n: dict(c) for n, c in T.items()}, 'total', sum(c['descobriu'] for c in T.values()), 'de', sum(c['n'] for c in T.values()), 'generosa', sum(c['frente'] for c in T.values())); json.dump(out, open(resp + '.julgado.json', 'w'))
