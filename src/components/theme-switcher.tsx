"use client";
import { useTheme } from "@/hooks/useTheme";

import { useEffect, useState } from "react";

export function ThemeSwitcher() {
  const { theme, setTheme, scheme, setScheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <div className="flex items-center gap-2 text-sm">
      <select className="h-9 rounded-sm border border-border bg-background px-2" value={theme} onChange={(e) => setTheme(e.target.value as "aurora" | "verdant")}>
        <option value="aurora">Aurora（蓝紫）</option>
        <option value="verdant">Verdant（绿色）</option>
      </select>
      <select className="h-9 rounded-sm border border-border bg-background px-2" value={scheme} onChange={(e) => setScheme(e.target.value as "system" | "light" | "dark")}>
        <option value="system">跟随系统</option>
        <option value="light">亮色</option>
        <option value="dark">暗色</option>
      </select>
    </div>
  );
}

