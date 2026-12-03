# BING_SUBMISSION_GUIDE · Bing 站长平台与 IndexNow 提交指南

## 1. 站长验证（需站长账户权限）
1. 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters/) 并添加站点 `https://erciyuanjc.blog/`。
2. 选择 HTML Meta 标签验证，将获得的 `msvalidate.01` 验证码填入 [src/layouts/BaseLayout.astro](src/layouts/BaseLayout.astro) 预留注释处，或上传 `BingSiteAuth.xml` 至 `public/` 目录后重新构建部署。

## 2. Sitemap 提交
在 Bing Webmaster Tools 中提交主索引：
- `https://erciyuanjc.blog/sitemap.xml`（包含 `sitemap-pages.xml`、`sitemap-brands.xml`、`sitemap-articles.xml`）。

## 3. IndexNow 密钥配置
- 验证文件已放置于 `public/erciyuanjc-indexnow-2026-b8e4a91f.txt`，构建后可通过 `https://erciyuanjc.blog/erciyuanjc-indexnow-2026-b8e4a91f.txt` 访问。
- 仅在新页面发布、内容实质更新或删除时向 `https://api.indexnow.org/indexnow` 提交对应变更 URL，避免无意义每日全量重复提交。
