"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type SettingsState = {
  language?: string;
  setLanguage: (lang: string) => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      language: "zh-CN",
      setLanguage: (language) => set({ language }),
    }),
    {
      name: "blinkool:settings",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);

