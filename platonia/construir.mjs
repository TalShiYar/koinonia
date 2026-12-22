// Monta platonia/index.html: uma página só, sem dependências, que abre do arquivo, do GitHub Pages ou como artefato.
// Uso: node platonia/construir.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url)), ler = f => readFileSync(join(aqui, f), 'utf8');
const semModulo = src => src.split('\n').filter(l => !/^import\s/.test(l) && !/^export\s*\{/.test(l)).map(l => l.replace(/^export\s+(default\s+)?/, '')).join('\n');
const seguro = s => s.replace(/<\/script/gi, '<\\/script');
const NUCLEO = ['atemporal.js', 'nuncs.js', 'caca.js', 'atlas.js', 'viratempo.js', 'previsao.js', 'bancada.js'].map(f => `// ===== fonte/${f}\n` + semModulo(ler('fonte/' + f))).join('\n');
const KOINONIA = 'const K = (() => {\n' + semModulo(ler('../koinonia.js')) + '\nreturn { Node, createIdentity, wsTransport, channelTransport, MemoryHub };\n})();';
const PAGINA = ['pagina.js', 'saida.js'].map(f => `// ===== fonte/${f}\n` + ler('fonte/' + f)).join('\n');
let html = ler('fonte/molde.html');
for (const [k, v] of Object.entries({ KOINONIA, NUCLEO, TRABALHADOR: ler('fonte/trabalhador.js'), PAGINA })) { const m = `/*${k}*/`; if (html.split(m).length !== 2) throw new Error('marca ausente ou repetida: ' + m); html = html.replace(m, () => seguro(v)); }
writeFileSync(join(aqui, 'index.html'), html);
console.log('platonia/index.html', html.length, 'bytes');
