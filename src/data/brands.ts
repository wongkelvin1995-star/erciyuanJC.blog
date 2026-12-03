import allBrands from '../../data/brands/all-brands.json';

export interface BrandFaqItem {
  question: string;
  answer: string;
}

export interface BrandData {
  rank: number;
  id: string;
  slug: string;
  url: string;
  brandName: string;
  englishName: string;
  alias: string;
  positioning: string;
  affiliateUrl: string;
  officialSiteRef: string;
  minMonthlyPrice: number | null;
  minMonthlyPlanName: string | null;
  minMonthlyTraffic: string | null;
  minMonthlyText: string;
  minYearlyPrice: number | null;
  minYearlyMonthlyEq: number | null;
  minYearlyPlanName: string | null;
  minYearlyTraffic: string | null;
  minYearlyText: string;
  plans: Array<{
    name: string;
    traffic: string;
    trafficGB: number | null;
    isOneTime: boolean;
    monthly: number | null;
    quarterly: number | null;
    halfYearly: number | null;
    yearly: number | null;
    twoYear: number | null;
    threeYear: number | null;
    oneTime: number | null;
  }>;
  coupon: {
    code: string;
    discountText: string;
    discountRate: number | null;
    verifiedByUser: boolean;
    condition: string;
    rawNote: string;
  };
  network: {
    lineType: string;
    lineConfirmedByUser: boolean;
    regions: string;
    protocols: string;
    multiplier?: string;
    clientPolicy: string;
    deviceSpeed: string;
    afterSales: string;
  };
  overview2026?: string;
  streamingAiNotes?: string;
  testEvidence: string[];
  recommendations: string[];
  seoHints: string[];
  sourceConstraints: string[];
  verifiedDate: string;
}

export const BRANDS: BrandData[] = allBrands as BrandData[];
export const BRAND_BY_SLUG = new Map(BRANDS.map((b) => [b.slug, b]));

export interface BrandClashProfile {
  clashSubSupport: string;
  thirdPartyCondition: string;
  clashVergeCompat: string;
  clashMetaCompat: string;
  mihomoCompat: string;
  platformSupport: {
    windows: string;
    macos: string;
    android: string;
  };
  disclaimer: string;
}

