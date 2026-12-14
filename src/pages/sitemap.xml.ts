import type { APIRoute } from 'astro';
import { PRODUCTOS } from '../data/contenido.ts';
import { SITE } from '../lib/site.ts';

export const GET: APIRoute = () => {
  const pages: [string, string][] = [
    ['/', '1.0'],
    ['/catalogo/', '0.9'],
    ['/nosotros/', '0.7'],
    ['/industria/', '0.8'],
    ['/food-service/', '0.8'],
    ['/calidad/', '0.7'],
    ['/contacto/', '0.8'],
    ...PRODUCTOS.map((p) => [`/${p.slug}/`, '0.8'] as [string, string]),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map(([p, pr]) => `  <url><loc>${SITE.url}${p}</loc><priority>${pr}</priority></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
