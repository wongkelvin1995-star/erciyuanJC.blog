# PERFORMANCE_REPORT · 性能优化与安全审查报告

## 已落地优化措施
1. **零前端框架包袱**：全站基于 Astro 5 纯静态生成（SSG），交互工具（搜索、对比、预算、流量、匹配、本地收藏）均采用轻量原生内联 JS，无沉重客户端水合开销。
2. **首屏图片策略**：仅首页 Hero 紫灵立绘使用 `loading="eager"`，其余 19 位角色卡片与横向图鉴均启用 `loading="lazy"` 与 `decoding="async"`，避免首屏并发拉取全量图片。
3. **CSS 压缩与内联**：`astro.config.mjs` 启用 `compressHTML: true` 与 `inlineStylesheets: 'auto'`。
4. **安全与隐私边界**：
   - 未泄露任何真实订阅地址、API 密钥、私人 IP 或管理员 Token。
   - 全部 20 家推广外链均校验为 HTTPS 并添加 `rel="sponsored nofollow noopener noreferrer"`。

> 说明：Lighthouse 实测分数（目标 Performance >= 90、SEO >= 95、Accessibility >= 95）需在正式部署至 HTTPS 生产域名后使用 Chrome DevTools / PageSpeed Insights 实测确认，本报告不虚构未执行的跑分结果。
