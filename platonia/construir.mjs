// Monta platonia/index.html: uma página só, sem dependências, que abre do arquivo, do GitHub Pages ou como artefato.
// Uso: node platonia/construir.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url)), ler = f => readFileSync(join(aqui, f), 'utf8');
const semModulo = src => src.split('\n').filter(l => !/^import\s/.test(l) && !/^export\s*\{/.test(l)).map(l => l.replace(/^export\s+(default\s+)?/, '')).join('\n');
const seguro = s => s.replace(/<\/script/gi, '<\\/script');
const NUCLEO = ['atemporal.js', 'nuncs.js', 'caca.js', 'viratempo.js', 'previsao.js', 'duvida.js', 'bancada.js'].map(f => `// ===== fonte/${f}\n` + semModulo(ler('fonte/' + f))).join('\n');
const KOINONIA = 'const K = (() => {\n' + semModulo(ler('../koinonia.js')) + '\nreturn { Node, createIdentity, wsTransport, channelTransport, MemoryHub };\n})();';
const PAGINA = ['pagina.js', 'tela_duvida.js', 'saida.js'].map(f => `// ===== fonte/${f}\n` + ler('fonte/' + f)).join('\n');
let html = ler('fonte/molde.html');
for (const [k, v] of Object.entries({ KOINONIA, NUCLEO, TRABALHADOR: ler('fonte/trabalhador.js'), PAGINA })) { const m = `/*${k}*/`; if (html.split(m).length !== 2) throw new Error('marca ausente ou repetida: ' + m); html = html.replace(m, () => seguro(v)); }
writeFileSync(join(aqui, 'index.html'), html);
console.log('platonia/index.html', html.length, 'bytes');
// O módulo dos Pytronicos leva uma cópia da página, para abrir a Platônia com um toque dentro do hub, sem rede e sem sair da simulação.
const MARCA = /^(\s*)const PAGINA_PLATONIA = .*$/m, caminhoNunc = join(aqui, 'pytronicos/nunc.js'), nunc = ler('pytronicos/nunc.js');
if (!MARCA.test(nunc)) throw new Error('pytronicos/nunc.js sem a linha const PAGINA_PLATONIA');
// [CHEFE-R1] e as quatro páginas da seção "Laboratórios: lucro, previsão e nomes", do Painel do Chefe.
const CHEFE = /^(\s*)const PAGINAS_CHEFE = .*$/m; if (!CHEFE.test(nunc)) throw new Error('pytronicos/nunc.js sem a linha const PAGINAS_CHEFE');
const chefe = Object.fromEntries([['cidade', 'economia'], ['gerentes', 'gerentes'], ['garimpo', 'garimpo'], ['academia', 'academia']].map(([k, d]) => [k, ler(`../${d}/index.html`)]));
writeFileSync(caminhoNunc, nunc.replace(MARCA, (_, r) => `${r}const PAGINA_PLATONIA = ${JSON.stringify(html)};   // [gerado por construir.mjs a partir de index.html: não edite à mão]`)
    .replace(CHEFE, (_, r) => `${r}const PAGINAS_CHEFE = ${JSON.stringify(chefe)};   // [gerado por construir.mjs a partir de economia, gerentes, garimpo e academia: não edite à mão]`));
console.log('platonia/pytronicos/nunc.js', readFileSync(caminhoNunc).length, 'bytes (com a página dentro)');
