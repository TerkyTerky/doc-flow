import { mergeAttributes, Node } from '@tiptap/core';
import { ReactNodeViewRenderer, NodeViewWrapper, NodeViewContent } from '@tiptap/react';
import { GripVertical, Plus } from 'lucide-react'; // 引入图标

// 1. 定义 React 渲染组件
const BlockComponent = () => {
  return (
    <NodeViewWrapper className="group flex items-start gap-2 py-1">
      {/* 左侧悬浮的操作区 (默认隐藏，hover 时显示) */}
      <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity mt-[2px] select-none">
        <button className="p-0.5 text-gray-400 hover:bg-gray-100 rounded">
          <Plus size={16} />
        </button>
        {/* 拖拽手柄绑定 contenteditable="false" 防止光标进入 */}
        <button
          className="p-0.5 text-gray-400 hover:bg-gray-100 rounded cursor-grab"
          contentEditable="false"
          draggable="true"
          data-drag-handle // 给后续的拖拽插件留的标识
          suppressContentEditableWarning={true}
        >
          <GripVertical size={16} />
        </button>
      </div>

      {/* 右侧实际的内容输入区 */}
      <NodeViewContent
        className="flex-1 outline-none min-h-[24px]"
        suppressContentEditableWarning={true}
      />
    </NodeViewWrapper>
  );
};

// 2. 定义 CustomParagraph 扩展，用于替代原生 paragraph
export const CustomParagraph = Node.create({
  name: 'paragraph', // 和原生节点同名，会覆盖它
  group: 'block',
  content: 'inline*',
  priority: 1000, // 优先级高于原生节点

  addOptions() {
    return {
      HTMLAttributes: {
        'data-type': 'custom-block',
      },
    };
  },

  parseHTML() {
    return [
      { tag: 'p' }, // 解析p标签
      { tag: 'div[data-type="custom-block"]' }, // 同时支持自定义标签
    ];
  },

  renderHTML({ HTMLAttributes }: { HTMLAttributes: Record<string, any> }) {
    return ['p', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes), 0];
  },

  addNodeView() {
    return ReactNodeViewRenderer(BlockComponent);
  },
});