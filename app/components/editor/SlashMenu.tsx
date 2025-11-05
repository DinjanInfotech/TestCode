'use client';

import React from 'react';
import { cn } from '@/app/lib/utils';

interface SlashMenuProps {
  isOpen: boolean;
  searchQuery: string;
  onSelect: (command: string) => void;
  position: { top: number; left: number } | null;
}

const commands = [
  { id: 'paragraph', label: 'Paragraph', icon: '📄' },
  { id: 'heading1', label: 'Heading 1', icon: 'H1' },
  { id: 'heading2', label: 'Heading 2', icon: 'H2' },
  { id: 'heading3', label: 'Heading 3', icon: 'H3' },
  { id: 'bulletList', label: 'Bullet List', icon: '•' },
  { id: 'orderedList', label: 'Numbered List', icon: '1.' },
  { id: 'taskList', label: 'To-Do List', icon: '☐' },
  { id: 'codeBlock', label: 'Code Block', icon: '</>' },
  { id: 'blockquote', label: 'Quote', icon: '"' },
];

export const SlashMenu: React.FC<SlashMenuProps> = ({
  isOpen,
  searchQuery,
  onSelect,
  position,
}) => {
  if (!isOpen || !position) return null;

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="fixed z-50 w-64 rounded-lg border border-gray-200 bg-white shadow-lg"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      <div className="max-h-64 overflow-y-auto p-1">
        {filteredCommands.map((command) => (
          <button
            key={command.id}
            type="button"
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2 text-left rounded-md',
              'hover:bg-gray-100 focus:bg-gray-100 focus:outline-none'
            )}
            onClick={() => onSelect(command.id)}
          >
            <span className="shrink-0 w-6 text-center">{command.icon}</span>
            <span className="text-sm text-gray-900">{command.label}</span>
          </button>
        ))}
        {filteredCommands.length === 0 && (
          <div className="px-3 py-2 text-sm text-gray-500">No commands found</div>
        )}
      </div>
    </div>
  );
};