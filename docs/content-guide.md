# 内容更新说明

本项目采用“数据驱动页面”的方式。页面组件主要负责结构和样式，个人信息、作品、能力标签、联系方式都集中在 `src/data` 中。

当前公开页面只展示邮箱。手机号 / 微信只保存在 `docs/content.md`，不要写入 `src/data/profile.ts` 的公开渲染字段。

后续如果只是替换个人简历或作品集内容，优先阅读 `docs/update-content-workflow.md`。常规情况下只需要改 `src/data/profile.ts`、`src/data/works.ts` 和 `public/images/portfolio/`，不需要改页面组件。

## 修改个人简介

编辑 `src/data/profile.ts`：

- `profile.name`：中文姓名。
- `profile.nickname`：英文名或昵称。
- `profile.identity`：首屏身份定位。
- `profile.hero.headline`：首屏大标题。
- `profile.hero.description`：首屏简短介绍。
- `profile.about.paragraphs`：关于模块正文段落。
- `profile.experiences`：工作经历。

## 修改联系方式

编辑 `src/data/profile.ts`：

- `profile.email`：公开页面展示和联系按钮使用的邮箱。
- `profile.location`：所在地。
- `profile.contacts`：页尾联系方式列表。

## 新增一个作品

编辑 `src/data/works.ts`，在 `works` 数组中新增一个对象。建议复制已有作品对象后修改字段。

必须填写：

- `id`：唯一标识，建议使用英文小写和短横线。
- `title`：作品标题。
- `category`：作品分类。
- `year`：作品年份。
- `role`：你在项目中的职责。
- `keywords`：项目关键词数组。
- `summary`：项目简介。
- `goals`：设计目标数组。
- `highlights`：设计亮点数组。
- `tools`：使用工具数组。
- `tags`：项目标签数组。
- `featured`：是否精选。
- `sortOrder`：显示顺序。
- `visualTone`：图片缺失时的占位视觉色调。

可以为空：

- `projectUrl`：项目链接，没有链接时写 `''`。

## 删除一个作品

在 `src/data/works.ts` 中删除对应作品对象即可。删除后无需修改组件。

## 调整作品显示顺序

修改作品对象里的 `sortOrder`。数字越小越靠前。精选作品 `featured: true` 会优先显示。

## 控制作品访问权限

作品概览默认公开展示。完整案例、PDF 页面和高清项目图建议保留申请访问。

在 `src/data/works.ts` 中使用：

```ts
accessRequired: true
```

如果某个作品未来可以完全公开，可以改成：

```ts
accessRequired: false
```

公开字段建议优先维护：

- `title`
- `category`
- `year`
- `role`
- `summary`
- `keywords`
- `tags`
- `coverImage`

申请后可见字段已经在 `src/types/work.ts` 预留，包括 `fullOverview`、`challenge`、`process`、`solution`、`outcome`、`gallery`、`sensitiveImages` 和 `downloadableFiles`。

## 更换作品封面

1. 将图片放到 `public/images/works/项目文件夹/`。
2. 推荐命名为 `cover.jpg`。
3. 在 `src/data/works.ts` 中把 `coverImage` 改成：

```ts
coverImage: '/images/works/audi/cover.jpg'
```

路径必须以 `/images/` 开头，因为 `public` 目录会作为网站根目录提供静态资源。

## 替换作品集 PDF 或简历 PDF

第一轮没有把完整 PDF 作为公开下载文件暴露。后续如需替换文件，建议放到受保护存储或 Cloudflare Access 保护路径下，不建议直接放到公开 `public/` 并暴露下载地址。

## 图片文件夹建议

```txt
public/
  images/
    avatar/
      avatar.jpg
    hero/
      hero-bg.jpg
    works/
      audi/
        cover.jpg
        image-01.jpg
        image-02.jpg
      svw-app/
        cover.jpg
        image-01.jpg
        image-02.jpg
      svw-web/
        cover.jpg
        image-01.jpg
        image-02.jpg
      tokenhouse/
        cover.jpg
        image-01.jpg
        image-02.jpg
      ai-visual/
        cover.jpg
        image-01.jpg
        image-02.jpg
```

## 图片暂时没有时

路径可以先保留为数据文件里的建议路径。页面会在图片加载失败时自动显示高级暗色占位视觉，不会产生 broken image，也不会导致卡片高度塌陷。
