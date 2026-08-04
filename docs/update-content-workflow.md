# 官网内容更新工作流

这份文档用于后续快速替换“个人简历”和“作品集”内容，避免把文案散落到组件里。

## 1. 更新个人简历

主要修改文件：

- `src/data/profile.ts`

常改字段：

- `profile.identity`：首页和关于模块使用的身份定位。
- `profile.currentFocus`：当前关注方向。
- `profile.experienceLabel`：经验年限展示。
- `profile.about.statement`：关于我的大段核心表达。
- `profile.about.paragraphs`：个人介绍正文。
- `profile.stats`：数据概览。
- `profile.facts`：能力事实列表。
- `profile.experiences`：工作经历。
- `profile.cooperation`：合作方向。
- `profile.email` / `profile.contacts`：公开联系邮箱。

注意：

- 手机号、微信不要写进 `src/data/profile.ts`。
- 公开页面目前只展示邮箱。
- 如果要替换头像，把图片放到 `public/images/avatar/`，再修改 `profile.about.portraitImage`。

## 2. 更新作品集项目

主要修改文件：

- `src/data/works.ts`

每个作品对象对应一个项目卡片和完整案例入口。常改字段：

- `title`：作品标题。
- `category`：作品分类。
- `year`：项目年份。
- `role`：你的职责。
- `keywords`：项目关键词。
- `summary`：作品概览说明。
- `tags`：标签。
- `coverImage`：16:9 封面图。
- `portfolioPages`：完整案例页图片。
- `sortOrder`：展示顺序，数字越小越靠前。
- `accessRequired`：完整案例是否需要申请访问。

## 3. 替换作品封面

推荐路径：

```txt
public/images/portfolio/covers/
```

推荐命名：

```txt
audi-cover.webp
svw-app-cover.webp
svw-web-cover.webp
tokenhouse-cover.webp
ai-visual-cover.webp
```

封面比例建议统一为 16:9。替换后只需要更新 `coverImage`。

## 4. 替换完整案例页

当前完整案例页路径示例：

```txt
public/images/portfolio/audi/page-05.webp
```

然后在 `works.ts` 中更新：

```ts
portfolioPages: [
  portfolioPage('audi', 5, 'AUDI 品牌定位'),
]
```

注意：

- `public/` 里的文件默认公开可访问。
- 如果完整案例是敏感内容，不建议直接放在 `public/`。
- 后续正式权限方案建议改为 Cloudflare Access、Supabase 私有存储或受保护下载链接。

## 5. 新增作品

做法：

1. 复制 `src/data/works.ts` 里的一个现有作品对象。
2. 修改 `id`、`title`、`category`、`year`、`role`、`summary`、`coverImage`。
3. 给新作品设置新的 `sortOrder`。
4. 把封面放到 `public/images/portfolio/covers/`。
5. 如有完整案例页，放到独立文件夹并更新 `portfolioPages`。

## 6. 不建议直接改组件

这些组件只负责展示，不建议直接写业务文案：

- `src/sections/AboutSection.tsx`
- `src/sections/WorksSection.tsx`
- `src/components/portfolio/WorkModal.tsx`

后续更新内容优先改 `src/data/profile.ts` 和 `src/data/works.ts`。
