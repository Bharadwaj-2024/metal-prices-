"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface SmartIndicatorProps {
  change: number;
  changePercent: number;
  size?: "sm" | "md" | "lg";
}

export default function SmartIndicator({ change, changePercent, size = "md" }: SmartIndicatorProps) {
  const isUp = change > 0;
  const isDown = change < 0;

  const sizes = {
    sm: "text-xs px-1.5 py-0.5 gap-0.5",
    md: "text-sm px-2 py-1 gap-1",
    lg: "text-base px-3 py-1.5 gap-1.5",
  };

  const iconSize = { sm: 12, md: 14, lg: 18 };

  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold rounded-full transition-colors",
        sizes[size],
        isUp && "bg-emerald-500/15 text-emerald-400",
        isDown && "bg-rose-500/15 text-rose-400",
        !isUp && !isDown && "bg-zinc-500/15 text-zinc-400"
      )}
    >
      {isUp ? (
        <TrendingUp size={iconSize[size]} />
      ) : isDown ? (
        <TrendingDown size={iconSize[size]} />
      ) : (
        <Minus size={iconSize[size]} />
      )}
      {changePercent > 0 ? "+" : ""}
      {changePercent.toFixed(2)}%
    </span>
  );
}
