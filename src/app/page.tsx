import { Protected } from "@/components/protected";
import { AppLayout } from "@/components/layout/app-layout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText, Zap, Clock, Star } from "lucide-react";

export default function Home() {
  return (
    <Protected>
      <AppLayout>
        <div className="p-6 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-4">欢迎使用 Blinkool</h1>
            <p className="text-lg text-muted-foreground mb-6">
              一个简洁高效的个人笔记应用，帮助您记录和管理您的想法
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/notes">
                  <FileText className="mr-2 h-4 w-4" />
                  开始记录
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/design-preview">设计预览</Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="rounded-lg border border-border bg-card p-6 text-center">
              <Zap className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">闪念记录</h3>
              <p className="text-sm text-muted-foreground">
                快速捕捉灵感和想法，随时随地记录
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-6 text-center">
              <FileText className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">笔记整理</h3>
              <p className="text-sm text-muted-foreground">
                结构化的笔记管理，支持分类和标签
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-6 text-center">
              <Clock className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">待办管理</h3>
              <p className="text-sm text-muted-foreground">
                任务清单和提醒，提高工作效率
              </p>
            </div>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="h-4 w-4" />
              <span>简洁 · 高效 · 专注</span>
            </div>
          </div>
        </div>
      </AppLayout>
    </Protected>
  );
}
