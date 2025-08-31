"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { Protected } from "@/components/protected";
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Edit, Trash2, FileText, CheckSquare, Zap } from "lucide-react";
import { getNoteDetail } from "@/api/notes";
import { TiptapEditor } from "@/components/tiptap";

function NoteDetailContent() {
  const params = useParams();
  const router = useRouter();
  const noteId = parseInt(params.id as string);

  const { data: note, isLoading, isError, error } = useQuery({
    queryKey: ["note-detail", noteId],
    queryFn: () => getNoteDetail(noteId),
    enabled: !!noteId,
  });

  const getTypeIcon = (type: number) => {
    switch (type) {
      case 0: return <Zap className="h-5 w-5 text-yellow-500" />;
      case 1: return <FileText className="h-5 w-5 text-blue-500" />;
      case 2: return <CheckSquare className="h-5 w-5 text-green-500" />;
      default: return <FileText className="h-5 w-5 text-gray-500" />;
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
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (isError || !note) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-foreground mb-2">
            笔记不存在
          </h2>
          <p className="text-muted-foreground mb-4">
            {error instanceof Error ? error.message : "无法找到指定的笔记"}
          </p>
          <Button onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            返回
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* 头部操作栏 */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          返回
        </Button>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            编辑
          </Button>
          <Button variant="outline" size="sm">
            <Trash2 className="h-4 w-4 mr-2" />
            删除
          </Button>
        </div>
      </div>

      {/* 笔记信息 */}
      <div className="bg-card rounded-lg border p-6">
        {/* 笔记元信息 */}
        <div className="flex items-center gap-4 mb-6 pb-4 border-b">
          <div className="flex items-center gap-2">
            {getTypeIcon(note.type ?? 1)}
            <Badge variant="secondary">
              {getTypeLabel(note.type ?? 1)}
            </Badge>
          </div>
          
          <div className="text-sm text-muted-foreground">
            ID: #{note.id}
          </div>
          
          <div className="text-sm text-muted-foreground">
            创建时间: {formatDate(note.createdAt || "")}
          </div>
          
          {note.updatedAt && note.updatedAt !== note.createdAt && (
            <div className="text-sm text-muted-foreground">
              更新时间: {formatDate(note.updatedAt)}
            </div>
          )}
        </div>

        {/* 笔记内容 */}
        <div className="prose max-w-none">
          <TiptapEditor
            value={note.content || ""}
            readOnly
            showToolbar={false}
            outputFormat="markdown"
          />
        </div>
      </div>
    </div>
  );
}

export default function NoteDetailPage() {
  return (
    <Protected>
      <AppLayout showSidebar>
        <NoteDetailContent />
      </AppLayout>
    </Protected>
  );
}
