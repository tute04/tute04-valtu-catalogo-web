# Segunda edición del showroom

La referencia anterior es el commit `00ce7e2`, con su vista local conservada en `Vista-Showroom-Antes/`. Los cambios pertenecen a `showroom-editorial`.

- Navegación móvil en una fila con un menú nativo, logotipo original y flechas SVG. Michroma sigue reservada para titulares, como aproximación documentada. La información secundaria usa Arial.
- Inicio usa un registro real del taller, con reproducción a pedido y un recorte de la toma real como portada. El portfolio usa un recorte de la foto del gorrito abierto. Catálogo conserva las imágenes de estudio y muestra el precio del set. Las fichas distinguen los renders de las fotos de uso.
- Se conservaron las rutas, precios, consultas y estados de galería. Las tarjetas completas enlazan a sus fichas. Los cambios de opacidad y escala respetan la preferencia de movimiento reducido.

## Procedencia

El video corresponde al clip existente `VALTU_Reel_Studio/public/uploads/b4f5f97b-cce5-4a20-ac29-0894960abbbf.mp4`. El poster proviene de `valtu-taller-real.jpg`. Las fotos de uso reutilizan las tomas reales ya disponibles de gorrito, esfera y arbolito. Se recortaron los encuadres de gorrito y esfera. El arbolito emplea el recorte existente. El video usa `preload="none"` y controles nativos.

## Revisión local

`Vista-Showroom/Portada.html` abre la segunda edición sin servidor. El video local se incluye en la subcarpeta `fotos/`, junto a los HTML de vista previa. Los archivos de evidencia quedan excluidos del repositorio. El código y los recursos web se compilan con `npm run build` desde una copia limpia.

El archivo exacto de la tipografía oficial continúa pendiente de confirmación. No se agregaron medidas ni condiciones comerciales sin confirmar.

Chrome verificado a 320, 390 y 1440 px en las ocho rutas. Pasaron la navegación, el teclado, la reproducción manual de video, los cambios de galería, la decodificación de imágenes y las consultas interceptadas. Se comprobaron el 404, el sitemap, los metadatos y la consola. Las capturas Comparativa-390.png y Comparativa-1440.png muestran Inicio, Catálogo y Esfera antes y después. Revision-390.png y Revision-1440.png documentan las ocho páginas.
