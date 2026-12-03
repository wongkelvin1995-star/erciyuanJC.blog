import { BRAND_BY_SLUG } from './brands';
import { CLASH_ARTICLES } from './clashArticles';

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface ArticleItem {
  id: number;
  slug: string;
  category: '二次元机场主题' | '品牌专题' | '价格及选购专题' | '技术及新手专题' | 'Clash专题';
  title: string;
  metaTitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  isHot?: boolean;
  relatedSlugs: string[];
  guideLinks: Array<{ label: string; url: string }>;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    subheadings?: Array<{ title: string; body: string }>;
  }>;
  limitations: string;
  faqs: ArticleFaq[];
}

function brandBrief(slug: string): string {
  const b = BRAND_BY_SLUG.get(slug);
  if (!b) return '';
  const m = b.minMonthlyPrice !== null ? `最低记录月付 ¥${b.minMonthlyPrice}（${b.minMonthlyPlanName}，${b.minMonthlyTraffic}）` : '月付档以官网为准';
  const y = b.minYearlyPrice !== null ? `最低记录年付 ¥${b.minYearlyPrice}（折合 ¥${b.minYearlyMonthlyEq}/月）` : '年付档以官网为准';
  const c = b.coupon.verifiedByUser ? `优惠码 ${b.coupon.code}（${b.coupon.discountText}）` : `优惠码 ${b.coupon.code}（${b.coupon.discountText}）`;
  return `${b.brandName}定位为「${b.positioning}」，${m}，${y}，${c}。客户端与订阅规则方面：${b.network.clientPolicy}。`;
}

function comparePairArticle(
  id: number,
  slug: string,
  title: string,
  slugA: string,
  slugB: string,
  focusAngle: string
): ArticleItem {
  const a = BRAND_BY_SLUG.get(slugA)!;
  const b = BRAND_BY_SLUG.get(slugB)!;
  return {
    id,
    slug,
    category: '品牌专题',
    title,
    metaTitle: `${title} - 二次元机场资料对比`,
    description: `基于公开品牌档案对比 ${a.brandName} 与 ${b.brandName} 的套餐价格、流量规格、客户端政策与优惠码条件，提供客观选购参考。`,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    isHot: id <= 9,
    relatedSlugs: [slugA, slugB],
    guideLinks: [
      { label: '20家品牌对比工具', url: '/compare/' },
      { label: '套餐价格中心', url: '/pricing/' },
    ],
    sections: [
      {
        heading: `一、${a.brandName}与${b.brandName}的核心定位差异`,
        paragraphs: [
          `在二次元机场收录的20家品牌中，${a.brandName}（第${a.rank}位）与${b.brandName}（第${b.rank}位）经常被预算相近的用户放在一起比较。本文属于公开资料分析与套餐对比，未进行现场测速或长期在线率验证，所有价格均以核查日期（2026-12-01）的公开档案为准。`,
          brandBrief(slugA),
          brandBrief(slugB),
        ],
      },
      {
        heading: `二、${focusAngle}：套餐与价格结构拆解`,
        paragraphs: [
          `从月付门槛来看，${a.brandName}记录有 ${a.plans.length} 档套餐，月付起点 ${a.minMonthlyPrice !== null ? `¥${a.minMonthlyPrice}` : '以官网为准'}；${b.brandName}记录有 ${b.plans.length} 档套餐，月付起点 ${b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}` : '以官网为准'}。对比时不能只看起步价，还要把对应流量（${a.minMonthlyTraffic || '详见表'} vs ${b.minMonthlyTraffic || '详见表'}）纳入单位流量成本计算。`,
          `如果考虑年付一次性付款，${a.brandName}最低年付记录为 ${a.minYearlyPrice !== null ? `¥${a.minYearlyPrice}（折合 ¥${a.minYearlyMonthlyEq}/月）` : '未单列'}，而${b.brandName}为 ${b.minYearlyPrice !== null ? `¥${b.minYearlyPrice}（折合 ¥${b.minYearlyMonthlyEq}/月）` : '未单列'}。年付虽然折月单价更低，但资金占用周期更长，首次接触建议先通过短周期或月付确认本地网络适配情况。`,
        ],
        subheadings: [
          {
            title: '线路与协议资料对照',
            body: `${a.brandName}档案记录线路为「${a.network.lineType}」，协议为「${a.network.protocols}」；${b.brandName}记录线路为「${b.network.lineType}」，协议为「${b.network.protocols}」。公开宣传地区分别覆盖 ${a.network.regions} 与 ${b.network.regions}。`,
          },
          {
            title: '客户端兼容与优惠码核对',
            body: `优惠方面，${a.brandName}可使用「${a.coupon.code}」（${a.coupon.discountText}），${b.brandName}可使用「${b.coupon.code}」（${b.coupon.discountText}）。由于本站未完成实时结算验券，具体哪些套餐可用、是否限新用户，请以结账页最终金额为准。`,
          },
        ],
      },
      {
        heading: '三、不同使用场景下的选择建议',
        paragraphs: [
          `如果你更看重 ${a.recommendations[0] || a.positioning}，可以优先查阅${a.brandName}的独立档案页面；如果你的需求偏向 ${b.recommendations[0] || b.positioning}，则可将${b.brandName}作为重点候选。两家品牌的详细套餐表与6条专属FAQ均已在对应品牌世界页面完整列出。`,
        ],
      },
    ],
    limitations: '本文内容依据 2026-12-01 公开资料与用户确认优惠信息整理，不含本站自主实测延迟或流媒体解锁保证。',
    faqs: [
      {
        q: `${a.brandName}和${b.brandName}哪家更便宜？`,
        a: `单看最低记录月付，${a.brandName}为 ${a.minMonthlyPrice !== null ? `¥${a.minMonthlyPrice}` : '未列'}，${b.brandName}为 ${b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}` : '未列'}；但两者包含流量与周期不同，建议结合单位 GB 成本对比。`,
      },
      {
        q: '两家品牌的优惠码可以同时叠加其他活动吗？',
        a: '通常服务商结账系统仅支持单次输入一个优惠码，具体是否与节日活动或特价年付叠加需以结算页为准。',
      },
    ],
  };
}

