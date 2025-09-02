/**
 * Markdown 和 HTML 转换工具
 * 用于在 Tiptap 编辑器和现有 Markdown 系统之间进行转换
 */

// 简单的 HTML 到 Markdown 转换器
export function htmlToMarkdown(html: string): string {
  if (!html || html.trim() === '<p></p>') return '';
  
  let markdown = html;
  
  // 移除外层的 p 标签（如果整个内容只是一个段落）
  if (/^<p>([\s\S]*)<\/p>$/.test(markdown)) {
    markdown = markdown.replace(/^<p>([\s\S]*)<\/p>$/, '$1');
  }
  
  // 标题转换（在每个标题后追加一个空行，避免与下一个块粘连）
  markdown = markdown.replace(/<h([1-6])>(.*?)<\/h[1-6]>/g, (match, level, content) => {
    return '#'.repeat(parseInt(level)) + ' ' + content + '\n\n';
  });
  
  // 粗体转换
  markdown = markdown.replace(/<strong>(.*?)<\/strong>/g, '**$1**');
  markdown = markdown.replace(/<b>(.*?)<\/b>/g, '**$1**');
  
  // 斜体转换
  markdown = markdown.replace(/<em>(.*?)<\/em>/g, '*$1*');
  markdown = markdown.replace(/<i>(.*?)<\/i>/g, '*$1*');
  
  // 内联代码转换
  markdown = markdown.replace(/<code>(.*?)<\/code>/g, '`$1`');
  
  // 代码块转换
  markdown = markdown.replace(/<pre><code(?:\s+class="language-(\w+)")?>([\s\S]*?)<\/code><\/pre>/g, (match, lang, code) => {
    const language = lang || '';
    return '```' + language + '\n' + code.trim() + '\n```';
  });
  
  // 链接转换
  markdown = markdown.replace(/<a\s+href="([^"]*)"[^>]*>(.*?)<\/a>/g, '[$2]($1)');
  
  // 图片转换
  markdown = markdown.replace(/<img\s+src="([^"]*)"(?:\s+alt="([^"]*)")?[^>]*>/g, (match, src, alt) => {
    return `![${alt || ''}](${src})`;
  });
  
  // 任务列表转换（Tiptap TaskList -> Markdown - [ ] / - [x]）
  markdown = markdown.replace(/<ul[^>]*data-type="taskList"[^>]*>([\s\S]*?)<\/ul>/g, (match, content) => {
    const items = content.replace(/<li[^>]*data-checked="(true|false)"[^>]*>([\s\S]*?)<\/li>/g, (_m, checked, inner) => {
      // 去除 input/label 以及其他标签，保留纯文本
      const text = inner
        .replace(/<input[^>]*>/g, '')
        .replace(/<label[^>]*>/g, '')
        .replace(/<\/label>/g, '')
        .replace(/<[^>]*>/g, '')
        .trim();
      return `- [${checked === 'true' ? 'x' : ' '}] ${text}\n`;
    }).trim();
    return items + '\n\n';
  });

  // 无序列表转换
  markdown = markdown.replace(/<ul>([\s\S]*?)<\/ul>/g, (match, content) => {
    const items = content.replace(/<li>([\s\S]*?)<\/li>/g, '- $1\n').trim();
    return items + '\n\n';
  });
  
  // 有序列表转换
  markdown = markdown.replace(/<ol>(.*?)<\/ol>/gs, (match, content) => {
    let counter = 1;
    return content.replace(/<li>(.*?)<\/li>/g, () => `${counter++}. $1`).trim();
  });
  
  // 引用转换
  markdown = markdown.replace(/<blockquote>(.*?)<\/blockquote>/gs, (match, content) => {
    return content.split('\n').map(line => '> ' + line.trim()).join('\n');
  });
  
  // 水平线转换
  markdown = markdown.replace(/<hr\s*\/?>/g, '---');
  
  // 换行转换
  markdown = markdown.replace(/<br\s*\/?>/g, '\n');
  
  // 段落转换
  markdown = markdown.replace(/<p>(.*?)<\/p>/gs, '$1\n\n');
  
  // 清理多余的空行
  markdown = markdown.replace(/\n{3,}/g, '\n\n');
  
  // 移除其他HTML标签
  markdown = markdown.replace(/<[^>]*>/g, '');
  
  // 解码HTML实体
  markdown = markdown
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
  
  return markdown.trim();
}

