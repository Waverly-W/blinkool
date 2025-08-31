"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Protected } from "@/components/protected";
import { AppLayout } from "@/components/layout/app-layout";
import { SearchBar } from "@/components/search-bar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { searchNotes } from "@/api/search";
import type { SearchParams } from "@/api/search";

function SearchContent() {
  const [searchParams, setSearchParams] = useState<SearchParams>({});
  const [hasSearched, setHasSearched] = useState(false);

  const { data: searchResult, isLoading, isError, error } = useQuery({
    queryKey: ["search-notes", searchParams],
    queryFn: () => searchNotes(searchParams),
    enabled: hasSearched && !!searchParams.query,
  });

  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
    setHasSearched(true);
  };

  const highlightText = (text: string, query?: string) => {
    if (!query) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 dark:bg-yellow-800">
          {part}
        </mark>
      ) : part
    );
  };

  const getTypeLabel = (type: number) => {
    switch (type) {
      case 0: return "闪念";
      case 1: return "笔记";
      case 2: return "待办";
      default: return "未知";
    }
  };

  const getTypeBadgeVariant = (type: number) => {
    switch (type) {
      case 0: return "secondary";
      case 1: return "default";
      case 2: return "outline";
      default: return "secondary";
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-4">搜索笔记</h1>
          <SearchBar onSearch={handleSearch} />
        </div>

        {isLoading && (
          <div className="text-center py-8">
            <div className="text-muted-foreground">搜索中...</div>
          </div>
        )}

        {isError && (
          <div className="text-center py-8">
            <div className="text-red-600">
              搜索失败：{error instanceof Error ? error.message : String(error)}
            </div>
          </div>
        )}

        {hasSearched && !isLoading && searchResult && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                找到 {searchResult.total} 条结果
                {searchParams.query && ` · 关键词: "${searchParams.query}"`}
              </div>
              {searchResult.hasMore && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchParams(prev => ({
                      ...prev,
                      page: (prev.page || 1) + 1,
                    }));
                  }}
                >
                  加载更多
                </Button>
              )}
            </div>

            {searchResult.notes.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-muted-foreground">没有找到匹配的笔记</div>
              </div>
            ) : (
              <div className="space-y-3">
                {searchResult.notes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-lg border border-border bg-card p-4 hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Badge variant={getTypeBadgeVariant(note.type ?? 1)}>
                          {getTypeLabel(note.type ?? 1)}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          #{note.id}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(note.updatedAt || note.createdAt || "").toLocaleDateString()}
                      </div>
                    </div>
                    <div className="prose max-w-none text-sm">
                      {highlightText(note.content || "(空)", searchParams.query)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!hasSearched && (
          <div className="text-center py-12">
            <div className="text-muted-foreground">
              输入关键词开始搜索笔记
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Protected>
      <AppLayout showSidebar>
        <SearchContent />
      </AppLayout>
    </Protected>
  );
}
