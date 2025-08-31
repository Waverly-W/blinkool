"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import CodeBlock from '@tiptap/extension-code-block';
import CharacterCount from '@tiptap/extension-character-count';
import { Button } from '@/components/ui/button';
import { Save, Eye, Edit3, Bold, Italic, Code, Link as LinkIcon, Image as ImageIcon, List, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { htmlToMarkdown, markdownToHtml, isMarkdown, normalizeContent } from './markdown-utils';

interface TiptapEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  onSave?: (value: string) => void;
  placeholder?: string;
  className?: string;
  autoSave?: boolean;
  autoSaveDelay?: number;
  readOnly?: boolean;
  showToolbar?: boolean;
  outputFormat?: 'html' | 'markdown'; // 输出格式
}

// 工具栏按钮配置
interface ToolbarButton {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  action: () => void;
  isActive?: () => boolean;
  shortcut?: string;
}

// 自动保存 Hook
function useAutoSave(
  content: string,
  onSave?: (value: string) => void,
  enabled: boolean = true,
  delay: number = 2000
) {
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (!enabled || !onSave || !content.trim()) return;

    // 清除之前的定时器
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // 设置新的定时器
    timeoutRef.current = setTimeout(async () => {
      try {
        setIsSaving(true);
        await onSave(content);
        setLastSaved(new Date());
        toast.success('自动保存成功');
      } catch (error) {
        console.error('Auto save failed:', error);
        toast.error('自动保存失败');
      } finally {
        setIsSaving(false);
      }
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [content, onSave, enabled, delay]);

  return { isSaving, lastSaved };
}

export function TiptapEditor({
  value = "",
  onChange,
  onSave,
  placeholder = "开始编写...",
  className,
  autoSave = true,
  autoSaveDelay = 2000,
  readOnly = false,
  showToolbar = true,
  outputFormat = 'html',
}: TiptapEditorProps) {
  const [isPreview, setIsPreview] = useState(false);
  const [content, setContent] = useState(value);

  // 初始化Tiptap编辑器
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false, // 禁用默认的代码块，使用自定义的
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 hover:text-blue-800 underline',
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'max-w-full h-auto rounded-lg',
        },
      }),
      CodeBlock.configure({
        HTMLAttributes: {
          class: 'bg-gray-100 dark:bg-gray-800 p-4 rounded-lg font-mono text-sm',
        },
      }),
      CharacterCount,
    ],
    content: isMarkdown(value) ? markdownToHtml(value) : value,
    editable: !readOnly && !isPreview,
    immediatelyRender: false, // 防止SSR问题
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      const output = outputFormat === 'markdown' ? htmlToMarkdown(html) : html;
      setContent(output);
      onChange?.(output);
    },
  });

  // 自动保存
  const { isSaving, lastSaved } = useAutoSave(content, onSave, autoSave, autoSaveDelay);

  // 同步外部 value 变化
  useEffect(() => {
    if (editor) {
      const htmlContent = isMarkdown(value) ? markdownToHtml(value) : value;
      if (htmlContent !== editor.getHTML()) {
        editor.commands.setContent(htmlContent);
        setContent(outputFormat === 'markdown' ? htmlToMarkdown(htmlContent) : htmlContent);
      }
    }
  }, [value, editor, outputFormat]);

  // 更新编辑器可编辑状态
  useEffect(() => {
    if (editor) {
      editor.setEditable(!readOnly && !isPreview);
    }
  }, [editor, readOnly, isPreview]);

  // 手动保存
  const handleSave = useCallback(async () => {
    if (!onSave) return;
    
    try {
      await onSave(content);
      toast.success('保存成功');
    } catch (error) {
      console.error('Save failed:', error);
      toast.error('保存失败');
    }
  }, [content, onSave]);

  // 工具栏按钮配置
  const toolbarButtons: ToolbarButton[] = [
    {
      icon: Bold,
      title: '粗体 (Ctrl+B)',
      action: () => editor?.chain().focus().toggleBold().run(),
      isActive: () => editor?.isActive('bold') ?? false,
      shortcut: 'Ctrl+B',
    },
    {
      icon: Italic,
      title: '斜体 (Ctrl+I)',
      action: () => editor?.chain().focus().toggleItalic().run(),
      isActive: () => editor?.isActive('italic') ?? false,
      shortcut: 'Ctrl+I',
    },
    {
      icon: Code,
      title: '代码 (Ctrl+`)',
      action: () => editor?.chain().focus().toggleCode().run(),
      isActive: () => editor?.isActive('code') ?? false,
      shortcut: 'Ctrl+`',
    },
    {
      icon: LinkIcon,
      title: '链接 (Ctrl+K)',
      action: () => {
        const url = window.prompt('请输入链接地址:');
        if (url) {
          editor?.chain().focus().setLink({ href: url }).run();
        }
      },
      isActive: () => editor?.isActive('link') ?? false,
      shortcut: 'Ctrl+K',
    },
    {
      icon: ImageIcon,
      title: '图片',
      action: () => {
        const url = window.prompt('请输入图片地址:');
        if (url) {
          editor?.chain().focus().setImage({ src: url }).run();
        }
      },
    },
    {
      icon: List,
      title: '列表',
      action: () => editor?.chain().focus().toggleBulletList().run(),
      isActive: () => editor?.isActive('bulletList') ?? false,
    },
    {
      icon: Quote,
      title: '引用',
      action: () => editor?.chain().focus().toggleBlockquote().run(),
      isActive: () => editor?.isActive('blockquote') ?? false,
    },
  ];

  // 只读模式
  if (readOnly) {
    return (
      <div className={cn("border border-border rounded-lg prose prose-neutral max-w-none dark:prose-invert p-4", className)}>
        <EditorContent editor={editor} />
      </div>
    );
  }

  if (!editor) {
    return (
      <div className={cn("border border-border rounded-lg p-4", className)}>
        <div className="animate-pulse">
          <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-muted rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      {/* 工具栏 */}
      {showToolbar && (
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-1">
            {/* 编辑/预览切换 */}
            <Button
              variant={isPreview ? "outline" : "default"}
              size="sm"
              onClick={() => setIsPreview(false)}
            >
              <Edit3 className="h-4 w-4 mr-1" />
              编辑
            </Button>
            <Button
              variant={isPreview ? "default" : "outline"}
              size="sm"
              onClick={() => setIsPreview(true)}
            >
              <Eye className="h-4 w-4 mr-1" />
              预览
            </Button>

            <div className="w-px h-6 bg-border mx-2" />

            {/* Tiptap 工具 */}
            {toolbarButtons.map((button, index) => (
              <Button
                key={index}
                variant={button.isActive?.() ? "default" : "ghost"}
                size="sm"
                onClick={button.action}
                title={button.title}
                className="h-8 w-8 p-0"
              >
                <button.icon className="h-4 w-4" />
              </Button>
            ))}
          </div>

          {/* 保存按钮和状态 */}
          <div className="flex items-center gap-2">
            {autoSave && (
              <div className="text-xs text-muted-foreground">
                {isSaving ? (
                  <span className="flex items-center gap-1">
                    <div className="w-3 h-3 border border-primary border-t-transparent rounded-full animate-spin" />
                    保存中...
                  </span>
                ) : lastSaved ? (
                  `上次保存: ${lastSaved.toLocaleTimeString()}`
                ) : (
                  '自动保存已开启'
                )}
              </div>
            )}
            
            {onSave && (
              <Button
                onClick={handleSave}
                size="sm"
                disabled={!content.trim() || isSaving}
              >
                <Save className="h-4 w-4 mr-1" />
                保存
              </Button>
            )}
          </div>
        </div>
      )}

      {/* 编辑器主体 */}
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="p-4 min-h-[400px]">
          <EditorContent 
            editor={editor} 
            className={cn(
              "prose prose-neutral max-w-none dark:prose-invert",
              "focus-within:outline-none",
              "[&_.ProseMirror]:outline-none [&_.ProseMirror]:min-h-[350px]",
              "[&_.ProseMirror]:p-0"
            )}
          />
        </div>
      </div>

      {/* 状态栏 */}
      {!isPreview && (
        <div className="flex justify-between text-xs text-muted-foreground">
          <div>
            {editor?.storage?.characterCount?.characters?.() || 0} 字符 · {editor?.storage?.characterCount?.words?.() || 0} 词
          </div>
          <div>
            支持富文本编辑
          </div>
        </div>
      )}
    </div>
  );
}
