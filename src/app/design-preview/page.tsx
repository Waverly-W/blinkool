"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";

export default function DesignPreviewPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container py-6 space-y-6">
        <Toaster position="top-right" />
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Design Preview</h1>
          <div className="text-sm text-muted-foreground">对照 docs 设计规范</div>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Buttons */}
          <div className="rounded-[var(--radius-md)] border border-border bg-background shadow-[var(--shadow-sm)] p-4 space-y-4">
            <h2 className="text-sm font-semibold">Buttons</h2>
            <div className="flex flex-wrap gap-2">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>

          {/* Inputs */}
          <div className="rounded-[var(--radius-md)] border border-border bg-background shadow-[var(--shadow-sm)] p-4 space-y-4">
            <h2 className="text-sm font-semibold">Forms</h2>
            <div className="space-y-2">
              <div className="space-y-1">
                <Label htmlFor="title">标题</Label>
                <Input id="title" placeholder="输入你的标题" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="content">内容（含错误态示例）</Label>
                <Textarea id="content" placeholder="编写内容..." aria-invalid />
              </div>
            </div>
          </div>

          {/* Tabs & Dropdown */}
          <div className="rounded-[var(--radius-md)] border border-border bg-background shadow-[var(--shadow-sm)] p-4 space-y-4">
            <h2 className="text-sm font-semibold">Tabs & Dropdown</h2>
            <Tabs defaultValue="a">
              <TabsList>
                <TabsTrigger value="a">选项 A</TabsTrigger>
                <TabsTrigger value="b">选项 B</TabsTrigger>
                <TabsTrigger value="c">选项 C</TabsTrigger>
              </TabsList>
              <TabsContent value="a">内容 A</TabsContent>
              <TabsContent value="b">内容 B</TabsContent>
              <TabsContent value="c">内容 C</TabsContent>
            </Tabs>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">下拉</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>动作一</DropdownMenuItem>
                <DropdownMenuItem>动作二</DropdownMenuItem>
                <DropdownMenuItem variant="destructive">危险</DropdownMenuItem>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost">子菜单</Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>子动作 A</DropdownMenuItem>
                    <DropdownMenuItem>子动作 B</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Dialog & Tooltip */}
          <div className="rounded-[var(--radius-md)] border border-border bg-background shadow-[var(--shadow-sm)] p-4 space-y-4">
            <h2 className="text-sm font-semibold">Dialog & Tooltip</h2>
            <Dialog>
              <DialogTrigger asChild>
                <Button>打开对话框</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>示例对话框</DialogTitle>
                </DialogHeader>
                <div className="text-sm text-muted-foreground">遵循 docs 变量、圆角与阴影规范。</div>
              </DialogContent>
            </Dialog>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost">悬停显示提示</Button>
              </TooltipTrigger>
              <TooltipContent>Tooltip 内容示例</TooltipContent>
            </Tooltip>
          </div>
        </section>

        {/* Layout sample */}
        <section className="rounded-[var(--radius-md)] border border-border bg-background shadow-[var(--shadow-sm)] p-4 space-y-4">
          <h2 className="text-sm font-semibold">Layout / Scroll / Skeleton / States</h2>
          <Separator />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-[var(--radius-md)] border border-border p-3 space-y-2">
              <div className="font-medium">表格（Table）</div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-separate border-spacing-y-2">
                  <thead>
                    <tr className="text-muted-foreground">
                      <th className="text-left font-medium">名称</th>
                      <th className="text-left font-medium">状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="rounded-[var(--radius-sm)]">
                      <td className="py-1">文档 A</td>
                      <td className="py-1">已完成</td>
                    </tr>
                    <tr>
                      <td className="py-1">文档 B</td>
                      <td className="py-1">进行中</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rounded-[var(--radius-md)] border border-border p-3 space-y-2">
              <div className="font-medium">滚动区域</div>
              <ScrollArea className="h-24">
                <div className="space-y-2">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="text-sm text-muted-foreground">滚动内容 {i + 1}</div>
                  ))}
                </div>
              </ScrollArea>
            </div>
            <div className="rounded-[var(--radius-md)] border border-border p-3 space-y-2">
              <div className="font-medium">空/加载状态</div>
              <div className="text-sm text-muted-foreground">暂无数据</div>
              <div className="flex gap-2">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

