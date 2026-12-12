// Pós-build: injeta no dist/index.html o HTML da home e as tags de SEO (título, canonical, JSON-LD).
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const htmlPath = resolve(root, 'dist/index.html');
const ssrDir = resolve(root, 'dist-ssr');

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
const { html, head } = render();
const template = await readFile(htmlPath, 'utf8');

const output = template
  .replace(/<title>.*?<\/title>\s*/s, '')
  .replace('<!--seo-head-->', head)
  .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

if (output === template || !output.includes('application/ld+json') || !output.includes(html)) {
  throw new Error('Prerender falhou: marcadores não encontrados em dist/index.html');
}

await writeFile(htmlPath, output);
await rm(ssrDir, { recursive: true, force: true });
console.log('Prerender concluído: dist/index.html');
