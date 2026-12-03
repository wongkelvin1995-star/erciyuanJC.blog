# 二次元机场 · erciyuanJC.blog (V1.0)

> **日系二次元少女机场无限宇宙 · 20品牌拟人化少女图鉴全生态旗舰 V1.0**

- **网站域名**：`https://erciyuanjc.blog/`
- **技术栈**：Astro 5 静态站点生成（SSG） + TypeScript + 原生 CSS（轻量零框架冗余）
- **收录范围**：严格锁定 20 家白名单机场品牌（`01 灵动云` 至 `20 星岛梦 StarDream`）
- **作者署名**：凯文

## 快速命令

```bash
# 安装依赖
npm install

# 重新从源 MD 解析 20 家品牌数据
node scripts/parse-brands.mjs

# 重新生成 300 条 Bing SEO 关键词映射
node scripts/generate-seo-map.mjs

# 类型检查
npm run typecheck

# 生产构建
npm run build

# 运行全站 HTML / 链接 / SEO / 品牌顺序自动审查
npm run audit
```
