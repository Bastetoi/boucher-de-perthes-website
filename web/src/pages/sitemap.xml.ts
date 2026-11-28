import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Sitemap maison : le site est petit, pas besoin de @astrojs/sitemap.
const STATIC = ['/', '/agenda', '/spectacles', '/actualites', '/la-troupe', '/mentions-legales'];

export const GET: APIRoute = async ({ site }) => {
  const shows = await getCollection('shows');
  const paths = [...STATIC, ...shows.map((s) => `/spectacles/${s.id}`)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
