# 项目待办清单 (TODO)

> **规则提示**：严格执行 **WIP = 1**，同一时间仅允许 1 个任务处于「进行中」。

## 🚀 进行中 (In Progress) [WIP: 1]

---

## 📋 待办 (To Do)

---

## ✅ 已完成 (Done)

- [x] **对齐后端规范改造前端协议与工程文档**
  - **完成人**：@wzq
  - **完成时间**：2026-12-13
  - **验收条件**：响应体统一为 `{ code, message, data }` 且 `code === 200` 成功；HTTP 200 + 业务 `code === 401` 可触发双 Token 无感刷新；分页统一使用入参 `current/size` 与出参 `records/total`；路由统一 `/api/...`；公共字段对齐 `id` 与 `createTime`；根目录 `AGENTS.md`、`todo.md` 与 `docs/git开发规范.md` 均已对齐并验证 `pnpm typecheck`、`pnpm lint`、`pnpm build` 通过。

- [x] **初始化 AdminPro 前端模板与基础页面交互修复**
  - **完成人**：@wzq
  - **完成时间**：2026-12-13
  - **验收条件**：修复首次路由守卫初始化 discrete API 白屏、Tab 栏右键菜单与全部关闭后跳转、科室管理 `@xyflow/vue` 架构画布显示与页面铺满可视高度。
