import { build } from 'esbuild';
const o = { bundle: true, minify: true, target: 'es2020', legalComments: 'eof', write: false, logLevel: 'info' };
const kachel = { name: 'kachel', setup(b) {
  b.onResolve({ filter: /^worker:/ }, a => ({ path: a.path, namespace: 'w' }));
  b.onLoad({ filter: /.*/, namespace: 'w' }, async () => ({ contents: (await build({ ...o, entryPoints: ['kachel.worker.js'], format: 'iife' })).outputFiles[0].text, loader: 'text', watchFiles: [] }));
} };
await build({ ...o, entryPoints: ['app.js'], format: 'iife', outfile: '../app.js', write: true, plugins: [kachel] });
