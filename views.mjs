import { collections, workshop } from './catalogo.mjs';
import { collectionPath as url, piecePath, products, publicOrigin, chopPath } from './routes.mjs';

const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const photo = (item, options = '') => `<img src="${escape(item.src)}" alt="${escape(item.alt)}" ${options}>`;
const ars = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 2 });
const priceLabel = value => Number.isFinite(value) ? 'ARS ' + ars.format(value) : '';
const whatsappUrl = message => workshop.whatsapp && 'https://wa.me/' + workshop.whatsapp + '?text=' + encodeURIComponent(message);
const workshopRender = '/fotos/valtu-taller-render.jpg';
const arrow = '<svg class="link-arrow" aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10h13m-5-5 5 5-5 5"/></svg>';
const menuIcon = '<svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7h14M3 13h14"/></svg>';
const contactUrl = whatsappUrl('¡Hola, Valtu 3D! Quiero consultar por un proyecto personalizado.');
const pieceMessage = (piece, collection) => '¡Hola, Valtu 3D! Me interesa ' + (piece.orderName ?? piece.name) + ' de ' + collection.name + ' por separado. ¿Hay disponibilidad? ¿Cómo coordinamos la entrega? Gracias.';
const brand = "<svg aria-hidden=\"true\" focusable=\"false\" class=\"brand-lockup\" width=\"274\" height=\"35\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 274 35\" ><g transform=\"translate(0 1) scale(.365)\"><path fill=\"#ff681d\" d=\"M5 14 15 8l30 16L86 5v14L45 40z\"/><path fill=\"#f3f0eb\" d=\"M5 22l37 21v47l-14-8V51L5 38z\"/><path fill=\"#e24f21\" d=\"M48 45l15-9v34l-15 12z\"/></g><g transform=\"translate(42 6)\"><g fill=\"var(--logo-white,#f3f0eb)\"><path d=\"M0 1h5l11 17L27 1h5L18 23h-4z\"/><path fill-rule=\"evenodd\" d=\"M32 23 47 1h4l15 22h-5l-4-6H41l-4 6zm11.5-10h11L49 5z\"/><path d=\"M71 1h4.5v18H92v4H71zM92 1h28v4h-11.75v18h-4.5V5H92zM125 1h4.4v14q0 4 4 4h11q4 0 4-4V1h4.4v14q0 8-8 8h-11q-8.8 0-8.8-8z\"/></g><g fill=\"#ff681d\"><path d=\"M165 1h23q5 0 5 5v2q0 3-3.4 3.9 3.4 1 3.4 4.4V18q0 5-5 5h-23v-4h21q2 0 2-2.2 0-2.8-2-2.8h-16v-4h16q2 0 2-2.4 0-2.6-2-2.6h-21z\"/><path fill-rule=\"evenodd\" d=\"M200 1h18q12 0 12 9v4q0 9-12 9h-18zm4.5 4v14H218q7.5 0 7.5-5v-4q0-5-7.5-5z\"/></g></g></svg>";

function header(page){
 const links=[['/','Inicio','home'],['/catalogo','Catálogo','catalog'],['/taller','El taller','workshop'],['/contacto','Contacto','contact']];
 const nav = links.map(([href,label,key])=>`<a href="${href}"${page===key?' aria-current="page"':(page==='product'||page==='piece')&&key==='catalog'?' aria-current="location"':''}>${label}</a>`).join('');
 return `<header class="header"><div class="shell header-inner"><a class="brand" href="/" aria-label="Valtu 3D, inicio">${brand}</a>
 <nav class="routes desktop-routes" aria-label="Navegación principal">${nav}</nav>
 <details class="mobile-nav"><summary>Menú ${menuIcon}</summary><nav class="routes" aria-label="Navegación principal">${nav}</nav></details></div></header>`;
}

function stateButtons(name, closed, open) {
  return `<div class="state-buttons" role="group" aria-label="Vistas de ${escape(name)}" hidden>
    <button type="button" data-state="closed" aria-pressed="true"><img src="${escape(closed)}" alt="" width="46" height="34" loading="lazy"><span>Cerrado</span></button>
    <button type="button" data-state="open" aria-pressed="false"><img src="${escape(open)}" alt="" width="46" height="34" loading="lazy"><span>Abierto</span></button>
  </div>`;
}

