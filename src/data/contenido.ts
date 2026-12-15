// Contenido de aceiteeltesoro.com. Todo sale de la web actual (textos en
// Desktop\MATERIAL-CLIENTES\aceite-el-tesoro\web-actual\textos.txt): no se agregan
// datos que la marca no haya publicado.
import type images from './images.json';

export type Foto = keyof typeof images;
export type LineaId = 'consumo' | 'panificacion' | 'reposteria' | 'hojaldre' | 'frituras';

export interface Producto {
  /** Dirección de la ficha: la misma de la web anterior. */
  slug: string;
  nombre: string;
  /** Nombre corto para listas (sin «Margarina»). */
  corto?: string;
  linea: LineaId;
  tipo: string;
  frase: string;
  texto: string;
  usos: string[];
  presentaciones: { valor: string; texto: string }[];
  caracteristicas: string[];
  documentos: string[];
  relacionados: string[];
  foto: Foto;
  alt: string;
}

export const LINEAS: { id: LineaId; nombre: string; texto: string }[] = [
  { id: 'consumo', nombre: 'Consumo', texto: 'Aceite y margarina para las preparaciones de todos los días.' },
  {
    id: 'panificacion',
    nombre: 'Panificación',
    texto: 'Margarinas orientadas a diferentes tipos de panes y procesos, desde productos corrientes de panadería hasta panes secos y preparaciones de alta rotación.',
  },
  {
    id: 'reposteria',
    nombre: 'Repostería',
    texto: 'Alternativas desarrolladas para ponqués, galletería, panes especiales y productos que requieren propiedades adecuadas para procesos de repostería.',
  },
  {
    id: 'hojaldre',
    nombre: 'Hojaldre',
    texto: 'Para croissants, milhojas, pasteles y otras preparaciones en las que el proceso de laminado y hojaldrado es protagonista.',
  },
  {
    id: 'frituras',
    nombre: 'Frituras',
    texto: 'Soluciones para operaciones que utilizan grasas y aceites vegetales en procesos de fritura por inmersión y otras aplicaciones profesionales.',
  },
];

const ANALISIS = 'Certificado de análisis por lote';
const KILOS = [{ valor: '15 kg', texto: 'Contenido neto' }];

