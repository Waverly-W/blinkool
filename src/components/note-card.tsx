"use client";

import { useState } from "react";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Star,
  Archive,
  Trash2,
  Edit,
  Eye,
  Clock,
  FileText,
  Zap
} from "lucide-react";
import { Note } from "@/types/note";



// 生成标签颜色的哈希函数
const generateTagColor = (tagName: string): string => {
  // 简单的字符串哈希函数
  let hash = 0;
  for (let i = 0; i < tagName.length; i++) {
    const char = tagName.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // 转换为32位整数
  }

  // 将哈希值转换为色相值 (0-360)
  const hue = Math.abs(hash) % 360;

  // 固定饱和度和亮度，确保颜色协调且有足够对比度
  const saturation = 65; // 适中的饱和度
  const lightness = 45;  // 适中的亮度，确保在浅色背景下可读

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};



interface NoteCardProps {
  note: Note;
  onEdit?: (note: Note) => void;
  onArchive?: (note: Note) => void;
  onTrash?: (note: Note) => void;
  onToggleFavorite?: (note: Note) => void;
  onTypeChange?: (note: Note, newType: number) => void;
}

// 笔记类型配置 - Linear 风格
const noteTypeConfig = {
  0: {
    label: "闪念",
    icon: Zap,
    color: "bg-warning/10 text-warning border-warning/20",
    accentColor: "bg-warning"
  },
  1: {
    label: "笔记",
    icon: FileText,
    color: "bg-primary/10 text-primary border-primary/20",
    accentColor: "bg-primary"
  },
  2: {
    label: "待办",
    icon: Clock,
    color: "bg-success/10 text-success border-success/20",
    accentColor: "bg-success"
  }
};

