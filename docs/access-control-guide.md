# Access Control Guide

## 当前版本

2.0 第一轮采用“公开概览 + 弹窗申请”的体验方案。官网首页、个人介绍、能力方法、作品概览和联系模块保持公开，完整案例、项目过程、高清真实项目图、作品集 PDF、简历 PDF 和敏感品牌内容需要申请访问。用户只需申请一次，管理员通过后全部受限入口统一解锁。

## 申请入口

- 顶部导航 `Apply`：打开申请弹窗。
- 首屏 `申请访问`：打开申请弹窗。
- 作品卡片 `查看完整案例`：未授权时打开申请弹窗。
- `下载完整作品集`、`下载简历`：未授权时打开申请弹窗。
- `/apply`：保留为兼容备用路由，不作为第一体验入口。

## 当前安全边界

当前 `localStorage` 用于保存用户邮箱和最近一次权限状态，页面打开或点击受限入口时会通过 Supabase RPC 按邮箱同步最新审核结果。它不代表完整内容的最终安全边界，也不能防止技术用户直接访问公开静态资源。

不要把密码、service_role key、secret key 或任何私密令牌写入前端代码、GitHub、Cloudflare Pages 环境变量的公开变量中。

## 正式上线保护建议

正式保护完整作品集内容时，推荐二选一：

1. Cloudflare Access：用邮箱白名单或一次性验证码保护敏感路径和文件。
2. Supabase Auth：用户邮箱验证登录后，通过 RLS 和状态表判断是否 approved。

## 替换申请接口

申请提交统一走 `src/services/applicationService.ts` 的 `submitApplication()`。后续如果从 Supabase 切换到自建 API，只需要替换这个服务函数，组件层不需要重写。

## 修改字段

申请字段由 `src/types/access.ts` 和 `src/utils/validateApplication.ts` 管理。当前用户侧只保留姓名和邮箱。新增字段时，需要同步更新：

- `ApplicationFormValues`
- `validateApplication()`
- `AccessRequestModal`
- `AccessRequestPanel`
- Supabase `access_requests` 表结构

## 权限状态

当前状态包含 `idle`、`pending`、`approved`、`rejected` 和 `revoked`。后台删除记录后，用户下一次同步会回到 `idle`，需要重新申请。
