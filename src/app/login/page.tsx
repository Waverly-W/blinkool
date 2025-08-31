"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { login } from "@/api/auth";
import { setToken } from "@/lib/auth";
import { useUserStore } from "@/stores/user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getApiBase, setApiBaseOverride } from "@/lib/env";

function buildFullApiBase(input: string): string {
  let s = (input || "").trim();
  // 去掉末尾斜杠
  s = s.replace(/\/+$/, "");
  // 若已包含 /api 则直接使用，否则拼接
  if (/\/api\/?$/i.test(s)) return s.replace(/\/+$/, "");
  return `${s}/api`;
}

function toServerInput(fullApi: string): string {
  // 将 http://host:port/api 还原为 http://host:port 用于输入框展示
  if (!fullApi) return "";
  return fullApi.replace(/\/?api\/?$/i, "");
}

export default function LoginPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const [server, setServer] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const setUser = useUserStore((s) => s.setUser);
  const redirect = sp.get("redirect") || "/notes";

  // 初始化将当前生效的 API 基础地址转换为“无 /api”的输入值
  useEffect(() => {
    const current = getApiBase();
    if (current) setServer(toServerInput(current));
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // 基本校验：要求以 http(s) 开头
    if (!/^https?:\/\//i.test(server.trim())) {
      alert("请填写有效的 API 服务器地址（例如：http://192.168.100.202:1111）");
      return;
    }
    const fullBase = buildFullApiBase(server);

    setLoading(true);
    try {
      // 在登录阶段使用用户输入的服务器地址
      const raw = await login({ name, password }, fullBase);
      setToken(raw.bearerToken);
      // 登录成功后覆盖运行时 API 基址（存储于 localStorage，会在请求拦截器中生效）
      setApiBaseOverride(fullBase);
      // 简单映射 user 信息（若后端返回更完整字段，可在此扩展）
      setUser({ id: 0, name, nickname: name, role: undefined, image: "" });
      router.replace(redirect);
    } catch {
      alert("登录失败，请检查用户名或密码与服务器地址");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100dvh-56px)] grid place-items-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4 rounded-[var(--radius-md)] border border-border bg-background p-4 shadow-[var(--shadow-sm)]">
        <div className="text-lg font-semibold">登录</div>
        <div className="space-y-1">
          <Label htmlFor="server">API 服务器地址</Label>
          <Input
            id="server"
            placeholder="http://192.168.100.202:1111"
            value={server}
            onChange={(e) => setServer(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="name">用户名</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="space-y-1">
          <Label htmlFor="password">密码</Label>
          <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <Button type="submit" disabled={loading} className="w-full">{loading ? "登录中..." : "登录"}</Button>
      </form>
    </div>
  );
}

