import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { Type, Heading1, Heading2, List, Code } from 'lucide-react';

export interface CommandItem {
  title: string;
  icon: React.ReactNode;
  command: ({ editor, range }: any) => void;
}

interface CommandListProps {
  items: CommandItem[];
  command: (item: CommandItem) => void;
}

export const CommandList = forwardRef((props: CommandListProps, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  // 每次输入文本过滤选项时，重置选中项
  useEffect(() => {
    setSelectedIndex(0);
  }, [props.items]);

  // 暴露给 Tiptap 的键盘事件处理器
  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      if (event.key === 'ArrowUp') {
        setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length);
        return true;
      }
      if (event.key === 'ArrowDown') {
        setSelectedIndex((selectedIndex + 1) % props.items.length);
        return true;
      }
      if (event.key === 'Enter') {
        selectItem(selectedIndex);
        return true;
      }
      return false;
    },
  }));

  const selectItem = (index: number) => {
    const item = props.items[index];
    if (item) {
      props.command(item);
    }
  };

  if (props.items.length === 0) {
    return null;
  }

  return (
    <div className="z-50 w-64 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden py-2">
      <div className="px-3 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
        基础块
      </div>
      {props.items.map((item, index) => (
        <button
          key={index}
          className={`w-full flex items-center gap-3 px-3 py-2 text-sm text-left transition-colors ${
            index === selectedIndex ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-50'
          }`}
          onClick={() => selectItem(index)}
        >
          <div className="p-1 border border-gray-200 rounded bg-white">
            {item.icon}
          </div>
          {item.title}
        </button>
      ))}
    </div>
  );
});

CommandList.displayName = 'CommandList';