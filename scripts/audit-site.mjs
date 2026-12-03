import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

const errors = [];
const warnings = [];

// 1. Check 20 brands strict order & JSON
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/brands/all-brands.json'), 'utf-8'));
if (brands.length !== 20) errors.push(`Expected 20 brands, found ${brands.length}`);
if (brands[0]?.slug !== 'lingdongyun') errors.push(`Rank 1 must be lingdongyun, found ${brands[0]?.slug}`);

const expectedOrder = [
  'lingdongyun', 'twilight', 'breezenet', 'flycat', 'dalaoyun',
  'flyv', 'wavenet', 'invisible', 'laddercloud', 'worryfree',
  'firefly', 'globalcloud', 'civet', 'flashleap', 'kuajie',
  'sogo', 'v2yun', 'u1s1', 'lightspeed', 'stardream',
];
brands.forEach((b, idx) => {
  if (b.slug !== expectedOrder[idx]) {
    errors.push(`Brand order mismatch at index ${idx}: expected ${expectedOrder[idx]}, got ${b.slug}`);
  }
  const brandHtml = path.join(DIST, 'brands', b.slug, 'index.html');
  if (!fs.existsSync(brandHtml)) {
    errors.push(`Missing built HTML for brand: ${brandHtml}`);
  }
});

// 2. Check 300 SEO keywords
const keywords = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/seo-keyword-map.json'), 'utf-8'));
if (keywords.length < 300) errors.push(`Expected >= 300 SEO keywords, found ${keywords.length}`);

// 3. Walk all built HTML files and verify Title, Description, H1, Canonical, no broken internal links
function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

if (!fs.existsSync(DIST)) {
  errors.push('dist/ directory does not exist. Run npm run build first.');
} else {
  const htmlFiles = walkHtml(DIST);
  const titles = new Map();

  for (const file of htmlFiles) {
    const rel = '/' + path.relative(DIST, file).replace(/\\/g, '/').replace(/index\.html$/, '');
    const html = fs.readFileSync(file, 'utf-8');

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    if (!titleMatch) errors.push(`Missing <title> in ${rel}`);
    else {
      const t = titleMatch[1].trim();
      if (titles.has(t)) warnings.push(`Duplicate title "${t}" in ${rel} and ${titles.get(t)}`);
      titles.set(t, rel);
    }

    if (!/<meta name="description" content="[^"]+">/.test(html)) {
      errors.push(`Missing meta description in ${rel}`);
    }
    if (!/<link rel="canonical" href="https:\/\/erciyuanjc\.blog[^"]*">/.test(html)) {
      errors.push(`Missing/invalid canonical in ${rel}`);
    }
    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    if (h1Count !== 1) {
      errors.push(`Expected exactly 1 <h1> in ${rel}, found ${h1Count}`);
    }

    // Check internal links
    const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
    for (const href of hrefMatches) {
      if (href === '/') continue;
      if (href.startsWith('/images/') || href.startsWith('/_astro/') || href.endsWith('.xml') || href.endsWith('.txt')) {
        const assetPath = path.join(DIST, href.slice(1));
        if (!fs.existsSync(assetPath)) {
          errors.push(`Broken asset/file link ${href} in ${rel}`);
        }
        continue;
      }
      const targetDir = path.join(DIST, href.replace(/^\//, ''), 'index.html');
      const targetFile = path.join(DIST, href.replace(/^\//, '') + '.html');
      if (!fs.existsSync(targetDir) && !fs.existsSync(targetFile)) {
        errors.push(`Broken internal link ${href} in ${rel}`);
      }
    }
  }

  // Check robots.txt, sitemaps, rss, indexnow key
  for (const requiredFile of [
    'robots.txt',
    'sitemap.xml',
    'sitemap-pages.xml',
    'sitemap-brands.xml',
    'sitemap-articles.xml',
    'rss.xml',
    'erciyuanjc-indexnow-2026-b8e4a91f.txt',
  ]) {
    if (!fs.existsSync(path.join(DIST, requiredFile))) {
      errors.push(`Missing dist/${requiredFile}`);
    }
  }

  console.log(`Audited ${htmlFiles.length} HTML pages, ${brands.length} brands, ${keywords.length} SEO keywords.`);
}

if (warnings.length) {
  console.log(`Warnings (${warnings.length}):`);
  warnings.forEach((w) => console.log('  WARN:', w));
}
if (errors.length) {
  console.error(`Errors (${errors.length}):`);
  errors.forEach((e) => console.error('  ERR:', e));
  process.exit(1);
}
console.log('ALL SITE AUDITS PASSED WITH 0 ERRORS.');
