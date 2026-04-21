import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/doc/$id')({
  component: DocEditPage,
})

function DocEditPage() {
  const params = Route.useParams()

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-gray-200 px-6 py-4">
        <input
          type="text"
          placeholder="无标题文档"
          className="text-2xl font-medium border-none outline-none w-full"
          defaultValue="我的第一个文档"
        />
      </div>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="text-gray-500 text-center py-20">
          编辑器区域 - 文档ID: {params.id}
        </div>
      </div>
    </div>
  )
}
