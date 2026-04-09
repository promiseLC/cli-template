import type { ReactNode } from 'react';
import type { LoaderFunctionArgs } from 'react-router-dom';
import type { RouteHandle } from './types';

import Home from '@/pages/home';

/**
 * 路由定义（作为唯一数据源：routes 从此合并 element，AdminLayout 按需从此生成菜单）
 * 支持 component（懒加载）或 element（直接引用），element 优先
 */
export interface RouteDefinition {
  path?: string;
  index?: boolean;
  handle?: RouteHandle;
  /** 组件路径，mergeDefinitionsToRoutes 通过 lazy(import(path)) 加载，支持 @/ 或 /src/ 格式 */
  component?: string;
  /** 直接引用的组件（与 component 二选一，element 优先），适用于首页、登录等核心模块 */
  element?: ReactNode;
  /** 路由级 loader，会覆盖 extra 中的 authLoader，可在此做数据预加载、缓存等 */
  loader?: (args: LoaderFunctionArgs) => Promise<unknown> | unknown;
  /** 路由级 revalidate 策略，覆盖默认行为以支持缓存等 */
  shouldRevalidate?: (args: { currentUrl: URL; nextUrl: URL; defaultShouldRevalidate: boolean }) => boolean;
  children?: RouteDefinition[];
}

/** 受保护路由（后台）定义 */
export const protectedRouteDefinitions: RouteDefinition[] = [
  {
    path: '/',
    component: '/src/components/layout/adminLayout/index.tsx',
    handle: {
      title: '首页',
      menu: { label: '根布局', hide: true },
      breadcrumb: '首页',
      keepAlive: false,
      auth: [],
      roles: [],
    },
    children: [
      {
        index: true,
        element: <Home />,
        handle: {
          title: '仪表盘',
          menu: { label: '仪表盘', icon: 'DashboardOutlined', order: 0 },
          breadcrumb: '仪表盘',
          keepAlive: false,
          auth: [],
          roles: ['admin', 'user'],
        },
      },


      {
        path: 'settings',
        component: '/src/pages/setting/index.tsx',
        handle: {
          title: '系统设置',
          menu: { label: '系统设置', icon: 'SettingOutlined', order: 100 },
          breadcrumb: '系统设置',
          keepAlive: false,
          auth: [],
          roles: ['admin', 'user'],
        },
      },

      {
        path: '*',
        component: '/src/pages/notFound/index.tsx',
        handle: {
          title: '页面不存在',
          menu: { label: '404', hide: true },
          breadcrumb: '404',
          breadcrumbHide: true,
          keepAlive: false,
          auth: [],
          roles: [],
        },
      },
    ],
  },
];