function pieceDetails(piece, index, collection) {
  const price = priceLabel(piece.priceARS);
  const whatsapp = piece.orderName && whatsappUrl(pieceMessage(piece, collection));
  return `<article class="piece-detail">
    <span class="eyebrow accent">${String(index + 1).padStart(2, '0')}</span>
    <div><h3>${escape(piece.name)}</h3><p>${escape(piece.description)}</p>
    ${piece.dimensions ? `<p class="piece-dimensions"><strong>Medidas</strong> ${escape(piece.dimensions)}</p>` : ''}
    <figure class="focused-gallery state-view piece-detail-gallery" data-view="closed" aria-label="Vistas de ${escape(piece.name)}">
      <div class="state-images piece-detail-stage">
        ${photo(piece.closed ?? piece.photo, 'data-state-image="closed" loading="lazy"')}
        ${piece.closed ? photo(piece.photo, 'data-state-image="open" loading="lazy" aria-hidden="true"') : ''}
      </div>
      <figcaption><span>Render de referencia</span>${piece.closed ? stateButtons(piece.name, piece.closed.src, piece.photo.src) : ''}</figcaption>
    </figure>
    ${price || whatsapp ? `<div class="piece-order">
      ${price ? `<p class="piece-price">${escape(price)}</p>` : ''}
      ${whatsapp ? `<a class="route-link" href="${escape(whatsapp)}" data-wa-product="${escape(collection.slug + '/' + piece.slug)}" target="_blank" rel="noopener">Consultar por ${escape(piece.orderName)} ${arrow}</a>` : ''}
      <a class="route-link" href="${piecePath(collection, piece)}">Ver ficha</a>
    </div>` : ''}</div>
  </article>`;
}

function homePage() {
  const [feature] = collections;
  return `<section class="edition">
    <div class="shell edition-grid">
      <div class="edition-copy">
        <p class="edition-kicker"><span></span>Estudio de diseño y fabricación · Córdoba</p>
        <h1><span>De una idea</span> <span>a algo <em>real.</em></span></h1>
        <p>Somos dos hermanos. Diseñamos objetos propios y desarrollamos proyectos a pedido mediante impresión 3D.</p>
        <div class="edition-actions"><a class="button edition-cta" href="/catalogo">Ver catálogo ${arrow}</a><a class="process-link" href="#registro">Ver el proceso ${arrow}</a></div>
      </div>
      <figure class="edition-visual">
        <img src="${workshopRender}" alt="Visualización del cabezal de impresión sobre una base estriada" width="1448" height="1086" fetchpriority="high">
        <figcaption>Proceso de impresión · Render de referencia</figcaption>
      </figure>
    </div>
  </section>
  <section class="edition-release" aria-labelledby="lanzamiento">
    <div class="shell edition-release-grid">
      <div><p class="edition-kicker">Primera colección</p><h2 id="lanzamiento">${escape(feature.name)}</h2><p>Tres piezas para envolver un regalo y seguir usando después.</p>
      <a class="edition-link" href="${url(feature)}">Ver el set ${arrow}</a></div>
      <figure>${photo(feature.editorial ?? feature.cover, 'loading="lazy"')}<figcaption>Valtu Navidad · Render de referencia</figcaption></figure>
    </div>
  </section>
  ${productIndex('Piezas destacadas', products.slice(0, 3), 'destacadas')}
  <section class="studio-portfolio" aria-labelledby="portfolio">
    <div class="shell project-layout">
      <figure class="project-photo">${photo(feature.cover, 'loading="lazy"')}<figcaption>Valtu Navidad abierto · Render de referencia</figcaption></figure>
      <div><p class="eyebrow accent">Trabajos del estudio</p><h2 id="portfolio">El envase también es el objeto.</h2>
      <p>En Valtu Navidad, la forma resuelve dos usos. El gorrito queda como alhajero, el arbolito esconde una base roscada y la esfera se cierra para volver a colgarse.</p>
      <a class="route-link" href="${url(feature)}">Ver el proyecto ${arrow}</a></div>
    </div>
  </section>
  <section class="shell process-home" id="registro" aria-labelledby="proceso">
    <div><p class="eyebrow accent">El taller</p><h2 id="proceso">Diseño, prueba e impresión.</h2>
    <p>Diseñamos, probamos el encastre y fabricamos capa por capa en Córdoba.</p><a class="route-link" href="/taller">Conocé el taller ${arrow}</a></div>
    <figure class="process-visual">
      <video controls muted playsinline preload="none" poster="/fotos/proceso-poster-editorial.jpg" aria-label="Video del taller: el cabezal recorre el borde de la base del gorrito"><source src="${workshop.processVideo}" type="video/mp4"></video>
      <figcaption>Registro real del taller · El cabezal imprime el borde de la base del gorrito.</figcaption>
    </figure></section>
  ${contactSection('h2')}`;
}

