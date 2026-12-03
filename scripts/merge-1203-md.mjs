import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const NEW_MD = path.join(ROOT, 'data/sources/推荐机场资料库_19家_2026-12-03.md');
const BRANDS_DIR = path.join(ROOT, 'data/brands');

const md = fs.readFileSync(NEW_MD, 'utf-8');
const allBrands = JSON.parse(fs.readFileSync(path.join(BRANDS_DIR, 'all-brands.json'), 'utf-8'));

// Map from MD header prefix to our slug
const HEADER_TO_SLUG = {
  '灵动云': 'lingdongyun',
  '暮光加速': 'twilight',
  '微风网络': 'breezenet',
  '飞猫云': 'flycat',
  '隐形人': 'invisible',
  '梯子云': 'laddercloud',
  '飞V': 'flyv',
  '浪网': 'wavenet',
  '无忧连接': 'worryfree',
  'Firefly': 'firefly',
  '唯兔云': 'v2yun',
  '灵猫网络': 'civet',
  '全球云': 'globalcloud',
  '跨界云': 'kuajie',
  '闪跃': 'flashleap',
  'Sogo云': 'sogo',
  '星岛梦': 'stardream',
  '光速云': 'lightspeed',
  'U1S1': 'u1s1',
};

// Parse top table affiliate links
const affBySlug = new Map();
for (const line of md.split(/\r?\n/)) {
  const m = line.match(/^\|\s*\d+\s*\|\s*([^|]+?)\s*\|\s*(https:\/\/[^\s|]+)\s*\|/);
  if (m) {
    const rawName = m[1].trim();
    const url = m[2].trim();
    for (const [prefix, slug] of Object.entries(HEADER_TO_SLUG)) {
      if (rawName.startsWith(prefix)) {
        affBySlug.set(slug, url);
        break;
      }
    }
  }
}

// Split sections by `<Name> 品牌资料\n==============================`
const lines = md.split(/\r?\n/);
const sectionStarts = [];
for (let i = 0; i < lines.length - 1; i++) {
  if (/品牌资料$/.test(lines[i].trim()) && /^=+$/.test(lines[i + 1].trim())) {
    sectionStarts.push({ line: i, title: lines[i].trim() });
  }
}

const sectionBodyBySlug = new Map();
for (let i = 0; i < sectionStarts.length; i++) {
  const start = sectionStarts[i].line;
  const end = i + 1 < sectionStarts.length ? sectionStarts[i + 1].line : lines.length;
  const body = lines.slice(start, end).join('\n');
  for (const [prefix, slug] of Object.entries(HEADER_TO_SLUG)) {
    if (sectionStarts[i].title.startsWith(prefix)) {
      sectionBodyBySlug.set(slug, body);
      break;
    }
  }
}

function extractField(body, label) {
  const re = new RegExp(`^${label}[：:](.+)$`, 'm');
  const m = body.match(re);
  return m ? m[1].trim() : '';
}

function extractBlock(body, header) {
  const re = new RegExp(`【${header}】\\r?\\n([\\s\\S]*?)(?=\\r?\\n【|\\r?\\n一、|$)`);
  const m = body.match(re);
  return m ? m[1].trim() : '';
}

let updatedCount = 0;
for (const b of allBrands) {
  const newAff = affBySlug.get(b.slug);
  const body = sectionBodyBySlug.get(b.slug);
  if (newAff) {
    b.affiliateUrl = newAff;
  }
  if (body) {
    const overview = extractBlock(body, '品牌概述');
    const regions = extractField(body, '节点地区');
    const lineType = extractField(body, '线路类型');
    const protocols = extractField(body, '协议');
    const multiplier = extractField(body, '倍率');
    const brandPos = extractField(body, '品牌定位');
    const support = extractBlock(body, '服务与支持');
    const scene = extractBlock(body, '适用场景');

    if (brandPos) b.positioning = brandPos;
    if (regions) b.network.regions = regions;
    if (lineType) b.network.lineType = lineType;
    if (protocols) b.network.protocols = protocols;
    if (multiplier) b.network.multiplier = multiplier;
    if (support) b.network.afterSales = support;
    if (overview) b.overview2026 = overview;
    if (scene) b.streamingAiNotes = scene;
    b.verifiedDate = '2026-12-03';
    updatedCount++;
  }
  fs.writeFileSync(path.join(BRANDS_DIR, `${b.slug}.json`), JSON.stringify(b, null, 2), 'utf-8');
}

fs.writeFileSync(path.join(BRANDS_DIR, 'all-brands.json'), JSON.stringify(allBrands, null, 2), 'utf-8');
console.log(`Merged 2026-12-03 updates into ${updatedCount} brands (total ${allBrands.length} brands preserved).`);
