# State UX Guide

## 按钮状态

所有关键按钮需要覆盖默认、hover、active、disabled、loading 和结果反馈。涉及访问权限的按钮统一使用 `AccessRequiredButton`。

## 表单状态

申请表单需要覆盖默认、focus、error、loading、success、empty 和 disabled。校验规则集中在 `src/utils/validateApplication.ts`。

## 弹窗状态

申请弹窗支持默认申请、提交中、提交成功、提交失败、pending、approved 预留和 rejected 预留。弹窗关闭支持遮罩点击和 Escape。

## Toast 状态

全站 Toast 统一使用 `ToastProvider` 和 `useToast()`，类型包含 success、error、info、warning。

## 图片状态

图片展示统一使用 `ImageWithFallback`，需要固定比例、alt 文案、失败占位和懒加载。

## 下载状态

作品集 PDF 和简历 PDF 下载属于受限操作。当前未放置真实公开文件时，点击先触发申请弹窗，不直接暴露文件 URL。

## 申请状态

申请状态包含 idle、pending、approved、rejected。当前第一轮的本地状态仅用于体验闭环，正式安全方案需要接 Cloudflare Access 或 Supabase Auth。

## 页面加载状态

首页进入时使用 `BrandLoader`。同一 session 内减少重复展示，最多 3 秒自动释放，避免卡死。

## 错误与空状态

通用错误和空态组件位于：

- `src/components/common/ErrorState.tsx`
- `src/components/common/EmptyState.tsx`
- `src/components/common/LoadingState.tsx`