function contactSection(heading) {
  return `<section class="studio-contact" aria-labelledby="contact-title"><div class="shell contact-grid">
    <div><p class="eyebrow accent">Consultas y proyectos</p><${heading} id="contact-title">Hablemos de tu idea.</${heading}></div>
    <div><p>Contanos qué querés fabricar, para qué lo necesitás y si ya tenés una referencia.</p>
    <a class="button" href="${escape(contactUrl || workshop.dm)}" target="_blank" rel="noopener">Escribir por ${contactUrl ? 'WhatsApp' : 'Instagram'} ${arrow}</a></div>
  </div></section>`;
}

function productIndex(title, entries, id) {
  return `<section class="shell retail-index" aria-labelledby="${id}"><h2 id="${id}">${title}</h2>
    <ul>${entries.map(({ collection, piece }) => `<li><a href="${piecePath(collection,piece)}">
      <figure>${photo({ ...(piece.closed ?? piece.photo), alt: '' }, 'loading="lazy"')}<figcaption>Render de referencia</figcaption></figure>
      <div><h3>${escape(piece.name)}</h3><span class="tile-price">${escape(priceLabel(piece.priceARS))}</span><span class="tile-arrow">${arrow}</span></div>
    </a></li>`).join('')}</ul></section>`;
}

function workshopSection(){
 return `<section class="shell taller-route"><div><p class="eyebrow accent">Córdoba, Argentina</p><h1>El taller</h1><p>Somos dos hermanos. Diseñamos, probamos e imprimimos piezas funcionales y objetos para regalar.</p><a class="route-link" href="${workshop.instagram}">Ver nuestro trabajo en Instagram ${arrow}</a></div><figure class="focused-gallery"><img src="${workshopRender}" alt="Visualización del cabezal de impresión sobre una base blanca estriada" fetchpriority="high"><figcaption>Proceso de impresión · Visualización 3D</figcaption></figure></section>
 <section class="shell taller-steps"><p class="eyebrow accent">El proceso</p><h2>De la idea a la pieza</h2><ol><li><strong>01 / Diseño</strong><p>Definimos qué tiene que hacer la pieza antes de modelarla.</p></li><li><strong>02 / Prueba</strong><p>Imprimimos y ajustamos la forma hasta que funcione en la mano.</p></li><li><strong>03 / Impresión</strong><p>Fabricamos capa por capa y revisamos el encastre y la terminación.</p></li></ol></section>`;
}

const chopViews = [
 ['frente', 'Frente', 'Chop Pirata celeste con manija angular y escudo de Belgrano'],
 ['escudo', 'Escudo', 'Detalle del escudo circular sobre la camiseta'],
 ['tribunas', 'Tribunas', 'Detalle de las gradas y la banda Gigante de Alberdi'],
].map(([id, label, alt]) => ({id, label, alt, src: '/fotos/chop-pirata-' + id + '.jpg'}));
const chopDescription = 'Chop de 500 ml con exterior impreso en 3D, inspirado en la camiseta, el escudo de Belgrano y las tribunas del Gigante de Alberdi.';

