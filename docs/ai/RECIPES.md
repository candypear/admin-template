# Vibe Coding 标准作业剧本（Playbooks / Recipes）

> 以后基于本模板开发新业务或初始化新项目时，直接让 AI 按对应剧本逐步执行，可确保风格零跑偏、步骤零遗漏。

---

## 剧本 1：`new-crud-module` — 新增一个标准 CRUD 业务模块

**触发示例**：“按 `new-crud-module` 剧本新增一个【订单管理】模块，包含订单号、客户、金额、订单状态、下单时间、导出与详情抽屉。”

### 标准 6 步清单
1. **先读样板**：读取 `src/views/system/user/` 与 `docs/ai/CORE_API.md`，对齐文件结构与代码风格。
2. **定义类型与 RESTful API**：
   - 创建 `src/views/<module>/types.ts`（实体 `Item`、查询 `Query`、表单 `Form`）；
   - 创建 `src/api/<module>.ts`，使用 `createCrudApi<Item, Query, Form>('/api/v1/<resource>')`。
3. **补齐 Mock（若 `app.config.ts` 开启 Mock）**：
   - 创建 `src/mock/<module>.ts` 并注册到 Mock 入口，提供分页查询、增删改查、详情、导出/导入演示数据；
   - 若涉及新枚举状态，同步在字典 Mock 中补充字典类型与字典项。
4. **编写页面与组件**：
   - `src/views/<module>/columns.ts`：定义 `ProTable` 列（状态列用 `<DictTag />`，金额/日期加 `tabular-nums`，操作列最多平铺 2～3 个动作其余入 `更多 ▾`，单条常规删除用 `NPopconfirm`，批量/高危用 `dialog.warning`）；
   - `src/views/<module>/index.vue`：使用 `PageContainer` + `ProTable`（方案 A 一体单白卡，左上角 `+ 新增`，按需开启 `enableExport` / `enableImport`）；
   - `src/views/<module>/components/EditDrawer.vue`（>6 字段）或 `EditModal.vue`（≤6 字段），以及可选 `DetailDrawer.vue`。
5. **注册国际化、路由与权限码**：
   - 在 `src/locales/zh-CN/` 与 `src/locales/en-US/` 补充菜单标题与字段词条；
   - 在路由/菜单配置中挂入新菜单（**一/二/三级均必须配备 `lucide-vue-next` 图标**）与标准按钮权限码（`<mod>:<res>:list|add|edit|delete|import|export`）；
   - 如有高频操作，按需在 **`src/config/commands.ts`** 中调用 `registerCommand()` 注册 `Ctrl+K` 快捷命令（严禁直接修改 `src/core/search/`）。
6. **执行验证**：
   - 运行 `pnpm typecheck` 与 `pnpm lint`，确保零类型错误、零硬编码色值。

---

## 剧本 2：`init-new-project` — 克隆模板初始化新项目

**触发示例**：“按 `init-new-project` 剧本把模板初始化为【XX 仓储管理系统】，主色调换翡翠绿，关闭国际化，保留多标签，清掉文章演示与大屏演示。”

### 标准 5 步清单
1. **改项目元信息**：更新 `package.json`（`name`）、`index.html`（标题与 Favicon）及 `src/config/app.config.ts`（站点名称、Logo、版权文字）。
2. **配功能开关**：按需调整 `src/config/app.config.ts`：
   - `enableTabs`（多标签开关）
   - `enableI18n`（国际化开关）
   - `enableMock`（全局 Mock 总开关）与 `mockModules`（模块级 Mock 开关映射 `Record<string, boolean>`，当 `enableMock: true` 时可按模块逐个关闭以支持渐进联调）
   - `enableGlobalDataSearch`（`Ctrl+K` L3 业务数据检索开关）
   - `showSettingsDrawer`（顶栏设置抽屉入口开关）
   - `authMode`（`'frontend' | 'backend'`）
3. **换默认视觉主题**：更新 `src/config/theme.config.ts`（品牌主色、默认外观模式、默认导航布局、Tab 风格、过渡动效——也可在页面设置抽屉里调好后点「复制配置」直接粘贴）。
4. **裁剪不需要的示例与扩展**：
   - 删除不需要的演示视图目录（如 `src/views/content/`、`src/views/screen/`）及对应路由/Mock；
   - 若整套项目完全不需要某重型扩展（如不需要富文本或架构画布），移除对应 `src/core/extensions/<ext>/` 及 `package.json` 依赖以进一步瘦身。
5. **收口验证**：执行 `pnpm typecheck` 与 `pnpm build` 确认干净通过。

---

## 剧本 3：`connect-backend` — 对接真实 RESTful 后端

**触发示例**：“按 `connect-backend` 剧本对接我的后端 `http://192.168.1.50:8080`，响应格式是 `{ status, result, msg }`，刷新接口是 `/api/auth/token/refresh`。”