export function NoteCard({ note, onEdit, onArchive, onTrash, onToggleFavorite, onTypeChange }: NoteCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const typeConfig = noteTypeConfig[note.type as keyof typeof noteTypeConfig];
  const TypeIcon = typeConfig?.icon || FileText;

  // 处理类型切换
  const handleTypeChange = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!onTypeChange) return;

    // 依次切换：闪念(0) -> 笔记(1) -> 待办(2) -> 闪念(0)
    const typeOrder = [0, 1, 2];
    const currentIndex = typeOrder.indexOf(note.type);
    const nextIndex = (currentIndex + 1) % typeOrder.length;
    const nextType = typeOrder[nextIndex];

    onTypeChange(note, nextType);
  };
  
  // 处理内容预览
  const getContentPreview = (content: string, maxLength: number = 200) => {
    // 检查内容是否存在
    if (!content || typeof content !== 'string') {
      return '';
    }

    // 移除 markdown 标记
    const plainText = content
      .replace(/#{1,6}\s+/g, '') // 移除标题标记
      .replace(/\*\*(.*?)\*\*/g, '$1') // 移除粗体标记
      .replace(/\*(.*?)\*/g, '$1') // 移除斜体标记
      .replace(/`(.*?)`/g, '$1') // 移除代码标记
      .replace(/\[(.*?)\]\(.*?\)/g, '$1') // 移除链接标记
      .replace(/\n+/g, ' ') // 替换换行为空格
      .trim();
    
    if (plainText.length <= maxLength) {
      return plainText;
    }
    
    return plainText.substring(0, maxLength) + '...';
  };

  // 格式化时间
  const formatTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '时间未知';
    }
  };

  // 获取标签数据
  const tags = note.tags || [];

  // 构建标签层级路径
  const buildTagHierarchy = (tags: any[]) => {
    // 创建标签映射表
    const tagMap = new Map();
    tags.forEach(tagItem => {
      tagMap.set(tagItem.tag.id, tagItem.tag);
    });

    // 构建每个标签的完整路径
    const buildPath = (tag: any): string => {
      if (tag.parent === 0) {
        return tag.name;
      }
      const parentTag = tagMap.get(tag.parent);
      if (parentTag) {
        return buildPath(parentTag) + '/' + tag.name;
      }
      return tag.name;
    };

    // 只返回叶子节点（没有子节点的标签）
    const leafTags = tags.filter(tagItem => {
      const tagId = tagItem.tag.id;
      return !tags.some(t => t.tag.parent === tagId);
    });

    return leafTags.map(tagItem => ({
      ...tagItem,
      fullPath: buildPath(tagItem.tag),
      rootTag: tagMap.get(getRootTagId(tagItem.tag, tagMap))
    }));
  };

  // 获取根标签ID
  const getRootTagId = (tag: any, tagMap: Map<any, any>): number => {
    if (tag.parent === 0) {
      return tag.id;
    }
    const parentTag = tagMap.get(tag.parent);
    if (parentTag) {
      return getRootTagId(parentTag, tagMap);
    }
    return tag.id;
  };

  const hierarchicalTags = buildTagHierarchy(tags);
  const contentPreview = getContentPreview(note.content);

  return (
    <Card
      className="group relative overflow-hidden transition-all duration-200 ease-out hover:shadow-md border border-border bg-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Linear 风格左侧彩色条 */}
      <div className={`absolute left-0 top-0 w-1 h-full ${typeConfig?.accentColor}`} />

      <CardContent className="p-4 space-y-3 pl-5">
        {/* 头部信息 */}
        <div className="flex items-center justify-between">
          {/* 左上角时间信息 */}
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
            <Clock className="w-3 h-3" />
            {formatTime(note.updatedAt)}
          </div>

          {/* 右上角操作按钮 */}
          <div className={`flex items-center gap-1 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <Link href={`/notes/${note.id}`}>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 rounded-sm hover:bg-muted"
                title="查看详情"
              >
                <Eye className="h-3 w-3 text-muted-foreground" />
              </Button>
            </Link>
            {onEdit && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 rounded-sm hover:bg-muted"
                onClick={() => onEdit(note)}
                title="编辑"
              >
                <Edit className="h-3 w-3 text-muted-foreground" />
              </Button>
            )}
            {onToggleFavorite && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 rounded-sm hover:bg-muted"
                onClick={() => onToggleFavorite(note)}
                title={note.isFavorite ? '取消收藏' : '添加收藏'}
              >
                <Star className={`h-3 w-3 ${note.isFavorite ? 'text-warning fill-current' : 'text-muted-foreground'}`} />
              </Button>
            )}
            {onArchive && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 rounded-sm hover:bg-muted"
                onClick={() => onArchive(note)}
                title="归档"
              >
                <Archive className="h-3 w-3 text-muted-foreground" />
              </Button>
            )}
            {onTrash && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 rounded-sm hover:bg-muted hover:text-destructive"
                onClick={() => onTrash(note)}
                title="删除"
              >
                <Trash2 className="h-3 w-3 text-muted-foreground hover:text-destructive" />
              </Button>
            )}
          </div>
        </div>

        {/* 内容预览 */}
        <Link href={`/notes/${note.id}`} className="block group-hover:text-foreground/90 transition-colors duration-200">
          <p className="text-sm text-foreground/80 leading-relaxed line-clamp-6 font-normal">
            {contentPreview}
          </p>
        </Link>

        {/* 底部信息 */}
        <div className="flex items-center flex-wrap gap-2 pt-3 border-t border-border/30">
          <Badge
            variant="secondary"
            className={`${typeConfig?.color} text-xs font-medium rounded-sm px-2 py-0.5 border cursor-pointer hover:opacity-80 transition-opacity duration-200`}
            onClick={handleTypeChange}
            title="点击切换笔记类型"
          >
            <TypeIcon className="w-3 h-3 mr-1" />
            {typeConfig?.label}
          </Badge>

          {/* 标签 */}
          {hierarchicalTags.length > 0 && (
            <>
              {hierarchicalTags.map((tagItem, index) => {
                const tag = tagItem.tag;
                const rootTag = tagItem.rootTag;
                const fullPath = tagItem.fullPath;
                const tagColor = generateTagColor(rootTag.name); // 使用根标签名称生成颜色

                return (
                  <Badge
                    key={tag.id || index}
                    variant="secondary"
                    className="text-xs font-medium rounded-sm px-2 py-0.5 border cursor-pointer hover:opacity-80 transition-opacity duration-200"
                    style={{
                      backgroundColor: tagColor + '20', // 使用20%透明度，类似笔记类型
                      color: tagColor,
                      borderColor: tagColor + '40', // 边框使用40%透明度
                    }}
                    title={`标签: ${fullPath}`}
                  >
                    {rootTag.icon && <span className="mr-1">{rootTag.icon}</span>}
                    {fullPath}
                  </Badge>
                );
              })}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
