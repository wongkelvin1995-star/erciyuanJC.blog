import type { APIRoute } from 'astro';
import { ARTICLES } from '../data/articles';

export const GET: APIRoute = () => {
  const items = ARTICLES.map(
    (a) => `    <item>
      <title><![CDATA[${a.title}]]></title>
      <link>https://erciyuanjc.blog/articles/${a.slug}/</link>
      <guid>https://erciyuanjc.blog/articles/${a.slug}/</guid>
      <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
      <description><![CDATA[${a.description}]]></description>
    </item>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>二次元机场 · 原创文章订阅</title>
    <link>https://erciyuanjc.blog/</link>
    <description>原创日系少女拟人化机场品牌图鉴与选购指南博客</description>
    <language>zh-CN</language>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
