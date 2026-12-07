# Propuesta de showroom · Valtu 3D

## Diseño y alcance

Revisé la portada publicada y el repositorio local a partir de `19ae96d`. La propuesta conserva la marca dibujada en SVG y el render del proceso, amplía su escala y organiza Inicio en colección, piezas, trabajos, proceso y contacto. El portfolio documenta el proyecto propio Valtu Navidad. El fondo cálido distingue ese caso del catálogo en grafito. Todas las piezas y la escena del taller se identifican como renders o visualizaciones.

El catálogo mantiene el set y suma fichas individuales con enlace propio, galería abierta y cerrada, características, precio y consulta por WhatsApp. Los precios conservados son ARS 34.900 para el set, ARS 16.900 para el gorrito, ARS 12.900 para el arbolito y ARS 9.800 para la esfera. La disponibilidad y la entrega se coordinan por WhatsApp. Las medidas solo se muestran cuando se completan en el catálogo.

## Datos y publicación

`catalogo.mjs` centraliza los datos y `routes.mjs` genera las rutas de colecciones y piezas para el servidor, el build estático, el sitemap y la vista sin servidor. No hay dependencias nuevas. Las imágenes fuera de la primera pantalla se cargan bajo demanda. Los controles conservan el foco y respetan la preferencia de movimiento reducido.

Vercel queda configurado como proyecto estático con `npm run build`, salida `dist`, rutas limpias y 404. El build usa `PUBLIC_SITE_URL` o el alias de producción de Vercel para generar canónicos, URLs absolutas de Open Graph, sitemap y robots. En Preview se indica `noindex`. Abrí `Vista-Showroom/Portada.html` para revisar la propuesta sin servidor. Para regenerarla, ejecutá `node vista-previa.mjs Vista-Showroom`. Para servir una compilación local en una carpeta nueva, usá `npm run build -- dist-revision` y `npm run preview:production -- dist-revision`. La propuesta queda local hasta revisar y aprobar. [Configuración de Vercel](https://vercel.com/docs/project-configuration/vercel-json)

## Pruebas

En Chrome a 320, 390 y 1440 px, se revisaron Inicio, Catálogo, la ficha del set, las tres fichas individuales, Taller y Contacto. Las pruebas incluyeron navegación con teclado, decodificación de imágenes, detección de desborde horizontal, controles de galería, los cuatro precios, mensajes de WhatsApp con navegación externa interceptada y atribución UTM. Se comprobó el 404 HTTP, el sitemap de ocho URLs, robots.txt, canónico sin UTM y ausencia de excepciones JavaScript. Capturas en `Vista-Showroom/`.

## Posible integración con VALTU OS y Supabase

Mantener el catálogo estático por ahora. Si aumenta la frecuencia de cambios, usar VALTU OS como fuente que aprueba datos comerciales y publicar una copia de solo lectura con slugs, textos, imágenes, precios y disponibilidad explícitamente públicos. El generador puede consumir ese contrato al compilar y conservar la última versión válida si la fuente no responde. Si se elige Supabase, separar el esquema de publicación de pedidos, costos e información de clientes. Probar con datos de revisión, permisos mínimos y RLS antes de conectar un entorno real. Ninguna base fue modificada. [Documentación de seguridad de la Data API](https://supabase.com/docs/guides/api/securing-your-api)

## Pendientes

- Confirmar el archivo de la tipografía oficial. El código conserva Michroma como fuente provisoria.
- Sumar otros proyectos con material y permiso verificados. El portfolio actual muestra un proyecto propio.
- Confirmar dimensiones de las piezas armadas antes de publicarlas.
- Vincular la capa de eventos de WhatsApp a un proveedor cuando exista uno aprobado. Los clics del set y cada pieza quedan como eventos locales, sin medir mensajes enviados o ventas.
- Validar el alias, Open Graph y el 404 en un Preview de Vercel cuando se autorice usar ese entorno.
