import type { APIRoute } from 'astro';
import { ARTICLES } from '../data/articles';

export const GET: APIRoute = () => {
  const urls = ARTICLES.map(
    (a) => `  <url>
    <loc>https://erciyuanjc.blog/articles/${a.slug}/</loc>
    <lastmod>${a.updatedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.80</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
