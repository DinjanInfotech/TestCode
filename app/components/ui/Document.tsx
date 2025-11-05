'use client'

import React, { useState, useRef, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { TaskList, TaskItem } from '@tiptap/extension-list'
import Sparkle from './icons/Sparkle'
import Search from './icons/Search'
import CheckSquare from './icons/CheckSquare'
import ServiceBell from './icons/ServiceBell'
import Download from './icons/Download'
import { SlashMenu } from '../editor/SlashMenu'
import { TemplateSelector } from '../editor/TemplateSelector'
import { Template } from '@/app/lib/templates'
import { ResolvedPos } from '@tiptap/pm/model'
import { useDocument } from '@/app/contexts/DocumentContext'
import { debounce } from '@/app/lib/utils'
import '../../styles/editor.scss'

export interface DocumentHandle {
    undo: () => void
    redo: () => void
    canUndo: () => boolean
    canRedo: () => boolean
}

interface DocumentProps {
    autoFocus?: boolean
    onUndoRedoStateChange?: (canUndo: boolean, canRedo: boolean) => void
}

const Document = forwardRef<DocumentHandle, DocumentProps>(({ autoFocus = false, onUndoRedoStateChange }, ref) => {
    const { title, setTitle } = useDocument()
    const [showWelcome, setShowWelcome] = useState(true)
    const [slashMenuOpen, setSlashMenuOpen] = useState(false)
    const [slashSearch, setSlashSearch] = useState('')
    const [slashPosition, setSlashPosition] = useState<{ top: number; left: number } | null>(null)
    const [templateSelectorOpen, setTemplateSelectorOpen] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const descriptionInputRef = useRef<HTMLInputElement>(null)

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [1, 2, 3, 4, 5, 6],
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
                class: 'prose prose-lg focus:outline-none max-w-none px-[72px]',
                'data-placeholder': 'Write, or \'/\' for commands',
            },
        },
        onUpdate: ({ editor }) => {
            // Debounced logging (400ms delay as per requirements)
            const debouncedLog = debounce(() => {
                console.log('HTML:', editor.getHTML())
                console.log('JSON:', editor.getJSON())
            }, 400)

            debouncedLog()

            // Update undo/redo state
            if (onUndoRedoStateChange) {
                onUndoRedoStateChange(editor.can().undo(), editor.can().redo())
            }

            // Check if user is typing to hide welcome screen
            const content = editor.getText()
            if (content.trim().length > 0 && showWelcome) {
                setShowWelcome(false)
            }
        },
        immediatelyRender: false,
    })

    // Handle slash command
    useEffect(() => {
        if (!editor) return

        const handleKeyDown = (event: KeyboardEvent) => {
            const { state } = editor
            const { selection } = state
            const { $from } = selection
            const nodeBefore = $from.nodeBefore
            const textBefore = ($from as unknown as ResolvedPos).nodeBefore?.textContent ?? ''

            if (event.key === '/') {
                const isEmptyBlock = textBefore.trim() === '' || nodeBefore === null
                if (isEmptyBlock) {
                    event.preventDefault()
                    const { top, left } = editor.view.coordsAtPos($from.pos)
                    setSlashMenuOpen(true)
                    setSlashSearch('')
                    setSlashPosition({ top: top + 20, left })
                    return
                }
            }

            if (slashMenuOpen) {
                if (event.key === 'Escape') {
                    setSlashMenuOpen(false)
                } else if (event.key === 'Backspace') {
                    setSlashSearch((prev) => prev.slice(0, -1))
                } else if (event.key.length === 1) {
                    setSlashSearch((prev) => prev + event.key)
                }
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [editor, slashMenuOpen])

    const handleSlashSelect = useCallback(
        (command: string) => {
            if (!editor) return

            const commands: Record<string, () => boolean> = {
                paragraph: () => editor.chain().focus().setParagraph().run(),
                heading1: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
                heading2: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
                heading3: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
                heading4: () => editor.chain().focus().toggleHeading({ level: 4 }).run(),
                heading5: () => editor.chain().focus().toggleHeading({ level: 5 }).run(),
                heading6: () => editor.chain().focus().toggleHeading({ level: 6 }).run(),
                bulletList: () => editor.chain().focus().toggleBulletList().run(),
                orderedList: () => editor.chain().focus().toggleOrderedList().run(),
                taskList: () => editor.chain().focus().toggleTaskList().run(),
                codeBlock: () => editor.chain().focus().toggleCodeBlock().run(),
                blockquote: () => editor.chain().focus().toggleBlockquote().run(),
            }

            commands[command]?.()
            setSlashMenuOpen(false)
            setSlashSearch('')
        },
        [editor]
    )

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value)
    }

    // Expose undo/redo methods and state to parent
    useImperativeHandle(ref, () => ({
        undo: () => {
            if (editor) {
                editor.commands.undo()
            }
        },
        redo: () => {
            if (editor) {
                editor.commands.redo()
            }
        },
        canUndo: () => {
            return editor ? editor.can().undo() : false
        },
        canRedo: () => {
            return editor ? editor.can().redo() : false
        },
    }))

    const handleDescriptionFocus = () => {
        if (editor && !showWelcome) {
            setTimeout(() => {
                editor.commands.focus()
            }, 100)
        }
    }

    const handleDescriptionClick = () => {
        if (showWelcome) {
            setShowWelcome(false)
            setTimeout(() => {
                if (editor) {
                    editor.commands.focus()
                }
            }, 100)
        } else {
            handleDescriptionFocus()
        }
    }

    const handleAskAI = () => {
        alert('Ask AI');
    }

    const handleMakeResearch = () => {
        alert('Make Research');
    }

    const handleCreateTodo = () => {
        if (!editor) return
        setShowWelcome(false)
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
            .run()
        setTimeout(() => editor.commands.focus('end'), 100)
    }

    const handleTemplateSelect = () => {
        setTemplateSelectorOpen(true)
    }

    const handleTemplateChosen = (template: Template) => {
        if (!editor) return
        setShowWelcome(false)
        editor.commands.setContent(template.content)
        setTimeout(() => editor.commands.focus('end'), 100)
    }

    const handleImport = () => {
        fileInputRef.current?.click()
    }

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file || !editor) return

        const allowedTypes = ['text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
        if (!allowedTypes.includes(file.type)) {
            alert('Please upload a .txt or .doc file')
            return
        }

        try {
            const text = await file.text()
            editor.commands.setContent(`<p>${text.replace(/\n/g, '</p><p>')}</p>`)
            setShowWelcome(false)
            setTimeout(() => editor.commands.focus('end'), 100)
        } catch (error) {
            console.error('Error reading file:', error)
            alert('Error reading file')
        }
    }

    // Auto-focus on mount when autoFocus is enabled
    useEffect(() => {
        if (autoFocus && editor && !showWelcome) {
            setTimeout(() => {
                editor.commands.focus()
            }, 100)
        }
    }, [editor, autoFocus, showWelcome])

    // Sync editor focus with description input
    useEffect(() => {
        if (!showWelcome && editor) {
            const handleEditorClick = () => {
                if (descriptionInputRef.current) {
                    descriptionInputRef.current.blur()
                }
            }
            const editorElement = editor.view.dom
            editorElement.addEventListener('click', handleEditorClick)
            return () => editorElement.removeEventListener('click', handleEditorClick)
        }
    }, [showWelcome, editor])

    if (!editor) {
        return <div>Loading editor...</div>
    }

    return (
        <div className='flex flex-col h-full overflow-y-auto'>
            <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.doc,.docx"
                className="hidden"
                onChange={handleFileUpload}
            />
            <div className='w-full px-[23px] mt-[30px]'>
                <input 
                    type="text" 
                    name='title' 
                    className='w-full font-inter focus:outline-none pl-[72px] mb-[30px] text-[#363447] h-[48px] font-bold text-[28px] bg-transparent' 
                    value={title} 
                    onChange={handleTitleChange}
                    placeholder="Untitled Doc"
                />
                {showWelcome ? (
                    <>
                        <div 
                            className='w-full font-inter focus:outline-none pl-[72px] h-[24px] text-[#363447] font-normal text-[16px] cursor-text relative'
                            onClick={handleDescriptionClick}
                            onKeyDown={(e) => {
                                if (e.key === '/' || e.key.length === 1) {
                                    e.preventDefault()
                                    setShowWelcome(false)
                                    setTimeout(() => {
                                        if (editor) {
                                            if (e.key === '/') {
                                                // Trigger slash menu
                                                editor.commands.focus()
                                                const { state } = editor
                                                const { $from } = state.selection
                                                const { top, left } = editor.view.coordsAtPos($from.pos)
                                                setSlashMenuOpen(true)
                                                setSlashSearch('')
                                                setSlashPosition({ top: top + 20, left })
                                            } else {
                                                editor.commands.insertContent(e.key)
                                                editor.commands.focus()
                                            }
                                        }
                                    }, 100)
                                }
                            }}
                            tabIndex={0}
                            role="textbox"
                        >
                            <span className="text-[#C8C8D0]">{"Write, or '/' for commands"}</span>
                        </div>
                        <div className='w-full mt-[30px]'>
                            <div className='px-[64px]'>
                                <div className='px-[8px]'>
                                    <p className='w-[180px] h-[12px] font-inter font-medium text-[16px] leading-[20px] text-[#C8C8D0]'>AI Prompts & Shortcuts</p>
                                    <div className='pt-[12px] gap-[4px]'>
                                        <div className='flex items-center gap-[12px] h-[36px] w-[280px] cursor-pointer hover:bg-gray-50 rounded px-2' onClick={handleAskAI}>
                                            <Sparkle />
                                            <p className='w-full font-inter font-medium text-[14px] leading-[20px] text-[#363447]'>Ask AI</p>
                                        </div>
                                        <div className='flex items-center gap-[12px] h-[36px] w-[280px] cursor-pointer hover:bg-gray-50 rounded px-2' onClick={handleMakeResearch}>
                                            <Search />
                                            <p className='w-full font-inter font-medium text-[14px] leading-[20px] text-[#363447]'>Make Research</p>
                                        </div>
                                        <div className='flex items-center gap-[12px] h-[36px] w-[280px] cursor-pointer hover:bg-gray-50 rounded px-2' onClick={handleCreateTodo}>
                                            <CheckSquare />
                                            <p className='w-full font-inter font-medium text-[14px] leading-[20px] text-[#363447]'>Create To-Do List</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='px-[8px] pt-[24px]'>
                                    <p className='w-[110px] h-[12px] font-inter font-medium text-[16px] leading-[20px] text-[#C8C8D0]'>Other Options</p>
                                    <div className='pt-[12px] gap-[4px]'>
                                        <div className='flex items-center gap-[12px] h-[36px] w-[280px] cursor-pointer hover:bg-gray-50 rounded px-2' onClick={handleTemplateSelect}>
                                            <ServiceBell />
                                            <p className='w-full font-inter font-medium text-[14px] leading-[20px] text-[#363447]'>Templates</p>
                                        </div>
                                        <div className='flex items-center gap-[12px] h-[36px] w-[280px] cursor-pointer hover:bg-gray-50 rounded px-2' onClick={handleImport}>
                                            <Download />
                                            <p className='w-full font-inter font-medium text-[14px] leading-[20px] text-[#363447]'>Import</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className='min-h-[200px]' role="textbox" aria-label="Document editor" tabIndex={-1}>
                        <EditorContent editor={editor} />
                    </div>
                )}
            </div>
            <SlashMenu
                isOpen={slashMenuOpen}
                searchQuery={slashSearch}
                onSelect={handleSlashSelect}
                position={slashPosition}
            />
            <TemplateSelector
                isOpen={templateSelectorOpen}
                onSelect={handleTemplateChosen}
                onClose={() => setTemplateSelectorOpen(false)}
            />
        </div>
    )
})

Document.displayName = 'Document'

export default Document
