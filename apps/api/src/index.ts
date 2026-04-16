import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { appRouter } from "./router";
import { RPCHandler } from "@orpc/server/fetch"; // <-- 改用 RPCHandler

// 初始化 oRPC 处理器
const handler = new RPCHandler(appRouter);

const app = new Elysia()
  .use(cors()) // 启用跨域支持
  .all(
    "/api/*",
    async ({ request }) => {
      // 交给 oRPC 处理，并指定路径前缀
      const { response } = await handler.handle(request, {
        prefix: "/api",
      });

      // 如果 oRPC 匹配到了路由，返回其响应；否则返回 404
      return response ?? new Response("Not Found", { status: 404 });
    },
    {
      parse: "none", // ⚠️ 关键：禁用 Elysia 的 body 解析，防止与 oRPC 冲突
    }
  )
  .listen(3000);

console.log(
  `🦊 Elysia backend is running at ${app.server?.hostname}:${app.server?.port}`
);