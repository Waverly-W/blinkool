"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";

export function Protected({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!isLoggedIn()) {
      const redirect = encodeURIComponent(location.pathname + location.search);
      router.replace(`/login?redirect=${redirect}`);
    }
  }, [mounted, router]);

  // 在 SSR 与水合前都返回 null，避免 SSR/CSR 不一致
  if (!mounted) return null;
  if (!isLoggedIn()) return null;
  return <>{children}</>;
}

