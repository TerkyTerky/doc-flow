import { createORPCClient, httpLink } from '@orpc/client'
import type { AppRouter } from '@doc-flow/api/src/router'

/**
 * oRPC客户端配置
 * 类型安全调用后端接口
 */
export const orpc = createORPCClient<AppRouter>({
  links: [
    httpLink({
      url: 'http://localhost:3000/api',
      // 请求拦截器，自动带上JWT token
      fetch: async (input, init) => {
        const token = localStorage.getItem('token')
        const headers = new Headers(init?.headers)

        if (token) {
          headers.set('Authorization', `Bearer ${token}`)
        }

        return fetch(input, {
          ...init,
          headers,
          credentials: 'include',
        })
      },
    }),
  ],
})
