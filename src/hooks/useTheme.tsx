"use client";
import { useEffect, useState } from "react";

type ThemeName = "aurora" | "verdant";
type Scheme = "light" | "dark" | "system";
const THEME_KEY = "blinkool:theme";
const SCHEME_KEY = "blinkool:scheme";

export function useTheme() {
  const [theme, setTheme] = useState<ThemeName>(() => (typeof window !== "undefined" && (localStorage.getItem(THEME_KEY) as ThemeName)) || "aurora");
  const [scheme, setScheme] = useState<Scheme>(() => (typeof window !== "undefined" && (localStorage.getItem(SCHEME_KEY) as Scheme)) || "system");

  const apply = (t: ThemeName, s: Scheme) => {
    const el = document.documentElement;
    el.dataset.theme = t;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = s === "dark" || (s === "system" && prefersDark);
    el.classList.toggle("dark", isDark);
  };

  useEffect(() => {
    apply(theme, scheme);
    localStorage.setItem(THEME_KEY, theme);
    localStorage.setItem(SCHEME_KEY, scheme);
  }, [theme, scheme]);

  useEffect(() => {
    if (scheme !== "system") return;
    const m = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply(theme, "system");
    m.addEventListener("change", onChange);
    return () => m.removeEventListener("change", onChange);
  }, [scheme, theme]);

  return { theme, setTheme: setTheme as (t: ThemeName) => void, scheme, setScheme: setScheme as (s: Scheme) => void };
}