function chopPage(){
 const message = 'Hola, quería consultar por el Chop Pirata de 500 ml. ¿Me cuentan disponibilidad y precio?';
 return `<section class="shell focused-product" data-product="futbol/chop-pirata">
 <nav class="crumb" aria-label="Ruta de navegación"><a href="/catalogo">Catálogo</a><span>Fútbol · Chops</span></nav>
 <section class="focused-deck" aria-labelledby="chop-title">
 <div class="focused-title"><p class="eyebrow accent">Fútbol · Chops</p><h1 id="chop-title">Chop Pirata</h1></div>
 <figure class="focused-gallery state-view chop-gallery" data-view="frente" aria-label="Vistas del Chop Pirata">
 <div class="state-images">${chopViews.map((view,index)=>photo(view,`data-state-image="${view.id}" ${index ? 'aria-hidden="true"' : 'fetchpriority="high"'}`)).join('')}</div>
 <figcaption><span>Renders de referencia</span><div class="state-buttons" role="group" aria-label="Vistas del render" hidden>
 ${chopViews.map((view,index)=>`<button type="button" data-state="${view.id}" aria-pressed="${index===0}">${photo({...view,alt:''}, 'width="42" height="34"')}<span>${view.label}</span></button>`).join('')}
 </div></figcaption></figure>
 <div class="focused-buy"><p class="product-description">${escape(chopDescription)}</p>
 <a class="button" id="open-whatsapp" target="_blank" rel="noopener" href="${escape(whatsappUrl(message))}">Consultar precio y disponibilidad ${arrow}</a></div></section></section>`;
}

function catalogPage(){
 return `<section class="shell route-catalog"><div class="route-title"><h1>Catálogo</h1></div>
 <ul class="route-index">${collections.map((item,index)=>`<li><a class="collection-link" href="${url(item)}"><figure>${photo({ ...(item.editorial ?? item.cover), alt: '' }, index===0 ? 'fetchpriority="high"' : 'loading="lazy"')}<figcaption>Render de referencia</figcaption></figure><div><p class="eyebrow accent">Set de ${item.pieces.length} piezas</p><h2>${escape(item.name)}</h2>${Number.isFinite(item.priceARS) ? `<p class="index-set-price">${escape(priceLabel(item.priceARS))}</p>` : ''}<span class="route-link">Ver el set ${arrow}</span></div></a></li>`).join('')}</ul></section>
 ${productIndex('Piezas individuales', products, 'individuales')}
 <section class="shell retail-index" aria-labelledby="chops"><h2 id="chops">Fútbol · Chops</h2><ul><li><a href="${chopPath}"><figure>${photo({...chopViews[0],alt:''},'loading="lazy"')}<figcaption>Render de referencia</figcaption></figure><div><h3>Chop Pirata</h3><span class="tile-price">500 ml · Consultar precio</span><span class="tile-arrow">${arrow}</span></div></a></li></ul></section>`;
}

function productPage(item){
 const price = priceLabel(item.priceARS);
 const missing=[!price&&'precio',!item.availability&&'disponibilidad',!item.delivery&&'entrega'].filter(Boolean);
 const whatsapp = whatsappUrl(item.message);
 const channel = whatsapp ? 'WhatsApp' : 'Instagram';
 return `<div class="shell focused-product" data-product="${escape(item.slug)}">
 <nav class="crumb" aria-label="Ruta de navegación"><a href="/catalogo">Catálogo</a><span aria-hidden="true">/</span><span aria-current="page">${escape(item.name)}</span></nav>
 <section class="focused-deck" aria-labelledby="item-name">
  <div class="focused-title"><p class="eyebrow accent">Colección · ${item.pieces.length} piezas</p><h1 id="item-name">${escape(item.name)}</h1></div>
  <figure class="focused-gallery state-view" data-view="closed" aria-label="Vistas del set">
    <div class="state-images focused-stage"><img src="${escape(item.campaign?.closed??item.cover.src)}" alt="Las piezas del set cerradas" data-state-image="closed" fetchpriority="high">${item.campaign?.open?`<img src="${escape(item.campaign.open)}" alt="Las piezas del set con los compartimentos abiertos" data-state-image="open" aria-hidden="true">`:''}</div>
    <figcaption><span>Renders de referencia</span>${item.campaign?.open?stateButtons(item.name,item.campaign.closed??item.cover.src,item.campaign.open):''}</figcaption></figure>
  <div class="focused-buy"><p class="product-description">${escape(item.headline.join(' '))}</p>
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
    <div class="set-includes"><h2>El set incluye</h2><ul>${item.pieces.map(piece=>`<li>${escape(piece.name)}</li>`).join('')}</ul></div>
  </div>
 </section>
 <section class="focused-details" aria-labelledby="included-title"><div><p class="eyebrow accent">Dentro del set</p><h2 id="included-title">${item.pieces.length===3?'Tres piezas, tres usos':'Qué incluye'}</h2></div><div>
 ${item.pieces.map((piece, index) => pieceDetails(piece, index, item)).join('')}</div></section>
 </div>`;
}

