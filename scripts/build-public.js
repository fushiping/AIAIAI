import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, transform } from 'esbuild';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

async function minifyCss(inputPath, outputPath) {
  const source = await fs.readFile(inputPath, 'utf8');
  const result = await transform(source, {
    loader: 'css',
    minify: true,
    legalComments: 'none'
  });
  await fs.writeFile(outputPath, result.code);
}

await Promise.all([
  minifyCss(
    path.join(PUBLIC_DIR, 'assets', 'styles.css'),
    path.join(PUBLIC_DIR, 'assets', 'styles.min.css')
  ),
  minifyCss(
    path.join(PUBLIC_DIR, 'assets', 'critical.css'),
    path.join(PUBLIC_DIR, 'assets', 'critical.min.css')
  ),
  minifyCss(
    path.join(PUBLIC_DIR, 'admin', 'admin.css'),
    path.join(PUBLIC_DIR, 'admin', 'admin.min.css')
  ),
  build({
    entryPoints: [path.join(PUBLIC_DIR, 'assets', 'app.js')],
    outfile: path.join(PUBLIC_DIR, 'assets', 'app.bundle.js'),
    bundle: true,
    minify: true,
    format: 'esm',
    target: ['es2022'],
    legalComments: 'none'
  }),
  build({
    entryPoints: [path.join(PUBLIC_DIR, 'assets', 'styles-loader.js')],
    outfile: path.join(PUBLIC_DIR, 'assets', 'styles-loader.min.js'),
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['es2020'],
    legalComments: 'none'
  }),
  build({
    entryPoints: [path.join(PUBLIC_DIR, 'admin', 'admin.js')],
    outfile: path.join(PUBLIC_DIR, 'admin', 'admin.bundle.js'),
    bundle: true,
    minify: true,
    format: 'esm',
    target: ['es2022'],
    legalComments: 'none'
  }),
  build({
    entryPoints: [path.join(PUBLIC_DIR, 'assets', '404.js')],
    outfile: path.join(PUBLIC_DIR, 'assets', '404.bundle.js'),
    bundle: true,
    minify: true,
    format: 'esm',
    target: ['es2022'],
    legalComments: 'none'
  })
]);

console.log('Public assets built: minified CSS and bundled JavaScript.');