export const PRODUCTOS: Producto[] = [
  {
    slug: 'aceite-el-tesoro',
    nombre: 'Aceite El Tesoro',
    linea: 'consumo',
    tipo: 'Aceite vegetal de palma · Hogar y food service',
    frase: 'Rendimiento y versatilidad para cada preparación.',
    texto:
      'El favorito de hogares, restaurantes y chefs por su pureza, rendimiento y sabor natural. Elaborado con aceite 100% de palma, libre de colesterol y con un alto punto de humo de 230 °C, es perfecto para freír, cocinar y preparar tus mejores recetas sin alterar el sabor de los alimentos. Gracias a su estabilidad térmica y sus antioxidantes naturales, ofrece mayor duración y economía en cada uso.',
    usos: ['Cocinar', 'Freír', 'Recetas cotidianas', 'Operación de food service'],
    presentaciones: [
      { valor: '220 ml', texto: 'Presentación práctica y versátil para tiendas y promociones. Ideal como muestra o producto de impulso.' },
      { valor: '450 ml', texto: 'Ideal para porciones pequeñas. Control de cantidad sin perder calidad y perfecta para el uso diario.' },
      { valor: '900 ml', texto: 'Ideal para hogares pequeños y medianos. Envase práctico para uso diario.' },
      { valor: '3 litros', texto: 'Perfecta para familias numerosas y negocios gastronómicos. Equilibrio entre economía y duración.' },
      { valor: '20 litros', texto: 'El Tesoro Chef, el bidón para restaurantes, hoteles y comedores industriales. Máximo rendimiento y estabilidad a 230 °C.' },
    ],
    caracteristicas: ['Aceite de palma', 'Punto de humo informado: 230 °C', 'Versátil para cocinar y freír', 'Libre de colesterol', 'Disponible en diferentes presentaciones'],
    documentos: [ANALISIS],
    relacionados: ['margarina-mesa-y-cocina', 'oleina-de-palma', 'fritta'],
    foto: 'aceite-botella',
    alt: 'Botella de Aceite El Tesoro',
  },
  {
    slug: 'margarina-mesa-y-cocina',
    nombre: 'Margarina El Tesoro Mesa & Cocina',
    corto: 'Mesa & Cocina',
    linea: 'consumo',
    tipo: 'Margarina de consumo · Mesa y cocina',
    frase: 'Cremosa, versátil y hecha para disfrutar cada receta.',
    texto: 'Cremosa, natural y 100% vegetal. Ideal para untar, cocinar o acompañar tus recetas favoritas. Libre de colesterol y con certificación Kosher.',
    usos: ['Untar', 'Cocinar', 'Acompañar preparaciones'],
    presentaciones: [{ valor: 'Consumo', texto: 'Formato de mesa y cocina' }],
    caracteristicas: ['100% vegetal', 'Cremosa', 'Libre de colesterol', 'Certificación Kosher'],
    documentos: ['Certificación Kosher'],
    relacionados: ['aceite-el-tesoro', 'margarina-multiproposito', 'margarina-reposteria'],
    foto: 'mesa-cocina',
    alt: 'Margarina El Tesoro Mesa & Cocina',
  },
  {
    slug: 'el-tesoro-suave',
    nombre: 'El Tesoro Suave',
    linea: 'panificacion',
    tipo: 'Margarina industrial · Panificación',
    frase: 'Una alternativa versátil para la panadería diaria.',
    texto:
      'Esta margarina está concebida para elaborar toda clase de productos de panadería corrientes, tales como panes, ponqués y galletas que tengan un bajo contenido de grasa. 100% vegetal.',
    usos: ['Panes', 'Ponqués', 'Galletas'],
    presentaciones: KILOS,
    caracteristicas: ['100% vegetal'],
    documentos: [ANALISIS],
    relacionados: ['margarina-pan', 'margarina-dorado', 'margarina-reposteria'],
    foto: 'suave',
    alt: 'Caja de margarina industrial El Tesoro Suave, 15 kg',
  },
  {
    slug: 'margarina-pan',
    nombre: 'El Tesoro Pan',
    linea: 'panificacion',
    tipo: 'Margarina industrial · Panificación',
    frase: 'Desarrollada para procesos de panificación.',
    texto: 'Este producto está diseñado para elaborar panes secos de corteza dura y rápida rotación. 100% vegetal.',
    usos: ['Panificación', 'Panes secos', 'Panes de corteza dura'],
    presentaciones: KILOS,
    caracteristicas: ['100% vegetal'],
    documentos: [ANALISIS],
    relacionados: ['el-tesoro-suave', 'margarina-dorado', 'margarina-real'],
    foto: 'pan',
    alt: 'Caja de margarina industrial El Tesoro Pan, 15 kg',
  },
  {
    slug: 'margarina-dorado',
    nombre: 'El Tesoro Dorado',
    linea: 'panificacion',
    tipo: 'Margarina industrial · Panificación',
    frase: 'Una solución para procesos de panificación de alta rotación.',
    texto: 'Este producto está diseñado para elaborar panes de corteza dura y alta rotación. 100% vegetal.',
    usos: ['Panes de corteza dura', 'Producción de alta rotación'],
    presentaciones: KILOS,
    caracteristicas: ['100% vegetal'],
    documentos: [ANALISIS],
    relacionados: ['margarina-alinado', 'margarina-real', 'margarina-pan'],
    foto: 'dorado',
    alt: 'Caja de margarina industrial El Tesoro Dorado, 15 kg',
  },
  {
    slug: 'margarina-alinado',
    nombre: 'El Tesoro Aliñado',
    linea: 'panificacion',
    tipo: 'Margarina industrial · Panificación',
    frase: 'Desarrollado para aplicaciones profesionales de panificación.',
    texto: 'Este producto está diseñado para elaborar panes de corteza dura y alta rotación. 100% vegetal.',
    usos: ['Panes de corteza dura', 'Producción de alta rotación'],
    presentaciones: KILOS,
    caracteristicas: ['100% vegetal'],
    documentos: [ANALISIS],
    relacionados: ['margarina-dorado', 'margarina-real', 'margarina-pan'],
    foto: 'alinado',
    alt: 'Caja de margarina industrial El Tesoro Aliñado, 15 kg',
  },
  {
    slug: 'margarina-real',
    nombre: 'El Tesoro Real',
    linea: 'panificacion',
    tipo: 'Margarina industrial · Panificación',
    frase: 'Una solución profesional para panificación.',
    texto: 'Este producto está diseñado para elaborar panes de corteza dura y alta rotación. 100% vegetal.',
    usos: ['Panes de corteza dura', 'Producción de alta rotación'],
    presentaciones: KILOS,
    caracteristicas: ['100% vegetal'],
    documentos: [ANALISIS],
    relacionados: ['margarina-dorado', 'margarina-alinado', 'margarina-pan'],
    foto: 'real',
    alt: 'Caja de margarina industrial El Tesoro Real, 15 kg',
  },
  {
    slug: 'margarina-multiproposito',
    nombre: 'El Tesoro Multipropósito',
    linea: 'reposteria',
    tipo: 'Margarina industrial · Multipropósito',
    frase: 'Versatilidad para diferentes procesos de producción.',
    texto:
      'El Tesoro Multipropósito es una margarina industrial elaborada a partir de aceites vegetales emulsionados con agua y agentes emulsificantes. Una alternativa desarrollada para atender diferentes aplicaciones profesionales dentro de procesos de producción alimentaria.',
    usos: ['Aplicaciones profesionales de producción alimentaria'],
    presentaciones: KILOS,
    caracteristicas: ['100% vegetal'],
    documentos: [ANALISIS],
    relacionados: ['margarina-reposteria', 'el-tesoro-suave', 'margarina-hojaldre'],
    foto: 'multiproposito',
    alt: 'Caja de margarina industrial El Tesoro Multipropósito, 15 kg',
  },
  {
    slug: 'margarina-reposteria',
    nombre: 'El Tesoro Repostería',
    linea: 'reposteria',
    tipo: 'Margarina industrial · Repostería',
    frase: 'Una margarina desarrollada para creaciones que exigen calidad.',
    texto:
      'Diseñada para elaborar ponqués de alta calidad, galletería fina esponjosa, panes especiales y, en general, cualquier mezcla para especialidades de panadería. 100% vegetal.',
    usos: ['Ponqués', 'Galletería fina', 'Panes especiales', 'Preparaciones de panadería'],
    presentaciones: KILOS,
    caracteristicas: ['100% vegetal'],
    documentos: [ANALISIS],
    relacionados: ['margarina-multiproposito', 'el-tesoro-suave', 'margarina-hojaldre'],
    foto: 'reposteria',
    alt: 'Caja de margarina industrial El Tesoro Repostería, 15 kg',
  },
  {
    slug: 'margarina-hojaldre',
    nombre: 'El Tesoro Hojaldre',
    linea: 'hojaldre',
    tipo: 'Margarina industrial · Hojaldre y croissant',
    frase: 'Para productos donde cada capa importa.',
    texto:
      'Especialmente para la preparación de pastas de croissant, milhojas, pasteles gloria y, en general, toda clase de productos que requieran pastas hojaldradas de alta calidad. 100% vegetal.',
    usos: ['Croissants', 'Milhojas', 'Pasteles', 'Masas hojaldradas'],
    presentaciones: KILOS,
    caracteristicas: ['100% vegetal'],
    documentos: [ANALISIS],
    relacionados: ['margarina-reposteria', 'margarina-multiproposito', 'margarina-real'],
    foto: 'hojaldre',
    alt: 'Caja de margarina industrial El Tesoro Hojaldre, 15 kg',
  },
  {
    slug: 'oleina-de-palma',
    nombre: 'Oleína de Palma',
    linea: 'frituras',
    tipo: 'Aceite líquido comestible RBD · Industrial',
    frase: 'Una solución versátil para aplicaciones profesionales e industriales.',
    texto:
      'Aceite líquido comestible refinado, blanqueado, desodorizado y fraccionado en filtros de alta presión, obtenido por extracción mecánica del mesocarpio del fruto de palma africana.',
    usos: ['Frituras de productos comestibles', 'Base para formulaciones de margarinas', 'Shortening', 'Mantecas', 'Aplicaciones oleoquímicas'],
    presentaciones: [
      { valor: 'Carrotanque', texto: 'Despacho a granel' },
      { valor: 'Tambor metálico 55 gal', texto: 'Aproximadamente 190 kg por tambor' },
      { valor: 'Isotanque', texto: 'Contenedor tipo isotanque' },
      { valor: 'Otras condiciones', texto: 'Según acuerdo comercial' },
    ],
    caracteristicas: [
      'Refinada, blanqueada y desodorizada',
      'Fraccionada en filtros de alta presión',
      'Obtenida del fruto de palma africana',
      'Vida útil de un año bajo condiciones controladas de almacenamiento',
    ],
    documentos: ['Certificado de análisis por lote de producción', 'Certificación Kosher', 'Registro sanitario RSAF18I2505'],
    relacionados: ['fritta', 'grassa', 'aceite-el-tesoro'],
    foto: 'oleina',
    alt: 'Oleína de palma en un contenedor de 1.000 litros',
  },
  {
    slug: 'fritta',
    nombre: 'El Tesoro Fritta',
    linea: 'frituras',
    tipo: 'Grasa vegetal · Fritura y horneo',
    frase: 'Una solución para procesos profesionales de fritura.',
    texto: 'Está concebida en procesos de fritura por inmersión y lubricación de bases para horneo, con buen punto de humo.',
    usos: ['Fritura por inmersión', 'Lubricación de bases para horneo'],
    presentaciones: KILOS,
    caracteristicas: ['Producto sólido para procesos térmicos'],
    documentos: [ANALISIS],
    relacionados: ['grassa', 'oleina-de-palma', 'aceite-el-tesoro'],
    foto: 'fritta',
    alt: 'Caja de grasa vegetal El Tesoro Fritta, 15 kg',
  },
  {
    slug: 'grassa',
    nombre: 'El Tesoro Grassa',
    linea: 'frituras',
    tipo: 'Grasa vegetal industrial · Fritura y desmolde',
    frase: 'Funcionalidad para diferentes aplicaciones industriales.',
    texto:
      'En procesos de frituras industriales por inmersión, se usa como agente desmoldante y como lubricante en latas de panificación. Su punto de fusión la hace manejable en todas sus aplicaciones, suave y cremosa.',
    usos: ['Frituras industriales por inmersión', 'Agente desmoldante', 'Lubricación de latas de panificación'],
    presentaciones: KILOS,
    caracteristicas: ['Consistencia suave y cremosa', 'Punto de fusión manejable'],
    documentos: [ANALISIS],
    relacionados: ['fritta', 'oleina-de-palma', 'margarina-pan'],
    foto: 'grassa',
    alt: 'Caja de grasa vegetal industrial El Tesoro Grassa, 15 kg',
  },
];

