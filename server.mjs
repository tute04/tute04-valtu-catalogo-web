import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { render } from './views.mjs';
import { discovery, routes } from './routes.mjs';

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
    if (path === '/robots.txt' || path === '/sitemap.xml') {
      const mime = path.endsWith('.xml') ? 'application/xml; charset=utf-8' : 'text/plain; charset=utf-8';
      const entry = staticRoot ? [mime, await readFile(new URL(staticRoot + path, import.meta.url))] : discovery(path);
      if (entry) {
        res.writeHead(200, { 'Content-Type': entry[0] });
        res.end(entry[1]);
        return;
      }
    }
    const canonicalPath = path.replace(/\/$/, '') || '/';
    const route = routes.get(canonicalPath);
    const [page, item] = route ?? ['404'];
    const found = Boolean(route);
    const outputPath = canonicalPath === '/' ? '/index.html' : canonicalPath + '/index.html';
    const html = staticRoot
      ? await readFile(new URL(staticRoot + (found ? outputPath : '/404.html'), import.meta.url))
      : render(page, item, canonicalPath);
    res.writeHead(found ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } catch (error) {
    res.writeHead(error.code === 'ENOENT' ? 404 : 500);
    res.end();
  }
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port));
