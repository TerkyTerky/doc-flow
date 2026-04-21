import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { orpc } from './orpc';
import { DocFlowEditor } from '@doc-flow/editor';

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
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold text-purple-600 mb-4">Fullstack Bun + Turborepo</h1>
      <p className="text-gray-700 text-lg">Server says: <span className="font-semibold">{data?.message}</span></p>
      <div className="mt-8 p-4 bg-purple-50 rounded-lg border border-purple-200">
        <p className="text-purple-800">✅ Tailwind CSS is working correctly!</p>
      </div>
      <DocFlowEditor />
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