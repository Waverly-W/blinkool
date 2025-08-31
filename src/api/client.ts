import axios from "axios";
import { getApiBase } from "@/lib/env";

export const api = axios.create({ baseURL: getApiBase() });

// 在运行时允许覆盖 baseURL（用于 Dev 场景动态切换）
// 若调用方在请求级别显式传入了 baseURL，则尊重该设置
api.interceptors.request.use((config) => {
  const currentBase = getApiBase();
  if (!config.baseURL && currentBase) {
    config.baseURL = currentBase;
  }
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("bearerToken");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

