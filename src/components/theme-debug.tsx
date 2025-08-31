"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeDebug() {
  const { theme, setTheme, systemTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    console.log("Theme Debug:", {
      theme,
      systemTheme,
      resolvedTheme,
      mounted,
      documentClass: typeof document !== 'undefined' ? document.documentElement.className : 'N/A'
    });
  }, [theme, systemTheme, resolvedTheme, mounted]);

  if (!mounted) {
    return <div className="text-xs text-muted-foreground">Theme loading...</div>;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-card border rounded-lg p-3 text-xs space-y-1 shadow-lg z-50">
      <div className="font-semibold">Theme Debug</div>
      <div>Theme: {theme}</div>
      <div>System: {systemTheme}</div>
      <div>Resolved: {resolvedTheme}</div>
      <div>Mounted: {mounted ? 'Yes' : 'No'}</div>
      <div className="flex gap-1">
        <button 
          onClick={() => setTheme('light')}
          className="px-2 py-1 bg-primary text-primary-foreground rounded text-xs"
        >
          Light
        </button>
        <button 
          onClick={() => setTheme('dark')}
          className="px-2 py-1 bg-primary text-primary-foreground rounded text-xs"
        >
          Dark
        </button>
      </div>
    </div>
  );
}
