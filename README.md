# Valtu 3D

Catálogo web del taller de diseño e impresión 3D de Córdoba. Incluye la portada, el catálogo, la ficha de Valtu Navidad y la página del taller.

## Desarrollo local

Requiere Node.js 22 o posterior. Ejecutá `npm start` y abrí `http://127.0.0.1:4173/`. El proyecto no tiene dependencias externas de npm.

Para generar el sitio estático, ejecutá `npm run build`. La salida queda en `dist/` y se puede servir con `npm run preview:production`. El build exige una carpeta de salida nueva. Para una segunda prueba podés usar `npm run build -- dist-revision` y `npm run preview:production -- dist-revision`.

## Edición

Editá colecciones, precios, disponibilidad, entrega y contacto comercial en `catalogo.mjs`. Los recursos web se guardan en `public/`. Definí `PUBLIC_SITE_URL` con el dominio HTTPS confirmado cuando corresponda generar el canónico y las URLs de Open Graph. Michroma se usa de forma provisoria y su licencia está incluida.

La consulta abre un borrador en WhatsApp. El sitio no envía mensajes ni procesa pagos.
