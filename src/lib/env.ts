const ENV_API_BASE = process.env.NEXT_PUBLIC_API_BASE || "";
const LS_KEY = "API_BASE_OVERRIDE";

export function getApiBase(): string {
  if (typeof window !== "undefined") {
    const override = window.localStorage.getItem(LS_KEY);
    if (override && /^https?:\/\//i.test(override)) return override;
  }
  return ENV_API_BASE;
}

export function setApiBaseOverride(url: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LS_KEY, url);
}

export function clearApiBaseOverride() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(LS_KEY);
}

