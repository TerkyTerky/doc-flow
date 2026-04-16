import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { CustomBlock } from '../extensions/BlockNode';
import { SlashMenu } from '../extensions/SlashMenu';

interface EditorProps {
  initialContent?: string;
  onChange?: (content: any) => void;
}

export const DocFlowEditor = ({ initialContent, onChange }: EditorProps) => {
  const editor = useEditor({
    extensions: [
      // 禁用默认的 paragraph，因为我们要用自己的 CustomBlock 替代它作为默认块
      StarterKit.configure({
        paragraph: false, 
      }),
      CustomBlock,
      SlashMenu,
      Placeholder.configure({
        placeholder: '输入 "/" 唤起命令菜单...',
        emptyNodeClass: 'text-gray-300 before:content-[attr(data-placeholder)] before:float-left before:pointer-events-none',
      }),
    ],
    content: initialContent || {
      type: 'doc',
      content: [
        {
          type: 'customBlock', // 默认初始化一个我们自定义的块
        },
      ],
    },
    onUpdate: ({ editor }) => {
      // 导出 JSON 数据，供后续保存到数据库
      onChange?.(editor.getJSON());
    },
    editorProps: {
      attributes: {
        // 移除原生的 outline，提供一个干净的打字环境
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[500px] py-10 px-4',
      },
    },
  });

  if (!editor) {
    return null;
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <EditorContent editor={editor} />
    </div>
  );
};