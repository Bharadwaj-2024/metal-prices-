"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ThemeState {
  mode: "dark" | "light";
  toggleMode: () => void;
  setMode: (mode: "dark" | "light") => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: "dark",
      toggleMode: () =>
        set((state) => ({ mode: state.mode === "dark" ? "light" : "dark" })),
      setMode: (mode) => set({ mode }),
    }),
    { name: "lucent-theme" }
  )
);
