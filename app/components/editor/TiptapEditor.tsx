'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
// import TaskList from '@tiptap/extension-task-list';
// import TaskItem from '@tiptap/extension-task-item';
import { TaskList, TaskItem } from '@tiptap/extension-list';
import { SlashMenu } from './SlashMenu';
import { WelcomeTemplate } from './WelcomeTemplate';
import { debounce } from '@/app/lib/utils';
import '../../styles/editor.scss';
import { ResolvedPos } from '@tiptap/pm/model';

interface TiptapEditorProps {
  autoFocus?: boolean;
}

export const TiptapEditor: React.FC<TiptapEditorProps> = ({ autoFocus = false }) => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [slashMenuOpen, setSlashMenuOpen] = useState(false);
  const [slashSearch, setSlashSearch] = useState('');
  const [slashPosition, setSlashPosition] = useState<{ top: number; left: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
    ],
    content: '',
    editorProps: {
      attributes: {
        class: 'prose prose-lg focus:outline-none max-w-none',
      },
    },
    onUpdate: ({ editor }) => {
      // Debounced logging
      const debouncedLog = debounce(() => {
        console.log('HTML:', editor.getHTML());
        console.log('JSON:', editor.getJSON());
      }, 400);

      debouncedLog();

      // Check if user is typing
      const content = editor.getText();
      if (content.trim().length > 0 && showWelcome) {
        setShowWelcome(false);
      }
    },
    immediatelyRender: false,
  });

  // Auto-focus on mount
  useEffect(() => {
    if (autoFocus && editor) {
      setTimeout(() => {
        editor.commands.focus();
      }, 100);
    }
  }, [editor, autoFocus]);

  // Handle slash command
  useEffect(() => {
    if (!editor) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const { state } = editor;
      const { selection } = state;
      const { $from } = selection;
      const nodeBefore = $from.nodeBefore;
      const textBefore = ($from as unknown as ResolvedPos).nodeBefore?.textContent ?? '';

      if (event.key === '/') {
        const isEmptyBlock = textBefore.trim() === '' || nodeBefore === null;
        if (isEmptyBlock) {
          event.preventDefault();
          const { top, left } = editor.view.coordsAtPos($from.pos);
          setSlashMenuOpen(true);
          setSlashSearch('');
          setSlashPosition({ top: top + 20, left });
          return;
        }
      }

      if (slashMenuOpen) {
        if (event.key === 'Escape') {
          setSlashMenuOpen(false);
        } else if (event.key === 'Backspace') {
          setSlashSearch((prev) => prev.slice(0, -1));
        } else if (event.key.length === 1) {
          setSlashSearch((prev) => prev + event.key);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [editor, slashMenuOpen]);

  const handleSlashSelect = useCallback(
    (command: string) => {
      if (!editor) return;

      const commands: Record<string, () => boolean> = {
        paragraph: () => editor.chain().focus().setParagraph().run(),
        heading1: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
        heading2: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
        heading3: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
        bulletList: () => editor.chain().focus().toggleBulletList().run(),
        orderedList: () => editor.chain().focus().toggleOrderedList().run(),
        taskList: () => editor.chain().focus().toggleTaskList().run(),
        codeBlock: () => editor.chain().focus().toggleCodeBlock().run(),
        blockquote: () => editor.chain().focus().toggleBlockquote().run(),
      };

      commands[command]?.();
      setSlashMenuOpen(false);
      setSlashSearch('');
    },
    [editor]
  );

  const handleAskAI = () => {
    alert('Ask AI');
  };

  const handleMakeResearch = () => {
    alert('Make research');
  };

  const handleCreateTodo = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent({
        type: 'taskList',
        content: [
          {
            type: 'taskItem',
            attrs: { checked: false },
            content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Task 1' }] }],
          },
          {
            type: 'taskItem',
            attrs: { checked: false },
            content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Task 2' }] }],
          },
        ],
      })
      .run();
    setShowWelcome(false);
    setTimeout(() => editor.commands.focus('end'), 100);
  };

  const handleTemplateSelect = () => {
    // This will be handled by a template selector component
    alert('Template selector - implement template selection modal');
  };

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !editor) return;

    const allowedTypes = ['text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      alert('Please upload a .txt or .doc file');
      return;
    }

    try {
      const text = await file.text();
      editor.commands.setContent(`<p>${text.replace(/\n/g, '</p><p>')}</p>`);
      setShowWelcome(false);
      setTimeout(() => editor.commands.focus('end'), 100);
    } catch (error) {
      console.error('Error reading file:', error);
      alert('Error reading file');
    }
  };

  if (!editor) {
    return <div>Loading editor...</div>;
  }

  return (
    <div className="relative w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.doc,.docx"
        className="hidden"
        onChange={handleFileUpload}
      />
      {showWelcome && (
        <WelcomeTemplate
          onAskAI={handleAskAI}
          onMakeResearch={handleMakeResearch}
          onCreateTodo={handleCreateTodo}
          onTemplateSelect={handleTemplateSelect}
          onImport={handleImport}
        />
      )}
      <div className={showWelcome ? 'hidden' : ''}>
        <EditorContent editor={editor} />
      </div>
      <SlashMenu
        isOpen={slashMenuOpen}
        searchQuery={slashSearch}
        onSelect={handleSlashSelect}
        position={slashPosition}
      />
    </div>
  );
};
