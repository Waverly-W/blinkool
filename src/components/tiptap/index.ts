// 导出 Tiptap 编辑器组件
export { TiptapEditor } from './tiptap-editor';

// 导出 Markdown 转换工具
export {
  htmlToMarkdown,
  markdownToHtml,
  isMarkdown,
  isHtml,
  smartConvert,
  normalizeContent,
} from './markdown-utils';

// 重新导出类型（需要从组件文件中提取）
export interface TiptapEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  onSave?: (value: string) => void;
  placeholder?: string;
  className?: string;
  autoSave?: boolean;
  autoSaveDelay?: number;
  readOnly?: boolean;
  showToolbar?: boolean;
  outputFormat?: 'html' | 'markdown';
}
