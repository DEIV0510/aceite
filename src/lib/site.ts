// Datos generales del sitio (aceiteeltesoro.com).
export const SITE = {
  url: 'https://aceiteeltesoro.com',
  // Etiqueta de Google de la web anterior (Site Kit): se conserva para no perder las estadísticas.
  // Solo se carga en el dominio real (no cuentan las vistas previas ni las pruebas locales).
  gaId: 'GT-TB6T2CZN',
  gaHost: 'aceiteeltesoro.com',
  nombre: 'El Tesoro',
  lema: 'Despierta el Sabor',
  descripcion:
    'Marca colombiana de aceites, margarinas y grasas vegetales para el hogar, la gastronomía y la industria alimentaria. Una marca de Morano Gruppo.',
  // Área comercial: el WhatsApp de la web anterior (Joinchat).
  whatsapp: '573185162999',
  telefono: '+57 318 516 2999',
  telefonoHref: 'tel:+573185162999',
  gruppoUrl: 'https://moranogruppo.com/',
  // Oficina (dada por el cliente el 15-dic-2026; la misma de Morano Gruppo y Morano Oleo).
  direccion: 'Cra 1C No. 22-58, Oficina 301',
  edificio: 'Edificio Bahía Centro',
  ciudad: 'Santa Marta, Magdalena, Colombia',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Edificio+Bahia+Centro+Carrera+1C+22-58+Santa+Marta+Colombia',
};

/** Enlace de WhatsApp con el mensaje ya escrito. */
export const wa = (texto: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;

/** Menú principal (las mismas secciones de la web anterior). */
export const NAV: { href: string; label: string; externo?: boolean; sub?: { href: string; label: string; texto: string }[] }[] = [
  { href: '/nosotros/', label: 'Nosotros' },
  { href: '/catalogo/', label: 'Catálogo' },
  { href: '/industria/', label: 'Industria' },
  { href: '/food-service/', label: 'Food Service' },
  { href: '/calidad/', label: 'Calidad' },
];
