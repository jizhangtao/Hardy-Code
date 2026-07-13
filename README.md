# Hardy Portfolio

冀章涛 / Hardy 的响应式个人 IP 官网。项目采用 `Vite + React + TypeScript + Tailwind CSS`，使用 Cloudflare Pages 部署，Supabase 负责访问申请、浏览统计、点击统计和后台审核数据。

## 本地运行

```bash
npm install
npm run dev
```

本项目固定使用 `http://127.0.0.1:5173/`。

本地接入 Supabase 时，复制 `.env.example` 为 `.env.local` 并填写：

```txt
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_ADMIN_EMAIL=
```

## 构建与部署

Cloudflare Pages 配置：

```txt
Build command: npm run build
Output directory: dist
```

项目已经在 `public/_redirects` 配置 SPA fallback，直接访问 `/apply`、`/admin/login`、`/admin` 时会回退到 `index.html`。

GitHub Actions 自动部署需要在仓库 Secrets 中配置：

```txt
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_API_TOKEN=
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_ADMIN_EMAIL=
```

`CLOUDFLARE_API_TOKEN` 只用于 Actions 调用 Cloudflare 部署，不会进入前端产物；Supabase 只使用浏览器可公开的 anon / publishable key。

## 页面入口

- 官网首页：`/`
- 申请访问：`/apply`
- 管理后台：`/admin`
- 后台登录：`/admin/login`

## 内容修改入口

- 个人信息与经历：`src/data/profile.ts`
- 作品数据：`src/data/works.ts`
- 能力标签：`src/data/skills.ts`
- 导航配置：`src/data/navigation.ts`
- 站点信息：`src/data/siteMeta.ts`

## 文档

- 原始简历资料：`docs/content.md`
- 设计参考说明：`docs/design-reference.md`
- 内容更新说明：`docs/content-guide.md`
- 迭代说明：`docs/iteration-guide.md`
- 设计系统：`docs/design-system.md`
- Cloudflare + Supabase 上线：`docs/cloudflare-supabase-deploy.md`
- Supabase SQL：`docs/supabase-cloudflare.sql`

## 素材目录

- 头像：`public/images/avatar/`
- Hero 图：`public/images/hero/`
- AUDI：`public/images/works/audi/`
- 上汽大众 App：`public/images/works/svw-app/`
- 上汽大众官网：`public/images/works/svw-web/`
- TokenHouse：`public/images/works/tokenhouse/`
- AI 视觉：`public/images/works/ai-visual/`

图片路径在数据文件中以 `/images/...` 开头填写。图片暂缺时页面会自动显示暗色占位视觉。

## 约定

- 公开页面只展示邮箱，不展示手机号 / 微信。
- 不引入额外重型动画库。
- 视觉效果主要通过排版、细线、渐变、轻量 CSS 过渡和复用组件完成。
- 不要把 Supabase `service_role` key 或任何 secret key 写入前端。
