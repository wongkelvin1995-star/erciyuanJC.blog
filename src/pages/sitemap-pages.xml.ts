import type { APIRoute } from 'astro';

const STATIC_PAGES = [
  { path: '/', priority: '1.0' },
  { path: '/ranking/', priority: '0.9' },
  { path: '/clash/', priority: '0.95' },
  { path: '/clash/download/', priority: '0.9' },
  { path: '/clash/install/', priority: '0.85' },
  { path: '/clash/windows/', priority: '0.85' },
  { path: '/clash/macos/', priority: '0.85' },
  { path: '/clash/android/', priority: '0.85' },
  { path: '/clash/ios/', priority: '0.85' },
  { path: '/clash/linux/', priority: '0.8' },
  { path: '/clash/subscription/', priority: '0.85' },
  { path: '/clash/compatibility/', priority: '0.9' },
  { path: '/clash/rules/', priority: '0.8' },
  { path: '/clash/troubleshooting/', priority: '0.8' },
  { path: '/benchmarks/', priority: '0.9' },
  { path: '/news/', priority: '0.85' },
  { path: '/brands/', priority: '0.9' },
  { path: '/node-tests/', priority: '0.9' },
  { path: '/characters/', priority: '0.9' },
  { path: '/worlds/', priority: '0.8' },
  { path: '/pricing/', priority: '0.9' },
  { path: '/pricing/monthly/', priority: '0.85' },
  { path: '/pricing/yearly/', priority: '0.85' },
  { path: '/coupons/', priority: '0.85' },
  { path: '/clients/', priority: '0.85' },
  { path: '/compare/', priority: '0.85' },
  { path: '/tools/', priority: '0.8' },
  { path: '/tools/budget/', priority: '0.8' },
  { path: '/tools/traffic/', priority: '0.8' },
  { path: '/tools/match/', priority: '0.8' },
  { path: '/guides/', priority: '0.85' },
  { path: '/guides/beginner/', priority: '0.85' },
  { path: '/guides/budget/', priority: '0.85' },
  { path: '/guides/anime-streaming/', priority: '0.85' },
  { path: '/guides/network/', priority: '0.85' },
  { path: '/articles/', priority: '0.9' },
  { path: '/faq/', priority: '0.8' },
  { path: '/updates/', priority: '0.7' },
  { path: '/methodology/', priority: '0.7' },
  { path: '/about/', priority: '0.7' },
  { path: '/contact/', priority: '0.6' },
  { path: '/disclosure/', priority: '0.6' },
  { path: '/privacy/', priority: '0.6' },
];

export const GET: APIRoute = () => {
  const urls = STATIC_PAGES.map(
    (p) => `  <url>
    <loc>https://erciyuanjc.blog${p.path}</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