const BASE_ARTICLES: ArticleItem[] = [
  {
    id: 1,
    slug: '2026-anime-airport-guide-20-brands',
    category: '二次元机场主题',
    title: '2026二次元机场推荐：20家品牌少女图鉴',
    metaTitle: '2026二次元机场推荐：20家品牌少女图鉴 - 二次元机场',
    description: '完整介绍2026年二次元机场收录的20家品牌与20位原创日系少女角色设定，阐明编辑展示顺序、价格口径与选购核查要点。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    isHot: true,
    relatedSlugs: ['lingdongyun', 'twilight', 'breezenet', 'flycat', 'dalaoyun'],
    guideLinks: [
      { label: '查看2026推荐榜', url: '/ranking/' },
      { label: '浏览20位少女图鉴', url: '/characters/' },
    ],
    sections: [
      {
        heading: '一、为什么用“20位原创少女”来整理20家机场资料',
        paragraphs: [
          '传统的机场导航站往往只有密密麻麻的表格与同质化推广文案，用户很难在十几家名字相似的服务商之间建立记忆点。二次元机场（erciyuanJC.blog）采用“一机场、一少女、一立绘、一配色、一专属卡片、一独立品牌页面”的结构，将20家收录品牌映射为20位原创日系视觉小说角色。',
          '需要特别说明的是：角色世界观（如紫灵的紫焰星云神殿、暮璃的黄昏彼岸庭院）仅用于视觉叙事与信息分类，并不代表真实网络性能、机房资质或服务承诺。真实套餐价格、流量周期、客户端支持与限制条款，全部在独立资料分区严格按档案列示。',
        ],
      },
      {
        heading: '二、固定20家品牌与灵动云第一旗舰定位',
        paragraphs: [
          '全站严格锁定20家白名单品牌，按照全局唯一的 brandOrder 顺序展示：01 灵动云、02 暮光加速、03 微风网络、04 飞猫云、05 大佬云、06 FLYV、07 浪网、08 隐形人、09 梯子云、10 无忧连接、11 Firefly、12 全球云、13 灵猫网络、14 闪跃 FlashLeap、15 跨界云、16 Sogo云、17 唯兔云（V2云）、18 U1S1（有一说一）、19 光速云 LightSpeed、20 星岛梦 StarDream。',
          '灵动云作为第一旗舰主角，最新已核实全9款套餐采用 IEPL 专线，月付从 ¥20（拂风 100GB/月）起步，年付低至 ¥99（穿云 70GB/月，折合 ¥8.25/月），同时在客户端政策上明确区分官方客户端与高阶套餐（破晓、凌霄）的第三方订阅申请规则。',
        ],
      },
      {
        heading: '三、阅读本图鉴时的三个核查原则',
        paragraphs: [
          '第一，区分编辑展示顺序与客观测速排名：第1至第20名是本站编辑整理顺序，用户可随时在价格中心或对比工具中按月付、年付、流量重新排序。第二，区分未折扣标价与优惠码折后价：前19家优惠码由用户确认为8折，但部分特价年付或按量包可能不适用；第20家星岛梦优惠码 nmw888 尚未完成现场验券。第三，先看客户端与设备规则再付款，避免买后才发现常用设备不支持第三方订阅。',
        ],
      },
    ],
    limitations: '本文为20家品牌导览与资料结构说明，不包含全站跨品牌同条件实测速度排名。',
    faqs: [
      { q: '为什么只收录20家机场而不是越多越好？', a: '固定20家白名单有助于对每家品牌的套餐表、优惠码、客户端限制与更新日志进行持续核查，避免大量失效或拼凑条目影响阅读质量。' },
      { q: '第1名灵动云一定是全网最快的吗？', a: '不是。第1名是本站编辑旗舰展示顺位，不代表实时测速冠军。任何网络服务在不同地区与运营商下的表现都有差异。' },
    ],
  },
  {
    id: 2,
    slug: 'what-is-anime-airport-blog',
    category: '二次元机场主题',
    title: '二次元机场是什么？从角色图鉴到网络服务选择',
    metaTitle: '二次元机场是什么？从角色图鉴到网络服务选择',
    description: '解析“机场”网络服务的常见概念、二次元机场博客的图鉴结构，以及新手如何透过角色设定看懂真实的套餐与协议参数。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['lingdongyun', 'worryfree', 'u1s1'],
    guideLinks: [
      { label: '新手机场入门指南', url: '/guides/beginner/' },
      { label: '客户端兼容中心', url: '/clients/' },
    ],
    sections: [
      {
        heading: '一、什么是“机场”以及为什么叫二次元机场',
        paragraphs: [
          '在中文网络语境中，“机场”通常指提供 Shadowsocks、VMess、VLESS、Trojan 等代理协议节点与订阅服务的网络中转服务商（早期因主流客户端图标为纸飞机而得名）。对于经常观看日系动漫资讯、海外流媒体或使用跨境学习工具的用户而言，稳定合规地筛选适合自己预算的套餐是一项高频需求。',
          '“二次元机场”博客则在此基础上引入日系视觉小说图鉴体验，让每位访客在浏览20家品牌时，既能享受清晰的少女角色立绘与世界观氛围，又能一键直达经过核对的价格表、流量规则与客户端说明。',
        ],
      },
      {
        heading: '二、如何把角色卡片里的信息转化为选购决策',
        paragraphs: [
          '每张少女卡片都对应5项核心真实参数：最低月付价格、最低年付及折月成本、对应套餐流量、客户端支持说明以及优惠码适用条件。选型时建议按“设备平台 → 每月流量需求 → 支付周期 → 优惠条件”的顺序筛选，先用我们的流量需求计算器估算月度消耗，再进入对比工具横向比较2至3家候选品牌。',
        ],
      },
    ],
    limitations: '本站为第三方资料整理与选购博客，并非任何一家机场的官方网站。',
    faqs: [
      { q: '二次元角色设定会影响套餐实际速度吗？', a: '完全不会。角色设定仅作视觉图鉴用途，真实使用体验取决于服务商线路、节点负载与用户本地宽带环境。' },
      { q: '新手第一次购买应该看哪些字段？', a: '优先看月付起步价、月流量额度、是否支持你手头的设备（如 iOS / Android / Windows / macOS）以及是否支持第三方订阅。' },
    ],
  },
  {
    id: 3,
    slug: 'how-to-pick-plan-from-brand-data',
    category: '二次元机场主题',
    title: '如何通过机场品牌资料挑选适合自己的套餐',
    metaTitle: '如何通过机场品牌资料挑选适合自己的套餐 - 二次元机场',
    description: '教你读懂机场品牌档案中的36项字段：从周期标价、一次性按量包到第三方订阅限制，避免盲目下单。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['lingdongyun', 'twilight', 'globalcloud'],
    guideLinks: [
      { label: '个性化需求匹配工具', url: '/tools/match/' },
      { label: '套餐预算计算器', url: '/tools/budget/' },
    ],
    sections: [
      {
        heading: '一、读懂价格表中的“周期套餐”与“一次性按量包”',
        paragraphs: [
          '在灵动云、全球云、无忧连接等品牌档案中，常能同时看到月付/年付周期包和“总量一次性包”。周期包会在每个结算周期（通常为30天或自然月）重置流量；而一次性包的总流量用完即止，不可将一次性总量误当成月度可用流量。',
        ],
      },
      {
        heading: '二、核对客户端与第三方订阅门槛',
        paragraphs: [
          '并非所有套餐都能直接复制订阅链接导入 Clash 或 Shadowrocket。例如灵动云档案明确标注：日常入门档使用官方客户端，只有破晓、凌霄等高阶档位可向客服申请第三方订阅。下单前先核对客户端支持说明，能省去大量售后沟通成本。',
        ],
      },
    ],
    limitations: '价格与客户端条款可能随服务商运营调整，请以注册登录后页面为准。',
    faqs: [
      { q: '表格里写着“—”是什么意思？', a: '表示在当前所选公开档案中未列出该计费周期的价格，不代表免费或永久停售。' },
      { q: '月流量100GB够普通用户用吗？', a: '若以网页浏览、图文社交与标清/720p视频为主，100GB通常较为充裕；若高频观看1080p/4K动画视频，建议评估300GB及以上档位。' },
    ],
  },
  {
    id: 4,
    slug: 'anime-fans-monthly-traffic-planning',
    category: '二次元机场主题',
    title: '动漫爱好者如何规划日常网络流量',
    metaTitle: '动漫爱好者如何规划日常网络流量 - 二次元机场',
    description: '针对追番、浏览插画站与日常影音需求，量化估算720p/1080p/4K视频流量消耗，匹配合适的机场流量档位。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    isHot: true,
    relatedSlugs: ['breezenet', 'flycat', 'sogo'],
    guideLinks: [
      { label: '动漫影音选购指南', url: '/guides/anime-streaming/' },
      { label: '流量需求计算器', url: '/tools/traffic/' },
    ],
    sections: [
      {
        heading: '一、常见动漫影音场景的流量消耗参考',
        paragraphs: [
          '追番用户的流量消耗高度依赖清晰度与观看时长。按行业常见码率估算：720p 视频每小时约消耗 0.7GB–1.0GB；1080p 高码率动画每小时约 1.5GB–2.5GB；4K 流媒体则可能达到每小时 5GB–7GB。此外，浏览 Pixiv 等高清插画站点或下载漫画资源包也会产生额外流量。',
        ],
      },
      {
        heading: '二、100GB、150GB 与 300GB 档位的对应人群',
        paragraphs: [
          '每周追3–5部新番（约10小时1080p观看）加上日常网页浏览，月消耗大约在 60GB–110GB 之间，选择灵动云拂风（100GB/月）、暮光加速基础版（120GB/月）或飞猫云星耀版（150GB/月）通常较为合适。若习惯周末补番或同时挂载多台设备，建议直接考虑微风网络乘风（200GB/月）或灵动云驭浪（300GB/月）。',
        ],
      },
    ],
    limitations: '流量估算基于通用视频码率推算，不保证任何特定动漫平台的实际访问或解锁状态。',
    faqs: [
      { q: '为什么不能直接保证能看某家日本动漫平台？', a: '流媒体平台的IP策略与区域限制动态变化，本站不根据品牌宣传直接推断解锁结果，实际需以服务商实时说明为准。' },
      { q: '节点倍率会影响剩余流量吗？', a: '会。如果某个高速或专线节点标注 2x 倍率，消耗 1GB 实际会扣除 2GB 套餐流量，选型时应留意节点倍率说明。' },
    ],
  },
  {
    id: 5,
    slug: 'difference-between-anime-blog-and-normal-sites',
    category: '二次元机场主题',
    title: '二次元机场与普通机场推荐博客有什么区别',
    metaTitle: '二次元机场与普通机场推荐博客有什么区别',
    description: '对比传统机场评测模板站与二次元机场图鉴博客在信息透明度、品牌白名单管理、证据分级与交互工具上的差异。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['lingdongyun', 'invisible', 'u1s1'],
    guideLinks: [
      { label: '编辑推荐标准说明', url: '/methodology/' },
      { label: '商业推广声明', url: '/disclosure/' },
    ],
    sections: [
      {
        heading: '一、拒绝虚构评分与模板化换皮',
        paragraphs: [
          '不少传统机场推荐站点习惯为每家服务商打上“9.8分”“99.99%在线率”等无法溯源的数字，甚至用同一段夸赞文案替换品牌名批量发布。二次元机场坚持“无证据不打分”原则：未导入自有测速截图时不写“本站实测”，引用第三方历史测试时明确标注来源与日期。',
        ],
      },
      {
        heading: '二、视觉小说UI与实用选型工具结合',
        paragraphs: [
          '我们在保留日系少女立绘、星夜模式切换与角色语音气泡等二次元体验的同时，内置了全站智能搜索、最多3品牌横向对比、预算折月计算器、流量估算器、需求匹配助手与本地收藏中心，让外观与实用性兼顾。',
        ],
      },
    ],
    limitations: '本站公开资料均标注核查日期，历史参考不替代服务商官方实时公告。',
    faqs: [
      { q: '本站的编辑展示顺序是怎么定的？', a: '前20家顺序由本站编辑团队结合品牌资料完整度与专题规划统一编排，其中灵动云为第一旗舰主角，不属于客观测速排名。' },
      { q: '收藏和对比数据会上传到服务器吗？', a: '不会。所有收藏角色、对比清单与浏览记录均保存在您的浏览器本地 localStorage 中，无需注册账号。' },
    ],
  },
  {
    id: 6,
    slug: 'anime-users-monthly-vs-yearly-plans',
    category: '二次元机场主题',
    title: '追番用户如何选择月付与年付套餐',
    metaTitle: '追番用户如何选择月付与年付套餐 - 二次元机场',
    description: '分析新番季度波动与长期日常使用场景下，月付套餐与年付套餐在资金灵活性、折月成本和试错风险上的权衡。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['v2yun', 'worryfree', 'flycat'],
    guideLinks: [
      { label: '月付套餐对比表', url: '/pricing/monthly/' },
      { label: '年付套餐对比表', url: '/pricing/yearly/' },
    ],
    sections: [
      {
        heading: '一、按“新番季”波动还是“全年高频”使用',
        paragraphs: [
          '如果你只在特定季度追几部热门新番，月付或季付能随时根据空闲时间启停，避免闲置浪费。例如唯兔云记录有 ¥14.9 限时月付、大佬云有 ¥15 福云限时版、无忧连接有 ¥19 舒心链接，都是试错成本较低的月付入口。',
          '如果你每天都需要稳定的海外资讯与影音连接，年付折月价格优势非常明显：无忧连接年付低至 ¥79（约 ¥6.58/月）、唯兔云 ¥79.9/年（约 ¥6.66/月）、飞猫云 ¥84/年（¥7.00/月）、灵动云穿云 ¥99/年（¥8.25/月）。',
        ],
      },
      {
        heading: '二、先月付验证，再切换年付的稳妥策略',
        paragraphs: [
          '对任何一家刚接触的品牌，最稳妥的做法是先购买1个月基础月付档，实际确认本地宽带晚高峰表现与客户端兼容情况，确认符合预期后再于下一周期改选年付方案。',
        ],
      },
    ],
    limitations: '年付价格需一次性付清全年费用，部分特价年付不支持中途退款或优惠码叠加。',
    faqs: [
      { q: '年付折月价格可以直接按月付款吗？', a: '不可以。年付折月仅用于横向比较单月均摊成本，实际购买时需一次性支付年付总价。' },
      { q: '优惠码在月付和年付上都能用吗？', a: '部分品牌对特价年付或活动档有限制（如灵动云历史记录标注穿云等特价档不适用优惠码），请以结账页为准。' },
    ],
  },
  {
    id: 7,
    slug: 'lingdongyun-plans-and-guide',
    category: '品牌专题',
    title: '灵动云机场套餐与使用需求完整介绍',
    metaTitle: '灵动云机场套餐与使用需求完整介绍 - 二次元机场',
    description: '深度梳理灵动云全部9款套餐规格、2026-12-01用户确认全套餐IEPL专线信息、官方客户端与第三方订阅申请规则及优惠码 ld888 说明。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    isHot: true,
    relatedSlugs: ['lingdongyun', 'twilight', 'laddercloud'],
    guideLinks: [
      { label: '灵动云第一旗舰专区', url: '/brands/lingdongyun/' },
      { label: '客户端兼容中心', url: '/clients/' },
    ],
    sections: [
      {
        heading: '一、灵动云品牌定位与最新 IEPL 线路确认',
        paragraphs: [
          '灵动云是二次元机场全站第一旗舰推荐品牌（对应原创角色：紫灵 · 紫焰星云神殿）。根据 2026-12-01 最新确认更新，灵动云当前在列的9款套餐均采用 IEPL 专线（历史档案曾同时提及 IEPL/IPLC 与常规 BGP 调度）。',
          '在套餐矩阵设计上，灵动云覆盖了从轻度年包、常规月付周期包、一次性按量备用包到高阶私人定制的完整梯度。',
        ],
      },
      {
        heading: '二、9款套餐价格与适用人群拆解',
        paragraphs: [
          '周期主力档包括：拂风（100GB/月，¥20/月、¥204/年）、驭浪（300GB/月，¥50/月、¥510/年）、破晓（700GB/月，¥100/月）、凌霄（1.5TB/月，¥180/月）。轻量年包为穿云（70GB/月，¥99/年，折合 ¥8.25/月）。',
          '按量一次性备用包包括：闲云（150GB 总量，¥199）、惊云（400GB 总量，¥499）、飞云（800GB 总量，¥899）；另有至尊私人定制（500GB/月，¥680/月）。',
        ],
      },
      {
        heading: '三、客户端政策与优惠码 ld888 使用须知',
        paragraphs: [
          '灵动云在 Windows、macOS、Android 提供官方客户端（iOS Nextin 以客服指引为准）。第三方订阅仅限破晓、凌霄套餐联系客服申请领取，其他档位统一使用官方客户端。本站严禁公开或猜测任何私有订阅地址。',
          '用户已核实优惠码为 ld888（8折），历史记录显示穿云、闲云、惊云、飞云及私人定制不适用该优惠码，实际适用范围请以结算页为准。',
        ],
      },
    ],
    limitations: '第三方测试曾记录 2026-10-23 广州天河新加坡节点样本，历史数据不代表实时全区速率保证。',
    faqs: [
      { q: '灵动云的穿云年付 ¥99 可以再用 ld888 打8折吗？', a: '根据历史资料记录，穿云、闲云、惊云、飞云及私人定制不适用 ld888 优惠码，具体以结账页显示为准。' },
      { q: '买拂风或驭浪套餐能导入 Clash 吗？', a: '最新确认资料显示第三方订阅仅破晓、凌霄可联系客服申请，拂风与驭浪请使用灵动云官方客户端。' },
    ],
  },
  comparePairArticle(8, 'twilight-vs-breezenet-comparison', '暮光加速和微风网络的套餐选择对比', 'twilight', 'breezenet', '入门月付流量与年付门槛'),
  comparePairArticle(9, 'flycat-vs-dalaoyun-pricing', '飞猫云与大佬云价格结构有什么区别', 'flycat', 'dalaoyun', '低价入门与高阶年付结构'),
  comparePairArticle(10, 'flyv-vs-wavenet-traffic-guide', 'FLYV与浪网的流量套餐选购指南', 'flyv', 'wavenet', '150GB起跳档位与多周期差价'),
  comparePairArticle(11, 'invisible-vs-laddercloud-comparison', '隐形人与梯子云的服务资料比较', 'invisible', 'laddercloud', '特色周期定价与入口核验'),
  comparePairArticle(12, 'worryfree-vs-firefly-light-plans', '无忧连接与Firefly轻量套餐选择指南', 'worryfree', 'firefly', '百元内年付性价比与轻量月付'),
  comparePairArticle(13, 'globalcloud-vs-civet-cycle-comparison', '全球云与灵猫网络套餐周期对比', 'globalcloud', 'civet', '月付/年付折月单价比较'),
  comparePairArticle(14, 'flashleap-vs-kuajie-brand-comparison', '闪跃FlashLeap与跨界云品牌资料比较', 'flashleap', 'kuajie', '同价位年付 ¥96 档位差异'),
  comparePairArticle(15, 'sogo-vs-v2yun-buying-guide', 'Sogo云与唯兔云的套餐选购指南', 'sogo', 'v2yun', '低门槛小包月付与亲民年付'),
  comparePairArticle(16, 'u1s1-vs-lightspeed-traffic-cost', 'U1S1与光速云的流量成本分析', 'u1s1', 'lightspeed', '单位GB成本与历史价格口径'),
  {
    id: 17,
    slug: 'stardream-brand-profile-and-guide',
    category: '品牌专题',
    title: '星岛梦StarDream品牌资料与套餐指南',
    metaTitle: '星岛梦StarDream品牌资料与套餐指南 - 二次元机场',
    description: '整理星岛梦 StarDream 的公开套餐价格、历史双专线低价记录、指定推广入口与优惠码 nmw888 未验券说明。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['stardream', 'lightspeed', 'lingdongyun'],
    guideLinks: [
      { label: '星岛梦品牌世界页', url: '/brands/stardream/' },
      { label: '优惠信息中心', url: '/coupons/' },
    ],
    sections: [
      {
        heading: '一、星岛梦品牌定位与多口径价格记录',
        paragraphs: [
          '星岛梦 StarDream 在本站固定排序第20位，对应原创角色「梦岛 · 梦幻浮空星岛」。在最新合并 MD 资料中，星岛梦记录有超量 150G 月付 ¥25 档与年付 ¥96（折合 ¥8.00/月）方案，同时历史档案中也出现过双专线低价记录。',
        ],
      },
      {
        heading: '二、优惠码 nmw888 与推广入口核对',
        paragraphs: [
          '与前19家已由用户确认8折的品牌不同，星岛梦的优惠码 nmw888 虽已由用户指定，但公开参考仅提及“新人9折”，尚未经过现场验券。因此本站严格不在页面上将其折算为8折，建议用户通过指定入口进入后在结算页自行核实最终折扣。',
        ],
      },
    ],
    limitations: '星岛梦历史价格存在不同记录口径，优惠码 nmw888 折扣比例未现场验券。',
    faqs: [
      { q: '星岛梦的 nmw888 优惠码是打8折吗？', a: '不是。前19家已确认8折，星岛梦 nmw888 公开参考为新人9折且尚未验券，请以结算页面实际显示为准。' },
      { q: '星岛梦的指定推广入口是什么？', a: '指定入口为 https://vip05.xdmaffvip.com/#/?code=8OfXD5OF，已在本站品牌页标注 sponsored 属性。' },
    ],
  },
  {
    id: 18,
    slug: 'compare-20-airports-monthly-prices',
    category: '价格及选购专题',
    title: '20家机场月付套餐价格如何比较',
    metaTitle: '20家机场月付套餐价格如何比较 - 二次元机场',
    description: '横向对比20家收录机场的月付起步价与包含流量，分析 ¥14.9–¥30 不同价格带的真实流量密度。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    isHot: true,
    relatedSlugs: ['v2yun', 'dalaoyun', 'sogo', 'worryfree', 'lingdongyun'],
    guideLinks: [
      { label: '月付套餐完整对比表', url: '/pricing/monthly/' },
      { label: '全站套餐价格中心', url: '/pricing/' },
    ],
    sections: [
      {
        heading: '一、20家品牌月付起步价分布区间',
        paragraphs: [
          '根据 2026-12-01 核查档案，20家机场的最低记录月付主要落在三个区间：¥14.9–¥19 轻量入门档（如唯兔云 ¥14.9/100GB、大佬云 ¥15/50GB、Sogo云 ¥15/60GB、无忧连接 ¥19/100GB）；¥20–¥25 主流平衡档（如灵动云 ¥20/100GB、暮光加速 ¥20/120GB、全球云 ¥20/120GB、U1S1 ¥20/120GB、跨界云 ¥20/120GB、微风网络 ¥25/200GB、光速云 ¥25/168GB）；以及 ¥30 起步档（浪网 ¥30/150GB）。',
        ],
      },
      {
        heading: '二、不能只看总价，还要看“每10元能买多少GB”',
        paragraphs: [
          '例如同样是 ¥15 月付，Sogo云包含 60GB，大佬云福云限时版为 50GB；而来到 ¥25 档位，微风网络乘风提供 200GB/月，光速云极速版提供 168GB/月。若您每月流量需求超过 150GB，中档大流量包往往比多次叠加小包更划算。',
        ],
      },
    ],
    limitations: '限时版或活动档不保证长期在售，标价不含未验证优惠码折扣。',
    faqs: [
      { q: '月付最便宜的是哪几家？', a: '当前档案记录中，唯兔云节假日限时月付 ¥14.9（100GB）、大佬云 ¥15（50GB）、Sogo云 ¥15（60GB）起步价最低。' },
      { q: '为什么不直接按月付价格从低到高排榜单？', a: '低价不等于适合所有人，有的低价档流量较少或为限时活动，且客户端与线路规则不同。' },
    ],
  },
  {
    id: 19,
    slug: 'is-yearly-plan-cheaper-than-monthly',
    category: '价格及选购专题',
    title: '机场年付套餐真的比月付划算吗',
    metaTitle: '机场年付套餐真的比月付划算吗 - 二次元机场',
    description: '通过20家品牌年付折月数据，拆解年付套餐的真实省钱幅度、一次性资金风险与适用前提。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['worryfree', 'v2yun', 'flycat', 'lingdongyun'],
    guideLinks: [
      { label: '年付套餐对比表', url: '/pricing/yearly/' },
      { label: '套餐预算计算器', url: '/tools/budget/' },
    ],
    sections: [
      {
        heading: '一、从“年付折月”看真实折扣幅度',
        paragraphs: [
          '在20家品牌档案中，多数年付基础档折算到每月仅需 ¥6.58–¥9.92。比如无忧连接年付 ¥79（折合 ¥6.58/月）、唯兔云 ¥79.9（折合 ¥6.66/月）、飞猫云 ¥84（¥7.00/月）、灵猫网络 ¥85（¥7.08/月）、梯子云 ¥89（¥7.42/月）、灵动云穿云 ¥99（¥8.25/月）。相比动辄 ¥20–¥25 的月付方案，年付账面折月成本往往能降低 50% 以上。',
        ],
      },
      {
        heading: '二、年付划算的前提条件',
        paragraphs: [
          '年付划算的前提是：1）您已通过短周期验证过该品牌在本地网络下可用；2）年付套餐包含的月均流量（例如 70GB 或 100GB）确实够您用一整年；3）您能接受一次性支付全年费用以及服务商长期运营的不确定性。',
        ],
      },
    ],
    limitations: '年付折月仅作数学均值参考，实际需一次性支付整年金额。',
    faqs: [
      { q: '年付中途不想用了可以按月退款吗？', a: '绝大多数服务商不支持年付中途无条件按比例退款，购买前务必查阅对应售后说明。' },
      { q: '8折优惠码能叠加在 ¥79 或 ¥99 的特价年付上吗？', a: '部分特价年付或轻量年包不参与通用优惠码（如灵动云穿云历史标注不适用 ld888），请以结账页为准。' },
    ],
  },
  {
    id: 20,
    slug: 'student-budget-airport-planning',
    category: '价格及选购专题',
    title: '学生如何规划机场使用预算',
    metaTitle: '学生如何规划机场使用预算 - 二次元机场',
    description: '面向学生群体的低预算机场选购策略：控制月均支出在10–20元内、善用校园网与移动网络测试短周期套餐。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['worryfree', 'v2yun', 'sogo', 'dalaoyun'],
    guideLinks: [
      { label: '学生与预算选购指南', url: '/guides/budget/' },
      { label: '套餐预算计算器', url: '/tools/budget/' },
    ],
    sections: [
      {
        heading: '一、先确定“可承受试错预算”与“真实月流量”',
        paragraphs: [
          '学生群体通常月度预算有限，且校园网与宿舍宽带的网络环境较为特殊。建议将首次试错预算控制在 ¥15–¥25 以内，优先选择支持月付的入门方案，避免一开始就购买高价大流量包或长期合约。',
        ],
      },
      {
        heading: '二、控制大流量浪费的实用习惯',
        paragraphs: [
          '在电脑端或手机端开启分流规则（如 Clash 的 Rule 模式），让国内视频、网盘下载与系统更新走直连，只让必要流量走代理通道。这样即使是 60GB–100GB 的入门套餐，也足够满足查资料与适度影音需求。',
        ],
      },
    ],
    limitations: '预算建议基于公开标价整理，校园网防火墙策略可能影响实际连接效果。',
    faqs: [
      { q: '学生预算每月10元以下有选择吗？', a: '若折算到月均成本，多款年付入门档折月在 ¥6.58–¥9.92 之间；若坚持按月付费，目前档案最低月付记录在 ¥14.9–¥15 起。' },
      { q: '合租一个账号省钱可行吗？', a: '不建议。多数服务商有设备数或IP风控限制，多人共享易触发封号或限速风险。' },
    ],
  },
  {
    id: 21,
    slug: 'choose-between-100gb-300gb-plans',
    category: '价格及选购专题',
    title: '100GB、300GB与更大流量套餐怎么选',
    metaTitle: '100GB、300GB与更大流量套餐怎么选 - 二次元机场',
    description: '根据日常网页、1080p追番、4K视频与多设备同步需求，对照20家机场套餐划分100GB、300GB与700GB+档位。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['lingdongyun', 'breezenet', 'lightspeed'],
    guideLinks: [
      { label: '流量需求计算器', url: '/tools/traffic/' },
      { label: '套餐价格中心', url: '/pricing/' },
    ],
    sections: [
      {
        heading: '一、100GB–150GB 档：轻度与常规个人用户主力',
        paragraphs: [
          '这是20家机场竞争最集中的档位，如灵动云拂风（100GB）、暮光加速基础版（120GB）、全球云 BGP 入门（120GB）、飞猫云星耀版（150GB）等。适合每日 1–2 小时海外网页浏览、AI 工具使用及适度视频观看。',
        ],
      },
      {
        heading: '二、200GB–300GB 及 700GB+ 档：重度影音与多设备场景',
        paragraphs: [
          '若家庭或工作室多台设备共用，或频繁观看高码率 1080p/4K 视频，建议直接选择微风网络乘风（200GB）或灵动云驭浪（300GB）；重度下载与高倍率节点用户则可考虑灵动云破晓（700GB）乃至凌霄（1.5TB）。',
        ],
      },
    ],
    limitations: '实际消耗受客户端分流配置与节点倍率影响。',
    faqs: [
      { q: '买小了月底不够用怎么办？', a: '部分服务商支持提前重置流量或升级套餐，但通常不如一开始选对档位划算。' },
      { q: '买大了月底没用完会结转到下个月吗？', a: '绝大多数周期套餐每月按期清零重置，不结转剩余流量；只有“一次性按量包”在有效期内不按月清零。' },
    ],
  },
  {
    id: 22,
    slug: 'rules-before-using-airport-coupons',
    category: '价格及选购专题',
    title: '机场优惠码使用前需要了解哪些规则',
    metaTitle: '机场优惠码使用前需要了解哪些规则 - 二次元机场',
    description: '详解二次元机场收录的20家品牌优惠码核验状态、8折优惠适用范围限制、新老用户门槛与结账核对技巧。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['lingdongyun', 'stardream', 'sogo'],
    guideLinks: [
      { label: '20家优惠码信息中心', url: '/coupons/' },
      { label: '套餐预算计算器', url: '/tools/budget/' },
    ],
    sections: [
      {
        heading: '一、区分“已确认8折”与“未验券”状态',
        paragraphs: [
          '在本站 coupons.json 配置中，前19家机场的优惠码均由用户确认提供8折信息，而第20家星岛梦的 nmw888 虽有指定代码但尚未完成现场验券（公开参考为新人9折）。本站坚持不在未验券品牌上套用8折计算。',
        ],
      },
      {
        heading: '二、优惠码常见的四大限制条款',
        paragraphs: [
          '1）限特定套餐：如灵动云历史资料说明穿云、闲云、惊云、飞云、私人定制不适用 ld888；2）限首单或新注册账号；3）续费是否同享优惠需看面板提示；4）部分优惠码有有效期或名额上限，最终一律以付款前结算页面显示的实付金额为准。',
        ],
      },
    ],
    limitations: '本站未在所有服务商后台逐单完成实时结算验券，不保证优惠码永久有效。',
    faqs: [
      { q: '输入优惠码提示无效怎么办？', a: '请检查大小写（如 SOGO10000、U1S1、AMM）、是否选择了不参与折扣的特价/按量套餐，或联系该品牌客服确认活动是否已结束。' },
      { q: '优惠码和推广链接有什么区别？', a: '推广链接用于注册归属识别，优惠码则需要在购买套餐的结账页手动填入并点击验证以减免金额。' },
    ],
  },
  {
    id: 23,
    slug: 'hidden-limits-of-cheap-airport-plans',
    category: '价格及选购专题',
    title: '低价机场套餐容易忽略的限制有哪些',
    metaTitle: '低价机场套餐容易忽略的限制有哪些 - 二次元机场',
    description: '盘点低价月付或百元内年付套餐常见的隐藏约束：流量上限、设备数量、客户端限制、节点倍率与售后门槛。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['dalaoyun', 'v2yun', 'sogo'],
    guideLinks: [
      { label: '预算型套餐指南', url: '/guides/budget/' },
      { label: '品牌对比工具', url: '/compare/' },
    ],
    sections: [
      {
        heading: '一、低标价背后的四类常见限制',
        paragraphs: [
          '第一是流量偏小或限时限量：例如部分 ¥15 月付仅含 50GB–60GB 流量。第二是客户端或订阅权限差异：部分品牌基础档仅允许官方客户端登录，不支持导出第三方订阅。第三是同时在线设备数与速率限制。第四是优惠码不适用特价档。',
        ],
      },
      {
        heading: '二、如何避免被“低价标题党”误导',
        paragraphs: [
          '看到“¥6.58/月起”时，要立刻核对它是不是需要一次性支付 ¥79 的年付档；看到“不限设备”时，也要明白这不等于允许公开分享订阅或无限并发下载。',
        ],
      },
    ],
    limitations: '各品牌具体风控与限速条款以服务商用户协议为准。',
    faqs: [
      { q: '低价套餐一定不稳定吗？', a: '不一定，价格高低与稳定性没有绝对的线性关系，但低价档在节点资源优先级与流量余量上通常更紧凑。' },
      { q: '如何在下单前快速避坑？', a: '先看本站对应品牌页的「真实资料中的优势及限制」和「6条专属FAQ」，确认无硬性冲突再试买月付。' },
    ],
  },
  {
    id: 24,
    slug: 'how-to-calculate-real-traffic-cost',
    category: '价格及选购专题',
    title: '如何计算机场套餐的实际流量成本',
    metaTitle: '如何计算机场套餐的实际流量成本 - 二次元机场',
    description: '用“每100GB单价”与“年付折月均摊”两套公式，教你客观对比不同周期与不同流量的机场套餐性价比。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['lingdongyun', 'breezenet', 'lightspeed'],
    guideLinks: [
      { label: '套餐预算计算器', url: '/tools/budget/' },
      { label: '套餐价格中心', url: '/pricing/' },
    ],
    sections: [
      {
        heading: '一、标准化的单位流量成本公式',
        paragraphs: [
          '比较两款不同价格和流量的套餐时，最直观的指标是每 100GB 的价格：单位成本 =（实付月均金额 ÷ 月可用流量GB）× 100。例如微风网络乘风 ¥25/月含 200GB，折合每 100GB 为 ¥12.5；灵动云拂风 ¥20/月含 100GB，折合每 100GB 为 ¥20（若适用8折则约 ¥16）。',
        ],
      },
      {
        heading: '二、别忘了把“用不完的浪费”算进去',
        paragraphs: [
          '单位流量便宜不等于总支出最省。如果每月只用 50GB，买 ¥25/200GB 的实际利用率只有 25%，反而不如 ¥15/60GB 或 ¥99/年的轻量包总支出低。',
        ],
      },
    ],
    limitations: '计算公式未计入特殊节点倍率消耗，高倍率节点会提高实际单GB成本。',
    faqs: [
      { q: '一次性按量包怎么算单位成本？', a: '直接用一次性总价除以总流量（GB），因为按量包不按月重置，适合作为长期备用线路比较。' },
      { q: '本站工具能自动帮我算折后价吗？', a: '可以，前往「套餐预算计算器」即可选择品牌、周期与是否套用已核实优惠码进行估算。' },
    ],
  },
  {
    id: 25,
    slug: 'airport-client-vs-third-party-subscription',
    category: '技术及新手专题',
    title: '机场客户端与第三方订阅有什么区别',
    metaTitle: '机场客户端与第三方订阅有什么区别 - 二次元机场',
    description: '解释服务商官方客户端与 Clash/Shadowrocket 等第三方订阅的核心区别，以及为何部分机场会限制订阅导出。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    isHot: true,
    relatedSlugs: ['lingdongyun', 'flyv', 'kuajie'],
    guideLinks: [
      { label: '客户端兼容中心', url: '/clients/' },
      { label: '灵动云客户端规则', url: '/brands/lingdongyun/' },
    ],
    sections: [
      {
        heading: '一、官方客户端与第三方通用客户端的定位差异',
        paragraphs: [
          '官方客户端由机场服务商定制或二次封装，优点是登录后自动拉取节点、开箱即用，新手无需手动配置分流规则；缺点是自定义能力较弱，部分特殊平台可能受限于客户端版本。',
          '第三方客户端（如 Windows/macOS 上的 Clash 系列、iOS 上的 Shadowrocket、Android 上的 Clash Meta 等）则通过“订阅链接”导入节点，方便用户在一款软件里管理多条规则或备用订阅。',
        ],
      },
      {
        heading: '二、为什么部分品牌限制第三方订阅权限',
        paragraphs: [
          '出于防节点泄露、防订阅滥用或账号体系控制考虑，部分品牌会对低阶套餐屏蔽通用订阅导出。以灵动云为例，最新核实资料明确说明：常规套餐使用官方客户端，只有破晓、凌霄套餐可向客服申请第三方订阅。',
        ],
      },
    ],
    limitations: '请勿使用来历不明的第三方客户端下载包，更不要轻信网络上公开流传的订阅地址。',
    faqs: [
      { q: '官方客户端安全吗？', a: '请务必仅从服务商官网后台或客服指定渠道获取官方客户端安装包。' },
      { q: 'Apple TV 或路由器用户必须用第三方订阅吗？', a: '是的，这类设备通常需要标准订阅链接导入代理插件，购买前需优先筛选支持第三方订阅的套餐。' },
    ],
  },
  {
    id: 26,
    slug: 'how-to-check-clash-compatibility',
    category: '技术及新手专题',
    title: 'Clash机场兼容性应该怎样判断',
    metaTitle: 'Clash机场兼容性应该怎样判断 - 二次元机场',
    description: '详解判断机场是否兼容 Clash / Clash Meta 内核的关键步骤：协议匹配、订阅格式转换与套餐权限核查。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['kuajie', 'flashleap', 'lingdongyun'],
    guideLinks: [
      { label: '客户端兼容中心', url: '/clients/' },
      { label: '品牌资料库', url: '/brands/' },
    ],
    sections: [
      {
        heading: '一、先看套餐是否开放第三方订阅导出',
        paragraphs: [
          '判断 Clash 兼容性的第一步不是看协议，而是确认你准备购买的套餐是否提供标准订阅链接（或 Clash 专用配置链接）。如果某套餐仅限官方客户端使用，则无法直接导入 Clash。',
        ],
      },
      {
        heading: '二、再看内核协议是否匹配（SS / VMess / Trojan / VLESS）',
        paragraphs: [
          '传统的 Shadowsocks、VMess、Trojan 在绝大多数 Clash 分支中均已原生支持；如果服务商后台采用了 VLESS（如 Reality）或 Hysteria2 等较新协议，则需要使用基于 Mihomo（Clash.Meta）内核的客户端才能正常解析。',
        ],
      },
    ],
    limitations: '具体订阅下发格式以服务商用户中心面板实际提供的链接类型为准。',
    faqs: [
      { q: '订阅导入 Clash 提示格式错误怎么办？', a: '检查是否复制了纯文字说明而非订阅 URL，或确认该服务商是否需要搭配最新的 Mihomo 内核客户端。' },
      { q: '需要把订阅链接放到第三方在线订阅转换网站吗？', a: '除非服务商官方推荐，否则不建议将包含个人 Token 的真实订阅链接随意提交给未知在线转换站，以免泄露流量额度。' },
    ],
  },
  {
    id: 27,
    slug: 'shadowrocket-buying-checklist',
    category: '技术及新手专题',
    title: 'Shadowrocket用户购买机场前需要确认什么',
    metaTitle: 'Shadowrocket用户购买机场前需要确认什么 - 二次元机场',
    description: '针对 iPhone / iPad Shadowrocket 用户整理购买机场前的4项必查清单：外区 Apple ID、订阅权限、协议支持与多设备规则。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['twilight', 'flyv', 'lingdongyun'],
    guideLinks: [
      { label: '客户端兼容中心', url: '/clients/' },
      { label: '新手机场入门指南', url: '/guides/beginner/' },
    ],
    sections: [
      {
        heading: '一、确认 Shadowrocket 应用与订阅入口',
        paragraphs: [
          'Shadowrocket（俗称小火箭）是 iOS 端最常见的第三方代理客户端，需通过非中国区 App Store 账号合规获取。在购买机场前，应先核对目标品牌是否支持 iOS 第三方订阅导入，或者是否像灵动云部分档位那样引导使用 iOS Nextin 等指定客户端。',
        ],
      },
      {
        heading: '二、核对协议版本与后台更新频率',
        paragraphs: [
          '确保您的 Shadowrocket 已更新至较新版本，以完整支持服务商提供的 VLESS、Trojan 或 Shadowsocks 节点。导入订阅后建议开启“打开时更新订阅”，以便节点变动时自动同步。',
        ],
      },
    ],
    limitations: '本站不提供 Apple ID 或客户端安装包下载，请通过正规应用商店获取软件。',
    faqs: [
      { q: '没有 Shadowrocket 能用 iPhone 上网吗？', a: '部分服务商提供专属 iOS 客户端或客服指引方案（如灵动云资料中提到的 iOS Nextin 以客服指引为准），购买前可先向对应客服确认。' },
      { q: '小火箭订阅更新失败怎么排查？', a: '先关闭代理再尝试刷新订阅，或检查本地 DNS 与服务商最新公告域名是否变更。' },
    ],
  },
  {
    id: 28,
    slug: 'latency-speed-stability-difference',
    category: '技术及新手专题',
    title: '机场节点延迟、速度与稳定性有什么区别',
    metaTitle: '机场节点延迟、速度与稳定性有什么区别 - 二次元机场',
    description: '科普机场网络三大核心指标的真实含义：为什么低延迟不等于高带宽，以及如何理性看待第三方测速报告。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['lingdongyun', 'globalcloud', 'lightspeed'],
    guideLinks: [
      { label: '网络线路知识指南', url: '/guides/network/' },
      { label: '推荐标准与来源说明', url: '/methodology/' },
    ],
    sections: [
      {
        heading: '一、延迟（Ping/TCP）、带宽速度与晚高峰稳定性',
        paragraphs: [
          '延迟（ms）反映数据包往返时间，影响网页打开瞬间与游戏响应；带宽速度（Mbps）决定视频加载与文件下载上限；而稳定性则体现为跨时段（尤其是晚间 20:00–23:00）是否丢包、断流或剧烈波动。',
          '三者之间不能互相换算：一个延迟只有 25ms 的节点，如果出口带宽拥挤，看高清视频依然可能卡顿；反之一个延迟 150ms 的美国节点，只要带宽充足依然可以流畅播放 4K 视频。',
        ],
      },
      {
        heading: '二、理性看待历史第三方测速证据',
        paragraphs: [
          '如灵动云档案中所引用 2026-10-23 广州天河第三方样本（新加坡节点下载 18.1 Mbps、上传 13.9 Mbps、延迟 26.3 ms），仅能作为特定时间、特定测试地点的历史参考，不能直接推算您在其他城市或运营商下的实时速率。',
        ],
      },
    ],
    limitations: '本站不将历史延迟数值换算为带宽排名，也不做全天候可用率保证。',
    faqs: [
      { q: 'IEPL 专线一定比普通 BGP 中转快吗？', a: 'IEPL 专线通常在跨境路由稳定性和晚高峰抗波动方面更具优势，但最终速度仍受套餐限速、节点负载及本地网络影响。' },
      { q: '为什么同一家机场不同人用体验差很多？', a: '因为本地运营商（电信/联通/移动/校园网）、所在省份与所选落地节点不同，建议以自己本地月付实测体验为准。' },
    ],
  },
  {
    id: 29,
    slug: 'multi-device-account-rules',
    category: '技术及新手专题',
    title: '多设备使用机场需要注意哪些账号规则',
    metaTitle: '多设备使用机场需要注意哪些账号规则 - 二次元机场',
    description: '解析电脑、手机、平板同时在线时的设备数限制、IP并发风控与订阅链接保护注意事项。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    relatedSlugs: ['lingdongyun', 'flyv', 'globalcloud'],
    guideLinks: [
      { label: '客户端兼容中心', url: '/clients/' },
      { label: '新手机场入门指南', url: '/guides/beginner/' },
    ],
    sections: [
      {
        heading: '一、理解“不限设备数”与“合理个人使用”的边界',
        paragraphs: [
          '部分品牌在公开档案中标注“不限设备”或“限制一定并发IP数”。即使标注不限设备，通常也仅限于本人名下的手机、电脑、平板自用；如果短时间内从大量不同公网IP同时发起连接，仍可能触发服务商自动风控并导致订阅重置或封禁。',
        ],
      },
      {
        heading: '二、保护个人订阅链接与账号安全',
        paragraphs: [
          '不要将个人订阅链接截图发到公开群聊或粘贴到未知网页工具中。若怀疑订阅泄露，应第一时间登录服务商用户中心重置订阅 Token，并重新导入自己的各台设备。',
        ],
      },
    ],
    limitations: '具体同时在线设备数或IP限制以各品牌后台实时规则为准。',
    faqs: [
      { q: '手机和电脑同时挂着同一家机场会扣双倍流量吗？', a: '不会扣双倍，各自实际产生的流量分别累加计算。' },
      { q: '换新手机后旧设备没退出会有影响吗？', a: '如果品牌限制同时在线设备数，建议在旧设备上删除配置或停止后台运行，避免占用并发名额。' },
    ],
  },
  {
    id: 30,
    slug: 'first-time-buying-airport-checklist',
    category: '技术及新手专题',
    title: '第一次购买机场的完整准备清单',
    metaTitle: '第一次购买机场的完整准备清单 - 二次元机场',
    description: '新手第一次购买机场前的6步完整检查清单：设备确认、流量估算、短周期试买、优惠码核对、客户端准备与安全备份。',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    author: '凯文',
    isHot: true,
    relatedSlugs: ['lingdongyun', 'worryfree', 'breezenet'],
    guideLinks: [
      { label: '新手机场入门指南', url: '/guides/beginner/' },
      { label: '需求匹配工具', url: '/tools/match/' },
    ],
    sections: [
      {
        heading: '一、下单前必做的6项准备',
        paragraphs: [
          '1）确认设备系统：列出你常用的 Windows、macOS、Android 或 iOS 设备，核对目标品牌是提供官方客户端还是需要第三方订阅。2）估算月流量：用流量计算器算出大致用量，避免买小不够或买大浪费。3）优先短周期试水：首次接触某品牌，建议从月付起步，确认晚高峰体验后再考虑季付或年付。',
          '4）核对优惠码与支付方式：记录对应优惠码（如灵动云 ld888、微风网络 weifeng90），并在结账页确认是否支持支付宝/微信等常用支付方式及实际折后金额。5）核验入口归属：通过本站标注的指定入口进入后，核对页面品牌名与标题是否一致。6）保存官方客服与公告渠道，遇到节点或订阅变更时能及时找到支持。',
        ],
      },
    ],
    limitations: '本清单为通用选购流程建议，具体购买条款以对应服务商网站为准。',
    faqs: [
      { q: '第一次买建议选哪个价位？', a: '一般建议选择 ¥15–¥25 之间的月付入门套餐作为首次体验，试错成本低且灵活性高。' },
      { q: '注册时可以用常用邮箱吗？', a: '建议使用自己能正常收件的常用或专用邮箱，以便接收账单通知与重置密码邮件。' },
    ],
  },
];

export const ARTICLES: ArticleItem[] = [...CLASH_ARTICLES, ...BASE_ARTICLES];

export const ARTICLE_BY_SLUG = new Map(ARTICLES.map((a) => [a.slug, a]));
