import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Doc Flow</h1>
        <p className="text-gray-600 mb-8">欢迎使用现代文档编辑工具</p>
        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          onClick={() => console.log('新建文档')}
        >
          新建文档
        </button>
      </div>
    </div>
  )
}