function individualPage({ collection, piece }) {
  const message = pieceMessage(piece, collection);
  const whatsapp = whatsappUrl(message);
  return `<div class="shell focused-product" data-product="${escape(collection.slug + '/' + piece.slug)}">
    <nav class="crumb" aria-label="Ruta de navegación"><a href="/catalogo">Catálogo</a><span aria-hidden="true">/</span><a href="${url(collection)}">${escape(collection.name)}</a><span aria-hidden="true">/</span><span aria-current="page">${escape(piece.name)}</span></nav>
    <section class="focused-deck" aria-labelledby="item-name">
      <div class="focused-title"><p class="eyebrow accent">${escape(collection.name)}</p><h1 id="item-name">${escape(piece.name)}</h1></div>
      <figure class="focused-gallery state-view" data-view="closed" aria-label="Vistas de ${escape(piece.name)}">
        <div class="state-images focused-stage individual-stage">
          ${photo(piece.closed ?? piece.photo, 'data-state-image="closed" fetchpriority="high"')}
          ${piece.closed ? photo(piece.photo, 'data-state-image="open" aria-hidden="true"') : ''}
        </div><figcaption><span>Renders de referencia</span>${piece.closed ? stateButtons(piece.name, piece.closed.src, piece.photo.src) : ''}</figcaption>
      </figure>
      <div class="focused-buy">
        <p class="product-description">${escape(piece.description)}</p>
        <dl class="order-facts">
          ${Number.isFinite(piece.priceARS) ? `<div><dt>Precio final</dt><dd class="buy-price">${escape(priceLabel(piece.priceARS))}</dd></div>` : ''}
          ${piece.availability ? `<div><dt>Disponibilidad</dt><dd>${escape(piece.availability)}</dd></div>` : ''}
        </dl>
        <a class="button" id="${whatsapp ? 'open-whatsapp' : 'open-dm'}" href="${escape(whatsapp || workshop.dm)}" target="_blank" rel="noopener" aria-describedby="order-note">Consultar por ${whatsapp ? 'WhatsApp' : 'Instagram'} ${arrow}</a>
        <p id="order-note">${escape(collection.orderNote ?? 'Consultá disponibilidad y entrega.')}</p>
        <div class="order-alternatives">${whatsapp ? `<a id="open-dm" href="${workshop.dm}" target="_blank" rel="noopener">Instagram ${arrow}</a>` : ''}<button type="button" id="copy-message" hidden>Copiar mensaje</button></div>
        <p id="copy-status" role="status"></p><textarea id="inquiry-message" aria-label="Mensaje de consulta" rows="3" readonly hidden>${escape(message)}</textarea>
        <dl class="product-specs"><div><dt>Fabricación</dt><dd>Impresión 3D</dd></div>
          ${piece.dimensions ? `<div><dt>Dimensiones</dt><dd>${escape(piece.dimensions)}</dd></div>` : ''}
        </dl>
      </div>

    </section>
  ${piece.usage ? `<section class="piece-usage" aria-labelledby="usage-title"><figure>${photo(piece.photo, 'loading="lazy"')}<figcaption>Render de referencia · Pieza abierta</figcaption></figure><div><h2 id="usage-title">En uso</h2><p>${escape(piece.usage.caption)}</p></div></section>` : ''}
  </div>`;
}

