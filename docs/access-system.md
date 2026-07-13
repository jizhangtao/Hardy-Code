# 访问申请与后台管理说明

## 当前方案

本项目使用同一个 Cloudflare Pages 网站承载官网和后台：

- `/`：官网首页。
- `/apply`：访问权限申请页。
- `/admin/login`：管理员登录页。
- `/admin`：管理员后台。

数据使用 Supabase：

- `access_requests`：访问申请。
- `page_views`：页面浏览记录。
- `click_events`：点击事件记录。

## 权限模型

- 前端只使用 `VITE_SUPABASE_ANON_KEY`。
- 匿名用户只能 insert 申请、浏览、点击记录。
- 匿名用户不能 select 申请列表。
- 管理员使用 Supabase Auth 登录。
- `/admin` 只允许 `VITE_ADMIN_EMAIL` 配置的邮箱进入。
- 数据库 RLS 也必须使用同一个管理员邮箱限制 select/update。
- 不允许把 service_role key、secret key 写入前端或 GitHub。

## 重要限制

当前后台是前端直连 Supabase 的轻量方案，适合个人官网低成本上线和管理。RLS 是真正的数据安全边界，前端邮箱判断只负责用户体验。执行 SQL 时必须把 `docs/supabase-cloudflare.sql` 里的管理员邮箱占位符替换为真实管理员邮箱。
