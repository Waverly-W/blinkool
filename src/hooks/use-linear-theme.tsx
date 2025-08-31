"use client";

import { useEffect, useState } from "react";

type ThemeName = "aurora" | "verdant";
type Scheme = "light" | "dark" | "system";

const THEME_KEY = "blinkool:theme";
const SCHEME_KEY = "blinkool:scheme";

export function useLinearTheme() {
  const [theme, setTheme] = useState<ThemeName>("aurora");
  const [scheme, setScheme] = useState<Scheme>("system");
  const [mounted, setMounted] = useState(false);

  const applyTheme = (t: ThemeName, s: Scheme) => {
    if (typeof window === "undefined") return;
    
    const el = document.documentElement;
    el.dataset.theme = t;
    
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = s === "dark" || (s === "system" && prefersDark);
    el.classList.toggle("dark", isDark);
  };

  useEffect(() => {
    setMounted(true);
    
    // 从 localStorage 读取保存的主题设置
    const savedTheme = localStorage.getItem(THEME_KEY) as ThemeName;
    const savedScheme = localStorage.getItem(SCHEME_KEY) as Scheme;
    
    if (savedTheme) setTheme(savedTheme);
    if (savedScheme) setScheme(savedScheme);
    
    // 应用主题
    applyTheme(savedTheme || "aurora", savedScheme || "system");
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    applyTheme(theme, scheme);
    localStorage.setItem(THEME_KEY, theme);
    localStorage.setItem(SCHEME_KEY, scheme);
  }, [theme, scheme, mounted]);

  useEffect(() => {
    if (!mounted || scheme !== "system") return;
    
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme(theme, "system");
    
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, [scheme, theme, mounted]);

  const toggleScheme = () => {
    setScheme(current => {
      if (current === "light") return "dark";
      if (current === "dark") return "system";
      return "light";
    });
  };

  const getCurrentScheme = () => {
    if (scheme === "system") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return scheme;
  };

  return {
    theme,
    setTheme,
    scheme,
    setScheme,
    toggleScheme,
    getCurrentScheme,
    mounted
  };
}
