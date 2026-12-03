import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { BRANDS, getBrandFaqs } from '../src/data/brands';
import { CHARACTERS } from '../src/data/characters';
import { ARTICLES } from '../src/data/articles';

describe('erciyuanJC.blog V1.0 Core Data Integrity', () => {
  it('strictly contains exactly 20 brands in exact brandOrder with Lingdongyun #1', () => {
    expect(BRANDS).toHaveLength(20);
    expect(BRANDS[0].slug).toBe('lingdongyun');
    expect(BRANDS[0].brandName).toBe('灵动云');
    expect(BRANDS[0].network.lineConfirmedByUser).toBe(true);
    expect(BRANDS[19].slug).toBe('stardream');
  });

  it('contains 20 unique original heroines matching 20 brands', () => {
    expect(CHARACTERS).toHaveLength(20);
    const slugs = new Set(CHARACTERS.map((c) => c.slug));
    const names = new Set(CHARACTERS.map((c) => c.name));
    expect(slugs.size).toBe(20);
    expect(names.size).toBe(20);
  });

  it('enforces coupon rules: first 19 verified 80%, Stardream unverified', () => {
    for (let i = 0; i < 19; i++) {
      expect(BRANDS[i].coupon.verifiedByUser).toBe(true);
      expect(BRANDS[i].coupon.discountRate).toBe(0.8);
    }
    expect(BRANDS[19].slug).toBe('stardream');
    expect(BRANDS[19].coupon.verifiedByUser).toBe(false);
    expect(BRANDS[19].coupon.discountRate).toBeNull();
  });

  it('generates 120 differentiated brand FAQs (6 per brand)', () => {
    let total = 0;
    for (const b of BRANDS) {
      const faqs = getBrandFaqs(b);
      expect(faqs.length).toBe(6);
      total += faqs.length;
    }
    expect(total).toBe(120);
  });

  it('contains 56 original SEO articles (30 base + 26 Clash & Node Tests)', () => {
    expect(ARTICLES).toHaveLength(56);
    const slugs = new Set(ARTICLES.map((a) => a.slug));
    expect(slugs.size).toBe(56);
  });

  it('contains 310 Bing SEO keyword records', () => {
    const raw = fs.readFileSync(path.join(process.cwd(), 'data/seo-keyword-map.json'), 'utf-8');
    const kw = JSON.parse(raw);
    expect(kw).toHaveLength(310);
  });
});
