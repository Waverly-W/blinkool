"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { LinearThemeSwitcher } from "@/components/linear-theme-switcher";
import { LogoutButton } from "@/components/logout-button";
import { Settings, User, Palette, Shield, Bell, Database } from "lucide-react";

interface SettingsPanelProps {
  trigger?: React.ReactNode;
}

export function SettingsPanel({ trigger }: SettingsPanelProps) {
  const [open, setOpen] = useState(false);

  const defaultTrigger = (
    <Button variant="ghost" size="sm">
      <Settings className="h-4 w-4" />
    </Button>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            设置
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* 外观设置 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4" />
              <Label className="text-base font-medium">外观</Label>
            </div>
            <div className="pl-6 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">主题模式</Label>
                  <p className="text-xs text-muted-foreground">
                    选择主题风格和明暗模式
                  </p>
                </div>
                <LinearThemeSwitcher />
              </div>
            </div>
          </div>

          <Separator />

          {/* 账户设置 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <Label className="text-base font-medium">账户</Label>
            </div>
            <div className="pl-6 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">个人资料</Label>
                  <p className="text-xs text-muted-foreground">
                    管理你的个人信息和偏好设置
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  编辑资料
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">密码</Label>
                  <p className="text-xs text-muted-foreground">
                    更改你的登录密码
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  修改密码
                </Button>
              </div>
            </div>
          </div>

          <Separator />

          {/* 通知设置 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <Label className="text-base font-medium">通知</Label>
            </div>
            <div className="pl-6 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">桌面通知</Label>
                  <p className="text-xs text-muted-foreground">
                    接收重要更新的桌面通知
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  配置
                </Button>
              </div>
            </div>
          </div>

          <Separator />

          {/* 数据设置 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4" />
              <Label className="text-base font-medium">数据</Label>
            </div>
            <div className="pl-6 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">导出数据</Label>
                  <p className="text-xs text-muted-foreground">
                    下载你的所有笔记和数据
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  导出
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">清除缓存</Label>
                  <p className="text-xs text-muted-foreground">
                    清除本地缓存数据
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  清除
                </Button>
              </div>
            </div>
          </div>

          <Separator />

          {/* 安全设置 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <Label className="text-base font-medium">安全</Label>
            </div>
            <div className="pl-6 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm">退出登录</Label>
                  <p className="text-xs text-muted-foreground">
                    安全退出当前账户
                  </p>
                </div>
                <LogoutButton />
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
