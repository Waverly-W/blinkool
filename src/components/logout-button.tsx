"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { clearToken, isLoggedIn } from "@/lib/auth";
import { clearApiBaseOverride } from "@/lib/env";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/stores/user";

export function LogoutButton() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const clearUser = useUserStore((s) => s.clear);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  if (!isLoggedIn()) return null;
  return (
    <Button
      variant="outline"
      onClick={() => {
        clearToken();
        clearApiBaseOverride();
        clearUser();
        router.replace("/login");
      }}
    >
      退出登录
    </Button>
  );
}

