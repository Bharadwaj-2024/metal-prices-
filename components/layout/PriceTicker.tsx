"use client";

import { motion } from "framer-motion";
import { usePriceStore } from "@/store/usePriceStore";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function PriceTicker() {
  const prices = usePriceStore((s) => s.prices);

  const items = Object.values(prices);

  if (items.length === 0) return null;

  // Duplicate for infinite scroll effect
  const tickerItems = [...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden bg-zinc-950/80 border-b border-white/[0.05] py-2">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ["0%", "-33.33%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {tickerItems.map((item, i) => (
          <div key={`${item.metal}-${i}`} className="flex items-center gap-3 text-sm">
            <span className="text-zinc-400 capitalize font-medium">{item.metal}</span>
            <span className="text-white font-semibold">₹{item.price.toLocaleString("en-IN")}</span>
            <span
              className={`flex items-center gap-0.5 text-xs font-medium ${
                item.change > 0 ? "text-emerald-400" : item.change < 0 ? "text-rose-400" : "text-zinc-500"
              }`}
            >
              {item.change > 0 ? <TrendingUp size={10} /> : item.change < 0 ? <TrendingDown size={10} /> : null}
              {item.change > 0 ? "+" : ""}
              {item.changePercent.toFixed(2)}%
            </span>
            <span className="text-zinc-700">|</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
