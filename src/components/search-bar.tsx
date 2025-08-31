"use client";

import { useState, useRef, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from "@/components/ui/command";
import { Search, X, Clock, Hash, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { getSearchSuggestions, getSearchHistory, addSearchHistory } from "@/api/search";
import type { SearchParams } from "@/api/search";
import { useDebounce } from "@/hooks/use-debounce";

interface SearchBarProps {
  onSearch?: (params: SearchParams) => void;
  placeholder?: string;
  className?: string;
  showFilters?: boolean;
  debounceMs?: number;
}

export function SearchBar({
  onSearch,
  placeholder = "搜索笔记...",
  className,
  showFilters = true,
  debounceMs = 300,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<{
    type?: 0 | 1 | 2;
    tags: string[];
  }>({
    tags: [],
  });
  const inputRef = useRef<HTMLInputElement>(null);

  // 防抖处理
  const debouncedQuery = useDebounce(query, debounceMs);

  // 搜索建议
  const { data: suggestions = [], isLoading: suggestionsLoading } = useQuery({
    queryKey: ["search-suggestions", debouncedQuery],
    queryFn: () => getSearchSuggestions(debouncedQuery),
    enabled: debouncedQuery.length > 1 && isOpen, // 至少2个字符才开始搜索
    staleTime: 10000, // 减少缓存时间，保持建议的实时性
  });

  // 搜索历史
  const { data: history = [] } = useQuery({
    queryKey: ["search-history"],
    queryFn: getSearchHistory,
    enabled: isOpen && debouncedQuery.length <= 1, // 查询词较短时显示历史
  });

  const handleSearch = useCallback(
    async (searchQuery: string = query) => {
      if (!searchQuery.trim()) return;

      // 添加到搜索历史
      try {
        await addSearchHistory(searchQuery);
      } catch (error) {
        console.error("Failed to add search history:", error);
      }

      // 执行搜索
      onSearch?.({
        query: searchQuery,
        ...selectedFilters,
      });

      setIsOpen(false);
    },
    [query, selectedFilters, onSearch]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const addFilter = (type: "type" | "tag", value: string | number) => {
    if (type === "type") {
      setSelectedFilters(prev => ({ ...prev, type: value as 0 | 1 | 2 }));
    } else if (type === "tag") {
      setSelectedFilters(prev => ({
        ...prev,
        tags: [...prev.tags, value as string],
      }));
    }
  };

  const removeFilter = (type: "type" | "tag", value?: string) => {
    if (type === "type") {
      setSelectedFilters(prev => ({ ...prev, type: undefined }));
    } else if (type === "tag" && value) {
      setSelectedFilters(prev => ({
        ...prev,
        tags: prev.tags.filter(tag => tag !== value),
      }));
    }
  };

  const getTypeLabel = (type: 0 | 1 | 2) => {
    switch (type) {
      case 0: return "闪念";
      case 1: return "笔记";
      case 2: return "待办";
      default: return "";
    }
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case "content": return <FileText className="h-4 w-4" />;
      case "tag": return <Hash className="h-4 w-4" />;
      case "recent": return <Clock className="h-4 w-4" />;
      default: return <Search className="h-4 w-4" />;
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      {/* 搜索框 */}
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="pl-10 pr-10"
            />
            {query && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 h-6 w-6 -translate-y-1/2 p-0"
                onClick={() => setQuery("")}
                aria-label="清除搜索"
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-[400px] p-0" align="start">
          <Command>
            <CommandList>
              {debouncedQuery.length > 1 ? (
                <>
                  {suggestionsLoading ? (
                    <div className="p-4 text-center text-sm text-muted-foreground">
                      搜索中...
                    </div>
                  ) : suggestions.length > 0 ? (
                    <CommandGroup heading="搜索建议">
                      {suggestions.map((suggestion, index) => (
                        <CommandItem
                          key={`${suggestion.type}-${index}`}
                          onSelect={() => {
                            if (suggestion.type === "tag") {
                              addFilter("tag", suggestion.value.replace(/^[#@]/, ""));
                            } else {
                              setQuery(suggestion.value);
                              handleSearch(suggestion.value);
                            }
                          }}
                        >
                          {getSuggestionIcon(suggestion.type)}
                          <span className="ml-2 flex-1 truncate">{suggestion.value}</span>
                          {suggestion.type === "tag" && (
                            <Badge variant="outline" className="ml-2 text-xs">
                              标签
                            </Badge>
                          )}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  ) : (
                    <CommandEmpty>没有找到相关建议</CommandEmpty>
                  )}
                </>
              ) : (
                history.length > 0 && (
                  <CommandGroup heading="搜索历史">
                    {history.slice(0, 5).map((item, index) => (
                      <CommandItem
                        key={index}
                        onSelect={() => {
                          setQuery(item);
                          handleSearch(item);
                        }}
                      >
                        <Clock className="h-4 w-4" />
                        <span className="ml-2">{item}</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {/* 筛选器 */}
      {showFilters && (
        <div className="flex flex-wrap gap-2">
          {selectedFilters.type !== undefined && (
            <Badge variant="secondary" className="gap-1">
              类型: {getTypeLabel(selectedFilters.type)}
              <Button
                variant="ghost"
                size="sm"
                className="h-4 w-4 p-0"
                onClick={() => removeFilter("type")}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          )}
          {selectedFilters.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="gap-1">
              #{tag}
              <Button
                variant="ghost"
                size="sm"
                className="h-4 w-4 p-0"
                onClick={() => removeFilter("tag", tag)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
          {showFilters && (
            <div className="flex gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => addFilter("type", 0)}
                disabled={selectedFilters.type === 0}
              >
                闪念
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addFilter("type", 1)}
                disabled={selectedFilters.type === 1}
              >
                笔记
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addFilter("type", 2)}
                disabled={selectedFilters.type === 2}
              >
                待办
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
