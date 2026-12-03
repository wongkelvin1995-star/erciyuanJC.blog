import type { ArticleItem } from './articles';

function makeClashArticle(
  id: number,
  slug: string,
  title: string,
  description: string,
  relatedSlugs: string[],
  guideLinks: Array<{ label: string; url: string }>,
  sections: ArticleItem['sections'],
  limitations: string,
  faqs: ArticleItem['faqs']
): ArticleItem {
  return {
    id,
    slug,
    category: 'Clash专题',
    title,
    metaTitle: `${title} - 二次元机场 Clash 指南`,
    description,
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    author: '凯文',
    isHot: id <= 36,
    relatedSlugs,
    guideLinks,
    sections,
    limitations,
    faqs,
  };
}

export const CLASH_ARTICLES: ArticleItem[] = [
  makeClashArticle(
    31,
    'clash-airport-recommendation-2026-guide',
    'Clash机场推荐2026：20家机场如何选择',
    '结合20家机场白名单档案与Clash/Mihomo订阅兼容性，梳理2026年选择Clash机场的核心判断维度与避坑要点。',
    ['lingdongyun', 'twilight', 'breezenet', 'kuajie'],
    [
      { label: 'Clash机场推荐2026首页', url: '/' },
      { label: 'Clash客户端兼容中心', url: '/clients/' },
    ],
    [
      {
        heading: '一、2026年选择 Clash 机场先看什么',
        paragraphs: [
          '在2026年挑选支持 Clash 的机场时，不能只看宣传页上的节点数量或低价标语，更应优先确认两件事：一是目标套餐是否真实开放第三方 Clash / Mihomo 订阅链接；二是订阅所承载的协议是否与当前主流 Clash Verge Rev、Mihomo Party 或 Clash Meta for Android 内核匹配。',
          '以本站收录的20家品牌为例，第一旗舰灵动云（2026-12-01 用户核实全9款套餐采用 IEPL 专线）在客户端政策上就明确区分了官方客户端与高阶第三方订阅——常规档位使用官方客户端，破晓与凌霄档位可向客服申请第三方订阅。而暮光加速、微风网络等品牌也各有不同的订阅与周期设计。',
        ],
      },
      {
        heading: '二、按预算与流量匹配 20 家候选品牌',
        paragraphs: [
          '如果您希望先以较低预算测试 Clash 订阅体验，可关注月付 ¥14.9–¥20 的入门档（如唯兔云、大佬云、Sogo云、无忧连接、灵动云拂风、暮光加速基础版）；若以百元内年付为主，则可对比无忧连接（¥79/年）、飞猫云（¥84/年）、梯子云（¥89/年）与灵动云穿云（¥99/年）。',
        ],
      },
    ],
    '本文为20家品牌公开资料与 Clash 兼容逻辑梳理，非本站自主跨区测速排名。',
    [
      { q: '所有20家机场都能直接导入 Clash Verge 吗？', a: '并非全部入门档都默认开放第三方订阅导出，例如灵动云仅破晓、凌霄可申请第三方订阅，购买前请查阅各品牌详情页的 Clash 兼容板块。' },
      { q: '2026年还有必要找原版 Clash 客户端吗？', a: '原版 Clash 核心已停止维护，2026年推荐使用基于 Mihomo（Clash.Meta）内核的 Clash Verge Rev、Mihomo Party 或 CMFA。' },
    ]
  ),
  makeClashArticle(
    32,
    'what-is-clash-airport-beginner-guide',
    'Clash机场是什么？新手入门指南',
    '用通俗语言解释“Clash机场”的概念组成：服务端订阅、本地Clash客户端与Mihomo内核如何配合工作。',
    ['lingdongyun', 'worryfree', 'flyv'],
    [
      { label: '新手机场入门指南', url: '/guides/beginner/' },
      { label: '需求匹配工具', url: '/tools/match/' },
    ],
    [
      {
        heading: '一、“Clash”和“机场”其实是两回事',
        paragraphs: [
          '新手常把“Clash”当成某一家机场的名字，实际上 Clash 是一款开源代理客户端软件生态的名称（现主要由 Mihomo / Clash.Meta 内核延续），而“机场”则是提供远程节点服务器与订阅链接的服务商。两者配合使用：先在机场购买合适套餐获取订阅 URL，再将该链接粘贴进 Clash 客户端拉取节点即可。',
        ],
      },
      {
        heading: '二、新手首次使用 Clash 机场的三步准备',
        paragraphs: [
          '第一步：确认自己的设备系统（Windows、macOS 或 Android）并从可靠开源发布页获取对应的 Clash Verge Rev 或 Clash Meta 客户端。第二步：在本站20家品牌档案中筛选支持第三方订阅且符合预算的月付入门档。第三步：导入订阅后开启 Rule（规则分流）模式，确保国内网站直连不浪费套餐流量。',
        ],
      },
    ],
    '本站不提供客户端安装包托管，请通过官方开源仓库或服务商用户中心获取软件。',
    [
      { q: '买机场会自带 Clash 软件吗？', a: '部分品牌提供自研或定制的一键官方客户端（如灵动云全平台官方端），但若想使用 Clash Verge 等通用软件，需自行安装后导入订阅。' },
      { q: '导入订阅后需要手动配置规则吗？', a: '绝大多数服务商下发的 Clash 订阅已内置基础分流规则，新手直接选择“规则模式（Rule）”即可。' },
    ]
  ),
  makeClashArticle(
    33,
    'what-does-airport-clash-mean',
    '机场Clash是什么意思？',
    '解析中文网络语境中“机场Clash”的常见含义，区分支持Clash订阅的机场服务与官方客户端机场的差异。',
    ['lingdongyun', 'u1s1', 'globalcloud'],
    [
      { label: 'Clash客户端兼容中心', url: '/clients/' },
      { label: '20家品牌资料库', url: '/brands/' },
    ],
    [
      {
        heading: '一、“机场Clash”常见指代的两层含义',
        paragraphs: [
          '用户在搜索引擎输入“机场Clash”时，通常出于两种需求：一是寻找“能够生成 Clash 格式订阅链接、可以直接导入 Clash 客户端的机场服务商”；二是想了解自己的机场账号如何在 Clash Verge、Clash Meta 或手机端 Clash 中完成配置。',
        ],
      },
      {
        heading: '二、为什么不是所有机场套餐都叫“Clash机场”',
        paragraphs: [
          '一些服务商为了降低新手配置门槛或防止订阅链接在公开渠道泄露，会优先引导用户使用自家的官方客户端（例如灵动云常规档），仅对特定高阶档位（如破晓、凌霄）开放第三方 Clash 订阅申请。理解这一区分，能帮您在下单前避免买错套餐。',
        ],
      },
    ],
    '各服务商订阅格式下发规则可能随版本调整，请以用户中心最新说明为准。',
    [
      { q: '看到“不支持Clash”是不是就不能用了？', a: '不是不能用，通常意味着该套餐需要使用服务商提供的官方客户端登录，而不是导入第三方 Clash 软件。' },
    ]
  ),
  makeClashArticle(
    34,
    'clash-subscription-airport-selection',
    'Clash订阅机场选择指南',
    '从订阅格式兼容、协议支持（SS/VMess/Trojan/VLESS）、更新频率与Token安全四个角度挑选Clash订阅机场。',
    ['kuajie', 'flashleap', 'twilight'],
    [
      { label: '品牌对比工具', url: '/compare/' },
      { label: 'Clash客户端中心', url: '/clients/' },
    ],
    [
      {
        heading: '一、核对订阅格式与内核协议',
        paragraphs: [
          '优质的 Clash 订阅应直接返回标准的 YAML 配置文件（包含 proxies、proxy-groups 与 rules 字段），无需用户再经过未知的第三方在线转换网站。同时需检查服务商采用的协议：Shadowsocks、VMess、Trojan 几乎通吃所有内核；若包含 VLESS 或 Hysteria2，则必须搭配 Mihomo（Clash.Meta）内核。',
        ],
      },
      {
        heading: '二、关注订阅更新频率与防泄露机制',
        paragraphs: [
          '选择提供独立订阅重置（Reset Token）功能的面板，一旦怀疑订阅链接泄露可立即重置，防止他人盗用套餐流量。',
        ],
      },
    ],
    '请勿将包含个人 Token 的订阅链接粘贴至来源不明的网页转换工具。',
    [
      { q: '为什么有的订阅导入后显示节点为空？', a: '常见原因是服务端下发了 VLESS 等新协议，而本地仍在使用旧版 Clash 内核导致无法解析。' },
    ]
  ),
  makeClashArticle(
    35,
    'clash-nodes-vs-airport-subscription',
    'Clash节点与机场订阅有什么区别？',
    '理清“单个Clash节点配置”与“机场动态订阅链接”的本质差异，说明为何日常使用更依赖订阅管理。',
    ['breezenet', 'wavenet', 'flycat'],
    [
      { label: '网络线路百科', url: '/guides/network/' },
      { label: '20家机场推荐榜', url: '/ranking/' },
    ],
    [
      {
        heading: '一、静态节点与动态订阅的核心差异',
        paragraphs: [
          '“节点”是指具体的单台境外代理服务器连接参数（服务器地址、端口、加密方式或密钥）；而“机场订阅”则是一条由服务商统一维护的 HTTPS 配置链接，里面打包了十几个甚至数十个地区的节点列表以及分流规则。',
          '当机场后台新增节点、更换入口 IP 或调整倍率时，使用“订阅”的用户只需在 Clash 客户端点击一次刷新即可全部同步；而手动导入单个静态节点则无法自动更新，极易失效。',
        ],
      },
    ],
    '本站仅整理20家正规白名单品牌资料，不分享任何公开免费节点或私人订阅地址。',
    [
      { q: '一个 Clash 订阅可以同时在电脑和手机上用吗？', a: '只要在品牌允许的设备数或并发规则范围内，同一条订阅链接可以分别导入电脑与手机客户端。' },
    ]
  ),
  makeClashArticle(
    36,
    'clash-verge-airport-selection-guide',
    'Clash Verge机场选择指南',
    '面向 Windows / macOS 桌面端 Clash Verge 用户，总结挑选机场时的内核切换、TUN 模式与分流规则注意事项。',
    ['lingdongyun', 'twilight', 'globalcloud'],
    [
      { label: 'Clash客户端中心', url: '/clients/' },
      { label: '套餐价格中心', url: '/pricing/' },
    ],
    [
      {
        heading: '一、Clash Verge 桌面端对机场的核心要求',
        paragraphs: [
          'Clash Verge（及社区延续版 Clash Verge Rev）是目前 Windows 与 macOS 上最受欢迎的图形化界面之一，内置对 Mihomo 内核的切换支持。挑选配套机场时，建议优先选择订阅自带完善策略组（如“自动选择”“故障转移”“流媒体/日常分流”）的品牌，导入后即可在界面直接测速与切换。',
        ],
      },
      {
        heading: '二、系统代理与 TUN 模式的流量差异',
        paragraphs: [
          '日常浏览器上网开启“系统代理”即可；如需让终端命令行或桌面应用一并走代理，需在 Clash Verge 中开启 TUN 模式（虚拟网卡）。注意开启 TUN 后要确认规则分流生效，避免本地大流量下载误走代理节点。',
        ],
      },
    ],
    '具体软件兼容版本请参考开源项目发布说明与服务商后台提示。',
    [
      { q: 'Clash Verge 导入后延迟显示 Timeout 怎么办？', a: '首先检查电脑系统时间是否与网络时间同步（误差过大会导致 TLS/VLESS 握手失败），其次确认本地没有同时开启其他 VPN 软件。' },
    ]
  ),
  makeClashArticle(
    37,
    'clash-verge-rev-subscription-compatibility',
    'Clash Verge Rev订阅兼容性说明',
    '详细说明 Clash Verge Rev 在协议解析、订阅 UA 伪装以及 Mihomo 内核参数方面与20家机场订阅的兼容要点。',
    ['kuajie', 'flyv', 'flashleap'],
    [
      { label: 'Clash客户端中心', url: '/clients/' },
      { label: '需求匹配工具', url: '/tools/match/' },
    ],
    [
      {
        heading: '一、为什么 Clash Verge Rev 成为2026主流选择',
        paragraphs: [
          'Clash Verge Rev 持续跟进 Mihomo 最新内核，能够顺利解析 Shadowsocks、VMess、Trojan、VLESS Reality 与 Hysteria2 等多种协议，解决了老旧客户端无法识别新节点的问题。',
        ],
      },
      {
        heading: '二、导入订阅时的 User-Agent 与代理拉取设置',
        paragraphs: [
          '部分机场面板会根据请求的 User-Agent 返回不同格式的配置。在 Clash Verge Rev 的订阅设置中，如遇导入报错，可尝试勾选“使用系统代理更新”或确认 UA 设置为默认 Clash/Mihomo 标识。',
        ],
      },
    ],
    '如使用灵动云等分档开放第三方订阅的品牌，请先确认当前套餐已获得订阅资格。',
    [
      { q: 'Clash Verge Rev 需要手动升级内核吗？', a: '在设置页的“Clash 内核”一栏可以切换或更新内置 Mihomo 内核版本。' },
    ]
  ),
  makeClashArticle(
    38,
    'clash-meta-airport-selection-guide',
    'Clash Meta机场选择指南',
    '解析 Clash Meta 内核对现代加密协议的支持优势，以及选择支持 Clash Meta 订阅的机场时需要注意的细节。',
    ['lingdongyun', 'firefly', 'invisible'],
    [
      { label: 'Clash客户端中心', url: '/clients/' },
      { label: '20家品牌目录', url: '/brands/' },
    ],
    [
      {
        heading: '一、Clash Meta 解决了传统内核的哪些痛点',
        paragraphs: [
          '传统 Clash 原版内核不支持 VLESS、Hysteria2 以及部分新的传输层特性。Clash Meta（现称 Mihomo）补齐了对这些现代协议的完整支持，因此当前越来越多采用 VLESS 或混合协议的机场都在后台直接提供 Clash Meta 兼容订阅。',
        ],
      },
      {
        heading: '二、选购支持 Clash Meta 机场的核查重点',
        paragraphs: [
          '在对比品牌资料时，可先查看“网络协议”与“客户端及第三方订阅政策”两栏：如果档案中出现 VLESS 字样（如灵动云后台样本等），在配置第三方软件时就应认准 Clash Meta / Mihomo 内核，而非老版内核。',
        ],
      },
    ],
    '不代表所有包含 VLESS 的品牌均已开放全套餐第三方导出，仍需以套餐规则为准。',
    [
      { q: 'Android 上对应的 Clash Meta 客户端叫什么？', a: '安卓端通常使用 Clash Meta for Android（简称 CMFA）。' },
    ]
  ),
  makeClashArticle(
    39,
    'what-is-mihomo-airport',
    'Mihomo机场是什么？',
    '解释 Mihomo 内核的由来，以及为什么2026年“Mihomo机场”几乎等同于支持最新 Clash 生态的机场。',
    ['lingdongyun', 'twilight', 'sogo'],
    [
      { label: 'Clash客户端中心', url: '/clients/' },
      { label: '推荐榜', url: '/ranking/' },
    ],
    [
      {
        heading: '一、Mihomo 就是 Clash.Meta 的现行内核名称',
        paragraphs: [
          '许多刚接触桌面端代理的用户会在客户端界面看到“Mihomo”字样。简单来说，Mihomo 就是原 Clash.Meta 内核更名后的继续维护版本。凡是支持 Clash Meta 标准订阅的机场，在 Mihomo Party、Clash Verge Rev 或 FlClash 等客户端上同样通用。',
        ],
      },
    ],
    '软件名称变更不影响已开放标准订阅格式的服务商正常使用。',
    [
      { q: '机场没有单独写“支持 Mihomo”，还能用吗？', a: '只要该套餐开放 Clash Meta 或通用 Clash 订阅，通常即可在 Mihomo 内核客户端正常导入。' },
    ]
  ),
  makeClashArticle(
    40,
    'difference-between-clash-and-mihomo',
    'Clash与Mihomo有什么区别？',
    '从内核维护状态、协议支持范围与主流图形客户端生态三个方面对比传统 Clash 与现代 Mihomo。',
    ['kuajie', 'flyv', 'civet'],
    [
      { label: 'Clash客户端中心', url: '/clients/' },
      { label: '技术指南', url: '/guides/' },
    ],
    [
      {
        heading: '一、维护状态与协议兼容性对比',
        paragraphs: [
          '原版 Clash 内核早已停止更新，仅支持 Shadowsocks、VMess 与基础 Trojan；而 Mihomo（原 Clash.Meta）处于持续迭代中，额外支持 VLESS、Reality、Hysteria2、TUIC 与更灵活的 GeoSite/GeoIP 规则集。',
          '对于机场用户而言，使用 Mihomo 内核能够向下兼容几乎所有传统 Clash 订阅，同时避免面对新协议节点时出现“导入报错”。',
        ],
      },
    ],
    '使用任何开源客户端均请认准官方代码仓库发布页。',
    [
      { q: '旧订阅导入 Mihomo 会丢失原有分流规则吗？', a: '不会，Mihomo 向下兼容标准 Clash YAML 规则配置。' },
    ]
  ),
  makeClashArticle(
    41,
    'how-to-compare-clash-airport-prices',
    'Clash机场套餐价格怎么比较？',
    '用“月付起步价、年付折月单价、每100GB流量成本”三维标尺客观比较20家 Clash 机场的真实价格。',
    ['lingdongyun', 'breezenet', 'v2yun', 'worryfree'],
    [
      { label: '套餐价格中心', url: '/pricing/' },
      { label: '预算计算器', url: '/tools/budget/' },
    ],
    [
      {
        heading: '一、不要只比起步价，要比同流量周期成本',
        paragraphs: [
          '在20家白名单机场中，最低月付从 ¥14.9（唯兔云限时档）、¥15（大佬云 50GB、Sogo云 60GB）到 ¥20（灵动云 100GB、暮光 120GB）及 ¥25（微风网络 200GB）不等。比较时应结合您每月的实际流量需求，用“实际月均花费 ÷ 月可用流量 × 100”算出每 100GB 单价。',
        ],
      },
    ],
    '标价来自 2026-12-01 公开档案，活动档不保证长期在售。',
    [
      { q: '月付和年付差价大吗？', a: '多数品牌年付折月在 ¥6.58–¥9.92 之间，账面单价显著低于月付，但需一次性付清全年费用。' },
    ]
  ),
  makeClashArticle(
    42,
    'cheap-clash-airport-buying-guide',
    'Clash便宜机场选购指南',
    '汇总月付20元以内及年付百元内的平价机场选择，提醒低价方案容易忽略的流量与第三方订阅限制。',
    ['v2yun', 'dalaoyun', 'sogo', 'worryfree'],
    [
      { label: '学生与预算指南', url: '/guides/budget/' },
      { label: '月付对比表', url: '/pricing/monthly/' },
    ],
    [
      {
        heading: '一、平价 Clash 机场怎么挑才不踩坑',
        paragraphs: [
          '预算有限时，可以先从 ¥14.9–¥20 的月付入门档切入，或者在确认本地网络可用后考虑百元内年付（如无忧连接 ¥79/年、唯兔云 ¥79.9/年、飞猫云 ¥84/年、灵猫网络 ¥85/年、梯子云 ¥89/年、灵动云穿云 ¥99/年）。',
          '选购低价档位时务必先核对：1）是否包含足够月流量（如 50GB–100GB 是否够用）；2）该特价档是否开放第三方 Clash 订阅导出，以及是否支持优惠码。',
        ],
      },
    ],
    '低价不等于低质，但也不承诺与高价专线档位相同的资源配额。',
    [
      { q: '百元内年付能用优惠码再打8折吗？', a: '部分特价年付或活动档不适用通用优惠码（如灵动云穿云历史标注不适用 ld888），请以结账页显示为准。' },
    ]
  ),
  makeClashArticle(
    43,
    'stable-clash-airport-requirements',
    'Clash稳定机场需要满足哪些条件？',
    '客观拆解影响 Clash 机场长期稳定性的四大要素：传输线路架构、节点冗余、订阅域名维护与理性售后规则。',
    ['lingdongyun', 'twilight', 'globalcloud'],
    [
      { label: '网络线路百科', url: '/guides/network/' },
      { label: '品牌对比工具', url: '/compare/' },
    ],
    [
      {
        heading: '一、决定 Clash 稳定体验的四个客观维度',
        paragraphs: [
          '第一是传输线路类型，如 IEPL/IPLC 专线在晚高峰跨境路由波动上通常优于普通公网中转（如灵动云已确认全9款套餐采用 IEPL 专线）。第二是同一地区是否具备多台负载节点冗余。第三是服务商是否及时维护订阅与面板入口域名。第四是清晰的设备数与并发风控规则，避免滥用拖垮整组节点。',
        ],
      },
    ],
    '稳定性受本地宽带运营商与时段影响极大，建议通过月付亲自体验后再做长期判断。',
    [
      { q: '如何在 Clash 里减少单节点波动的影响？', a: '可以使用订阅自带的“自动选择（url-test）”或“故障转移（fallback）”策略组。' },
    ]
  ),
  makeClashArticle(
    44,
    'clash-iepl-vs-iplc-dedicated-lines',
    'Clash IEPL与IPLC专线有什么区别？',
    '科普机场资料中常见的 IEPL 与 IPLC 专线概念差异，以及它们在 Clash 使用场景下的实际表现边界。',
    ['lingdongyun', 'lightspeed', 'stardream'],
    [
      { label: '网络线路指南', url: '/guides/network/' },
      { label: '灵动云IEPL档案', url: '/brands/lingdongyun/' },
    ],
    [
      {
        heading: '一、IEPL 与 IPLC 的技术定位',
        paragraphs: [
          'IPLC（国际专线）与 IEPL（国际以太网专线）都是跨境点对点传输通道，特点是无需经过拥挤的公网国际出口路由，从而在丢包率与晚高峰抖动控制上表现更稳健。',
          '不过在最终使用 Clash 时，线路名称只是基础条件之一，实际带宽上限、节点并发人数与套餐限速策略同样重要。',
        ],
      },
    ],
    '本站仅对已取得用户确认（如灵动云）或明确档案标注的线路如实展示，不做未验证的线路背书。',
    [
      { q: '专线机场一定比普通 BGP 机场快吗？', a: '晚高峰稳定性通常更有优势，但峰值速度仍取决于套餐带宽与节点负载。' },
    ]
  ),
  makeClashArticle(
    45,
    'clash-monthly-vs-yearly-plan-choice',
    'Clash月付和年付套餐如何选择？',
    '对比 Clash 机场月付与年付的资金灵活度、试错成本与折月单价，给出“先月付验证、再转年付”的实操建议。',
    ['lingdongyun', 'twilight', 'worryfree'],
    [
      { label: '月付价格对比', url: '/pricing/monthly/' },
      { label: '年付价格对比', url: '/pricing/yearly/' },
    ],
    [
      {
        heading: '一、何时选月付，何时考虑年付',
        paragraphs: [
          '如果是初次接触某家品牌、或处于校园网/移动宽带等复杂网络环境，强烈建议先买 1 个月测试在 Clash 下的实际连通性与晚高峰速率；确认满意后再切换至年付以摊薄单月成本。',
        ],
      },
    ],
    '年付需一次付清全年费用，绝大多数服务商不支持中途无条件按比例退款。',
    [
      { q: '年付套餐的流量是每年给一次还是每月重置？', a: '绝大多数年付周期套餐仍是每月重置对应额度（如 70GB/月或 100GB/月），具体以套餐标注为准。' },
    ]
  ),
  makeClashArticle(
    46,
    'clash-unlimited-time-traffic-plan-guide',
    'Clash不限时流量套餐选购指南',
    '解析“一次性按量不限时流量包”的计费逻辑，对比灵动云闲云/惊云/飞云等按量备用方案的适用人群。',
    ['lingdongyun', 'globalcloud', 'laddercloud'],
    [
      { label: '流量需求计算器', url: '/tools/traffic/' },
      { label: '灵动云套餐表', url: '/brands/lingdongyun/#plans' },
    ],
    [
      {
        heading: '一、什么是不限时/一次性按量包',
        paragraphs: [
          '与每月清零重置的周期套餐不同，一次性按量包按“总流量”一次性售卖（例如灵动云档案中的闲云 150GB 总量 ¥199、惊云 400GB 总量 ¥499、飞云 800GB 总量 ¥899）。适合作为主力机场之外的备用线路，或每月仅用几 GB 的超轻度用户。',
        ],
      },
    ],
    '一次性总量不等于月度循环流量，且部分按量包不支持优惠码或第三方订阅，购买前请核对各自条款。',
    [
      { q: '按量包真的永远不过期吗？', a: '不同品牌对“不限时”或有效期有各自规则，部分品牌可能设有长期不活跃清理条款，请以服务商最新公告为准。' },
    ]
  ),
  makeClashArticle(
    47,
    'clash-subscription-update-failed-reasons',
    'Clash订阅更新失败的常见原因',
    '系统排查 Clash 客户端刷新订阅时出现超时、403/404 或证书错误的五大常见原因。',
    ['lingdongyun', 'flyv', 'kuajie'],
    [
      { label: 'Clash客户端中心', url: '/clients/' },
      { label: '常见FAQ', url: '/faq/' },
    ],
    [
      {
        heading: '一、五大常见原因与对应检查方向',
        paragraphs: [
          '1）本地开启了失效代理导致无法直连拉取订阅；2）系统时间不准确引发 HTTPS 证书校验失败；3）服务商更换了订阅域名，需登录用户中心重新复制最新链接；4）该套餐本身仅限官方客户端使用，未开放第三方订阅；5）订阅 Token 已被重置或套餐已到期。',
        ],
      },
    ],
    '遇到订阅拉取异常请勿随意使用来路不明的在线订阅中转站。',
    [
      { q: '更新订阅时应该开着代理还是关掉代理？', a: '建议先尝试关闭系统代理直连更新；若订阅域名被本地网络屏蔽，再尝试通过可用节点或服务商备用域名拉取。' },
    ]
  ),
  makeClashArticle(
    48,
    'clash-subscription-import-failed-troubleshooting',
    'Clash订阅导入失败的排查方法',
    '针对 Clash Verge Rev 与 Clash Meta 导入订阅时提示 YAML 解析错误或不支持协议的快速排查步骤。',
    ['kuajie', 'flashleap', 'civet'],
    [
      { label: 'Clash客户端中心', url: '/clients/' },
      { label: '原版与Mihomo区别', url: '/articles/difference-between-clash-and-mihomo/' },
    ],
    [
      {
        heading: '一、三步定位订阅导入失败原因',
        paragraphs: [
          '第一步：确认复制的是完整 `https://` 开头的订阅链接，而非多余空格或网页登录页网址。第二步：检查客户端内核是否已切换至 Mihomo（Clash.Meta），老旧内核无法识别 VLESS 或 Hysteria2 节点配置。第三步：查看服务商面板是否区分了“通用订阅”与“Clash 专用订阅”按钮。',
        ],
      },
    ],
    '如仍无法导入，建议截图报错信息联系对应机场客服核实。',
    [
      { q: '提示 invalid YAML 是怎么回事？', a: '通常是因为服务端返回了网页 HTML（例如未登录跳转页或 403 拦截页）而非 YAML 配置文件。' },
    ]
  ),
  makeClashArticle(
    49,
    'clash-node-latency-vs-real-speed',
    'Clash节点延迟与实际速度的区别',
    '解释 Clash 客户端里的 URL Test 延迟数字代表什么，为什么低延迟节点看视频未必快。',
    ['lingdongyun', 'globalcloud', 'lightspeed'],
    [
      { label: '网络线路指南', url: '/guides/network/' },
      { label: '方法论与证据分级', url: '/methodology/' },
    ],
    [
      {
        heading: '一、Clash 测速条里的毫秒（ms）测的是什么',
        paragraphs: [
          'Clash 界面显示的延迟（例如 45ms、120ms）是通过访问轻量测试地址（如 generate_204）测出的握手响应时间，仅反映“连通速度与往返延迟”，并不能测出节点的最大下载带宽（Mbps）。',
          '因此，25ms 的香港节点如果带宽拥挤，看 4K 依然可能缓冲；而 150ms 的美西节点只要带宽充足，播放高清视频依然流畅。',
        ],
      },
    ],
    '切勿将历史测速延迟直接换算为实际带宽排名。',
    [
      { q: '测延迟显示红色 Timeout 一定代表节点挂了吗？', a: '大多数情况是节点确实不可达，但也可能是测试 URL 超时阈值设置过短或本地网络瞬时丢包，可多测一次或切换节点验证。' },
    ]
  ),
  makeClashArticle(
    50,
    'clash-windows-client-selection-guide',
    'Clash Windows客户端选择指南',
    '对比 Windows 平台上 Clash Verge Rev、Mihomo Party 与机场官方客户端的适用场景，给出安全下载提醒。',
    ['lingdongyun', 'flyv', 'breezenet'],
    [
      { label: 'Clash客户端中心', url: '/clients/' },
      { label: '新手机场指南', url: '/guides/beginner/' },
    ],
    [
      {
        heading: '一、Windows 端主流方案对比',
        paragraphs: [
          '对于喜欢轻量现代界面与系统代理/TUN 一键切换的用户，Clash Verge Rev 是目前社区活跃度最高的选择；偏好更丰富规则管理与配置直观度的用户可关注 Mihomo Party。而对于购买了灵动云常规档（拂风/驭浪）或不想折腾配置的新手，直接使用服务商提供的 Windows 官方客户端最为省心。',
        ],
      },
    ],
    '下载任何桌面客户端时请务必核验 GitHub 官方发布者或服务商官网提供源，防范恶意篡改包。',
    [
      { q: 'Windows 开启 TUN 模式需要管理员权限吗？', a: '需要安装服务模式（Service Mode）或以管理员权限运行客户端，以便创建虚拟网卡。' },
    ]
  ),
  makeClashArticle(
    51,
    'clash-macos-client-selection-guide',
    'Clash macOS客户端选择指南',
    '面向 Apple Silicon (M1–M4) 与 Intel Mac 用户，梳理 Clash Verge Rev、Mihomo Party 与官方 Mac 端的选型建议。',
    ['lingdongyun', 'twilight', 'u1s1'],
    [
      { label: 'Clash客户端中心', url: '/clients/' },
      { label: '需求匹配工具', url: '/tools/match/' },
    ],
    [
      {
        heading: '一、macOS 选型重点：架构匹配与网络权限',
        paragraphs: [
          'Apple Silicon（M 系列芯片）Mac 用户下载 Clash Verge Rev 或 Mihomo Party 时请优先选择 `arm64 / aarch64` 原生安装包，以获得更低的内存占用与更长的续航表现。若使用灵动云等提供 macOS 官方客户端的品牌，直接按后台指引安装即可。',
        ],
      },
    ],
    'macOS 首次开启增强模式（TUN）通常需要输入系统密码授予网络扩展或核心权限。',
    [
      { q: 'Mac 休眠唤醒后 Clash 断网怎么办？', a: '可在客户端设置中检查是否开启了正确的系统代理恢复，或关闭再重开一次系统代理开关。' },
    ]
  ),
  makeClashArticle(
    52,
    'clash-android-client-selection-guide',
    'Clash Android客户端选择指南',
    '介绍安卓手机端 Clash Meta for Android (CMFA) 与服务商官方 Android 客户端的差异、后台保活与分应用代理设置。',
    ['lingdongyun', 'flycat', 'worryfree'],
    [
      { label: 'Clash客户端中心', url: '/clients/' },
      { label: '多设备使用规则', url: '/articles/multi-device-account-rules/' },
    ],
    [
      {
        heading: '一、安卓端推荐使用 Clash Meta for Android',
        paragraphs: [
          '原版 Clash for Android 已停更，安卓用户如需导入第三方订阅，建议选择继续维护的 Clash Meta for Android（CMFA），以完整支持 VLESS 与新加密协议。若使用官方客户端（如灵动云 Android 端），则直接登录账号即可使用，无需手动配置分应用代理。',
        ],
      },
    ],
    '安卓系统切勿从不明网盘或第三方广告站下载 APK 安装包。',
    [
      { q: '安卓端怎么避免挂在后台被系统杀掉？', a: '需在手机电池优化设置中将客户端设为“无限制/允许后台高耗电”，并在最近任务栏锁定应用。' },
    ]
  ),
  makeClashArticle(
    53,
    'clash-airport-coupons-and-buying-notes',
    'Clash机场优惠码与购买注意事项',
    '汇总20家机场优惠码核验状态（前19家8折与星岛梦 nmw888 未验券），提醒购买 Clash 机场套餐前的结算核对事项。',
    ['lingdongyun', 'stardream', 'sogo'],
    [
      { label: '20家优惠码中心', url: '/coupons/' },
      { label: '预算计算器', url: '/tools/budget/' },
    ],
    [
      {
        heading: '一、优惠码核验边界与常见限制',
        paragraphs: [
          '在本站收录的20家品牌中，前19家优惠码由用户确认为8折，星岛梦优惠码 nmw888 来自最新档案记录（公开参考新人9折，尚未现场验券）。使用优惠码前请确认所选套餐是否在适用范围内（例如灵动云穿云、按量包与定制不适用 ld888），最终优惠金额一律以服务商结账页面为准。',
        ],
      },
    ],
    '本站不宣称已完成全站实时后台验券，推广链接均标注 rel="sponsored"。',
    [
      { q: '为什么输入优惠码后价格没有变化？', a: '可能是当前选择的特价年付或活动档位不参与通用优惠码，或未点击结账页的“验证/应用”按钮。' },
    ]
  ),
  makeClashArticle(
    54,
    '20-heroines-clash-airport-brand-worlds',
    '20位少女的Clash机场品牌世界',
    '全面导览二次元机场独创的20位日系少女角色、20座幻想世界与20家白名单 Clash 机场资料的结合方式。',
    ['lingdongyun', 'twilight', 'breezenet', 'stardream'],
    [
      { label: '20位少女角色图鉴', url: '/characters/' },
      { label: '20重世界观地图', url: '/worlds/' },
    ],
    [
      {
        heading: '一、当视觉小说图鉴遇上 Clash 机场选型',
        paragraphs: [
          '二次元机场将固定的20家品牌与20位原创成年日系少女角色一一绑定：从紫焰星云神殿的「紫灵」（灵动云）、黄昏彼岸庭院的「暮璃」（暮光加速）到梦幻浮空星岛的「梦岛」（星岛梦）。',
          '这种设计不仅让枯燥的套餐比较变得更有记忆点，更重要的是我们在页面结构上将“虚构角色艺术设定”与“真实套餐、IEPL线路、Clash/Mihomo兼容规则”严格分区，确保审美与严谨互不干扰。',
        ],
      },
    ],
    '角色能力与世界观台词均为艺术创作，不代表实际网络带宽、延迟或解锁能力。',
    [
      { q: '这20家品牌之后会扩增吗？', a: '本站目前严格锁定固定20家白名单品牌，确保每家品牌的 Clash 兼容性与套餐资料都能得到持续核查。' },
    ]
  ),
  makeClashArticle(
    55,
    'all-day-node-latency-test-and-audience-guide-2026',
    '2026全时段机场节点实测对比：凌晨、早高峰到晚高峰怎么选',
    '汇总站长提供的01:00–21:00六大时段宽带节点实测图数据，对比暮光加速、隐形人、飞猫云、梯子云、FLYV与灵动云在不同拥堵窗口的延迟表现与适用人群。',
    ['lingdongyun', 'flyv', 'twilight', 'invisible', 'flycat', 'laddercloud'],
    [
      { label: '全时段节点实测中心（含6张原图）', url: '/node-tests/' },
      { label: '灵动云晚高峰实测档案', url: '/brands/lingdongyun/#node-test-chart' },
    ],
    [
      {
        heading: '一、为什么不能只看凌晨低峰测速来选主力机场',
        paragraphs: [
          '中国大陆跨境出口网络在一天 24 小时内的负载变化极为剧烈：凌晨 01:00–02:00 属于深度低峰期，几乎任何线路都能跑出较低延迟；而真正考验服务商跨网调度与专线含金量的是 17:00–18:00 晚高峰启动期以及 20:00–21:00 晚间核心黄金高峰期。',
          '基于品牌站长提供的 6 张原套餐节点实测图（中国测试 · UTC+8），我们将不同品牌按测试时段与适用人群做了系统归类，方便读者按自己实际用网时间对号入座。',
        ],
      },
      {
        heading: '二、六大实测时段核心数据对照',
        paragraphs: [
          '凌晨低峰（01:00–02:00）暮光加速 60 节点 100% 连通、均值 71.8ms；早高峰（07:00–08:00）隐形人 60 节点响应 57（95.0%）、香港 20 节点稳在 65–68ms；午高峰（11:00–12:00）飞猫云 19 精简节点响应 18（94.7%）、均值 73.1ms；下午平稳期（14:00–15:00）梯子云 49 节点响应 48（98.0%）、台湾 10 节点全通 57–66ms。',
          '进入晚高峰后，17:00–18:00 FLYV 60 节点响应 59（98.3%）、均值低至 39.6ms（新加坡 11.3ms、香港 25.4ms）；20:00–21:00 最严苛核心晚高峰下，灵动云（保留 2026-11-29 截图记录）实现 60 节点 100% 连通零超时、均值 41.8ms、香港 20 节点全在 26–29ms。',
        ],
      },
    ],
    '实测数据整理自站长提供的原套餐节点测试图，仅反映对应测试环境与时段下的延迟与响应率，不含带宽吞吐量测试，不代表长期固定性能。',
    [
      { q: '晚高峰 20:00–21:00 哪款参考数据最稳？', a: '在当前已收录的 6 张实测图中，灵动云在 20:00–21:00 核心晚高峰下取得 60 节点 100% 响应零超时与 41.8ms 均值，适合晚间重度用网用户重点关注。' },
      { q: '为什么梯子云标注日区刚需慎选？', a: '因为在其 14:00–15:00 实测图中日本仅识别到 1 个节点且处于超时状态，但台湾、新加坡、香港、美国主力区均实现 0 超时。' },
    ]
  ),
  makeClashArticle(
    56,
    'lingdongyun-flyv-twilight-audience-match-analysis',
    '灵动云、FLYV与暮光加速实测延迟与购买人群解析',
    '深入对比灵动云（20:00晚高峰）、FLYV（17:00傍晚档）与暮光加速（01:00凌晨档）三份60节点实测样本，帮你匹配最合适的主力与夜间使用场景。',
    ['lingdongyun', 'flyv', 'twilight'],
    [
      { label: '全时段节点实测中心', url: '/node-tests/' },
      { label: '三品牌参数横向对比', url: '/compare/' },
    ],
    [
      {
        heading: '一、三款 60 节点实测样本的时段定位差异',
        paragraphs: [
          '灵动云、FLYV 与暮光加速在站长实测图中均覆盖了 60 个地区独立节点（香港 20、台湾 10、日本 10、新加坡 10、美国 10），但测试时间分别落在晚间核心高峰（20:00–21:00）、傍晚预高峰（17:00–18:00）与凌晨深度低峰（01:00–02:00）。',
        ],
      },
      {
        heading: '二、对应推荐购买人群画像',
        paragraphs: [
          '1）灵动云（20:00–21:00 60/60 全通，均值 41.8ms）：适合晚上 8–10 点黄金时段重度观影、4K 流媒体与跨境直播团队。2）FLYV（17:00–18:00 59/60 响应，均值 39.6ms）：适合下班放学后第一时间冲浪、注重亚太新港台低延迟的综合主力用户。3）暮光加速（01:00–02:00 60/60 全通，均值 71.8ms）：适合深夜熬夜党、美股/加密盯盘及跨欧美时区远程协作人群。',
        ],
      },
    ],
    '三份测试对应不同北京时间窗口，不可直接将凌晨低峰均值与晚间核心高峰均值做跨时段强弱排名。',
    [
      { q: '三家都能用 8 折优惠码吗？', a: '是的，灵动云 ld888、FLYV fly20、暮光加速 mm88 均在用户核实 8 折清单内，具体适用套餐以结账页为准。' },
    ]
  ),
];
