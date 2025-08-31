import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TiptapEditor } from './tiptap-editor';
import '@testing-library/jest-dom';

// Mock toast
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

describe('TiptapEditor', () => {
  it('renders with default props', () => {
    render(<TiptapEditor />);
    
    // 检查编辑器是否渲染
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('displays toolbar when showToolbar is true', () => {
    render(<TiptapEditor showToolbar={true} />);
    
    // 检查工具栏按钮
    expect(screen.getByTitle(/粗体/)).toBeInTheDocument();
    expect(screen.getByTitle(/斜体/)).toBeInTheDocument();
    expect(screen.getByTitle(/代码/)).toBeInTheDocument();
  });

  it('hides toolbar when showToolbar is false', () => {
    render(<TiptapEditor showToolbar={false} />);
    
    // 工具栏不应该存在
    expect(screen.queryByTitle(/粗体/)).not.toBeInTheDocument();
  });

  it('calls onChange when content changes', async () => {
    const mockOnChange = jest.fn();
    render(<TiptapEditor onChange={mockOnChange} />);
    
    const editor = screen.getByRole('textbox');
    fireEvent.input(editor, { target: { innerHTML: '<p>Test content</p>' } });
    
    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalled();
    });
  });

  it('renders in read-only mode', () => {
    render(<TiptapEditor readOnly={true} value="<p>Read only content</p>" />);
    
    // 在只读模式下，编辑器应该不可编辑
    const editor = screen.getByRole('textbox');
    expect(editor).toHaveAttribute('contenteditable', 'false');
  });

  it('handles markdown input correctly', () => {
    const markdownContent = '# Hello World\n\nThis is **bold** text.';
    render(<TiptapEditor value={markdownContent} outputFormat="markdown" />);
    
    // 编辑器应该能够处理markdown输入
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('shows save button when onSave is provided', () => {
    const mockOnSave = jest.fn();
    render(<TiptapEditor onSave={mockOnSave} />);
    
    expect(screen.getByText('保存')).toBeInTheDocument();
  });

  it('calls onSave when save button is clicked', async () => {
    const mockOnSave = jest.fn();
    render(<TiptapEditor onSave={mockOnSave} value="<p>Test content</p>" />);
    
    const saveButton = screen.getByText('保存');
    fireEvent.click(saveButton);
    
    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledWith('<p>Test content</p>');
    });
  });

  it('switches between edit and preview modes', () => {
    render(<TiptapEditor value="<p>Test content</p>" />);
    
    // 默认应该在编辑模式
    expect(screen.getByText('编辑')).toHaveClass('bg-primary');
    
    // 切换到预览模式
    const previewButton = screen.getByText('预览');
    fireEvent.click(previewButton);
    
    expect(screen.getByText('预览')).toHaveClass('bg-primary');
  });

  it('displays character count', () => {
    render(<TiptapEditor value="<p>Hello world</p>" />);
    
    // 应该显示字符统计
    expect(screen.getByText(/字符/)).toBeInTheDocument();
  });

  it('handles empty content gracefully', () => {
    render(<TiptapEditor value="" />);
    
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });
});
