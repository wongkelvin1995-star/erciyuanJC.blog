# V2_UPGRADE_REPORT · 二次元机场博客 V2.0 全站升级与 Bing SEO 重构执行报告

- **升级日期**：`2026-12-03`
- **网站域名**：`https://erciyuanjc.blog/`
- **升级框架**：`Shoujo Airport Gijinka WORLD INFINITY ULTIMATE V2.0 × Brand MD Intelligence ULTIMATE × Network Benchmark Observatory PRO`

## 1. 新版 MD 导入与品牌资料同步
- **已导入 MD 文件数量**：2 份（`推荐机场资料库_19家_2026-12-03.md` 与 `全时段宽带节点实测与购买人群指南.md`，均已备份至 `data/sources/`）。
- **已更新品牌数量**：19 家品牌同步更新 `2026-12-03` 资料（含最新推广链接、品牌概述、节点地区/数量、线路类型、协议、倍率、客服工单渠道与适用场景）；**第 05 位大佬云** 不在新版 19 家文件中，严格保留原有 V1.0 档案数据。
- **固定 20 家展示顺序**：完整保留 `01 灵动云` 至 `20 星岛梦 StarDream`，灵动云继续作为第一商业推荐与首页旗舰主角。
- **新旧资料冲突处理**：保留原 `20家机场核心资料_推广链接完整版.md` 中的套餐价格表、优惠码核验状态（前 19 家 8 折 + 星岛梦 `nmw888` 未现场验券）与灵动云 2026-12-01 客服订阅政策，并用 `2026-12-03` MD 更新了推广链接与品牌多维属性。

## 2. 真实节点测速截图与 24 小时归档
- **已导入测速截图数量**：6 张站长提供实测图（`public/images/tests/`）：
  1. `twilight-test.jpg`（暮光加速 · UTC+8 `01:00–02:00` 凌晨低峰 · 60/60 连通 · 均值 `71.8ms`）
  2. `invisible-test.jpg`（隐形人 · UTC+8 `07:00–08:00` 早高峰 · 57/60 响应 `95.0%` · 均值 `74.0ms`）
  3. `flycat-test.jpg`（飞猫云 · UTC+8 `11:00–12:00` 午高峰 · 18/19 响应 `94.7%` · 均值 `73.1ms`）
  4. `laddercloud-test.jpg`（梯子云 · UTC+8 `14:00–15:00` 下午平稳期 · 48/49 响应 `98.0%` · 均值 `81.8ms`）
  5. `flyv-test.jpg`（FLYV · UTC+8 `17:00–18:00` 傍晚预高峰 · 59/60 响应 `98.3%` · 均值 `39.6ms`）
  6. `lingdongyun-test.jpg`（灵动云 · `2026-11-29` UTC+8 `20:00–21:00` 核心晚高峰 · 60/60 全通零超时 · 均值 `41.8ms`）
- **隐私检查**：6 张图片均为脱敏统计图表，不含节点服务器 IP、测试者公网 IP、个人订阅链接或账号邮箱。
- **未提供数据时段**：浪网（`22:00–23:00`）与其余未测试小时均标注“待补原图/暂无数据”，绝不生成模拟测速数值。

## 3. 新增与更新页面清单
- **新增专题页**：
  - `/clash/`（[src/pages/clash/index.astro](file:///c:/Users/USERR/Desktop/博客/erciyuanJC.blog/src/pages/clash/index.astro)）—— 集中承接 `Clash机场` / `机场Clash` / `Clash机场推荐`。
  - `/benchmarks/`（[src/pages/benchmarks/index.astro](file:///c:/Users/USERR/Desktop/博客/erciyuanJC.blog/src/pages/benchmarks/index.astro)）—— UTC+8 24 小时分时段节点延迟归档中心。
  - `/node-tests/`（[src/pages/node-tests.astro](file:///c:/Users/USERR/Desktop/博客/erciyuanJC.blog/src/pages/node-tests.astro)）—— 7 大时段实测对比与购买人群画像（含 6 张实测原图）。
  - `/news/`（[src/pages/news.astro](file:///c:/Users/USERR/Desktop/博客/erciyuanJC.blog/src/pages/news.astro)）—— 机场资讯与资料动态中心。
- **新增文章**：新增 2 篇全时段实测与人群解析文章（全站共 **56 篇** 原创文章）。
- **关键词归属**：共 **310 条** 关键词记录（[SEO_KEYWORD_MAP.md](file:///c:/Users/USERR/Desktop/博客/erciyuanJC.blog/SEO_KEYWORD_MAP.md)），首页 `/` 集中承接 `二次元机场`、`二次元机场推荐`，`/clash/` 承接 `机场Clash`、`Clash机场`，`/benchmarks/` 与 `/node-tests/` 承接节点测速与延迟词。
- **保留原有 URL**：全部 20 家品牌页、30 篇基础文章、24 篇 Clash 文章、价格/优惠/客户端/工具/指南/合规页全部保留，0 断链，无需破坏性 301 重定向。

## 4. 字体、UI 与技术 SEO 验收
- **中文字体栈**：已更新为 `"PingFang SC", "Microsoft YaHei", "Noto Sans SC", "Source Han Sans SC", "Hiragino Sans GB", system-ui, sans-serif`。
- **Meta 与结构化数据**：首页 Title 更新为 `二次元机场推荐2026｜Clash机场、少女品牌图鉴与真实节点实测`，H1 更新为 `二次元机场推荐 · 少女品牌图鉴与Clash机场实测`；全站新增 Twitter Card 标签，保持 `WebSite`、`Organization`、`BreadcrumbList`、`ItemList`、`BlogPosting`、`FAQPage`（无虚构评分）。

## 5. 仍需站长提供的资料与待办事项
1. **浪网（`22:00–23:00`）节点实测原图**：待站长补充截图后即可接入 `/node-tests/` 与浪网品牌详情页。
2. **Bing / Google 站长验证与线上 IndexNow 提交**：需在正式域名部署后填入站长验证码（`BingSiteAuth.xml` / `msvalidate.01`）并向 IndexNow 推送新增及更新 URL。
