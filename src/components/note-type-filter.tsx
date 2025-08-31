"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  FileText,
  Zap,
  Clock,
  Grid3X3,
  Archive,
  Trash2
} from "lucide-react";

export type NoteTypeFilter = -1 | 0 | 1 | 2 | "archived" | "trash";

interface NoteTypeFilterProps {
  activeType: NoteTypeFilter;
  onTypeChange: (type: NoteTypeFilter) => void;
  className?: string;
  currentPath?: string; // 用于判断当前页面路径
  viewMode?: "normal" | "archived" | "trash"; // 当前视图模式
  onArchiveFilter?: () => void; // 归档过滤回调
  onTrashFilter?: () => void; // 回收站过滤回调
}

const typeConfig = [
  {
    type: -1 as const,
    label: "所有",
    icon: Grid3X3,
    description: "显示所有类型的笔记"
  },
  {
    type: 0 as const,
    label: "闪念",
    icon: Zap,
    description: "快速记录的想法和灵感"
  },
  {
    type: 1 as const,
    label: "笔记",
    icon: FileText,
    description: "详细的笔记和文档"
  },
  {
    type: 2 as const,
    label: "待办",
    icon: Clock,
    description: "需要完成的任务和事项"
  },
  {
    type: "archived" as const,
    label: "归档",
    icon: Archive,
    description: "已归档的笔记"
  },
  {
    type: "trash" as const,
    label: "回收站",
    icon: Trash2,
    description: "已删除的笔记"
  }
];

export function NoteTypeFilter({
  activeType,
  onTypeChange,
  className,
  currentPath,
  viewMode = "normal",
  onArchiveFilter,
  onTrashFilter
}: NoteTypeFilterProps) {
  const handleClick = (config: typeof typeConfig[0]) => {
    // 处理归档过滤
    if (config.type === "archived") {
      onArchiveFilter?.();
      return;
    }

    // 处理回收站过滤
    if (config.type === "trash") {
      onTrashFilter?.();
      return;
    }

    // 处理普通类型过滤
    onTypeChange(config.type);
  };

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {typeConfig.map((config) => {
        const Icon = config.icon;
        let isActive = false;

        // 判断激活状态
        if (config.type === "archived") {
          isActive = viewMode === "archived";
        } else if (config.type === "trash") {
          isActive = viewMode === "trash";
        } else {
          isActive = activeType === config.type && viewMode === "normal";
        }

        return (
          <Button
            key={config.type}
            variant={isActive ? "default" : "ghost"}
            size="sm"
            className={cn(
              "h-8 w-8 p-0 rounded-sm transition-all duration-200",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "hover:bg-muted text-muted-foreground hover:text-foreground"
            )}
            onClick={() => handleClick(config)}
            title={`${config.label} - ${config.description}`}
          >
            <Icon className="h-4 w-4" />
          </Button>
        );
      })}
    </div>
  );
}
