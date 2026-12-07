import { collections, workshop } from './catalogo.mjs';

const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const url = item => '/colecciones/' + encodeURIComponent(item.slug);
const photo = (item, options = '') => `<img src="${escape(item.src)}" alt="${escape(item.alt)}" ${options}>`;
const ars = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 2 });
const priceLabel = value => Number.isFinite(value) ? 'ARS ' + ars.format(value) : '';
const whatsappUrl = message => workshop.whatsapp && 'https://wa.me/' + workshop.whatsapp + '?text=' + encodeURIComponent(message);
const workshopRender = '/fotos/valtu-taller-render.jpg';
const arrow = '<span aria-hidden="true">↗</span>';
const brand = "<svg aria-hidden=\"true\" focusable=\"false\" class=\"brand-lockup\" width=\"274\" height=\"35\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 274 35\" ><g transform=\"translate(0 1) scale(.365)\"><path fill=\"#ff681d\" d=\"M5 14 15 8l30 16L86 5v14L45 40z\"/><path fill=\"#f3f0eb\" d=\"M5 22l37 21v47l-14-8V51L5 38z\"/><path fill=\"#e24f21\" d=\"M48 45l15-9v34l-15 12z\"/></g><g transform=\"translate(42 6)\"><g fill=\"var(--logo-white,#f3f0eb)\"><path d=\"M0 1h5l11 17L27 1h5L18 23h-4z\"/><path fill-rule=\"evenodd\" d=\"M32 23 47 1h4l15 22h-5l-4-6H41l-4 6zm11.5-10h11L49 5z\"/><path d=\"M71 1h4.5v18H92v4H71zM92 1h28v4h-11.75v18h-4.5V5H92zM125 1h4.4v14q0 4 4 4h11q4 0 4-4V1h4.4v14q0 8-8 8h-11q-8.8 0-8.8-8z\"/></g><g fill=\"#ff681d\"><path d=\"M165 1h23q5 0 5 5v2q0 3-3.4 3.9 3.4 1 3.4 4.4V18q0 5-5 5h-23v-4h21q2 0 2-2.2 0-2.8-2-2.8h-16v-4h16q2 0 2-2.4 0-2.6-2-2.6h-21z\"/><path fill-rule=\"evenodd\" d=\"M200 1h18q12 0 12 9v4q0 9-12 9h-18zm4.5 4v14H218q7.5 0 7.5-5v-4q0-5-7.5-5z\"/></g></g></svg>";

function header(page){
 const links=[['/','Inicio','home'],['/catalogo','Catálogo','catalog'],['/taller','El taller','workshop']];
 return `<header class="header"><div class="shell header-inner"><a class="brand" href="/" aria-label="Valtu 3D, inicio">${brand}</a><nav class="routes" aria-label="Navegación principal">${links.map(([href,label,key])=>`<a href="${href}"${page===key?' aria-current="page"':page==='product'&&key==='catalog'?' aria-current="location"':''}>${label}</a>`).join('')}</nav></div></header>`;
}

function stateButtons(name, closed = false) {
  return `<div class="state-buttons" role="group" aria-label="Estado de ${escape(name)}" hidden>
    <button type="button" data-state="closed" aria-pressed="${closed}">Cerrado</button>
    <button type="button" data-state="open" aria-pressed="${!closed}">Abierto</button>
  </div>`;
}

function pieceDetails(piece, index, collectionName) {
  const price = priceLabel(piece.priceARS);
  const whatsapp = piece.orderName && whatsappUrl('¡Hola, Valtu 3D! Me interesa ' + piece.orderName + ' de ' + collectionName + ' por separado. ¿Hay disponibilidad? ¿Cómo coordinamos la entrega? Gracias.');
  return `<article class="piece-detail">
    <span class="eyebrow accent">${String(index + 1).padStart(2, '0')}</span>
    <div><h3>${escape(piece.name)}</h3><p>${escape(piece.description)}</p>
    ${piece.dimensions ? `<p class="piece-dimensions"><strong>Medidas</strong> ${escape(piece.dimensions)}</p>` : ''}
    <figure class="focused-gallery state-view piece-detail-gallery" data-view="closed" aria-label="Vistas de ${escape(piece.name)}">
      <div class="state-images piece-detail-stage">
        ${photo(piece.closed ?? piece.photo, 'data-state-image="closed" loading="lazy"')}
        ${piece.closed ? photo(piece.photo, 'data-state-image="open" loading="lazy" aria-hidden="true"') : ''}
      </div>
      <figcaption><span>Render de referencia</span>${piece.closed ? stateButtons(piece.name, true) : ''}</figcaption>
    </figure>
    ${price || whatsapp ? `<div class="piece-order">
      ${price ? `<p class="piece-price">${escape(price)}</p>` : ''}
      ${whatsapp ? `<a class="route-link" href="${escape(whatsapp)}" target="_blank" rel="noopener">Consultar por ${escape(piece.orderName)} ${arrow}</a>` : ''}
    </div>` : ''}</div>
  </article>`;
}

