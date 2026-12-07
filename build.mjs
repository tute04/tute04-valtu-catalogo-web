import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collections } from './catalogo.mjs';
import { render } from './views.mjs';

const project = fileURLToPath(new URL('.', import.meta.url));
const outputName = process.argv[2] ?? 'dist';
if (!/^dist(?:-[a-z0-9-]+)?$/.test(outputName)) throw Error('Usá un nombre de salida dist o dist-<versión>.');
const output = resolve(project, outputName);

if (!process.env.PUBLIC_SITE_URL && process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  process.env.PUBLIC_SITE_URL = 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL;
}
const configured = process.env.PUBLIC_SITE_URL;
if (configured) {
  const domain = new URL(configured);
  const reserved = /(?:^|\.)(?:localhost|example|test|invalid|example\.com|example\.org|example\.net)$/i;
  if (domain.protocol !== 'https:' || domain.username || domain.password || reserved.test(domain.hostname) || !domain.hostname.includes('.')) {
    throw Error('PUBLIC_SITE_URL debe apuntar al dominio HTTPS definitivo. Para una prueba local, dejala vacía.');
  }
}

const pages = new Map([
  ['index.html', render('home')],
  ['catalogo/index.html', render('catalog')],
  ['taller/index.html', render('workshop')],
  ['404.html', render('product')],
]);
for (const item of collections) {
  if (!/^[a-z0-9-]+$/.test(item.slug)) throw Error('Slug inválido en el catálogo.');
  pages.set('colecciones/' + item.slug + '/index.html', render('product', item));
}

const assets = new Set(['styles.css', 'site.js', 'fonts/Michroma-Regular.ttf']);
for (const html of pages.values()) {
  for (const match of html.matchAll(/src="\/(fotos\/[\w-]+\.(?:png|jpe?g|webp|avif))"/g)) {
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
await copyFile(resolve(project, 'Referencias-identidad/OFL-Michroma.txt'), resolve(output, 'licenses/OFL-Michroma.txt'));
console.log(`${outputName}/ · ${pages.size} páginas y ${assets.size} recursos`);
if (!configured) console.log('Build de revisión local. Configurá PUBLIC_SITE_URL antes de generar el paquete para publicar.');
