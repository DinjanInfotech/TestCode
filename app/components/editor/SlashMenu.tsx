'use client';

import React, { useEffect, useRef } from 'react';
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
  { id: 'heading4', label: 'Heading 4', icon: 'H4' },
  { id: 'heading5', label: 'Heading 5', icon: 'H5' },
  { id: 'heading6', label: 'Heading 6', icon: 'H6' },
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
  const menuRef = useRef<HTMLDivElement>(null)
  const [selectedIndex, setSelectedIndex] = React.useState(0)

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Reset selected index when search query changes
  useEffect(() => {
    const timeout = setTimeout(() => {
      setSelectedIndex(0)
    }, 100)

    return () => clearTimeout(timeout)
  }, [searchQuery])

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!filteredCommands.length) return

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault()
          setSelectedIndex((prev) => Math.min(prev + 1, filteredCommands.length - 1))
          break
        case 'ArrowUp':
          event.preventDefault()
          setSelectedIndex((prev) => Math.max(prev - 1, 0))
          break
        case 'Enter':
          event.preventDefault()
          if (filteredCommands[selectedIndex]) {
            onSelect(filteredCommands[selectedIndex].id)
          }
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filteredCommands, onSelect, selectedIndex])

  if (!isOpen || !position) return null;

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Command menu"
      className="fixed z-50 w-64 rounded-lg border border-gray-200 bg-white shadow-lg"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      <div className="max-h-64 overflow-y-auto p-1">
        {filteredCommands.map((command, index) => (
          <button
            key={command.id}
            type="button"
            role="menuitem"
            aria-label={`Insert ${command.label}`}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2 text-left rounded-md',
              'hover:bg-gray-100 focus:bg-gray-100 focus:outline-none',
              index === selectedIndex && 'bg-gray-100'
            )}
            onClick={() => onSelect(command.id)}
            onMouseEnter={() => {
              setSelectedIndex(index)
            }}
          >
            <span className="shrink-0 w-6 text-center" aria-hidden="true">{command.icon}</span>
            <span className="text-sm text-gray-900">{command.label}</span>
          </button>
        ))}
        {filteredCommands.length === 0 && (
          <div className="px-3 py-2 text-sm text-gray-500" role="status">
            No commands found
          </div>
        )}
      </div>
    </div>
  );
};