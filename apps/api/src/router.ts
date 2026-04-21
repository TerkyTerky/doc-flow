import { os, type RouterClient } from "@orpc/server";
import { z } from "zod";

export const appRouter = os.router({
  hello: os.handler(async () => {
    return { message: "Hello from Elysia + oRPC!" };
  }),
  
  getUser: os
    .input(
      z.object({
        id: z.string(),
      })
    )
    .handler(async ({ input }) => {
      return { id: input.id, name: "Bun User" };
    }),
});

export type AppRouter = RouterClient<typeof appRouter>;