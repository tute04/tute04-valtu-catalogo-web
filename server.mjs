import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { render } from './views.mjs';
import { collections } from './catalogo.mjs';

const types = { css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', ttf: 'font/ttf' };
const port = Number(process.env.PORT || 4173);
const staticMode = process.argv[2] === '--static';
const staticFolder = process.argv[3] ?? 'dist';
if (staticMode && !/^dist(?:-[a-z0-9-]+)?$/.test(staticFolder)) throw Error('Carpeta estática inválida.');
const staticRoot = staticMode ? './' + staticFolder : null;

createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  try {
    if (/^\/(?:styles\.css|site\.js|fotos\/[\w-]+\.(?:png|jpe?g|webp|avif)|fonts\/[\w-]+\.ttf)$/.test(path)) {
      const file = await readFile(new URL((staticRoot ?? './public') + path, import.meta.url));
      res.writeHead(200, { 'Content-Type': types[path.split('.').pop()] });
      res.end(file);
      return;
    }
    const collection = collections.find(item => path === '/colecciones/' + item.slug || path === '/colecciones/' + item.slug + '/');
    const catalog = path === '/catalogo' || path === '/catalogo/';
    const workshop = path === '/taller' || path === '/taller/';
    const found = path === '/' || catalog || workshop || Boolean(collection);
    const page = path === '/' ? 'home' : catalog ? 'catalog' : workshop ? 'workshop' : 'product';
    const outputPath = path === '/' ? '/index.html' : path.replace(/\/$/, '') + '/index.html';
    const html = staticRoot
      ? await readFile(new URL(staticRoot + (found ? outputPath : '/404.html'), import.meta.url))
      : render(page, collection);
    res.writeHead(found ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } catch (error) {
    res.writeHead(error.code === 'ENOENT' ? 404 : 500);
    res.end();
  }
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port));
