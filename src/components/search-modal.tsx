"use client";

import { useState, useCallback, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, X, Clock, FileText, CheckSquare, Zap } from "lucide-react";

import { fetchNotes } from "@/api/notes";
import { getSearchHistory, addSearchHistory } from "@/api/search";
import { useDebounce } from "@/hooks/use-debounce";
import type { Note } from "@/api/notes";

interface SearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNoteSelect?: (noteId: number) => void;
}

export function SearchModal({ open, onOpenChange, onNoteSelect }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);

  // 搜索结果
  const { data: searchResults = [], isLoading: searchLoading } = useQuery({
    queryKey: ["search-notes", debouncedQuery],
    queryFn: () => fetchNotes({
      searchText: debouncedQuery,
      size: 10,
    }),
    enabled: debouncedQuery.length > 1 && open,
    staleTime: 10000,
  });

  // 搜索历史
  const { data: history = [] } = useQuery({
    queryKey: ["search-history"],
    queryFn: getSearchHistory,
    enabled: open && debouncedQuery.length <= 1,
  });

  const handleNoteClick = useCallback(
    async (note: Note) => {
      if (!query.trim()) return;

      // 添加到搜索历史
      try {
        await addSearchHistory(query);
      } catch (error) {
        console.error("Failed to add search history:", error);
      }

      // 关闭弹窗并跳转到笔记详情
      onOpenChange(false);
      onNoteSelect?.(note.id);
    },
    [query, onOpenChange, onNoteSelect]
  );

  const handleHistoryClick = useCallback(
    (historyItem: string) => {
      setQuery(historyItem);
    },
    []
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
      } else if (e.key === "Enter" && searchResults.length > 0) {
        // Enter 键选择第一个结果
        handleNoteClick(searchResults[0]);
      }
    },
    [onOpenChange, searchResults, handleNoteClick]
  );

  // 重置状态当弹窗关闭时
  useEffect(() => {
    if (!open) {
      setQuery("");
    }
  }, [open]);

  const getTypeIcon = (type: number) => {
    switch (type) {
      case 0: return <Zap className="h-4 w-4 text-yellow-500" />;
      case 1: return <FileText className="h-4 w-4 text-blue-500" />;
      case 2: return <CheckSquare className="h-4 w-4 text-green-500" />;
      default: return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTypeLabel = (type: number) => {
    switch (type) {
      case 0: return "闪念";
      case 1: return "笔记";
      case 2: return "待办";
      default: return "未知";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString('zh-CN', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } else {
      return date.toLocaleDateString('zh-CN', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const truncateContent = (content: string, maxLength: number = 60) => {
    if (!content) return "(空)";
    if (content.length <= maxLength) return content;
    return content.slice(0, maxLength) + "...";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 gap-0">
        <DialogTitle className="sr-only">搜索笔记</DialogTitle>
        {/* 搜索框 */}
        <div className="flex items-center border-b px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground mr-3" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="搜索笔记..."
            className="border-0 shadow-none focus-visible:ring-0 text-base"
            autoFocus
          />
          {query && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 ml-2"
              onClick={() => setQuery("")}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>

        {/* 搜索结果区域 */}
        <div className="max-h-96 overflow-y-auto">
          {debouncedQuery.length > 1 ? (
            // 搜索结果
            <div className="p-2">
              {searchLoading ? (
                <div className="flex items-center justify-center py-8 text-muted-foreground">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mr-2"></div>
                  搜索中...
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-1">
                  {searchResults.map((note) => (
                    <div
                      key={note.id}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent cursor-pointer transition-colors"
                      onClick={() => handleNoteClick(note)}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        {getTypeIcon(note.type ?? 1)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="secondary" className="text-xs">
                            {getTypeLabel(note.type ?? 1)}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {formatDate(note.updatedAt || note.createdAt || "")}
                          </span>
                        </div>
                        <p className="text-sm text-foreground line-clamp-1">
                          {truncateContent(note.content || "")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                  <Search className="h-8 w-8 mb-2 opacity-50" />
                  <p>没有找到相关笔记</p>
                </div>
              )}
            </div>
          ) : (
            // 搜索历史
            history.length > 0 && (
              <div className="p-2">
                <div className="px-3 py-2 text-xs font-medium text-muted-foreground">
                  搜索历史
                </div>
                <div className="space-y-1">
                  {history.slice(0, 5).map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent cursor-pointer transition-colors"
                      onClick={() => handleHistoryClick(item)}
                    >
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </div>

        {/* 底部提示 */}
        <div className="border-t px-4 py-2 text-xs text-muted-foreground">
          <span>按 Enter 选择第一个结果 · 按 Esc 关闭</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
