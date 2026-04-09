

基于 `Vite + React + TypeScript` 的前端模板，适合用于后台管理类项目快速起步。

## 1. 本项目使用的依赖及版本

### 核心依赖

- `react`: `^19.2.0`
- `react-dom`: `^19.2.0`
- `react-router-dom`: `^7.13.1`
- `antd`: `^6.3.1`
- `@ant-design/icons`: `^6.1.0`
- `@tanstack/react-query`: `^5.66.0`
- `zustand`: `^5.0.11`
- `axios`: `^1.7.9`
- `classnames`: `^2.5.1`
- `react-activation`: `^0.13.4`

### 开发依赖

- `vite`: `^8.0.0-beta.13`
- `typescript`: `~5.9.3`
- `eslint`: `^9.39.1`
- `prettier`: `^3.8.1`
- `sass`: `^1.83.0`
- `tailwindcss`: `^4.0.0`
- `msw`: `^2.7.3`
- `husky`: `^9.1.7`
- `lint-staged`: `^16.3.2`
- `@commitlint/cli`: `^20.4.3`
- `@commitlint/config-conventional`: `^20.4.3`

> Node 版本要求：`>=20.19.0`

## 2. 样式体系

本项目采用多层样式方案：

- 全局样式：`src/index.css`
- 页面切换样式：`src/styles/view-transitions.css`
- SCSS 支持：通过 Vite 的 `css.preprocessorOptions.scss`
- 全局 mixin 注入：`vite.config.ts` 自动注入 `@/styles/minix.scss`
- TailwindCSS：通过 `@tailwindcss/vite` 插件接入
- 组件样式组织：以 `*.module.scss` 与局部样式为主

## 3. Server 使用

### 开发环境

```bash
pnpm dev
```

- 启动 Vite 开发服务器（`vite --open`）
- 默认自动打开浏览器

### 生产构建

```bash
pnpm build
```

- 执行 TypeScript 构建检查并输出产物

### 本地预览

```bash
pnpm preview
```

- 使用 Vite 预览生产构建结果

## 4. Mock 开启

项目使用 MSW（Mock Service Worker）做开发环境接口模拟。

开启条件（`src/main.tsx`）：

- `import.meta.env.DEV` 为 `true`
- 且 `import.meta.env.VITE_MOCK_ENABLED === 'true'`

即：仅开发环境且显式开启变量时，mock 才会启动。

示例（`.env`）：

```bash
VITE_MOCK_ENABLED=true
```

Mock 相关目录：

- `src/mocks/browser.ts`
- `src/mocks/index.ts`
- `src/mocks/handlers/*`

## 5. 文件架构介绍

```text
.
├── public/                 # 静态资源与 MSW worker
├── src/
│   ├── apis/               # 请求封装与接口定义
│   ├── components/         # 通用组件与布局
│   ├── constants/          # 常量定义
│   ├── hooks/              # 自定义 hooks
│   ├── lib/                # 库初始化（如 queryClient）
│   ├── mocks/              # MSW 配置与 handlers
│   ├── pages/              # 页面组件
│   ├── router/             # 路由定义与路由工具
│   ├── stores/             # Zustand 状态管理
│   ├── styles/             # 样式资源
│   ├── App.tsx
│   └── main.tsx            # 应用启动入口
├── index.html
├── package.json
└── vite.config.ts
```

## 6. 项目使用

### 安装依赖

```bash
pnpm install
```

### 启动项目

```bash
pnpm dev
```

### 代码质量

```bash
pnpm lint
pnpm format
pnpm format:check
```

### 构建与预览

```bash
pnpm build
pnpm preview
```