// 简单的 Markdown 到 HTML 转换器
export function markdownToHtml(markdown: string): string {
  if (!markdown || markdown.trim() === '') return '<p></p>';
  
  let html = markdown;
  
  // 代码块转换（必须在其他转换之前）
  html = html.replace(/```(\w+)?\n([\s\S]*?)\n```/g, (match, lang, code) => {
    const language = lang ? ` class="language-${lang}"` : '';
    return `<pre><code${language}>${code.trim()}</code></pre>`;
  });
  
  // 内联代码转换
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  
  // 标题转换
  html = html.replace(/^(#{1,6})\s+(.+)$/gm, (match, hashes, content) => {
    const level = hashes.length;
    return `<h${level}>${content.trim()}</h${level}>`;
  });
  
  // 粗体转换
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // 斜体转换
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  
  // 链接转换
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  
  // 图片转换
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">');
  
  // 无序列表转换
  html = html.replace(/^[\s]*[-*+]\s+(.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
  
  // 有序列表转换
  html = html.replace(/^[\s]*\d+\.\s+(.+)$/gm, '<li>$1</li>');
  // 注意：这里需要更复杂的逻辑来正确处理有序列表，暂时简化处理
  
  // 引用转换
  html = html.replace(/^>\s+(.+)$/gm, '<blockquote>$1</blockquote>');
  
  // 水平线转换
  html = html.replace(/^---$/gm, '<hr>');
  
  // 注意：不要将所有换行强制替换为 <br>，否则会导致标题/列表等块级结构粘连
  
  // 将 Markdown 任务列表行转换为 TaskList 的 li（支持带/不带 - 前缀）
  html = html.replace(/^[\s]*[-*]?\s*\[( |x|X)\]\s+(.+)$/gm, (_m, chk, text) => {
    const checked = (chk === 'x' || chk === 'X') ? 'true' : 'false'
    return `<li data-checked="${checked}">${text.trim()}</li>`
  })

  // 将连续的任务 li 包裹为一个 TaskList 容器
  html = html.replace(/(?:\s*<li data-checked="(?:true|false)">[\s\S]*?<\/li>)+/g, (m) => {
    return `<ul data-type="taskList">${m}</ul>`
  })

  // 段落转换（简化处理）
  if (!html.includes('<h') && !html.includes('<ul') && !html.includes('<ol') &&
      !html.includes('<blockquote>') && !html.includes('<pre>')) {
    html = `<p>${html}</p>`;
  }

  return html;
}

// 检测内容是否为 Markdown 格式
export function isMarkdown(content: string): boolean {
  if (!content) return false;
  
  // 检查常见的 Markdown 语法
  const markdownPatterns = [
    /^#{1,6}\s+/m,           // 标题
    /\*\*.*?\*\*/,           // 粗体
    /\*.*?\*/,               // 斜体
    /`.*?`/,                 // 内联代码
    /```[\s\S]*?```/,        // 代码块
    /\[.*?\]\(.*?\)/,        // 链接
    /!\[.*?\]\(.*?\)/,       // 图片
    /^[\s]*[-*+]\s+/m,       // 无序列表
    /^[\s]*\d+\.\s+/m,       // 有序列表
    /^>\s+/m,                // 引用
    /^---$/m,                // 水平线
  ];
  
  return markdownPatterns.some(pattern => pattern.test(content));
}

// 检测内容是否为 HTML 格式
export function isHtml(content: string): boolean {
  if (!content) return false;
  
  // 检查是否包含 HTML 标签
  return /<[^>]+>/.test(content);
}

// 智能转换：根据输入格式自动选择转换方向
export function smartConvert(content: string, targetFormat: 'html' | 'markdown'): string {
  if (!content) return targetFormat === 'html' ? '<p></p>' : '';
  
  if (targetFormat === 'html') {
    return isHtml(content) ? content : markdownToHtml(content);
  } else {
    return isMarkdown(content) ? content : htmlToMarkdown(content);
  }
}

// 清理和标准化内容
export function normalizeContent(content: string): string {
  if (!content) return '';
  
  // 移除多余的空白字符
  content = content.trim();
  
  // 标准化换行符
  content = content.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  
  // 移除多余的空行
  content = content.replace(/\n{3,}/g, '\n\n');
  
  return content;
}
