import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/brands/all-brands.json'), 'utf-8'));

const charMap = new Map([
  ['lingdongyun', '紫灵 · 紫焰星云神殿'],
  ['twilight', '暮璃 · 黄昏彼岸庭院'],
  ['breezenet', '风音 · 风之花园'],
  ['flycat', '飞喵 · 天空猫咪飞艇城'],
  ['dalaoyun', '云御 · 皇家云端宫殿'],
  ['flyv', '翼羽 · 未来天空航站'],
  ['wavenet', '海汐 · 深蓝海洋都市'],
  ['invisible', '雾隐 · 月夜隐秘之城'],
  ['laddercloud', '天阶 · 通天云梯圣域'],
  ['worryfree', '悠奈 · 无忧治愈花房'],
  ['firefly', '萤月 · 萤火森林秘境'],
  ['globalcloud', '星环 · 环球星轨空间站'],
  ['civet', '猫铃 · 日式猫咪神社'],
  ['flashleap', '闪绫 · 雷霆未来都市'],
  ['kuajie', '界羽 · 次元交界之门'],
  ['sogo', '苏羽 · 和风浮云庭院'],
  ['v2yun', '兔乃 · 月球兔兔乐园'],
  ['u1s1', '一叶 · 极简数字世界'],
  ['lightspeed', '光希 · 光速星际轨道'],
  ['stardream', '梦岛 · 梦幻浮空星岛'],
]);

const rows = brands.map((b) => {
  const rank = String(b.rank).padStart(2, '0');
  const ch = charMap.get(b.slug) || '';
  const m = b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}/月 (${b.minMonthlyTraffic})` : '详见详情';
  const y = b.minYearlyPrice !== null ? `¥${b.minYearlyPrice}/年 (约¥${b.minYearlyMonthlyEq}/月)` : '—';
  const c = b.coupon.verifiedByUser ? `\`${b.coupon.code}\` (8折)` : `\`${b.coupon.code}\` (未验券)`;
  const clashNote = b.slug === 'lingdongyun'
    ? '官方端为主；破晓/凌霄可向客服申请第三方订阅'
    : /Clash|第三方|通用订阅|Shadowrocket/i.test(b.network.clientPolicy)
      ? '公开资料提及支持通用/第三方订阅'
      : '以官方客户端为主或需核对后台格式';
  return `| ${rank} | [**${b.brandName}**](https://erciyuanjc.blog${b.url}) | ${ch} | ${m} | ${y} | ${c} | ${clashNote} | [直达入口](${b.affiliateUrl}) |`;
});

