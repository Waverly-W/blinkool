"use client";

import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchNotes, upsertNote, trashNote } from "@/api/notes";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { normalizeError } from "@/lib/http/error";
import { SmartMasonryGrid } from "@/components/masonry-grid";
import { NoteCard } from "@/components/note-card";
import { Note } from "@/types/note";
import { type NoteTypeFilter } from "@/components/note-type-filter";

interface NotesListProps {
  activeType: NoteTypeFilter;
  isArchived?: boolean;
  isRecycle?: boolean;
  title?: string;
  onEdit?: (note: Note) => void;
}

export function NotesList({ activeType, isArchived = false, isRecycle = false, title, onEdit }: NotesListProps) {
  const qc = useQueryClient();
  
  // 构建查询参数
  const getQueryParams = () => {
    const baseParams = {
      page: 1,
      size: 20,
      isArchived,
      isRecycle
    };

    // 如果是归档或回收站模式，不应用类型过滤
    if (isArchived || isRecycle) {
      return { ...baseParams, type: -1 as const };
    }

    // 普通模式应用类型过滤
    return { ...baseParams, type: activeType };
  };

  const { data, isLoading, isError, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["notes", "list", activeType, isArchived, isRecycle],
    queryFn: async ({ pageParam = 1 }) => fetchNotes({ 
      ...getQueryParams(),
      page: pageParam
    }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => (lastPage.length === 20 ? allPages.length + 1 : undefined),
  });

  const updateMutation = useMutation({
    mutationFn: (p: { id: number; content?: string; type?: 0 | 1 | 2 }) => upsertNote({ id: p.id, content: p.content, type: p.type }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notes", "list"] });
      toast.success("更新成功");
    },
    onError: (e) => {
      toast.error(`更新失败：${normalizeError(e).message}`);
    },
  });

  const trashMutation = useMutation({
    mutationFn: trashNote,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notes", "list"] });
      toast.success("删除成功");
    },
    onError: (e) => {
      toast.error(`删除失败：${normalizeError(e).message}`);
    },
  });

  // 无限滚动
  const observerRef = useRef<IntersectionObserver>();
  const lastNoteElementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLoading) return;
    
    if (observerRef.current) observerRef.current.disconnect();
    
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });
    
    if (lastNoteElementRef.current) {
      observerRef.current.observe(lastNoteElementRef.current);
    }
    
    return () => observerRef.current?.disconnect();
  }, [isLoading, hasNextPage, isFetchingNextPage, fetchNextPage]);

  // 获取所有笔记
  const allNotes = data?.pages.flatMap(page => page) || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
          加载笔记中...
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <p className="text-sm text-muted-foreground">
          加载失败：{normalizeError(error).message}
        </p>
        <Button onClick={() => window.location.reload()} variant="outline" size="sm">
          重试
        </Button>
      </div>
    );
  }

  if (allNotes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <p className="text-sm text-muted-foreground">
          {title ? `${title}中暂无笔记` : "暂无笔记"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {title && (
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">{title}</h1>
          <span className="text-sm text-muted-foreground">
            共 {allNotes.length} 条笔记
          </span>
        </div>
      )}
      
      <SmartMasonryGrid
        columnWidth={320}
        columnGutter={20}
        rowGutter={20}
        maxColumnCount={4}
      >
        {allNotes.map((note, index) => (
          <div
            key={note.id}
            ref={index === allNotes.length - 1 ? lastNoteElementRef : undefined}
          >
            <NoteCard
              note={note}
              onEdit={onEdit || ((note) => {
                // 默认行为：显示提示信息
                toast.info("编辑功能待实现");
              })}
              onTrash={(note) => {
                trashMutation.mutate(note.id);
              }}
              onToggleFavorite={(note) => {
                // 这里可以添加收藏功能的逻辑
                toast.info("收藏功能待实现");
              }}
              onArchive={(_note) => {
                // 这里可以添加归档功能的逻辑
                toast.info("归档功能待实现");
              }}
              onTypeChange={(note, newType) => {
                updateMutation.mutate({ 
                  id: note.id, 
                  content: note.content, 
                  type: newType as 0 | 1 | 2 
                });
              }}
            />
          </div>
        ))}
      </SmartMasonryGrid>

      {isFetchingNextPage && (
        <div className="text-center py-8">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
            加载更多笔记...
          </div>
        </div>
      )}
    </div>
  );
}
