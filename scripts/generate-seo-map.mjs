import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/brands/all-brands.json'), 'utf-8'));

const coreGroups = [
  {
    tier: 'SSS',
    intent: 'Clash机场推荐综合首页',
    targetUrl: '/',
    section: '首页核心枢纽',
    placement: '首页Title/H1/Meta/Hero导览',
    internalSources: '全站导航栏、面包屑、页脚、文章内链',
    keywords: [
      'Clash 机场', 'Clash 机场推荐', '机场 Clash', 'Clash机场推荐2026', '二次元机场',
      '二次元机场推荐', 'Clash订阅机场', '支持Clash的机场', '20家机场推荐', '二次元机场博客',
    ],
  },
  {
    tier: 'SS',
    intent: 'Clash协议与客户端矩阵',
    targetUrl: '/clash/',
    section: 'Clash协议兼容专题',
    placement: 'Clash专题Title/H1/兼容表',
    internalSources: '首页导览、客户端中心、Clash文章',
    keywords: [
      'Clash', 'Clash订阅', 'Clash Meta机场', 'Clash Verge Rev机场', 'Mihomo机场',
      'Clash协议支持', 'Clash订阅配置', 'Clash第三方订阅', 'Clash客户端兼容', 'Clash Verge机场',
    ],
  },
  {
    tier: 'SS',
    intent: 'Clash推荐排行榜',
    targetUrl: '/ranking/',
    section: 'Clash机场排行榜',
    placement: '推荐榜H1/排名说明/品牌列表',
    internalSources: '首页模块03、品牌目录、Clash文章01',
    keywords: [
      'Clash机场排行榜', '机场推荐', '机场推荐2026', '2026机场推荐排行榜', '机场排行榜',
      '机场品牌推荐', '好用的机场推荐', '机场服务推荐', '20家机场推荐', 'Clash性价比机场',
    ],
  },
  {
    tier: 'SS',
    intent: '二次元角色图鉴',
    targetUrl: '/characters/',
    section: '少女角色图鉴',
    placement: '图鉴H1/20角色档案/世界观入口',
    internalSources: '首页模块04/13、品牌世界页、文章02',
    keywords: [
      '二次元机场图鉴', '机场少女图鉴', '机场拟人化', '机场少女角色', '二次元机场品牌图鉴',
      '日系机场博客', '动漫机场图鉴', '机场角色大全', '机场拟人角色', '二次元机场角色世界',
    ],
  },
  {
    tier: 'S',
    intent: '套餐价格对比',
    targetUrl: '/pricing/',
    section: '套餐价格中心',
    placement: '价格中心H1/月付年付表/计算入口',
    internalSources: '首页模块09/10/11、预算工具、文章18',
    keywords: [
      '机场价格', '机场套餐价格', '机场价格对比', '机场月付价格', '机场年付价格',
      '机场收费标准', '机场套餐推荐', '机场购买价格', '机场流量价格', '机场套餐比较',
    ],
  },
  {
    tier: 'S',
    intent: '学生与低预算Clash选购',
    targetUrl: '/guides/budget/',
    section: 'Clash便宜机场指南',
    placement: '指南H1/低价档对比/选购提醒',
    internalSources: '首页模块09、预算计算器、文章42',
    keywords: [
      'Clash便宜机场', '便宜机场推荐', '平价机场推荐', '学生机场推荐', '高性价比机场',
      '低价机场套餐', '机场预算推荐', '低预算机场', '机场月付推荐', '轻量机场套餐',
    ],
  },
  {
    tier: 'S',
    intent: '动漫追番与影音需求',
    targetUrl: '/guides/anime-streaming/',
    section: '动漫影音需求指南',
    placement: '指南H1/流量估算/限制说明',
    internalSources: '首页模块14、流量计算器、文章04',
    keywords: [
      '动漫机场推荐', '追番机场推荐', '二次元追番网络', '日本动漫网络服务', '动漫影音机场',
      '动漫观看网络指南', '追番流量需求', '动画视频网络套餐', '动漫用户机场选择', '日常影音机场推荐',
    ],
  },
  {
    tier: 'A+',
    intent: '新手入门科普',
    targetUrl: '/guides/beginner/',
    section: '新手机场入门指南',
    placement: '新手指南H1/步骤清单/FAQ',
    internalSources: '首页模块16、百科中心、文章30',
    keywords: [
      '机场是什么', '机场怎么选', '机场怎么用', '新手机场推荐', '机场入门指南',
      '机场购买指南', '机场套餐怎么选', '机场注册教程', '机场使用注意事项', '第一次购买机场',
    ],
  },
  {
    tier: 'A+',
    intent: 'Clash客户端与内核兼容',
    targetUrl: '/clients/',
    section: 'Clash客户端兼容性中心',
    placement: '客户端H1/平台矩阵/订阅规则',
    internalSources: '首页模块05/13、品牌详情Clash板块',
    keywords: [
      'Clash Verge机场', 'Clash Meta机场', 'Mihomo机场', 'Clash客户端', 'Clash机场',
      'Shadowrocket机场', 'Windows机场客户端', 'Mac机场客户端', '安卓机场客户端', '苹果机场客户端',
    ],
  },
  {
    tier: 'A+',
    intent: 'Clash专线与稳定性知识',
    targetUrl: '/guides/network/',
    section: 'Clash线路与稳定性指南',
    placement: '线路指南H1/IEPL-BGP科普/证据局限',
    internalSources: '首页模块08/10/14、品牌详情模块10',
    keywords: [
      'Clash专线机场', 'Clash稳定机场', '稳定机场推荐', '机场网络稳定性', '机场线路介绍',
      '机场节点地区', '机场延迟', '机场速度', '机场线路对比', '机场稳定性判断',
    ],
  },
  {
    tier: 'A+',
    intent: '优惠码与折扣查询',
    targetUrl: '/coupons/',
    section: '优惠信息中心',
    placement: '优惠中心H1/20家优惠码表/核验说明',
    internalSources: '首页模块12、品牌卡片、文章22',
    keywords: [
      '机场优惠码', '机场折扣', '机场优惠活动', '机场套餐优惠', '机场购买优惠',
      '机场优惠码大全', '机场月付优惠', '机场年付优惠', '机场促销信息', '机场优惠价格对比',
    ],
  },
];

