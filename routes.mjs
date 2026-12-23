import { collections } from './catalogo.mjs';

export const collectionPath = item => '/colecciones/' + item.slug;
export const piecePath = (collection, piece) => '/productos/' + collection.slug + '/' + piece.slug;
export const products = collections.flatMap(collection => collection.pieces.map(piece => ({ collection, piece })));
export const chopPath = '/productos/futbol/chop-pirata';
export const routes = new Map([
  ['/', ['home']],
  ['/catalogo', ['catalog']],
  ['/taller', ['workshop']],
  ['/contacto', ['contact']],
  [chopPath, ['chop']],
  ...collections.map(item => [collectionPath(item), ['product', item]]),
  ...products.map(item => [piecePath(item.collection, item.piece), ['piece', item]]),
]);

export function publicOrigin() {
  const supplied = process.env.PUBLIC_SITE_URL;
  const host = process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const input = supplied || (host && 'https://' + host);
  if (!input) return '';
  const value = new URL(input);
  if (value.protocol !== 'https:' || value.username || value.password || !value.hostname.includes('.') || /(?:^|\.)(?:localhost|example|test|invalid|example\.(?:com|org|net))$/i.test(value.hostname)) {
    throw Error('Configurá PUBLIC_SITE_URL con un origen HTTPS público.');
  }
  return value.origin;
}

export function discovery(path) {
  const origin = publicOrigin();
  if (path === '/robots.txt') return ['text/plain; charset=utf-8', process.env.VERCEL_ENV === 'preview' || !origin
    ? 'User-agent: *\nDisallow: /\n'
    : 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n'];
  if (path === '/sitemap.xml' && origin) return ['application/xml; charset=utf-8',
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + [...routes.keys()].map(route => '  <url><loc>' + origin + route + '</loc></url>').join('\n') + '\n</urlset>\n'];
}
