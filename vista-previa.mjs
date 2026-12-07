import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { routes } from './routes.mjs';
import { render } from './views.mjs';

const output = resolve(process.argv[2] ?? 'vista-previa');
const read = path => readFile(new URL('./public/' + path, import.meta.url));
const font = (await read('fonts/Michroma-Regular.ttf')).toString('base64');
const inter = (await read('fonts/Inter-Latin.woff2')).toString('base64');
const css = (await read('styles.css')).toString()
  .replace('/fonts/Michroma-Regular.ttf', 'data:font/ttf;base64,' + font)
  .replace('/fonts/Inter-Latin.woff2', 'data:font/woff2;base64,' + inter);
const js = (await read('site.js')).toString();
const images = new Map();
const names = new Map([...routes.keys()].map(path => [path, path === '/' ? 'Portada.html' : path.slice(1).replaceAll('/','-') + '.html']));
await mkdir(output,{recursive:true});
await mkdir(resolve(output,'fotos'),{recursive:true});
const videos = new Set();

for (const [path,[page,item]] of routes) {
  let html = render(page,item,path)
    .replace('<link rel="stylesheet" href="/styles.css"><script defer src="/site.js"></script>', () => '<style>' + css + '</style>')
    .replace('</body>', () => '<script>' + js + '</script></body>')
    .replace(/href="(\/[^"#]*)"/g, (all, target) => names.has(target) ? 'href="' + names.get(target) + '"' : all);
  for (const [,attribute,asset] of html.matchAll(/(src|poster)="\/(fotos\/[\w-]+\.(?:jpe?g|webp|png|mp4))"/g)) {
    if (asset.endsWith('.mp4')) {
      if (!videos.has(asset)) {
        await writeFile(resolve(output, asset), await read(asset));
        videos.add(asset);
      }
      html = html.replaceAll('src="/' + asset + '"', 'src="' + asset + '"');
      continue;
    }
    if (!images.has(asset)) {
      const extension = asset.split('.').pop();
      images.set(asset, 'data:image/' + (extension === 'jpg' ? 'jpeg' : extension) + ';base64,' + (await read(asset)).toString('base64'));
    }
    html = html.replaceAll(attribute + '="/' + asset + '"', attribute + '="' + images.get(asset) + '"');
  }
  await writeFile(resolve(output,names.get(path)),html);
}
