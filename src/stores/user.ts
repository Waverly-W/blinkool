"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type User = {
  id: number;
  name: string;
  nickname?: string;
  role?: string;
  image?: string;
};

type UserState = {
  user: User | null;
  setUser: (u: User | null) => void;
  clear: () => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (u) => set({ user: u }),
      clear: () => set({ user: null }),
    }),
    {
      name: "blinkool:user",
      storage: createJSONStorage(() => localStorage),
      version: 1,
      migrate: (state) => state as unknown as { user: User | null },
      partialize: (s) => ({ user: s.user }),
    }
  )
);

