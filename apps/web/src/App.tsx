import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { orpc } from './orpc';

// 原生 TanStack Query Client
const queryClient = new QueryClient();

function Main() {
  // 使用原生的 useQuery，但传入 oRPC 自动生成的 Options！
  // 这里你会得到完美的 TypeScript 提示
  const { data, isLoading } = useQuery(
    orpc.hello.queryOptions()
  );
  
  // 如果是调用带参数的 getUser，写法如下：
  // const userQuery = useQuery(orpc.getUser.queryOptions({ input: { id: "123" } }));

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Fullstack Bun + Turborepo</h1>
      <p>Server says: {data?.message}</p>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Main />
    </QueryClientProvider>
  );
}