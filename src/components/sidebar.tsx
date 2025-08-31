"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  FileText,
  Tag,
  Star,
  Clock,
  Settings
} from "lucide-react";
import { LinearThemeSwitcher } from "@/components/linear-theme-switcher";
import { SettingsPanel } from "@/components/settings-panel";
import { NoteTypeFilter, type NoteTypeFilter as NoteTypeFilterType } from "@/components/note-type-filter";

interface SidebarProps {
  className?: string;
  activeNoteType?: NoteTypeFilterType;
  onNoteTypeChange?: (type: NoteTypeFilterType) => void;
  viewMode?: "normal" | "archived" | "trash";
}

export function Sidebar({ className, activeNoteType = -1, onNoteTypeChange, viewMode = "normal" }: SidebarProps) {
  const pathname = usePathname();

  const mainNavigation = [
    {
      title: "管理",
      items: [
        { name: "标签", href: "/notes/tags", icon: Tag },
      ]
    }
  ];

  return (
    <div className={cn("w-64 h-full flex flex-col", className)}>
      <div className="flex-1 space-y-4 py-4 overflow-hidden">
        <div className="px-3 py-2">
          {/* 笔记类型过滤器 */}
          {onNoteTypeChange && (
            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-tight text-muted-foreground uppercase px-2">
                类型筛选
              </h3>
              <div className="flex justify-center">
                <NoteTypeFilter
                  activeType={activeNoteType}
                  onTypeChange={onNoteTypeChange}
                  currentPath={pathname}
                  viewMode={viewMode}
                  onArchiveFilter={() => onNoteTypeChange?.("archived")}
                  onTrashFilter={() => onNoteTypeChange?.("trash")}
                />
              </div>
            </div>
          )}
        </div>

        <ScrollArea className="flex-1 px-1">
          <div className="space-y-4">
            {mainNavigation.map((section) => (
              <div key={section.title}>
                <div className="px-3 py-2">
                  <h2 className="mb-2 px-4 text-xs font-semibold tracking-tight text-muted-foreground uppercase">
                    {section.title}
                  </h2>
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = pathname === item.href ||
                        (item.href.includes('?') && pathname === item.href.split('?')[0]);

                      return (
                        <Button
                          key={item.name}
                          variant={isActive ? "secondary" : "ghost"}
                          className="w-full justify-start"
                          asChild
                        >
                          <Link href={item.href}>
                            <Icon className="mr-2 h-4 w-4" />
                            {item.name}
                          </Link>
                        </Button>
                      );
                    })}
                  </div>
                </div>
                <Separator className="my-2" />
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* 底部控制区域 */}
      <div className="flex-shrink-0 px-3 py-3 border-t border-border/30 bg-background">
        <div className="flex items-center justify-between">
          <SettingsPanel
            trigger={
              <Button variant="ghost" size="sm" className="justify-start gap-2 rounded-sm hover:bg-muted transition-colors duration-200">
                <Settings className="h-4 w-4" />
                <span>设置</span>
              </Button>
            }
          />
          <LinearThemeSwitcher />
        </div>
      </div>
    </div>
  );
}
