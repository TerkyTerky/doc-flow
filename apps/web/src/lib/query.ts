import { QueryClient } from '@tanstack/react-query'

/**
 * TanStack Query 客户端配置
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 默认5分钟缓存
      staleTime: 1000 * 60 * 5,
      // 窗口聚焦时重新获取
      refetchOnWindowFocus: false,
      // 失败重试次数
      retry: 1,
    },
  },
})
