import type { APIRoute } from 'astro';
import { BRANDS } from '../data/brands';

export const GET: APIRoute = () => {
  const urls = BRANDS.map(
    (b) => `  <url>
    <loc>https://erciyuanjc.blog${b.url}</loc>
    <lastmod>${b.verifiedDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${b.rank === 1 ? '0.95' : '0.85'}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
