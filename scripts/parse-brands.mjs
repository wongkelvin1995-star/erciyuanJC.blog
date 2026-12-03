import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SOURCE_MD = path.join(ROOT, 'data/sources/20家机场核心资料_推广链接完整版.md');
const COUPONS_JSON = path.join(ROOT, 'data/coupons/coupons.json');
const OUT_DIR = path.join(ROOT, 'data/brands');

const BRAND_ORDER = [
  { rank: 1, id: 'lingdong', slug: 'lingdongyun', name: '灵动云', englishName: 'Lingdongyun', mdHeader: '灵动云' },
  { rank: 2, id: 'twilight', slug: 'twilight', name: '暮光加速', englishName: 'Twilight', mdHeader: '暮光加速' },
  { rank: 3, id: 'breezenet', slug: 'breezenet', name: '微风网络', englishName: 'BreezeNet', mdHeader: '微风网络' },
  { rank: 4, id: 'flycat', slug: 'flycat', name: '飞猫云', englishName: 'FlyCat', mdHeader: '飞猫云' },
  { rank: 5, id: 'dalaoyun', slug: 'dalaoyun', name: '大佬云', englishName: 'Dalaoyun', mdHeader: '大佬云' },
  { rank: 6, id: 'flyv', slug: 'flyv', name: 'FLYV', englishName: 'FLYV', mdHeader: 'FLYV' },
  { rank: 7, id: 'wavenet', slug: 'wavenet', name: '浪网', englishName: 'WaveNet', mdHeader: '浪网' },
  { rank: 8, id: 'invisible', slug: 'invisible', name: '隐形人', englishName: 'Invisible', mdHeader: '隐形人' },
  { rank: 9, id: 'laddercloud', slug: 'laddercloud', name: '梯子云', englishName: 'LadderCloud', mdHeader: '梯子云' },
  { rank: 10, id: 'worryfree', slug: 'worryfree', name: '无忧连接', englishName: 'WorryFree', mdHeader: '无忧连接' },
  { rank: 11, id: 'firefly', slug: 'firefly', name: 'Firefly', englishName: 'Firefly', mdHeader: 'Firefly' },
  { rank: 12, id: 'globalcloud', slug: 'globalcloud', name: '全球云', englishName: 'GlobalCloud', mdHeader: '全球云' },
  { rank: 13, id: 'civet', slug: 'civet', name: '灵猫网络', englishName: 'Civet', mdHeader: '灵猫网络' },
  { rank: 14, id: 'flashleap', slug: 'flashleap', name: '闪跃 FlashLeap', englishName: 'FlashLeap', mdHeader: '闪跃' },
  { rank: 15, id: 'kuajie', slug: 'kuajie', name: '跨界云', englishName: 'Kuajie', mdHeader: '跨界云' },
  { rank: 16, id: 'sogo', slug: 'sogo', name: 'Sogo云', englishName: 'SogoCloud', mdHeader: 'Sogo云' },
  { rank: 17, id: 'v2yun', slug: 'v2yun', name: '唯兔云（V2云）', englishName: 'V2Yun', mdHeader: '唯兔云' },
  { rank: 18, id: 'u1s1', slug: 'u1s1', name: 'U1S1（有一说一）', englishName: 'U1S1', mdHeader: 'U1S1' },
  { rank: 19, id: 'lightspeed', slug: 'lightspeed', name: '光速云 LightSpeed', englishName: 'LightSpeed', mdHeader: '光速云 LightSpeed' },
  { rank: 20, id: 'stardream', slug: 'stardream', name: '星岛梦 StarDream', englishName: 'StarDream', mdHeader: '星岛梦 StarDream' },
];

const mdText = fs.readFileSync(SOURCE_MD, 'utf-8');
const couponsData = JSON.parse(fs.readFileSync(COUPONS_JSON, 'utf-8'));
const couponBySlug = new Map(couponsData.coupons.map((c) => [c.slug, c]));