function metadata(path, image, title, description) {
  const tags = [
    ['og:type', 'website'],
    ['og:locale', 'es_AR'],
    ['og:site_name', 'Valtu 3D'],
    ['og:title', title],
    ['og:description', description],
  ];
  let canonical = '';
  const origin = publicOrigin();
  if (origin && path) {
    canonical = new URL(path, origin).href;
    tags.push(['og:url', canonical], ['og:image', new URL(image.src, origin).href], ['og:image:alt', image.alt]);
  }
  return tags.map(([property, content]) => `<meta property="${property}" content="${escape(content)}">`).join('')
    + (canonical ? `<link rel="canonical" href="${escape(canonical)}">` : '');
}

export function render(page, item, path) {
  const names = { chop: 'Chop Pirata', catalog: 'Catálogo', workshop: 'El taller', contact: 'Contacto', '404': 'Página no encontrada' };
  const descriptions = { catalog: 'Colecciones y piezas de Valtu 3D para explorar y consultar.', workshop: 'Conocé cómo diseñamos, probamos e imprimimos en Córdoba.', contact: 'Contactá a Valtu 3D para consultas y proyectos de impresión 3D.' };
  const label = item?.piece ? item.piece.name + ' · ' + item.collection.name : item?.name ?? names[page];
  const title = label ? label + ' | Valtu 3D' : 'Valtu 3D · Diseño e impresión 3D en Córdoba';
  const description = page === 'chop' ? chopDescription : item?.piece?.description ?? item?.intro ?? descriptions[page] ?? 'Valtu 3D, taller de diseño e impresión 3D en Córdoba, Argentina.';
  const image = page === 'chop' ? chopViews[0] : item?.piece?.closed ?? item?.piece?.photo ?? item?.shareImage ?? { src: workshopRender, alt: 'Visualización del proceso de impresión 3D de Valtu' };
  return `<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="${escape(description)}"><title>${escape(title)}</title>${metadata(page === '404' ? null : path, image, title, description)}${page === '404' || process.env.VERCEL_ENV === 'preview' ? '<meta name="robots" content="noindex">': ''}<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2091%2095%22%20%3E%3Cpath%20fill%3D%22%23ff681d%22%20d%3D%22M5%2014%2015%208l30%2016L86%205v14L45%2040z%22%2F%3E%3Cpath%20fill%3D%22%23f3f0eb%22%20d%3D%22M5%2022l37%2021v47l-14-8V51L5%2038z%22%2F%3E%3Cpath%20fill%3D%22%23e24f21%22%20d%3D%22M48%2045l15-9v34l-15%2012z%22%2F%3E%3C%2Fsvg%3E"><link rel="stylesheet" href="/styles.css"><script defer src="/site.js"></script></head>
  <body class="valtu-route ${page === 'catalog' ? 'home catalog' : page === 'home' ? 'landing' : 'inner'}${page === 'product' || page === 'piece' || page === 'chop' ? ' product-route' : ''}"><a class="skip" href="#contenido">Saltar al contenido</a>${header(page)}
  <main id="contenido" tabindex="-1">${page === 'home' ? homePage() : page === 'catalog' ? catalogPage() : page === 'workshop' ? workshopSection() : page === 'contact' ? contactSection('h1') : page === 'chop' ? chopPage() : page === 'piece' ? individualPage(item) : item ? productPage(item) : '<section class="section shell"><h1>Página no encontrada</h1><a href="/catalogo">Volver al catálogo</a></section>'}</main>
  <footer><div class="shell footer-inner"><a class="brand" href="/" aria-label="Valtu 3D, inicio">${brand}</a><span>Diseño e impresión 3D · Córdoba, Argentina</span><nav aria-label="Navegación al pie"><a href="/catalogo">Catálogo</a><a href="/taller">El taller</a><a href="/contacto">Contacto</a><a href="${workshop.instagram}">Instagram ${arrow}</a></nav></div></footer></body></html>`;
}
