import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collections } from './catalogo.mjs';
import { render } from './views.mjs';
import { discovery, publicOrigin, routes } from './routes.mjs';

const project = fileURLToPath(new URL('.', import.meta.url));
const outputName = process.argv[2] ?? 'dist';
if (!/^dist(?:-[a-z0-9-]+)?$/.test(outputName)) throw Error('Usá un nombre de salida dist o dist-<versión>.');
const output = resolve(project, outputName);

const configured = publicOrigin();
const pages = new Map([['404.html', render('404')]]);
for (const [path, [page, item]] of routes) {
  if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path)) throw Error('Ruta inválida en el catálogo.');
  pages.set(path === '/' ? 'index.html' : path.slice(1) + '/index.html', render(page, item, path));
}
for (const path of ['/robots.txt', '/sitemap.xml']) {
  const resource = discovery(path);
  if (resource) pages.set(path.slice(1), resource[1]);
}

const assets = new Set(['styles.css', 'site.js', 'fonts/Michroma-Regular.ttf', 'fonts/Inter-Latin.woff2']);
for (const html of pages.values()) {
  for (const match of html.matchAll(/(?:src|poster)="\/(fotos\/[\w-]+\.(?:png|jpe?g|webp|avif|mp4))"/g)) {
    assets.add(match[1]);
  }
}
for (const item of collections) {
  const path = (item.shareImage ?? item.cover).src;
  if (!/^\/fotos\/[\w-]+\.(?:png|jpe?g|webp|avif)$/.test(path)) throw Error('Ruta inválida en la imagen para compartir.');
  assets.add(path.slice(1));
}

const inputs = await Promise.all([...assets].map(async path => [path, await readFile(resolve(project, 'public', path))]));
await mkdir(output);
for (const [path, bytes] of [...pages, ...inputs]) {
  const destination = resolve(output, path);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, bytes);
}
await mkdir(resolve(output, 'licenses'));
for (const font of ['Michroma', 'Inter']) {
  const license = 'OFL-' + font + '.txt';
  await copyFile(resolve(project, 'Referencias-identidad', license), resolve(output, 'licenses', license));
}
console.log(`${outputName}/ · ${pages.size} páginas y ${assets.size} recursos`);
if (!configured) console.log('Build de revisión local. Configurá PUBLIC_SITE_URL antes de generar el paquete para publicar.');