const records = [];
let idCounter = 1;

for (const group of coreGroups) {
  for (const kw of group.keywords) {
    records.push({
      id: `KW-${String(idCounter).padStart(3, '0')}`,
      keyword: kw,
      tier: group.tier,
      intent: group.intent,
      targetUrl: group.targetUrl,
      section: group.section,
      brand: '全站通用',
      placement: group.placement,
      internalSources: group.internalSources,
      bingRankNote: '待上线后于 Bing Webmaster Tools 追踪',
    });
    idCounter += 1;
  }
}

const brandSuffixes = [
  { suffix: '', intent: '品牌词直达', placement: '品牌页H1/Hero' },
  { suffix: '机场', intent: '品牌机场识别', placement: '品牌页Title/简介' },
  { suffix: '机场推荐', intent: '品牌推荐评价', placement: '品牌定位与推荐理由' },
  { suffix: '怎么样', intent: '品牌口碑与客观资料查询', placement: '优势限制与历史测试证据' },
  { suffix: '套餐', intent: '套餐规格查询', placement: '完整套餐价格表' },
  { suffix: '价格', intent: '价格与折月对比', placement: '月付年付价格说明' },
  { suffix: '优惠码', intent: '优惠折扣查询', placement: '优惠码与适用条件模块' },
  { suffix: '客户端', intent: '客户端与订阅兼容', placement: '客户端支持与订阅规则' },
  { suffix: '官网入口', intent: '注册与推广入口查询', placement: '推广注册入口与来源披露' },
  { suffix: '使用指南', intent: '新手使用与选购指南', placement: '适用场景与品牌FAQ' },
];

for (const brand of brands) {
  // Use clean base name for ambiguous English brands as instructed (Firefly / FLYV)
  const base = brand.brandName.split('（')[0].split(' ')[0];
  const isAmbiguous = base === 'Firefly' || base === 'FLYV' || base === 'U1S1';
  for (const item of brandSuffixes) {
    let kw = item.suffix ? `${base}${item.suffix}` : base;
    if (isAmbiguous && item.suffix === '') {
      kw = `${base}机场网络服务`;
    }
    records.push({
      id: `KW-${String(idCounter).padStart(3, '0')}`,
      keyword: kw,
      tier: brand.rank <= 3 ? 'S' : brand.rank <= 10 ? 'A+' : 'A',
      intent: item.intent,
      targetUrl: brand.url,
      section: `品牌世界：${brand.brandName}`,
      brand: brand.brandName,
      placement: item.placement,
      internalSources: `首页品牌卡片、/brands/、/ranking/、相关专题文章`,
      bingRankNote: '待上线后于 Bing Webmaster Tools 追踪',
    });
    idCounter += 1;
  }
}

fs.writeFileSync(path.join(ROOT, 'data/seo-keyword-map.json'), JSON.stringify(records, null, 2), 'utf-8');

const mdLines = [
  '# SEO_KEYWORD_MAP · 300个Bing SEO关键词映射表',
  '',
  '> 说明：本表为项目编辑规划的300个搜索意图聚类关键词，优先级为编辑规划等级，不代表已取得Bing真实搜索量数据。',
  '',
  `总计关键词：**${records.length}** 条（核心集群 100 条 + 20 品牌专属 200 条）。`,
  '',
  '| 编号 | 关键词 | 优先级 | 搜索意图 | 目标URL | 所属栏目 | 关联品牌 | 内容承接位置 | 内链来源 | Bing排名记录 |',
  '|---|---|---|---|---|---|---|---|---|---|',
  ...records.map(
    (r) =>
      `| ${r.id} | ${r.keyword} | ${r.tier} | ${r.intent} | ${r.targetUrl} | ${r.section} | ${r.brand} | ${r.placement} | ${r.internalSources} | ${r.bingRankNote} |`
  ),
];

fs.writeFileSync(path.join(ROOT, 'SEO_KEYWORD_MAP.md'), mdLines.join('\n'), 'utf-8');
console.log(`Generated ${records.length} SEO keyword records.`);
