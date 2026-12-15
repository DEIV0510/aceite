// Optimiza las fotografías de El Tesoro (descargadas de aceiteeltesoro.com y del
// material de Morano Gruppo, en Desktop\MATERIAL-CLIENTES\aceite-el-tesoro\web-actual\fotos).
// Solo cambia formato y tamaño: no recorta ni retoca (salvo LIMPIAR, abajo). Los envases con fondo
// transparente (cajas y margarina de mesa) se asientan sobre blanco.
// Salida: public/img/<nombre>-<ancho>.{avif,webp,jpg} + src/data/images.json.
//
// Uso: npm run images  [carpeta de originales]
import sharp from 'sharp';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.argv[2] || join(homedir(), 'Desktop', 'MATERIAL-CLIENTES', 'aceite-el-tesoro', 'web-actual', 'fotos');
const OUT = join(root, 'public', 'img');
mkdirSync(OUT, { recursive: true });

// Versión corta del contenido: va como ?v= en las URL, así un celular que guardó
// una versión anterior con el mismo nombre (caché de 30 días) descarga la nueva.
const hash = (buf) => createHash('md5').update(buf).digest('hex').slice(0, 8);

// nombre → [archivo original, tipo]. Tipos: hero (pantalla completa), foto, envase
// (render de producto: se asienta sobre blanco y se muestra entero).
const PHOTOS = {
  // Portada de la web actual: frutos de palma y aceite
  'palma': ['2026_08_hero-palma.avif', 'hero'],
  // Aceite El Tesoro
  'aceite-etiqueta': ['el-tesoro-etiqueta-nueva-2026-11.jpeg', 'foto'], // etiqueta nueva (nov-2026), pieza vertical completa
  'aceite-botella': ['2025_11_img40.jpg', 'foto'],
  // El Tesoro Chef, bidón de 20 L con la etiqueta nueva (enviada por el cliente, 15-dic-2026)
  'chef': ['2026-12-15_bidon-chef-20l.webp', 'foto'],
  'aceite-familia': ['2025_11_img67.jpg', 'foto'],
  // Despacho: cajas El Tesoro en el contenedor (foto enviada por el cliente, 2-dic-2026)
  'despacho': ['2026-12-02_exportacion-montacargas-el-tesoro.jpeg', 'foto'],
  // Productos
  'mesa-cocina': ['2026_10_Margarina-EL-TEsoro-Mesa-y-Cocina.png', 'foto'],
  'oleina': ['2026_10_Oleina.jpeg', 'foto'],
  'suave': ['2026_10_El-Tesoro-Suave.png', 'envase'],
  'pan': ['2026_10_El-Tesoro-Pan.png', 'envase'],
  'dorado': ['2026_10_Margarina-Dorado.png', 'envase'],
  'alinado': ['2026_10_EL-Tesoro-Alinado.png', 'envase'],
  'real': ['2026_10_El-tesoro-real.png', 'envase'],
  'multiproposito': ['2026_10_El-tesoro-multiproposito.png', 'envase'],
  'reposteria': ['2026_10_El-tesoro-reposteria.png', 'envase'],
  'hojaldre': ['2026_10_Hojaldre.jpeg', 'envase'],
  'fritta': ['2026_10_Fritta-el-tesoro.png', 'envase'],
  'grassa': ['2026_10_El-tesoro-Grassa.png', 'envase'],
};
// Restos del recorte que traen los originales, lejos de la caja (una rayita roja
// abajo, una sombra suelta arriba): se tapan de blanco. [x, y, ancho, alto] en
// píxeles del original; entre el resto y la caja hay blanco puro.
const LIMPIAR = {
  'dorado': [160, 562, 30, 8],
  'alinado': [124, 562, 30, 8],
  'real': [126, 562, 30, 8],
  'multiproposito': [108, 562, 30, 8],
  'reposteria': [0, 0, 688, 42],
};
const WIDTHS = { hero: [960, 1440, 1920, 2560], foto: [640, 960, 1280], envase: [480, 720] };

// ONLY=nombre1,nombre2 npm run images → procesa solo esas fotos y conserva el resto
// del manifiesto (las que ya no están en PHOTOS se quitan).
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const MANIFEST = join(root, 'src', 'data', 'images.json');
const previous = ONLY && existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const manifest = {};
for (const [name, [file, kind]] of Object.entries(PHOTOS)) {
  if (ONLY && !ONLY.includes(name)) {
    if (previous[name]) manifest[name] = previous[name];
    continue;
  }
  const input = join(SRC, file);
  if (!existsSync(input)) throw new Error(`Falta el original: ${file}`);
  // Todo se asienta sobre blanco (los envases tienen fondo transparente; la foto
  // de portada trae canal alfa aunque es opaca).
  let base = await sharp(input).rotate().flatten({ background: '#ffffff' }).png().toBuffer();
  const tapa = LIMPIAR[name];
  if (tapa) {
    const [left, top, w, h] = tapa;
    base = await sharp(base)
      .composite([{ input: { create: { width: w, height: h, channels: 3, background: '#ffffff' } }, left, top }])
      .png()
      .toBuffer();
  }
  const meta = await sharp(base).metadata();
  const { width, height } = meta;
  const widths = [...new Set(WIDTHS[kind].map((w) => Math.min(w, width)))];
  const { dominant } = await sharp(base).stats();
  const color = `#${[dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  for (const w of widths) {
    const pipe = sharp(base).resize({ width: w, withoutEnlargement: true });
    await pipe.clone().avif({ quality: 52, effort: 6 }).toFile(join(OUT, `${name}-${w}.avif`));
    await pipe.clone().webp({ quality: 76, effort: 6 }).toFile(join(OUT, `${name}-${w}.webp`));
    await pipe.clone().jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(join(OUT, `${name}-${w}.jpg`));
  }
  manifest[name] = { width, height, widths, color, v: hash(tapa ? Buffer.concat([readFileSync(input), Buffer.from(tapa.join())]) : readFileSync(input)), ...(kind === 'envase' ? { envase: true } : {}) };
  console.log(name, `${width}×${height}`, widths.join('/'));
}

// Imagen para redes (1200×630): los frutos de palma + sombra + logotipo claro.
const lock = await sharp(join(root, 'public', 'brand', 'tesoro-claro.png')).resize({ width: 620 }).png().toBuffer();
const lockMeta = await sharp(lock).metadata();
const shade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#120d0c" fill-opacity=".62"/></svg>`
);
await sharp(join(SRC, PHOTOS['palma'][0]))
  .flatten({ background: '#ffffff' })
  .resize(1200, 630, { fit: 'cover' })
  .composite([
    { input: shade, top: 0, left: 0 },
    { input: lock, top: Math.round((630 - lockMeta.height) / 2), left: Math.round((1200 - lockMeta.width) / 2) },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(join(OUT, 'og-el-tesoro.jpg'));

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`${Object.keys(manifest).length} fotos → src/data/images.json`);
