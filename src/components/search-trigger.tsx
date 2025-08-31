"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { SearchModal } from "./search-modal";
import { useRouter } from "next/navigation";

interface SearchTriggerProps {
  variant?: "button" | "input";
  className?: string;
}

export function SearchTrigger({ variant = "input", className }: SearchTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  // 监听 Ctrl+K 快捷键
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNoteSelect = (noteId: number) => {
    // 跳转到笔记详情页
    router.push(`/notes/${noteId}`);
  };

  if (variant === "button") {
    return (
      <>
        <Button
          variant="ghost"
          size="sm"
          className={className}
          onClick={() => setIsOpen(true)}
        >
          <Search className="h-4 w-4" />
        </Button>
        <SearchModal
          open={isOpen}
          onOpenChange={setIsOpen}
          onNoteSelect={handleNoteSelect}
        />
      </>
    );
  }

  return (
    <>
      <div
        className={`flex items-center gap-2 px-3 py-2 bg-muted/50 rounded-md cursor-pointer hover:bg-muted transition-colors ${className}`}
        onClick={() => setIsOpen(true)}
      >
        <Search className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">搜索...</span>
        <div className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
            Ctrl
          </kbd>
          <span>+</span>
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
            K
          </kbd>
        </div>
      </div>
      <SearchModal
        open={isOpen}
        onOpenChange={setIsOpen}
        onNoteSelect={handleNoteSelect}
      />
    </>
  );
}
