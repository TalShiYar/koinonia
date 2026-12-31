import fs from 'node:fs';
const { BaseMM, GramaticaMM } = await import(process.env.PROVAS + '/metamath.js');
const b = new BaseMM(); b.ler(fs.readFileSync('dados/set.mm', 'utf8'));
const lim = b.rot.get('df-zeta') + 1;
const consts = b.nome.filter((x, k) => b.tipoSimb[k] === 'c');
const globais = b.st.filter(s => s.tipo === 'f' && s.fim === Infinity);
const tipos = new Set(globais.map(f => f.expr[0]));
let pulados = 0; const ax = [];
for (const s of b.st.slice(0, lim)) {
  if (s.tipo !== 'a' || !tipos.has(s.expr[0])) continue;
  // as poucas regras declaradas com variáveis locais (wcel, wceq…) entram com as variáveis globais de mesmo nome
  if ([...s.hyps].some(h => b.st[h].fim !== Infinity)) { pulados++; if (![...s.hyps].every(h => globais.some(f => f.expr[1] === b.st[h].expr[1] && f.expr[0] === b.st[h].expr[0]))) continue; }
  ax.push(s.rot + ' $a ' + b.texto(s.n) + ' $.');
}
// os enunciados da prateleira: a definição da zeta e o que a set.mm deixou comentado, sem prova
const L = ['$( cume.mm: the grammar of set.mm up to df-zeta (github.com/metamath/set.mm, branch develop, commit 62ea0aa21811), the definition of zeta, and statements set.mm has no proof of. Public domain (CC0). $)',
  '$c ' + consts.join(' ') + ' $.', '$v ' + globais.map(f => b.nome[f.expr[1]]).join(' ') + ' $.',
  ...globais.map(f => f.rot + ' $f ' + b.texto(f.n) + ' $.'), ...ax,
  'df-zeta $a ' + b.texto('df-zeta') + ' $.'];
fs.writeFileSync('cume.mm', L.join('\n') + '\n');
console.log('constantes', consts.length, 'variáveis', globais.length, 'regras', ax.length, 'puladas', pulados, 'bytes', fs.statSync('cume.mm').size);