### 标准 4 步清单
1. **配置环境与代理**：更新 `.env.development` / `.env.production` 中的 `VITE_API_BASE_URL` 与 `vite.config.ts` 的 `server.proxy`；在 `src/config/app.config.ts` 中将 `enableMock` 设为 `false`（若渐进联调则保持 `enableMock: true` 并在 `mockModules` 中逐模块关闭）。
2. **对齐响应结构与双 Token 刷新路径**：在 **`src/config/api.config.ts`** 中配置响应解包字段映射（`codeField`、`dataField`、`messageField`、`traceIdField`、`successCode`）与登录/刷新/登出 Endpoint 及 Token 字段名（自动注入 `@/core/http` 与 `@/core/auth`，无需修改受保护的 `src/core/`）。
3. **配置上传适配器**：在 **`src/config/api.config.ts`** 的 `uploadAdapter` 中切换为真实表单直传接口或预签名 URL（OSS/MinIO/S3）直传逻辑（自动注入 `ProUpload`）。
4. **验证联调闭环**：验证登录 → `accessToken` 过期并发 401 自动无感刷新 → 字典加载 → 导出流式下载 → 异步导入任务轮询。

---

## 剧本 4：`integrate-fullstack-workspace` — 集成到全栈 Vibe Coding 仓库（模式 A）

**适用场景**：新业务系统同时包含你的后端工程（`backend/`）、全栈协作文档（`docs/工作流.md`、`prd.md`、`api.md`、`todo.md`）与本前端模板（`frontend/`）。

### 推荐目录结构
```text
my-business-system/
├── AGENTS.md               # 根目录总控路由（直接复制下方模板）
├── docs/
│   ├── 工作流.md           # 全栈研发协作流程
│   ├── prd.md              # 产品需求文档
│   ├── api.md              # 唯一前后端接口契约（Single Source of Truth）
│   └── todo.md             # 全局任务进度清单（区分 [BE] / [FE]）
├── backend/                # 你的后端项目（保留原有的 backend/AGENTS.md）
└── frontend/               # 克隆本 admin-template 放入此处（保留 frontend/AGENTS.md）
```

### 根目录总控 `AGENTS.md` 开箱模板（直接复制到全栈项目根目录）

```markdown
# AGENTS.md — 全栈项目总控协作宪法

## 1. 仓库结构与唯一真理来源
- `docs/工作流.md`：全栈研发流程与提交/验收步骤，**所有任务必须先读并严格按流程推进**。
- `docs/prd.md`：产品需求与业务规则来源。
- `docs/api.md`：前后端唯一接口契约（URL、入参、出参、状态码、字典编码、权限码）。
- `docs/todo.md`：全局任务拆解与进度追踪（任务以 `[BE]` / `[FE]` 区分，完成后及时勾选）。
- `backend/`：后端代码目录。
- `frontend/`：前端管理后台目录（基于 AdminPro 模板）。

## 2. 分层规范路由（禁止混用或越界）
- **改动 `backend/` 代码时**：必须先阅读并严格遵守 `backend/AGENTS.md`。
- **改动 `frontend/` 代码时**：必须先阅读并严格遵守 `frontend/AGENTS.md` 与 `frontend/docs/ai/CORE_API.md`（禁止改动受保护基座 `frontend/src/core/`，禁止绕开 `ProTable` / `FormDrawer` / `DictTag` 等封装，禁止硬编码色值）。

## 3. 跨端联调铁律
1. **契约先行**：新增或修改任何接口，必须先同步更新 `docs/api.md`，再分别实现后端与前端。
2. **字段零猜测**：前端生成 `frontend/src/api/` 与页面表单/表格时，必须 100% 对齐 `docs/api.md` 的真实字段，不得臆造字段名；响应格式、鉴权路径与上传适配器统一在 `frontend/src/config/api.config.ts` 配置并注入（禁止修改 `frontend/src/core/`）。
3. **渐进切换 Mock**：后端未就绪的模块可在 `frontend/src/config/app.config.ts` 中通过 `enableMock: true` + `mockModules` 按模块保持 Mock，后端完成一个模块即关闭对应模块 Mock 并完成真接口联调；全量联调完成后将 `enableMock` 置为 `false`。
4. **双端自检**：后端改完运行后端测试/构建；前端改完必须在 `frontend/` 下运行 `pnpm typecheck` 与 `pnpm lint` 通过后再勾选 `docs/todo.md`。
```

### 集成后 3 步快速启动
1. 将本模板复制为 `my-business-system/frontend/`，并在全栈根目录创建上述 `AGENTS.md`；
2. 按剧本 2（`init-new-project`）修改 `frontend/src/config/app.config.ts` 与 `theme.config.ts`（站点名、品牌色、`enableMock` / `mockModules` 开关）；
3. 让 AI 对照 `docs/api.md` 一次性配置好 `frontend/src/config/api.config.ts` 与 `frontend/vite.config.ts` 代理，即可按你的 `工作流.md` 顺滑进入全栈业务开发。

