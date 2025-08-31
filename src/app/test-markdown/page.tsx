"use client";

import { useState } from 'react';
import { TiptapEditor } from '@/components/tiptap';
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import '@/components/tiptap-templates/simple/simple-editor.scss';
import { Button } from '@/components/ui/button';
import { FeatureFlagPanel } from '@/components/feature-flag-panel';

const sampleMarkdown = `# Markdown 测试页面

这是一个测试新的 **MDX 渲染系统** 的页面。

## 功能特性

### 基础语法支持

- **粗体文本**
- *斜体文本*
- \`内联代码\`
- [链接示例](https://example.com)

### 代码块

\`\`\`javascript
function hello() {
  console.log("Hello, MDX!");
  return "success";
}
\`\`\`

\`\`\`python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
\`\`\`

### 列表

1. 有序列表项 1
2. 有序列表项 2
3. 有序列表项 3

- 无序列表项 A
- 无序列表项 B
- 无序列表项 C

### 引用

> 这是一个引用块。
> 
> 可以包含多行内容。

### 表格

| 功能 | 状态 | 说明 |
|------|------|------|
| 基础渲染 | ✅ | 支持基础 Markdown 语法 |
| 代码高亮 | ✅ | 使用 rehype-highlight |
| 数学公式 | ✅ | 使用 KaTeX 渲染 |
| 自定义组件 | ✅ | 支持 MDX 组件 |

### 数学公式

行内公式：$E = mc^2$

块级公式：

$$
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}
$$

### 任务列表

- [x] 完成基础渲染器
- [x] 添加代码高亮
- [x] 支持数学公式
- [ ] 添加图片上传
- [ ] 支持表格编辑

---

这就是新的 MDX 渲染系统的演示！`;

export default function TestMarkdownPage() {
  const [content, setContent] = useState(sampleMarkdown);
  const [isReadOnly, setIsReadOnly] = useState(false);

  const handleSave = async (value: string) => {
    console.log('保存内容:', value);
    // 这里可以添加实际的保存逻辑
    return new Promise(resolve => setTimeout(resolve, 1000));
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-4">Markdown 编辑器测试</h1>
        <div className="flex gap-2">
          <Button
            variant={isReadOnly ? "outline" : "default"}
            onClick={() => setIsReadOnly(false)}
          >
            编辑模式
          </Button>
          <Button
            variant={isReadOnly ? "default" : "outline"}
            onClick={() => setIsReadOnly(true)}
          >
            只读模式
          </Button>
        </div>
      </div>

      <div className="border border-border rounded-lg p-4">
        <TiptapEditor
          value={content}
          onChange={setContent}
          onSave={handleSave}
          readOnly={isReadOnly}
          placeholder="开始编写你的 Markdown 内容..."
          autoSave={true}
          autoSaveDelay={3000}
          outputFormat="markdown"
        />
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Simple Editor（官方模板）环境验证</h2>
        <div className="text-sm text-muted-foreground mb-3">下面是 Tiptap 官方提供的 simple-editor 预设模板，作为独立区域仅用于环境验证，不影响现有编辑器：</div>
        <div className="border rounded-lg p-4">
          <SimpleEditor />
        </div>
      </div>

      <div className="mt-6 text-sm text-muted-foreground">
        <h3 className="font-semibold mb-2">测试说明：</h3>
        <ul className="space-y-1">
          <li>• 切换编辑/只读模式测试不同场景</li>
          <li>• 在编辑模式下测试工具栏功能</li>
          <li>• 测试快捷键：Ctrl+S (保存), Ctrl+B (粗体), Ctrl+I (斜体)</li>
          <li>• 测试自动保存功能（3秒延迟）</li>
          <li>• 测试预览模式的渲染效果</li>
          <li>• 在 Simple Editor 中验证粗体、斜体、列表、标题等基础功能</li>
        </ul>
      </div>

      {/* 特性标志控制面板 */}
      <FeatureFlagPanel />
    </div>
  );
}
