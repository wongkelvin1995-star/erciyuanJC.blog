# PROJECT_ARCHITECTURE · 全站技术架构说明

## 1. 架构选型
- **框架**：Astro 5 (`output: 'static'`, `trailingSlash: 'always'`)，所有页面均输出完整可抓取静态 HTML，满足 Bing 爬虫首屏直抓要求。
- **样式系统**：[src/styles/global.css](src/styles/global.css) 定义全站主题变量（主背景 `#FFF8FC`、辅助背景 `#F5F1FF`、品牌紫 `#7957D5`、樱花粉 `#F3A9C8`、星光金 `#EACB78`）、星夜模式（`data-theme="night"`）、动画控制（`data-motion="off"` 与 `prefers-reduced-motion`）及中文字体栈（`Noto Sans SC` 优先，`font-display: swap`）。

## 2. 目录结构
- `data/sources/`：源品牌 MD 数据库备份（`20家机场核心资料_推广链接完整版.md`）。
- `data/brands/`：由 `scripts/parse-brands.mjs` 解析生成的 20 家独立品牌 JSON 及 `all-brands.json`。
- `data/coupons/coupons.json`：20 家统一优惠码与核验状态配置。
- `data/seo-keyword-map.json`：300 条 Bing SEO 关键词映射。
- `src/data/`：`brandOrder.ts`、`brands.ts`（含 120 条差异化品牌 FAQ 生成）、`characters.ts`（20 位原创少女角色库）、`articles.ts`（30 篇原创 SEO 文章）。
- `src/components/`：`CharacterVisual.astro`（立绘与待生成设定纹章卡）、`ShoujoBrandCharacterCard.astro`。
- `src/pages/`：首页（30 模块）、20 家独立品牌页（20 模块）、30 篇独立文章页、推荐榜、角色图鉴、世界观、价格中心、优惠中心、客户端中心、6 大交互工具及合规与 SEO 端点。
