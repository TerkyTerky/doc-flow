import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

// 配置路由
export const router = createRouter({
  routeTree,
  defaultNotFoundComponent: () => {
    // 未匹配路由重定向到404页
    window.location.href = '/404'
    return null
  },
})

// 类型声明
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
