import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://erciyuanjc.blog/sitemap-pages.xml</loc>
    <lastmod>2026-12-02</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://erciyuanjc.blog/sitemap-brands.xml</loc>
    <lastmod>2026-12-02</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://erciyuanjc.blog/sitemap-articles.xml</loc>
    <lastmod>2026-12-02</lastmod>
  </sitemap>
</sitemapindex>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