export function getBrandClashProfile(brand: BrandData): BrandClashProfile {
  const policy = brand.network.clientPolicy || '';
  const protos = brand.network.protocols || '';
  const hasVlessOrHysteria = /VLESS|Hysteria|TUIC/i.test(protos);

  if (brand.slug === 'lingdongyun') {
    return {
      clashSubSupport: '分档支持：常规套餐使用灵动云官方客户端，高阶套餐可按最新客服政策申请第三方订阅。',
      thirdPartyCondition: '仅限「破晓」「凌霄」套餐联系官方客服申请领取第三方订阅；拂风、驭浪、穿云及按量包默认使用官方客户端。',
      clashVergeCompat: '在已向客服申请获取「破晓/凌霄」第三方订阅的前提下，可按通用 Clash/Mihomo 订阅格式尝试导入 Clash Verge（未在本站实测）。',
      clashMetaCompat: '档案记录协议含 SS 与后台 VLESS 样本；若使用第三方订阅，建议优先选用支持 VLESS 的 Clash Meta 内核客户端。',
      mihomoCompat: 'Mihomo（Clash.Meta）内核原生兼容 SS 与 VLESS 协议，实际导入需先具备破晓/凌霄第三方订阅权限。',
      platformSupport: {
        windows: '提供 Windows 官方客户端（全套餐适用）；破晓/凌霄申请第三方订阅后可用于 Clash Verge Rev。',
        macos: '提供 macOS 官方客户端（全套餐适用）；高阶档申请订阅后可搭配 Clash 类桌面客户端。',
        android: '提供 Android 官方客户端（全套餐适用）；高阶档申请订阅后可搭配 Clash Meta for Android。',
      },
      disclaimer: '以上依据 2026-12-01 核实资料与客服政策整理，本站未公开或实测任何私有订阅链接。',
    };
  }

  const isOfficialOnly = /仅.*官方|官方客户端为主|不支持第三方/.test(policy);
  const supportsThirdParty = /Clash|Shadowrocket|第三方|通用订阅|V2ray/i.test(policy);

  return {
    clashSubSupport: isOfficialOnly
      ? `以官方客户端为主（档案记录：${policy}），第三方 Clash 订阅支持需以最新后台说明为准。`
      : supportsThirdParty
        ? `公开档案提及支持通用/第三方订阅或 Clash 客户端（记录：${policy}），具体以后台下发格式为准。`
        : `档案未详列 Clash 专属说明（记录：${policy || '以用户中心为准'}），购买前建议先向客服确认订阅格式。`,
    thirdPartyCondition: isOfficialOnly
      ? '需核对当前所选套餐是否开放第三方订阅权限，部分入门档可能仅限官方客户端登录。'
      : '通常在用户中心复制对应订阅链接即可导入，如遇格式差异请切换面板提供的 Clash/Mihomo 订阅入口。',
    clashVergeCompat: hasVlessOrHysteria
      ? `协议记录包含「${protos}」，若使用 Clash Verge / Clash Verge Rev，建议在内核设置中启用 Mihomo（Clash.Meta）内核。`
      : `基于档案记录协议（${protos || '常见代理协议'}），在支持通用订阅的前提下可尝试导入 Clash Verge / Clash Verge Rev（未在本站实测）。`,
    clashMetaCompat: `Clash Meta 内核对 ${protos || 'SS / VMess / Trojan / VLESS'} 兼容性较好，实际能否解析以服务商订阅下发格式为准。`,
    mihomoCompat: `Mihomo 为 Clash.Meta 现行内核名称；只要该品牌对应套餐开放标准订阅，通常可通过 Mihomo 内核客户端导入。`,
    platformSupport: {
      windows: `支持通过 ${isOfficialOnly ? '官方 Windows 客户端' : 'Clash Verge Rev / Clash Nyanpasu 或官方端'} 接入，具体以服务商下载页为准。`,
      macos: `支持通过 ${isOfficialOnly ? '官方 macOS 客户端' : 'Clash Verge Rev / Mihomo Party 或官方端'} 接入，具体以服务商下载页为准。`,
      android: `支持通过 ${isOfficialOnly ? '官方 Android 客户端' : 'Clash Meta for Android (CMFA) 或官方端'} 接入，具体以服务商下载页为准。`,
    },
    disclaimer: '兼容说明依据公开档案协议与客户端政策推断，非本站自主真机实测结果。',
  };
}

