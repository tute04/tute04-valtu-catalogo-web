const photo = (name, label, alt) => ({ src: '/fotos/' + name + '.jpg', label, alt });

export const workshop = {
  processVideo: '/fotos/taller-proceso.mp4',
  processPoster: '/fotos/taller-proceso-poster.jpg',
  instagram: 'https://www.instagram.com/valtu3d/',
  dm: 'https://ig.me/m/valtu3d',
  whatsapp: '5493515446715',
  keychains: [],
};

const open = photo('navidad-referencia-abierto', 'Set abierto', 'Gorrito, arbolito y esfera con sus compartimentos abiertos');
const closed = photo('navidad-referencia-cerrado', 'Set cerrado', 'Gorrito, arbolito y esfera cerrados');

export const collections = [{
  slug: 'valtu-navidad',
  name: 'Valtu Navidad',
  collectionLabel: 'Colección Navidad',
  headline: ['El packaging', 'es parte', 'del regalo.'],
  intro: 'Tres piezas impresas en 3D para guardar una sorpresa y seguir usando después de abrirla.',
  priceARS: 34900,
  availability: null,
  delivery: null,
  orderNote: 'Disponibilidad y entrega: coordinamos por WhatsApp.',
  message: '¡Hola, Valtu 3D! Me interesa el set de 3 piezas de Valtu Navidad. ¿Hay disponibilidad? ¿Cómo coordinamos la entrega? Gracias.',
  campaign: { open: open.src, closed: closed.src },
  cover: open,
  shareImage: closed,
  editorial: { src: '/fotos/valtu-navidad-editorial.webp', alt: 'Gorrito, arbolito y esfera de la colección Valtu Navidad' },
  gallery: [closed],
  pieces: [
    {
      name: 'Gorrito',
      slug: 'gorrito',
      orderName: 'el gorrito',
      priceARS: 16900,
      action: 'Levantá la tapa',
      usage: { src: '/fotos/gorrito-uso.jpg', alt: 'Gorrito real con la tapa levantada y el interior del alhajero a la vista', caption: 'El gorrito abierto deja el alhajero a mano.' },
      description: 'La base del gorrito queda como alhajero para tener a mano anillos y otros accesorios.',
      dimensions: null,
      photo: photo('gorrito-referencia-abierto', 'Gorrito abierto', 'Tapa roja estriada inclinada detrás del alhajero blanco'),
      closed: photo('gorrito-referencia-cerrado', 'Gorrito cerrado', 'Tapa roja con pompón blanco asentada sobre el alhajero blanco'),
    },
    {
      name: 'Arbolito',
      slug: 'arbolito',
      orderName: 'el arbolito',
      priceARS: 12900,
      action: 'Giralo desde la base',
      usage: { src: '/fotos/arbolito-uso.png', alt: 'Arbolito real con la base separada y anillos en su interior', caption: 'La base separada deja el compartimento a la vista.' },
      description: 'Desenroscá la base para descubrir el compartimento. Volvé a cerrarlo para usarlo como adorno.',
      dimensions: null,
      photo: photo('arbolito-referencia-abierto', 'Arbolito abierto', 'Arbolito verde con estrella blanca y base blanca separada'),
      closed: photo('arbolito-referencia-cerrado', 'Arbolito cerrado', 'Arbolito verde con estrella blanca apoyado sobre su base blanca'),
    },
    {
      name: 'Esfera',
      slug: 'esfera',
      orderName: 'la esfera',
      priceARS: 9800,
      action: 'Desenroscala y colgala',
      usage: { src: '/fotos/esfera-uso.jpg', alt: 'Las dos mitades de la esfera real separadas, con la rosca y la hebilla a la vista', caption: 'Las mitades separadas muestran la rosca y el espacio interior.' },
      description: 'Las dos mitades se separan para guardar una sorpresa. Volvé a enroscarlas y colgá la esfera del ojal.',
      dimensions: null,
      photo: photo('esfera-referencia-abierta', 'Esfera abierta', 'Tapa roja roscada con ojal blanco junto a la mitad inferior con cinturón y hebilla'),
      closed: photo('esfera-referencia-cerrada', 'Esfera cerrada', 'Esfera roja cerrada con cinturón negro, hebilla blanca y ojal blanco integrado'),
    },
  ],
}];
