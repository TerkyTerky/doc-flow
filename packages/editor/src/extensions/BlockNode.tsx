import { Node, mergeAttributes } from '@tiptap/core';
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
        >
          <GripVertical size={16} />
        </button>
      </div>

      {/* 右侧实际的内容输入区 */}
      <NodeViewContent className="flex-1 outline-none min-h-[24px]" />
    </NodeViewWrapper>
  );
};

// 2. 注册 Tiptap 扩展
export const CustomBlock = Node.create({
  name: 'customBlock',
  group: 'block',
  content: 'inline*', // 内部可以包含行内元素 (文本)
  
  parseHTML() {
    return [{ tag: 'div[data-type="custom-block"]' }];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'custom-block' }), 0];
  },

  addNodeView() {
    // 关键：将节点渲染权交给刚才写的 React 组件
    return ReactNodeViewRenderer(BlockComponent);
  },
});