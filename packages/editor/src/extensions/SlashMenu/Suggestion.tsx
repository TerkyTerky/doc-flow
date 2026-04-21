import { ReactRenderer } from '@tiptap/react';
import tippy, { Instance } from 'tippy.js';
import { CommandList, CommandItem } from './CommandList';
import { Type, Heading1, Heading2, List, Code } from 'lucide-react';
import React from 'react'; // 需要引入 React 来处理 JSX

// 定义菜单数据
const getSuggestionItems = ({ query }: { query: string }): CommandItem[] => {
  const items: CommandItem[] = [
    {
      title: '普通文本',
      icon: React.createElement(Type, { size: 16 }),
      command: ({ editor, range }) => {
        editor.chain().focus().deleteRange(range).setNode('customBlock').run();
      },
    },
    {
      title: '一级标题',
      icon: React.createElement(Heading1, { size: 16 }),
      command: ({ editor, range }) => {
        // 删除输入的 '/'，并将当前块转为 H1
        editor.chain().focus().deleteRange(range).setHeading({ level: 1 }).run();
      },
    },
    {
      title: '二级标题',
      icon: React.createElement(Heading2, { size: 16 }),
      command: ({ editor, range }) => {
        editor.chain().focus().deleteRange(range).setHeading({ level: 2 }).run();
      },
    },
    {
      title: '无序列表',
      icon: React.createElement(List, { size: 16 }),
      command: ({ editor, range }) => {
        editor.chain().focus().deleteRange(range).toggleBulletList().run();
      },
    },
    {
      title: '代码块',
      icon: React.createElement(Code, { size: 16 }),
      command: ({ editor, range }) => {
        editor.chain().focus().deleteRange(range).toggleCodeBlock().run();
      },
    },
  ];

  // 支持拼音或英文的前缀过滤
  return items.filter((item) => item.title.toLowerCase().startsWith(query.toLowerCase()));
};

// 暴露 Suggestion 配置
export const suggestionConfig = {
  items: getSuggestionItems,
  render: () => {
    let component: ReactRenderer;
    let popup: Instance[];

    return {
      onStart: (props: any) => {
        // 使用 ReactRenderer 将组件渲染到虚拟 DOM
        component = new ReactRenderer(CommandList, {
          props,
          editor: props.editor,
        });

        if (!props.clientRect) return;

        // 使用 tippy.js 弹出菜单
        popup = tippy('body', {
          getReferenceClientRect: props.clientRect,
          appendTo: () => document.body,
          content: component.element,
          showOnCreate: true,
          interactive: true,
          trigger: 'manual',
          placement: 'bottom-start',
        });
      },

      onUpdate(props: any) {
        component.updateProps(props);
        if (!props.clientRect) return;
        popup[0].setProps({
          getReferenceClientRect: props.clientRect,
        });
      },

      onKeyDown(props: any) {
        if (props.event.key === 'Escape') {
          popup[0].hide();
          return true;
        }
        // 将按键事件转发给 React 组件内部处理
        return component.ref?.onKeyDown(props);
      },

      onExit() {
        popup[0].destroy();
        component.destroy();
      },
    };
  },
};