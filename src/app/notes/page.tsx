"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { upsertNote, trashNote } from "@/api/notes";

import { Protected } from "@/components/protected";
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { normalizeError } from "@/lib/http/error";

import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { NotesList } from "@/components/notes-list";
import { type NoteTypeFilter } from "@/components/note-type-filter";

function NotesContent({
  activeNoteType,
  viewMode
}: {
  activeNoteType: NoteTypeFilter;
  viewMode: "normal" | "archived" | "trash";
}) {
  const qc = useQueryClient();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editorContent, setEditorContent] = useState("");
  const [editorType, setEditorType] = useState<0 | 1 | 2>(1);

  const createMutation = useMutation({
    mutationFn: (p: { content: string; type: 0 | 1 | 2 }) => upsertNote({ content: p.content, type: p.type }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notes", "list"] });
      toast.success("新建成功");
    },
    onError: (e) => {
      toast.error(`新建失败：${normalizeError(e).message}`);
    },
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

  const deleteMutation = useMutation({
    mutationFn: (id: number) => trashNote(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notes", "list"] });
      toast.success("已移入回收站");
    },
    onError: (e) => {
      toast.error(`删除失败：${normalizeError(e).message}`);
    },
  });

  const handleSave = () => {
    if (editingId && editorContent.trim()) {
      updateMutation.mutate({
        id: editingId,
        content: editorContent,
        type: editorType,
      });
      setEditingId(null);
      setEditorContent("");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditorContent("");
  };

  const handleEdit = (note: any) => {
    setEditingId(note.id);
    setEditorContent(note.content || "");
    setEditorType(note.type || 1);
  };

  const getTitle = () => {
    switch (viewMode) {
      case "archived":
        return "归档笔记";
      case "trash":
        return "回收站";
      default:
        return undefined;
    }
  };

  return (
    <div className="p-6">
      {editingId ? (
        <div className="mb-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">编辑笔记</h2>
            <div className="flex gap-2">
              <Button onClick={handleCancel} variant="outline" size="sm">
                取消
              </Button>
              <Button onClick={handleSave} size="sm" disabled={!editorContent.trim()}>
                保存
              </Button>
            </div>
          </div>
          <SimpleEditor
            value={editorContent}
            onChange={setEditorContent}
            placeholder="开始编写..."
            fullScreen={false}
          />
        </div>
      ) : (
        <NotesList
          activeType={activeNoteType}
          isArchived={viewMode === "archived"}
          isRecycle={viewMode === "trash"}
          title={getTitle()}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
}

export default function NotesPage() {
  const [activeNoteType, setActiveNoteType] = useState<NoteTypeFilter>(-1);
  const [viewMode, setViewMode] = useState<"normal" | "archived" | "trash">("normal");

  const handleNoteTypeChange = (type: NoteTypeFilter) => {
    if (type === "archived") {
      setViewMode("archived");
      setActiveNoteType(-1); // 归档模式下重置类型过滤
    } else if (type === "trash") {
      setViewMode("trash");
      setActiveNoteType(-1); // 回收站模式下重置类型过滤
    } else {
      setViewMode("normal");
      setActiveNoteType(type);
    }
  };

  return (
    <Protected>
      <AppLayout
        showSidebar
        activeNoteType={activeNoteType}
        onNoteTypeChange={handleNoteTypeChange}
        viewMode={viewMode}
      >
        <NotesContent
          activeNoteType={activeNoteType}
          viewMode={viewMode}
        />
      </AppLayout>
    </Protected>
  );
}