function homePage() {
  const [feature] = collections;
  return `<section class="edition">
    <div class="shell edition-grid">
      <div class="edition-copy">
        <p class="edition-kicker"><span></span>Taller de diseño e impresión 3D · Córdoba</p>
        <h1>De una idea<br> a algo <em>real.</em></h1>
        <p>Somos dos hermanos. Diseñamos e imprimimos en Córdoba piezas funcionales, personalizadas y con identidad.</p>
        <a class="button edition-cta" href="/catalogo">Ver catálogo ${arrow}</a>
      </div>
      <figure class="edition-visual"><img src="${workshopRender}" alt="Visualización del cabezal de impresión sobre una base blanca estriada" fetchpriority="high"><figcaption>Proceso de impresión · Visualización 3D</figcaption></figure>
    </div>
  </section>
  <section class="edition-release" aria-labelledby="lanzamiento">
    <div class="shell edition-release-grid">
      <div><p class="edition-kicker">Primera colección</p><h2 id="lanzamiento">${escape(feature.name)}</h2><p>Tres piezas para envolver un regalo y seguir usando después.</p>
      <a class="edition-link" href="${url(feature)}">Ver el set ${arrow}</a></div>
      <figure><img src="/fotos/valtu-navidad-editorial.webp" alt="Las tres piezas de Valtu Navidad: gorrito, arbolito y esfera" loading="lazy"><figcaption>Valtu Navidad · Render de referencia</figcaption></figure>
    </div>
  </section>`;
}

function workshopSection(){
 return `<section class="shell taller-route"><div><p class="eyebrow accent">Córdoba, Argentina</p><h1>El taller</h1><p>Somos dos hermanos. Diseñamos, probamos e imprimimos piezas funcionales y objetos para regalar.</p><a class="route-link" href="${workshop.instagram}">Ver nuestro trabajo en Instagram ${arrow}</a></div><figure class="focused-gallery"><img src="${workshopRender}" alt="Visualización del cabezal de impresión sobre una base blanca estriada" fetchpriority="high"><figcaption>Proceso de impresión · Visualización 3D</figcaption></figure></section>
 <section class="shell taller-steps"><p class="eyebrow accent">El proceso</p><h2>De la idea a la pieza</h2><ol><li><strong>01 / Diseño</strong><p>Definimos qué tiene que hacer la pieza antes de modelarla.</p></li><li><strong>02 / Prueba</strong><p>Imprimimos y ajustamos la forma hasta que funcione en la mano.</p></li><li><strong>03 / Impresión</strong><p>Fabricamos capa por capa y revisamos el encastre y la terminación.</p></li></ol></section>`;
}

function catalogPage(){
 return `<section class="shell route-catalog"><div class="route-title"><h1>Catálogo</h1></div>
 <ul class="route-index">${collections.map((item,index)=>`<li><a class="collection-link" href="${url(item)}"><figure><img src="${item.slug==='valtu-navidad'?'/fotos/valtu-navidad-editorial.webp':escape(item.cover.src)}" alt="" ${index===0?'fetchpriority="high"':'loading="lazy"'}><figcaption>Render de referencia</figcaption></figure><div><p class="eyebrow accent">Set de ${item.pieces.length} piezas</p><h2>${escape(item.name)}</h2><span class="route-link">Ver el set ${arrow}</span></div></a></li>`).join('')}</ul></section>`;
}

