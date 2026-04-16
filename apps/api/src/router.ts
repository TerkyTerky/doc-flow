import { os, type RouterClient } from "@orpc/server";
import { z } from "zod"; // 👈 1. 引入 zod

export const appRouter = os.router({
  hello: os.handler(async () => {
    return { message: "Hello from Elysia + oRPC!" };
  }),
  
  getUser: os
    // 👈 2. 传入 Zod Schema 作为参数
    .input(
      z.object({
        id: z.string(),
      })
    )
    .handler(async ({ input }) => {
      // 这里的 input 已经被 Zod 校验过，并且自动推导出了完美的 TS 类型！
      return { id: input.id, name: "Bun User" };
    }),
});

export type AppRouter = RouterClient<typeof appRouter>;