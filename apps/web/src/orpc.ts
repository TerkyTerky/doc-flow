import { createORPCClient } from "@orpc/client"; 
import { RPCLink } from "@orpc/client/fetch";
import { createORPCReactQueryUtils } from "@orpc/react-query";
// 引入后端已经转换好的 AppRouter
import type { AppRouter } from "@doc-flow/api/src/router"; 

const link = new RPCLink({
  url: "http://localhost:3000/api", 
});

// 🟢 直接声明类型，最干净的写法
export const orpcClient: AppRouter = createORPCClient(link);

export const orpc = createORPCReactQueryUtils(orpcClient);