# 图片详情预览

作品集的所有图片详情页（包括 AIGC）共用 `openPortfolioImages`。新增图片预览入口时复用 `src/shared/image-preview/` 中的 `image-preview.js` 和 `image-preview.css`，缩放、拖拽、翻页和控件样式统一在该组件中维护。
