"use client";

import { useThemeStore } from "@/store/useThemeStore";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";

export default function ThemeSwitcher() {
  const { mode, toggleMode } = useThemeStore();

  return (
    <button
      onClick={toggleMode}
      className="relative w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] transition-colors flex items-center justify-center"
      aria-label="Toggle theme"
    >
      <motion.div
        key={mode}
        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.2 }}
      >
        {mode === "dark" ? (
          <Moon size={16} className="text-amber-400" />
        ) : (
          <Sun size={16} className="text-amber-500" />
        )}
      </motion.div>
    </button>
  );
}
