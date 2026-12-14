// Logotipo de El Tesoro a partir del archivo oficial de aceiteeltesoro.com
// (Desktop\MATERIAL-CLIENTES\aceite-el-tesoro\web-actual\fotos\2026_10_El-Tesoro-Logo.png).
// No se redibuja nada: solo se recorta y, en la versión clara, la palabra pasa a blanco.
//
// Salidas (public/brand):
//   tesoro.png        el original (burdeos), para fondos claros
//   tesoro-claro.png  «El tesoro» en blanco y la cinta «Despierta el Sabor» intacta,
//                     para la portada (foto oscura)
//   ../favicon-32.png, ../apple-touch-icon.png, ../icon-192.png, ../icon-512.png:
//                     la «t» del logotipo en blanco sobre el burdeos de la marca
// y src/data/brand.json con las medidas.
//
// Uso: npm run brand
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = join(homedir(), 'Desktop', 'MATERIAL-CLIENTES', 'aceite-el-tesoro', 'web-actual', 'fotos', '2026_10_El-Tesoro-Logo.png');
const OUT = join(root, 'public', 'brand');
mkdirSync(OUT, { recursive: true });

// Recorta el margen transparente.
const trimmed = await sharp(SRC).ensureAlpha().trim({ threshold: 1 }).png().toBuffer();
const { data, info } = await sharp(trimmed).raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

// Fila donde termina la palabra «El tesoro» y empieza la cinta (primera fila vacía
// después de la mitad superior).
const rowHas = (y) => {
  for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] > 24) return true;
  return false;
};
let cut = Math.round(H * 0.5);
while (cut < H && rowHas(cut)) cut++;
if (cut >= H) throw new Error('No encontré el corte entre la palabra y la cinta');

await sharp(trimmed).png({ compressionLevel: 9 }).toFile(join(OUT, 'tesoro.png'));

// Versión clara: la palabra (filas < cut) pasa a blanco conservando su borde suave.
const light = Buffer.from(data);
for (let y = 0; y < cut; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    light[i] = 255;
    light[i + 1] = 255;
    light[i + 2] = 255;
  }
}
await sharp(light, { raw: { width: W, height: H, channels: 4 } }).png({ compressionLevel: 9 }).toFile(join(OUT, 'tesoro-claro.png'));

// Color de la marca: promedio de los píxeles opacos de la palabra.
let r = 0, g = 0, b = 0, n = 0;
for (let y = 0; y < cut; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    if (data[i + 3] < 250) continue;
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
    n++;
  }
}
const hex = (v) => Math.round(v / n).toString(16).padStart(2, '0');
const vino = `#${hex(r)}${hex(g)}${hex(b)}`;

// Íconos: la «t» de «tesoro». Se busca por columnas: cada letra es un bloque.
const colHas = (x) => {
  for (let y = 0; y < cut; y++) if (data[(y * W + x) * 4 + 3] > 24) return true;
  return false;
};
const blocks = [];
let x = 0;
while (x < W) {
  while (x < W && !colHas(x)) x++;
  const start = x;
  while (x < W && colHas(x)) x++;
  if (x > start) blocks.push([start, x]);
}
// Bloques: E, l, t, e, s, o, r, o → la «t» es el tercero.
const [tx0, tx1] = blocks[2];
const rowIn = (y) => {
  for (let k = tx0; k < tx1; k++) if (data[(y * W + k) * 4 + 3] > 24) return true;
  return false;
};
let ty0 = 0;
while (ty0 < cut && !rowIn(ty0)) ty0++;
let ty1 = cut - 1;
while (ty1 > ty0 && !rowIn(ty1)) ty1--;
const tGlyph = await sharp(light, { raw: { width: W, height: H, channels: 4 } })
  .extract({ left: tx0, top: ty0, width: tx1 - tx0, height: ty1 - ty0 + 1 })
  .png()
  .toBuffer();

async function icon(size, file) {
  const glyph = await sharp(tGlyph).resize({ height: Math.round(size * 0.62) }).png().toBuffer();
  const gm = await sharp(glyph).metadata();
  await sharp({ create: { width: size, height: size, channels: 4, background: vino } })
    .composite([{ input: glyph, left: Math.round((size - gm.width) / 2), top: Math.round((size - gm.height) / 2) }])
    .png()
    .toFile(join(root, 'public', file));
}
await icon(32, 'favicon-32.png');
await icon(180, 'apple-touch-icon.png');
await icon(192, 'icon-192.png');
await icon(512, 'icon-512.png');

const brand = { tesoro: { width: W, height: H, corte: cut }, vino };
writeFileSync(join(root, 'src', 'data', 'brand.json'), JSON.stringify(brand, null, 2) + '\n');
console.log('logotipo', `${W}×${H}`, 'corte', cut, 'vino', vino, 'letras', blocks.length);
