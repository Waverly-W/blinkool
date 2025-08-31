"use client";
import { useEffect, useMemo, useState } from "react";
import { Toaster as Sonner, ToasterProps } from "sonner";

function useIsDark() {
  const get = () => (typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : false);
  const [isDark, setIsDark] = useState(get);
  useEffect(() => {
    const mm = window.matchMedia("(prefers-color-scheme: dark)");
    const onMedia = () => setIsDark(get());
    const onStorage = () => setIsDark(get());
    const obs = new MutationObserver(() => setIsDark(get()));
    mm.addEventListener("change", onMedia);
    window.addEventListener("storage", onStorage);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mm.removeEventListener("change", onMedia);
      window.removeEventListener("storage", onStorage);
      obs.disconnect();
    };
  }, []);
  return isDark;
}

const Toaster = ({ ...props }: ToasterProps) => {
  const isDark = useIsDark();
  const theme = useMemo<ToasterProps["theme"]>(() => (isDark ? "dark" : "light"), [isDark]);
  return (
    <Sonner
      theme={theme}
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
