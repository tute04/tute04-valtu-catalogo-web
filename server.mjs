import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { render } from './views.mjs';
import { discovery, routes } from './routes.mjs';

const types = { css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', mp4: 'video/mp4', ttf: 'font/ttf', woff2: 'font/woff2' };
const port = Number(process.env.PORT || 4173);
const staticMode = process.argv[2] === '--static';
const staticFolder = process.argv[3] ?? 'dist';
if (staticMode && !/^dist(?:-[a-z0-9-]+)?$/.test(staticFolder)) throw Error('Carpeta estática inválida.');
const staticRoot = staticMode ? './' + staticFolder : null;

createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  try {
    if (/^\/(?:styles\.css|site\.js|fotos\/[\w-]+\.(?:png|jpe?g|webp|avif|mp4)|fonts\/[\w-]+\.(?:ttf|woff2))$/.test(path)) {
      const file = await readFile(new URL((staticRoot ?? './public') + path, import.meta.url));
      const headers = { 'Content-Type': types[path.split('.').pop()] };
      if (path.endsWith('.mp4')) {
        headers['Accept-Ranges'] = 'bytes';
        const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
        if (range && (range[1] || range[2])) {
          const start = range[1] ? Number(range[1]) : Math.max(0, file.length - Number(range[2]));
          const end = range[1] && range[2] ? Math.min(Number(range[2]), file.length - 1) : file.length - 1;
          if (start > end) {
            res.writeHead(416, { ...headers, 'Content-Range': 'bytes */' + file.length });
            res.end();
            return;
          }
          res.writeHead(206, { ...headers, 'Content-Range': 'bytes ' + start + '-' + end + '/' + file.length, 'Content-Length': end - start + 1 });
          res.end(file.subarray(start, end + 1));
          return;
        }
      }
      res.writeHead(200, { ...headers, 'Content-Length': file.length });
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
