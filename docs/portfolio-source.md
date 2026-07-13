# Hardy UI Portfolio Source

## Source File

- 原始文件：`docs/reference/hardy-ui-portfolio-source.pdf`
- 来源文件：`/Users/jizhangtao/Desktop/Personal Files/冀章涛UI作品集_compressed.pdf`
- PDF 页数：50 页
- 页面尺寸：1920 x 1080 横版

## Public Image Export

公开页面不直接暴露原 PDF。项目弹窗只读取 `public/images/portfolio/` 中的压缩 WebP 页面图。

- 导出格式：WebP
- 导出宽度：1440px
- 导出质量：78
- 当前公开项目页：40 张
- 当前公开封面：5 张
- 当前公开目录：`public/images/portfolio/`

## Privacy Note

PDF 第 2 页包含手机号 / 微信等个人联系方式，本次没有导出到 `public/images/portfolio/`，也没有在公开页面渲染。原 PDF 仅作为项目资料保存在 `docs/reference/`。

## Page Mapping

- 作品卡封面：
  - AUDI 品牌数字端设计：PDF P4，导出到 `public/images/portfolio/covers/audi-cover.webp`
  - 上汽大众超级 App：PDF P15，导出到 `public/images/portfolio/covers/svw-app-cover.webp`
  - 上汽大众官网与 ID. 生而电动：PDF P22，导出到 `public/images/portfolio/covers/svw-web-cover.webp`
  - TokenHouse / 硬件钱包：PDF P35，导出到 `public/images/portfolio/covers/tokenhouse-cover.webp`
  - AI 视觉、动效视频与建模元素：PDF P46，导出到 `public/images/portfolio/covers/ai-visual-cover.webp`
- AUDI 品牌数字端设计：PDF P5-P12，导出到 `public/images/portfolio/audi/`
- 上汽大众超级 App：PDF P15-P20，导出到 `public/images/portfolio/svw-app/`
- 上汽大众官网与 ID. 生而电动：PDF P22-P33，导出到 `public/images/portfolio/svw-web/`
- TokenHouse / 硬件钱包：PDF P35-P44，导出到 `public/images/portfolio/tokenhouse/`
- AI 视觉、动效视频与建模元素：PDF P46-P49，导出到 `public/images/portfolio/ai-visual/`

## Update Guide

1. 替换原 PDF 时，先更新 `docs/reference/hardy-ui-portfolio-source.pdf`。
2. 按项目重新导出对应页到 `public/images/portfolio/{project}/`。
3. 更新 `src/data/works.ts` 中的 `coverImage`、`detailImages` 和 `portfolioPages`。
4. 运行 `npm run build` 并检查作品弹窗。
