import { api } from "./client";

export type LoginRequest = {
  name: string; // 根据当前 openapi 改为 name
  password: string;
};

// 后端可能返回 token 或 bearerToken，这里做归一化
type RawLoginResponse = {
  token?: string;
  bearerToken?: string;
  [k: string]: unknown;
};

export type LoginResponse = { bearerToken: string };

/**
 * 登录接口
 * @param req 登录请求体
 * @param baseURL 可选：用于在登录阶段覆盖 axios 的 baseURL，以便指向用户输入的服务器地址
 */
export async function login(req: LoginRequest, baseURL?: string): Promise<LoginResponse> {
  const { data } = await api.post<RawLoginResponse>("/v1/user/login", req, baseURL ? { baseURL } : undefined);
  const bearerToken = data.bearerToken ?? data.token;
  if (!bearerToken) throw new Error("登录返回缺少 token 字段");
  return { bearerToken };
}