const content = `# Clash 机场推荐 2026｜机场 Clash 节点、客户端下载与二次元品牌图鉴

> **二次元机场（[erciyuanJC.blog](https://erciyuanjc.blog/)）** —— 专注于 **Clash 机场推荐**、**Clash Verge Rev / Mihomo 客户端兼容**、**全时段节点延迟实测** 与 **20 家白名单机场少女品牌图鉴** 的原创中文博客。

- **网站域名**：[https://erciyuanjc.blog/](https://erciyuanjc.blog/)
- **核心定位**：Clash 机场推荐 2026 · 机场 Clash 节点与套餐指南 · 二次元少女图鉴
- **技术栈**：Astro 5 静态站点生成（SSG） + TypeScript + 原生 CSS（共 **122 个静态页面**）
- **收录范围**：严格锁定 **20 家** 白名单机场品牌（\`01 灵动云\` 至 \`20 星岛梦 StarDream\`）
- **作者署名**：凯文

---

## 一、2026 Clash 机场推荐榜（20家白名单品牌完整列表）

> **声明**：下表顺序（01–20）为本站编辑推荐展示顺序（**灵动云**为第一旗舰推荐），**非客观测速排名**。价格为最新核查档案未折扣标价；前 19 家优惠码为用户核实 8 折，第 20 家星岛梦 \`nmw888\` 为最新 MD 指定码（尚未现场验券，不套用 8 折），具体适用范围请以结账页面为准。

| 顺位 | 机场品牌（详情档案） | 原创少女角色与世界 | 最低记录月付 | 最低记录年付（折月） | 优惠码 | Clash / 客户端说明 | 官方推广入口 |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
${rows.join('\n')}

---

## 二、站长全时段节点延迟实测摘要（UTC+8）

本站已接入站长提供的 **6 大时段宽带节点实测图**（中国测试 · 北京时间 UTC+8，详情见 [全时段节点实测中心](https://erciyuanjc.blog/node-tests/) 与 [24小时延迟归档](https://erciyuanjc.blog/benchmarks/)）：

| 时段 (UTC+8) | 网络时段定位 | 实测品牌 | 节点响应与延迟 | 推荐适用人群 |
| :---: | :--- | :--- | :--- | :--- |
| \`01:00 - 02:00\` | 凌晨深度低峰期 | [**暮光加速**](https://erciyuanjc.blog/brands/twilight/#node-test-chart) | 60/60 连通 (100%) · 均延 \`71.8ms\` | 熬夜观影党、美股/加密盯盘、欧美跨时区协作 |
| \`07:00 - 08:00\` | 早间通勤高峰期 | [**隐形人**](https://erciyuanjc.blog/brands/invisible/#node-test-chart) | 57/60 响应 (95.0%) · 均延 \`74.0ms\` | 早起通勤资讯族、跨国早班外贸办公、港区偏好者 |
| \`11:00 - 12:00\` | 午间网络高峰期 | [**飞猫云**](https://erciyuanjc.blog/brands/flycat/#node-test-chart) | 18/19 响应 (94.7%) · 均延 \`73.1ms\` | 午休追剧上班族与学生党、轻量精简节点偏好者 |
| \`14:00 - 15:00\` | 下午办公平稳期 | [**梯子云**](https://erciyuanjc.blog/brands/laddercloud/#node-test-chart) | 48/49 响应 (98.0%) · 均延 \`81.8ms\` | 跨境电商、程序员 GitHub/API、科研文献检索 |
| \`17:00 - 18:00\` | 晚高峰启动期 | [**FLYV**](https://erciyuanjc.blog/brands/flyv/#node-test-chart) | 59/60 响应 (98.3%) · 均延 \`39.6ms\` | 下班/放学冲浪影音、4K 流媒体与低延迟敏感用户 |
| \`20:00 - 21:00\` | 晚间核心黄金高峰 | [**灵动云**](https://erciyuanjc.blog/brands/lingdongyun/#node-test-chart) | 60/60 全通 (100%) · 均延 \`41.8ms\` | 黄金晚高峰重度刚需、家庭 4K/8K 观影、跨境直播 |

---

## 三、Clash 客户端下载与 12 大实用工具中心

访问 **[Clash 客户端下载与机场实用工具中心](https://erciyuanjc.blog/tools/)** 获取一站式工具与核实官方开源发布入口：

- **Clash 客户端官方发布入口**（[下载中心](https://erciyuanjc.blog/clash/download/)）：
  - **Clash Verge Rev**（Windows / macOS / Linux）：核实版本 \`v2.5.10\`（2026-11-03）
  - **Clash Meta for Android (CMFA)**（Android）：核实版本 \`v2.11.37\`（2026-11-11）
  - **Mihomo 内核**（原 Clash.Meta）：核实版本 \`v1.19.34\`（2026-11-11）
- **安装与使用教程**：[Windows 教程](https://erciyuanjc.blog/clash/windows/) · [macOS 教程](https://erciyuanjc.blog/clash/macos/) · [Android 教程](https://erciyuanjc.blog/clash/android/) · [iOS 兼容指南](https://erciyuanjc.blog/clash/ios/) · [Linux 教程](https://erciyuanjc.blog/clash/linux/) · [订阅导入](https://erciyuanjc.blog/clash/subscription/) · [规则分流](https://erciyuanjc.blog/clash/rules/) · [故障排查](https://erciyuanjc.blog/clash/troubleshooting/)
- **选型与对比工具**：[Clash 机场兼容性数据库](https://erciyuanjc.blog/clash/compatibility/) · [2–3 品牌横向对比](https://erciyuanjc.blog/compare/) · [套餐预算计算器](https://erciyuanjc.blog/tools/budget/) · [流量需求计算器](https://erciyuanjc.blog/tools/traffic/) · [智能需求匹配](https://erciyuanjc.blog/tools/match/)

---

## 四、本地开发与构建命令

\`\`\`bash
# 安装依赖
npm install

# 解析/合并品牌 MD 数据
node scripts/parse-brands.mjs
node scripts/merge-1203-md.mjs

# 生成 310 条 Bing SEO 关键词映射
node scripts/generate-seo-map.mjs

# 类型检查
npm run typecheck

# 生产构建（输出 122 个静态页面）
npm run build

# 全站 HTML / 链接 / SEO / 品牌顺序自动审查
npm run audit
\`\`\`
`;

fs.writeFileSync(path.join(ROOT, 'README.md'), content, 'utf-8');
console.log('Updated README.md successfully.');
