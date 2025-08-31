import type { AxiosError } from "axios";

export type NormalizedError = {
  message: string;
  status?: number;
  code?: string | number;
};

function isAxiosError(error: unknown): error is AxiosError<unknown> {
  return !!(error && typeof error === "object" && (error as Record<string, unknown>).hasOwnProperty("isAxiosError"));
}

export function normalizeError(error: unknown): NormalizedError {
  if (isAxiosError(error)) {
    const status = error.response?.status;
    const data = error.response?.data as Record<string, unknown> | undefined;
    const messageRaw = (data?.message ?? error.message ?? "请求失败");
    const message = typeof messageRaw === "string" ? messageRaw : JSON.stringify(messageRaw);
    const codeRaw = (data && ((data as Record<string, unknown>).code ?? (data as Record<string, unknown>).error)) ?? status ?? error.code;
    const code = typeof codeRaw === "string" || typeof codeRaw === "number" ? codeRaw : undefined;
    return { message, status, code };
  }
  if (error instanceof Error) return { message: error.message };
  return { message: String(error) };
}

