"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Settings, RefreshCw } from 'lucide-react';
import { 
  getAllFeatureFlags, 
  setFeatureFlag, 
  resetFeatureFlags,
  type FeatureFlags 
} from '@/lib/feature-flags';

interface FeatureFlagPanelProps {
  className?: string;
}

export function FeatureFlagPanel({ className }: FeatureFlagPanelProps) {
  const [flags, setFlags] = useState<FeatureFlags>({} as FeatureFlags);
  const [isOpen, setIsOpen] = useState(false);

  // 只在开发环境中显示
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  useEffect(() => {
    setFlags(getAllFeatureFlags());
  }, []);

  const handleToggle = (flag: keyof FeatureFlags, enabled: boolean) => {
    setFeatureFlag(flag, enabled);
    setFlags(prev => ({ ...prev, [flag]: enabled }));
  };

  const handleReset = () => {
    resetFeatureFlags();
    setFlags(getAllFeatureFlags());
  };

  const flagDescriptions: Record<keyof FeatureFlags, string> = {
    // 未来的特性标志描述将在这里添加
  };

  if (!isOpen) {
    return (
      <div className={`fixed bottom-4 right-4 z-50 ${className}`}>
        <Button
          onClick={() => setIsOpen(true)}
          size="sm"
          variant="outline"
          className="shadow-lg"
        >
          <Settings className="h-4 w-4 mr-1" />
          特性标志
        </Button>
      </div>
    );
  }

  return (
    <div className={`fixed bottom-4 right-4 z-50 ${className}`}>
      <Card className="w-80 shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-sm">特性标志控制</CardTitle>
              <CardDescription className="text-xs">
                开发环境专用
              </CardDescription>
            </div>
            <Button
              onClick={() => setIsOpen(false)}
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0"
            >
              ×
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(flags).map(([flag, enabled]) => (
            <div key={flag} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">
                    {flag}
                  </span>
                  <Badge variant={enabled ? "default" : "secondary"} className="text-xs">
                    {enabled ? "ON" : "OFF"}
                  </Badge>
                </div>
                <Switch
                  checked={enabled}
                  onCheckedChange={(checked) => handleToggle(flag as keyof FeatureFlags, checked)}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {flagDescriptions[flag as keyof FeatureFlags]}
              </p>
            </div>
          ))}
          
          <div className="pt-2 border-t">
            <Button
              onClick={handleReset}
              size="sm"
              variant="outline"
              className="w-full"
            >
              <RefreshCw className="h-3 w-3 mr-1" />
              重置为默认值
            </Button>
          </div>
          
          <div className="text-xs text-muted-foreground">
            <p>💡 提示：修改后需要刷新页面生效</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
