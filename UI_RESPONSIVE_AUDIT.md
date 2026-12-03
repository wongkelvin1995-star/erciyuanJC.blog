# UI_RESPONSIVE_AUDIT · 响应式布局与排版审查报告

## 审查断点
覆盖 `320px`, `375px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`。

## 核心保障措施
1. **网格断点（[src/styles/global.css](src/styles/global.css)）**：
   - 桌面端（`>= 1121px`）：`.grid-4` 4列展示 `ShoujoBrandCharacterCard`。
   - 平板端（`841px–1120px`）：3列；小平板（`561px–840px`）：2列。
   - 手机端（`<= 560px`）：单列自适应，防止卡片按钮与价格表挤压折行。
2. **表格横向滚动保护**：全站所有价格表、推荐榜、对比表均包裹在 `.table-wrap`（`overflow-x: auto`）中，杜绝 `320px–390px` 移动端页面横向溢出。
3. **中文字体与行高**：采用 `Noto Sans SC` / `PingFang SC` / `Microsoft YaHei` 优先栈，正文 `16px`、行高 `1.75`、标题 `clamp()` 响应式缩放。
4. **无障碍与动画控制**：支持浅色/星夜模式切换、页头一键关闭页面动画，且严格遵守 `@media (prefers-reduced-motion: reduce)`。