function productPage(item){
 const price = priceLabel(item.priceARS);
 const missing=[!price&&'precio',!item.availability&&'disponibilidad',!item.delivery&&'entrega'].filter(Boolean);
 const whatsapp = whatsappUrl(item.message);
 const channel = whatsapp ? 'WhatsApp' : 'Instagram';
 return `<div class="shell focused-product" data-product="${escape(item.slug)}">
 <nav class="crumb" aria-label="Ruta de navegación"><a href="/catalogo">Catálogo</a><span aria-hidden="true">/</span><span aria-current="page">${escape(item.name)}</span></nav>
 <section class="focused-deck" aria-labelledby="item-name">
  <div class="focused-title"><p class="eyebrow accent">Colección · ${item.pieces.length} piezas</p><h1 id="item-name">${escape(item.name)}</h1><p>${escape(item.headline.join(' '))}</p></div>
  <div class="focused-buy"><div class="set-includes"><h2>El set incluye</h2><ul>${item.pieces.map(piece=>`<li>${escape(piece.name)}</li>`).join('')}</ul></div>
    ${price || item.availability || item.delivery ? `<dl class="order-facts">
      ${price ? `<div><dt>Precio final</dt><dd class="buy-price">${escape(price)}</dd></div>` : ''}
      ${item.availability ? `<div><dt>Disponibilidad</dt><dd>${escape(item.availability)}</dd></div>` : ''}
      ${item.delivery ? `<div><dt>Entrega</dt><dd>${escape(item.delivery)}</dd></div>` : ''}
    </dl>` : ''}
    <a class="button" href="${escape(whatsapp || workshop.dm)}" target="_blank" rel="noopener" id="${whatsapp ? 'open-whatsapp' : 'open-dm'}" aria-describedby="order-note">Consultar por ${channel} ${arrow}</a>
    <p id="order-note">${escape(missing.length ? item.orderNote ?? 'Consultá ' + missing.join(', ').replace(/, ([^,]*)$/, ' y $1') + '.' : 'Coordiná tu pedido por ' + channel + '.')}</p>
    <div class="order-alternatives">${whatsapp ? `<a href="${workshop.dm}" target="_blank" rel="noopener" id="open-dm">Instagram ${arrow}</a>` : ''}<button type="button" class="copy-link" id="copy-message" hidden>Copiar mensaje</button></div>
    <p id="copy-status" role="status"></p>
    <textarea id="inquiry-message" aria-label="Mensaje de consulta" rows="3" readonly hidden>${escape(item.message)}</textarea>
  </div>
  <figure class="focused-gallery state-view" data-view="closed" aria-label="Vistas del set">
    <div class="state-images focused-stage"><img src="${escape(item.campaign?.closed??item.cover.src)}" alt="Las piezas del set cerradas" data-state-image="closed" fetchpriority="high">${item.campaign?.open?`<img src="${escape(item.campaign.open)}" alt="Las piezas del set con los compartimentos abiertos" data-state-image="open" aria-hidden="true">`:''}</div>
    <figcaption><span>Renders de referencia</span>${item.campaign?.open?stateButtons(item.name,true):''}</figcaption></figure>
 </section>
 <section class="focused-details" aria-labelledby="included-title"><div><p class="eyebrow accent">Dentro del set</p><h2 id="included-title">${item.pieces.length===3?'Tres piezas, tres usos':'Qué incluye'}</h2></div><div>
 ${item.pieces.map((piece, index) => pieceDetails(piece, index, item.name)).join('')}</div></section>
 </div>`;
}

function productMetadata(item, title, description) {
  if (!item) return '';
  const image = item.shareImage ?? item.cover;
  const tags = [
    ['og:type', 'website'],
    ['og:locale', 'es_AR'],
    ['og:site_name', 'Valtu 3D'],
    ['og:title', title],
    ['og:description', description],
  ];
  let canonical = '';
  const configured = process.env.PUBLIC_SITE_URL;
  if (configured && URL.canParse(configured)) {
    const base = new URL(configured);
    if (base.protocol === 'https:' && !base.username && !base.password) {
      canonical = new URL(url(item), base.origin).href;
      tags.push(['og:url', canonical], ['og:image', new URL(image.src, base.origin).href], ['og:image:alt', image.alt]);
    }
  }
  return tags.map(([property, content]) => `<meta property="${property}" content="${escape(content)}">`).join('')
    + (canonical ? `<link rel="canonical" href="${escape(canonical)}">` : '');
}

export function render(page, item) {
  const title = item ? item.name + ' · Set de ' + item.pieces.length + ' piezas | Valtu 3D' : page === 'catalog' ? 'Catálogo · Valtu 3D' : page === 'workshop' ? 'El taller · Valtu 3D' : 'Valtu 3D · Objetos impresos en Córdoba';
  const description = item?.intro ?? 'Valtu 3D, taller de diseño e impresión 3D en Córdoba, Argentina.';
  return `<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="${escape(description)}"><title>${escape(title)}</title>${productMetadata(item, title, description)}<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2091%2095%22%20%3E%3Cpath%20fill%3D%22%23ff681d%22%20d%3D%22M5%2014%2015%208l30%2016L86%205v14L45%2040z%22%2F%3E%3Cpath%20fill%3D%22%23f3f0eb%22%20d%3D%22M5%2022l37%2021v47l-14-8V51L5%2038z%22%2F%3E%3Cpath%20fill%3D%22%23e24f21%22%20d%3D%22M48%2045l15-9v34l-15%2012z%22%2F%3E%3C%2Fsvg%3E"><link rel="stylesheet" href="/styles.css"><script defer src="/site.js"></script></head>
  <body class="valtu-route ${page === 'catalog' ? 'home catalog' : page === 'home' ? 'landing' : 'inner'}"><a class="skip" href="#contenido">Saltar al contenido</a>${header(page)}
  <main id="contenido" tabindex="-1">${page === 'home' ? homePage() : page === 'catalog' ? catalogPage() : page === 'workshop' ? workshopSection() : item ? productPage(item) : '<section class="section shell"><h1>Página no encontrada</h1><a href="/catalogo">Volver al catálogo</a></section>'}</main>
  <footer><div class="shell footer-inner"><a class="brand" href="/" aria-label="Valtu 3D, inicio">${brand}</a><span>Diseño e impresión 3D · Córdoba, Argentina</span><a href="${workshop.instagram}">@valtu3d ${arrow}</a></div></footer></body></html>`;
}