export function getBrandFaqs(brand: BrandData): BrandFaqItem[] {
  const shortName = brand.brandName.split('（')[0].split(' ')[0];
  const monthlyDesc = brand.minMonthlyPrice !== null
    ? `当前资料记录的最低月付档为「${brand.minMonthlyPlanName}」，标价 ¥${brand.minMonthlyPrice}/月（${brand.minMonthlyTraffic}）。`
    : '当前所选档案未列出独立月付标价，请以官网最新在售列表为准。';
  const yearlyDesc = brand.minYearlyPrice !== null
    ? `最低年付记录为「${brand.minYearlyPlanName}」¥${brand.minYearlyPrice}/年（折合约 ¥${brand.minYearlyMonthlyEq}/月，${brand.minYearlyTraffic}），注意年付为一次性付清总额。`
    : '当前所选档案未列出年付套餐标价。';

  const oneTimePlans = brand.plans.filter((p) => p.isOneTime && p.oneTime !== null);
  const oneTimeDesc = oneTimePlans.length > 0
    ? `此外还记录有按量/一次性套餐：${oneTimePlans.map((p) => `${p.name}（${p.traffic}，¥${p.oneTime}）`).join('、')}，一次性总量不等于月度循环额度。`
    : '当前所选档案以周期性流量套餐为主，未单列长期有效的一次性按量包，具体以服务商页面为准。';

  const couponAnswer = brand.coupon.verifiedByUser
    ? `${shortName} 目前记录的优惠码为「${brand.coupon.code}」，用户已核实为 ${brand.coupon.discountText}。${brand.coupon.rawNote || brand.coupon.condition} 本站未完成实时结算验券，最终适用套餐与折扣金额请以结账页面显示为准。`
    : `${shortName} 当前记录的优惠码为「${brand.coupon.code}」，${brand.coupon.condition}。由于折扣比例尚未完成现场验券，本站不按8折折算展示，请以实际结算页面为准。`;

  const thirdPartyAnswer = brand.slug === 'lingdongyun'
    ? `根据最新核实资料，灵动云在 Windows、macOS、Android 提供官方客户端（iOS Nextin 以客服指引为准）；第三方订阅目前仅限「破晓」「凌霄」等高阶档位向客服申请领取，其他套餐使用官方客户端，请勿轻信公开流传的非官方订阅地址。`
    : `${shortName} 的客户端与订阅规则记录为：${brand.network.clientPolicy || '以服务商后台说明为准'}。涉及设备数与速率限制：${brand.network.deviceSpeed || '以对应套餐条款为准'}。购买前建议先确认自己常用设备（Windows / macOS / Android / iOS）是否在支持范围内。`;

  const lineAnswer = `${shortName} 在资料中记录的线路类型为「${brand.network.lineType || '未单独标明'}」，涵盖协议「${brand.network.protocols || '以后台为准'}」，历史/宣传节点地区包括「${brand.network.regions || '以实时面板为准'}」。需注意公开地区清单不代表实时全量在线，线路表现受本地网络环境影响较大。`;

  const caveatAnswer = `${shortName} 定位为「${brand.positioning}」。${brand.recommendations[0] || ''} ${brand.recommendations[1] || ''} 售后与退款规则：${brand.network.afterSales || '以账号中心或客服最新说明为准'}。建议初次接触时优先考虑短周期体验，确认符合预期后再决定长期方案。`;

  return [
    {
      question: `${shortName} 机场最低多少钱？有哪些月付和年付套餐？`,
      answer: `${monthlyDesc} ${yearlyDesc}（以上均为历史公开档案未折扣标价，不保证全部活动档实时在售。）`,
    },
    {
      question: `${shortName} 的流量是如何计算和重置的？有一次性流量包吗？`,
      answer: `周期套餐按月度或对应计费周期额度计算（共记录 ${brand.plans.length} 档套餐方案，如${brand.plans.slice(0, 3).map((p) => `${p.name} ${p.traffic}`).join('、')}）。${oneTimeDesc}`,
    },
    {
      question: `${shortName} 买月付还是年付更合适？`,
      answer: `${brand.minYearlyMonthlyEq !== null && brand.minMonthlyPrice !== null ? `以最低档为例，月付起始为 ¥${brand.minMonthlyPrice}/月，年付折月低至 ¥${brand.minYearlyMonthlyEq}/月，年付折算单价更低但需一次性支付 ¥${brand.minYearlyPrice}。` : '建议结合自身使用周期与预算灵活性评估。'}如果您是首次使用${shortName}或尚不确定本地网络匹配度，优先选择月付或低门槛周期试用更稳妥；长期稳定需求再考虑年付。`,
    },
    {
      question: `${shortName} 支持 Clash、Shadowrocket 等第三方客户端吗？`,
      answer: thirdPartyAnswer,
    },
    {
      question: `${shortName} 优惠码 ${brand.coupon.code} 怎么用？适用全部套餐吗？`,
      answer: couponAnswer,
    },
    {
      question: `${shortName} 的线路、地区与购买前注意事项有哪些？`,
      answer: `${lineAnswer} ${caveatAnswer}`,
    },
  ];
}