// Split by `# <Name>｜核心资料`
const rawSections = mdText.split(/^# (.+?)｜核心资料\r?$/m);
const sectionMap = new Map();
for (let i = 1; i < rawSections.length; i += 2) {
  const header = rawSections[i].trim();
  const body = rawSections[i + 1] || '';
  sectionMap.set(header, body);
}

function parsePrice(val) {
  if (!val || val === '—' || val === '-' || val === '无') return null;
  const cleaned = val.replace(/[¥￥,\s]/g, '').replace(/\+$/, '');
  const num = parseFloat(cleaned);
  return Number.isNaN(num) ? null : num;
}

function parseTrafficGB(trafficStr) {
  if (!trafficStr) return null;
  const tbMatch = trafficStr.match(/([\d.]+)\s*TB/i);
  if (tbMatch) return Math.round(parseFloat(tbMatch[1]) * 1024);
  const gbMatch = trafficStr.match(/([\d.]+)\s*G(?:B)?/i);
  if (gbMatch) return Math.round(parseFloat(gbMatch[1]));
  return null;
}

function extractLineField(text, prefix) {
  const re = new RegExp(`^-\\s*${prefix}[：:](.+)$`, 'm');
  const m = text.match(re);
  return m ? m[1].trim() : '';
}

function parseTable(body) {
  const lines = body.split(/\r?\n/);
  const plans = [];
  let inTable = false;
  let headers = [];
  for (const line of lines) {
    if (line.trim().startsWith('| 套餐') || line.trim().startsWith('|套餐')) {
      inTable = true;
      headers = line.split('|').map((s) => s.trim()).filter(Boolean);
      continue;
    }
    if (inTable && line.trim().startsWith('|---')) continue;
    if (inTable) {
      if (!line.trim().startsWith('|')) {
        inTable = false;
        continue;
      }
      const cols = line.split('|').map((s) => s.trim()).slice(1, -1);
      if (cols.length < 2) continue;
      const row = {};
      headers.forEach((h, idx) => {
        row[h] = cols[idx] ?? '—';
      });
      const name = row['套餐'] || cols[0];
      const traffic = row['流量'] || cols[1] || '—';
      plans.push({
        name,
        traffic,
        trafficGB: parseTrafficGB(traffic),
        isOneTime: /总量|一次性|不限期|不重置/.test(traffic) || (row['一次性'] && row['一次性'] !== '—'),
        monthly: parsePrice(row['月付']),
        quarterly: parsePrice(row['季付']),
        halfYearly: parsePrice(row['半年']),
        yearly: parsePrice(row['年付']),
        twoYear: parsePrice(row['两年']),
        threeYear: parsePrice(row['三年']),
        oneTime: parsePrice(row['一次性']),
        raw: row,
      });
    }
  }
  return plans;
}

function extractSection(body, numPrefix) {
  const re = new RegExp(`## ${numPrefix}[^\\r\\n]*\\r?\\n([\\s\\S]*?)(?=\\r?\\n## |\\r?\\n---|$)`);
  const m = body.match(re);
  return m ? m[1].trim() : '';
}

const allBrands = [];

for (const meta of BRAND_ORDER) {
  const body = sectionMap.get(meta.mdHeader);
  if (!body) {
    throw new Error(`Missing section in MD for: ${meta.mdHeader}`);
  }
  const sec01 = extractSection(body, '01');
  const sec02 = extractSection(body, '02');
  const sec03 = extractSection(body, '03');
  const sec04 = extractSection(body, '04');
  const sec05 = extractSection(body, '05');
  const sec06 = extractSection(body, '06');
  const sec07 = extractSection(body, '07');

  const plans = parseTable(sec02);
  const coupon = couponBySlug.get(meta.slug);

  const monthlyPrices = plans.map((p) => p.monthly).filter((v) => v !== null);
  const yearlyPrices = plans.map((p) => p.yearly).filter((v) => v !== null);
  const minMonthly = monthlyPrices.length ? Math.min(...monthlyPrices) : null;
  const minYearly = yearlyPrices.length ? Math.min(...yearlyPrices) : null;
  const minMonthlyPlan = plans.find((p) => p.monthly === minMonthly) || null;
  const minYearlyPlan = plans.find((p) => p.yearly === minYearly) || null;

  // Parse fields
  const brandLine = extractLineField(sec01, '品牌');
  const aliasMatch = brandLine.match(/别名[：:]([^；;]+)/);
  const alias = aliasMatch ? aliasMatch[1].trim() : '—';
  const positioning = extractLineField(sec01, '定位');
  const affiliateUrl = extractLineField(sec01, '指定推广链接');
  const officialSiteRef = extractLineField(sec01, '官网');

  const minMonthlyText = extractLineField(sec02, '最低已记录月付');
  const minYearlyText = extractLineField(sec02, '最低已记录年付及折月');
  const couponNote = extractLineField(sec02, '优惠码');

  const lineType = extractLineField(sec03, '线路');
  const regions = extractLineField(sec03, '地区');
  const protocols = extractLineField(sec03, '协议');
  const clientPolicy = extractLineField(sec03, '客户端与订阅');
  const deviceSpeed = extractLineField(sec03, '设备/速率');
  const afterSales = extractLineField(sec03, '售后');

  // Special IEPL confirmation for Lingdongyun (2026-12-01 update)
  const isLingdong = meta.slug === 'lingdongyun';
  const effectiveLineType = isLingdong
    ? '全套餐 IEPL 专线（2026-12-01 用户确认）；历史档案曾标注 IEPL/IPLC 与常规 BGP 调度'
    : lineType;

  const brandData = {
    rank: meta.rank,
    id: meta.id,
    slug: meta.slug,
    url: `/brands/${meta.slug}/`,
    brandName: meta.name,
    englishName: meta.englishName,
    alias,
    positioning,
    affiliateUrl,
    officialSiteRef: officialSiteRef || '以服务商推广入口及最新公告为准',
    minMonthlyPrice: minMonthly,
    minMonthlyPlanName: minMonthlyPlan?.name ?? null,
    minMonthlyTraffic: minMonthlyPlan?.traffic ?? null,
    minMonthlyText,
    minYearlyPrice: minYearly,
    minYearlyMonthlyEq: minYearly !== null ? Number((minYearly / 12).toFixed(2)) : null,
    minYearlyPlanName: minYearlyPlan?.name ?? null,
    minYearlyTraffic: minYearlyPlan?.traffic ?? null,
    minYearlyText,
    plans,
    coupon: {
      code: coupon.code,
      discountText: coupon.discountText,
      discountRate: coupon.discountRate,
      verifiedByUser: coupon.verifiedByUser,
      condition: coupon.condition,
      rawNote: couponNote,
    },
    network: {
      lineType: effectiveLineType,
      lineConfirmedByUser: isLingdong,
      regions,
      protocols,
      clientPolicy,
      deviceSpeed,
      afterSales,
    },
    testEvidence: sec04.split(/\r?\n/).map((l) => l.replace(/^- /, '').trim()).filter(Boolean),
    recommendations: sec05.split(/\r?\n/).map((l) => l.replace(/^- /, '').trim()).filter(Boolean),
    seoHints: sec06.split(/\r?\n/).map((l) => l.replace(/^- /, '').trim()).filter(Boolean),
    sourceConstraints: sec07.split(/\r?\n/).map((l) => l.replace(/^- /, '').trim()).filter(Boolean),
    verifiedDate: '2026-12-01',
  };

  allBrands.push(brandData);
  fs.writeFileSync(path.join(OUT_DIR, `${meta.slug}.json`), JSON.stringify(brandData, null, 2), 'utf-8');
}

fs.writeFileSync(path.join(OUT_DIR, 'all-brands.json'), JSON.stringify(allBrands, null, 2), 'utf-8');
console.log(`Parsed ${allBrands.length} brands successfully.`);
