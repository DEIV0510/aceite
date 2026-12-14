# El Tesoro — aceiteeltesoro.com

Web estática (Astro) de **El Tesoro · Despierta el Sabor**, marca de aceites, margarinas y grasas vegetales de Morano Gruppo. Sigue el mismo sistema visual de la familia Morano (Gruppo, Europe, USA, Oleo) con el burdeos y el dorado del logotipo como acento.

Todo el contenido sale de la web anterior (WordPress): textos, 13 productos, fotos, WhatsApp del área comercial y etiqueta de Google. No se agregan datos que la marca no haya publicado.

## Páginas

Mismas direcciones de la web anterior, para no romper enlaces:

- `/`, `/nosotros/`, `/catalogo/`, `/industria/`, `/food-service/`, `/calidad/`, `/contacto/`
- 13 fichas: `/aceite-el-tesoro/`, `/margarina-mesa-y-cocina/`, `/el-tesoro-suave/`, `/margarina-pan/`, `/margarina-dorado/`, `/margarina-alinado/`, `/margarina-real/`, `/margarina-multiproposito/`, `/margarina-reposteria/`, `/margarina-hojaldre/`, `/oleina-de-palma/`, `/fritta/`, `/grassa/`

El formulario de contacto y los botones de cotización, muestra y ficha técnica abren WhatsApp (+57 318 516 2999) con el mensaje ya escrito. La web no guarda datos.

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Textos de páginas y los 13 productos | `src/data/contenido.ts` |
| WhatsApp, menú, dominio, Google | `src/lib/site.ts` |
| Colores de la marca | `src/styles/tesoro.css` (`:root`) |
| Fotos (originales en `Desktop\MATERIAL-CLIENTES\aceite-el-tesoro\web-actual\fotos`) | `scripts/build-images.mjs` → `npm run images` |
| Logotipo e íconos | `scripts/brand/build-logo.mjs` → `npm run brand` |
| Redirecciones de direcciones viejas | `vercel.json` (el plugin las copia) |

## Comandos

```bash
npm install
npm run dev       # desarrollo
npm run build     # dist/
npm run check     # tipos
npm run wp        # plugin de WordPress en dist-wp/ (ZIP + paquetes de imágenes)
```

## Publicación en aceiteeltesoro.com (WordPress de Hostinger)

`npm run wp` genera `dist-wp/el-tesoro-web.zip` y `dist-wp/el-tesoro-imagenes-N.zip`:

1. Plugins → Añadir nuevo → Subir plugin → `el-tesoro-web.zip` → Activar.
2. Ajustes → Web El Tesoro → subir cada paquete de imágenes.
3. Revisar como administrador (modo vista previa) y marcar **Publicar**.

Para actualizar: borrar el plugin y subir el ZIP nuevo (la opción «publicada» y las imágenes se conservan).
