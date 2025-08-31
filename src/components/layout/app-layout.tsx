"use client";

import { ReactNode } from "react";
import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { type NoteTypeFilter } from "@/components/note-type-filter";

interface AppLayoutProps {
  children: ReactNode;
  showSidebar?: boolean;
  activeNoteType?: NoteTypeFilter;
  onNoteTypeChange?: (type: NoteTypeFilter) => void;
  viewMode?: "normal" | "archived" | "trash";
}

export function AppLayout({ children, showSidebar = false, activeNoteType, onNoteTypeChange, viewMode }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        {showSidebar && (
          <aside className="hidden lg:block fixed left-0 top-14 h-[calc(100vh-3.5rem)] w-64 border-r border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <Sidebar
              activeNoteType={activeNoteType}
              onNoteTypeChange={onNoteTypeChange}
              viewMode={viewMode}
            />
          </aside>
        )}
        <main className={`flex-1 ${showSidebar ? 'lg:ml-64' : ''}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
