"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { ReactNode, useState, useEffect } from "react";
import { useThemeStore } from "@/store/useThemeStore";

function ThemeWatcher() {
  const mode = useThemeStore((s) => s.mode);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
    document.documentElement.classList.toggle("dark", mode === "dark");
  }, [mode]);

  return null;
}

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 30_000, refetchInterval: 60_000 },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeWatcher />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "hsl(var(--surface-1))",
            color: "hsl(var(--text-primary))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "12px",
          },
        }}
      />
      {children}
    </QueryClientProvider>
  );
}
