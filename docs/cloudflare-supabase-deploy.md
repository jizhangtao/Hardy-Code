# Cloudflare Pages + Supabase 上线说明

## 项目判断

当前项目是 `Vite + React + TypeScript + Tailwind CSS`。

Cloudflare Pages 构建配置：

```txt
Build command: npm run build
Output directory: dist
```

## 环境变量

Cloudflare Pages 后台需要添加：

```txt
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_ADMIN_EMAIL=
```

只填写 Supabase Project URL、anon/publishable key 和管理员邮箱。不要填写 service_role key。

## Supabase 手动操作

1. 新建 Supabase Project。
2. 打开 SQL Editor。
3. 复制 `docs/supabase-cloudflare.sql`。
4. 确认 SQL 中管理员邮箱与 `VITE_ADMIN_EMAIL` 一致。
5. 执行 SQL。
6. 打开 Authentication > Users。
7. 创建一个邮箱/密码用户，邮箱必须和 `VITE_ADMIN_EMAIL` 一致。

## Cloudflare Pages 手动操作

1. 登录 Cloudflare。
2. 进入 Workers & Pages。
3. 创建 Pages 项目。
4. 选择连接 GitHub。
5. 选择本项目仓库。
6. Build command 填 `npm run build`。
7. Output directory 填 `dist`。
8. 添加上面的三个环境变量。
9. 点击部署。
10. 部署完成后先用 `*.pages.dev` 地址测试。

## 域名绑定

1. 在 Cloudflare 添加 `hellohardy.com`。
2. 获取 Cloudflare 提供的两个 nameserver。
3. 登录阿里云域名控制台。
4. 进入 DNS / 修改 DNS 服务器。
5. 把阿里云 nameserver 替换成 Cloudflare nameserver。
6. 等待 DNS 生效。
7. 回到 Cloudflare Pages 项目。
8. 添加 Custom Domain：`hellohardy.com`。
9. 根据需要再添加 `www.hellohardy.com`。
10. 等 SSL 自动签发完成。

## 线上测试清单

- 首页 `/` 正常打开。
- `/apply` 申请页正常打开。
- `/admin` 未登录时跳转 `/admin/login`。
- 管理员可用 Supabase Auth 登录。
- 非管理员邮箱无法查看 `/admin` 申请数据。
- 表单提交后 Supabase `access_requests` 有 pending 数据。
- `/admin` 可以查看申请列表。
- `/admin` 可以按 pending / approved / rejected / revoked 筛选。
- 点击通过后 `status` 变为 `approved`，并写入 `reviewed_at` / `reviewed_by` / `admin_note`。
- 点击拒绝后 `status` 变为 `rejected`。
- 点击撤销后，同邮箱权限变为 `revoked`。
- 点击删除后，同邮箱全部申请和权限记录被删除。
- `page_views` 产生浏览记录。
- `click_events` 产生关键点击记录。
- 刷新 `/apply`、`/admin/login`、`/admin` 不 404。
- HTTPS 正常。
- `hellohardy.com` 和 `www.hellohardy.com` 都能访问。
- 浏览器控制台无报错。
- GitHub push 后 Cloudflare 自动重新部署。