export const producto = (slug: string) => {
  const p = PRODUCTOS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Producto desconocido: ${slug}`);
  return p;
};
export const deLinea = (id: LineaId) => PRODUCTOS.filter((p) => p.linea === id);
export const linea = (id: LineaId) => LINEAS.find((l) => l.id === id)!;

export const HOME = {
  titulo: ['Calidad que', 'alimenta', 'confianza.'],
  texto: 'Aceites, margarinas y grasas vegetales desarrollados para acompañar las necesidades del hogar, la gastronomía y la industria.',
  texto2: 'En El Tesoro combinamos calidad, funcionalidad y versatilidad en un portafolio pensado para quienes cocinan, transforman y producen todos los días.',
  confianza: ['Industria colombiana', 'Productos 100% de origen vegetal', 'Soluciones para hogar e industria', 'Certificación Kosher en productos aplicables'],
  portafolio:
    'Desde la cocina de cada hogar hasta los procesos de producción de panaderías, restaurantes e industrias de alimentos, nuestro portafolio ofrece soluciones para diferentes aplicaciones y escalas de operación.',
  productos: 'Productos desarrollados para distintas necesidades, desde formatos prácticos para el consumidor hasta soluciones destinadas a procesos profesionales e industriales.',
  profesionales:
    'Cada proceso requiere desempeño, funcionalidad y consistencia. Por eso El Tesoro cuenta con un portafolio dirigido a panaderías, reposterías, restaurantes, food service e industrias de alimentos.',
  profesionales2: 'Nuestro propósito es acompañar a nuestros clientes en la selección de la alternativa que mejor responda a las necesidades de su operación.',
};

/** Portada: «Un Tesoro para cada necesidad». */
export const SEGMENTOS = [
  {
    titulo: 'Para tu hogar',
    texto: 'Productos prácticos y versátiles para cocinar, freír, preparar y acompañar las recetas de todos los días.',
    href: '/catalogo/#consumo',
    enlace: 'Productos para el hogar',
  },
  {
    titulo: 'Para tu negocio',
    texto: 'Soluciones orientadas a restaurantes, hoteles, panaderías, cafeterías, cocinas institucionales y establecimientos gastronómicos que requieren rendimiento y consistencia.',
    href: '/food-service/',
    enlace: 'Food Service',
  },
  {
    titulo: 'Para panadería y repostería',
    texto: 'Margarinas vegetales desarrolladas para diferentes preparaciones de panificación, galletería, ponqués, panes especiales, croissants y productos hojaldrados.',
    href: '/industria/#panificacion',
    enlace: 'Margarinas profesionales',
  },
  {
    titulo: 'Para la industria',
    texto: 'Aceites, oleínas, margarinas y grasas vegetales para procesos de transformación, fritura, formulación y producción alimentaria.',
    href: '/industria/',
    enlace: 'Soluciones para industria',
  },
];

/** Portada: productos destacados (los mismos de la web anterior). */
export const DESTACADOS = ['aceite-el-tesoro', 'margarina-mesa-y-cocina', 'margarina-multiproposito', 'oleina-de-palma', 'fritta', 'grassa'];

export const CALIDAD = {
  titulo: 'Calidad documentada en cada lote',
  frase: 'Información clara para compras, producción y control de calidad.',
  intro:
    'Construimos relaciones comerciales basadas en calidad, cumplimiento y servicio. Cada producto cuenta con la documentación aplicable para respaldar su uso en hogares, cocinas profesionales e industria.',
  portada: 'Trabajamos para ofrecer productos con características consistentes y documentación técnica que permita a nuestros clientes tomar decisiones con mayor confianza.',
  pilares: ['Control de calidad', 'Certificaciones aplicables', 'Certificados de análisis', 'Fichas técnicas', 'Trazabilidad', 'Atención comercial y técnica'],
  respaldo: [
    { titulo: 'Trazabilidad', dato: 'Certificado de análisis por lote', texto: 'Disponible para cada lote de producción.' },
    { titulo: 'Certificación', dato: 'Kosher', texto: 'Oleína de Palma y Margarina Mesa & Cocina.' },
    { titulo: 'Registro', dato: 'RSAF18I2505', texto: 'Registro sanitario de la Oleína de Palma.' },
  ],
  atributos: [
    'Margarinas y grasas 100% de origen vegetal',
    'Aceite y margarina de mesa libres de colesterol',
    'Punto de humo informado de 230 °C en Aceite El Tesoro',
    'Vida útil de un año para la Oleína bajo condiciones controladas',
  ],
};

/** El Tesoro Chef: el bidón de 20 litros, producto insignia para hoteles y
    restaurantes (pedido del cliente, 15-dic-2026). Datos de la etiqueta. */
export const CHEF = {
  nombre: 'El Tesoro Chef',
  label: 'Bidón de 20 litros',
  lead: 'Nuestro producto insignia para hoteles y restaurantes.',
  texto: 'Aceite vegetal de palma con alto punto de humo, ideal para todo tipo de cocción y fritura.',
  datos: [
    { valor: '20 L', texto: 'Contenido neto' },
    { valor: '230 °C', texto: 'Punto de humo informado' },
    { valor: '0 g', texto: 'Colesterol' },
  ],
  alt: 'Bidón de 20 litros de aceite vegetal El Tesoro Chef',
};

export const FOOD_SERVICE = {
  intro:
    'Un restaurante, hotel, panadería o cocina institucional necesita productos que respondan a una operación diaria y constante. El Tesoro ofrece alternativas en aceites, margarinas y grasas vegetales para profesionales de la gastronomía y negocios de alimentos.',
  profesionales: 'Nuestro portafolio permite atender diferentes aplicaciones de cocina, fritura, panadería y producción gastronómica.',
  clientes: ['Restaurantes', 'Hoteles', 'Panaderías', 'Cafeterías', 'Catering', 'Comedores institucionales', 'Cadenas gastronómicas', 'Cocinas industriales'],
  produccion:
    'Pan, galletas, ponqués, croissants, hojaldres y otras preparaciones requieren productos adaptados al proceso. Nuestra línea profesional ofrece diferentes alternativas para estas aplicaciones.',
};

export const INDUSTRIA = {
  intro:
    'El Tesoro ofrece un portafolio dirigido a profesionales e industrias que utilizan aceites, margarinas y grasas vegetales como parte de sus procesos productivos: panificación, repostería, frituras, horneo, formulaciones alimentarias y otros procesos industriales.',
  lineas: [
    { id: 'panificacion', titulo: 'Panificación', productos: ['el-tesoro-suave', 'margarina-pan', 'margarina-dorado', 'margarina-alinado', 'margarina-real'] },
    { id: 'reposteria', titulo: 'Repostería', productos: ['margarina-reposteria', 'margarina-multiproposito'] },
    { id: 'hojaldre', titulo: 'Hojaldres y especialidades', productos: ['margarina-hojaldre'] },
    { id: 'frituras', titulo: 'Frituras y procesos térmicos', productos: ['oleina-de-palma', 'fritta', 'grassa'] },
  ] as { id: LineaId; titulo: string; productos: string[] }[],
  proceso:
    'Cada operación tiene variables diferentes. Cuéntanos qué producto elaboras, cuál es tu consumo, cómo es tu proceso y qué tipo de solución estás buscando. Nuestro equipo comercial podrá orientarte dentro del portafolio disponible y estudiar tus requerimientos.',
};

export const NOSOTROS = {
  intro:
    'El Tesoro es una marca colombiana de aceites, margarinas y grasas vegetales orientada a atender las necesidades del consumidor, los profesionales de la gastronomía y diferentes procesos de la industria alimentaria.',
  intro2: 'Nuestro portafolio comprende soluciones para cocinar, freír, panificar, elaborar productos de repostería y desarrollar procesos profesionales e industriales.',
  mercados:
    'Entendemos que las necesidades de un hogar son distintas a las de una panadería, un restaurante o una industria. Por eso nuestro portafolio combina presentaciones de consumo con alternativas profesionales y productos destinados a operaciones de mayor escala.',
  objetivo:
    'El objetivo es claro: ofrecer a cada cliente una alternativa adecuada para su aplicación y construir relaciones comerciales basadas en calidad, cumplimiento y servicio.',
  momentos: [
    { titulo: 'En el hogar', texto: 'Aceite y margarina para las preparaciones cotidianas.' },
    { titulo: 'Restaurantes y food service', texto: 'Soluciones dirigidas a operaciones que requieren eficiencia y rendimiento.' },
    { titulo: 'Panadería y repostería', texto: 'Margarinas diseñadas para diferentes tipos de producto y proceso.' },
    { titulo: 'En la industria', texto: 'Oleínas, margarinas y grasas vegetales destinadas a aplicaciones específicas.' },
  ],
  gruppo:
    'El Tesoro forma parte del ecosistema empresarial de Morano Gruppo, integrando una visión orientada al desarrollo de negocios, la industria y la construcción de relaciones comerciales de largo plazo.',
  crecer: 'Si eres distribuidor, restaurante, hotel, panadería, industria, supermercado o comercializador, queremos conocer tu negocio.',
};

/** Opciones del formulario de contacto (las de la web anterior). */
export const FORM = {
  negocios: ['Distribuidor', 'Restaurante', 'Hotel', 'Panadería', 'Industria', 'Supermercado', 'Comercializador', 'Otro'],
  motivos: ['Solicitar cotización', 'Solicitar muestra', 'Ficha técnica', 'Quiero distribuir El Tesoro', 'Asesoría comercial'],
};
