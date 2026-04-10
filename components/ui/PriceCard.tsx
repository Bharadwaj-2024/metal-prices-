"use client";

import { motion } from "framer-motion";
import CountUpNumber from "./CountUpNumber";
import SmartIndicator from "./SmartIndicator";
import SparklineChart from "./SparklineChart";
import PriceFlash from "./PriceFlash";
import { cn } from "@/lib/utils";
import type { MetalPrice } from "@/store/usePriceStore";

interface PriceCardProps {
  data: MetalPrice;
  gradient: string;
  metalColor: string;
  symbol: string;
}

export default function PriceCard({ data, gradient, metalColor, symbol }: PriceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="relative group"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br opacity-20 blur-xl group-hover:opacity-30 transition-opacity" 
           style={{ backgroundImage: `linear-gradient(135deg, ${metalColor}40, ${metalColor}10)` }} />
      <div className={cn(
        "relative rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-6",
        "hover:border-white/[0.15] transition-all duration-300"
      )}>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold bg-gradient-to-br", gradient)}
              style={{ color: "#000" }}
            >
              {symbol.charAt(0)}
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg capitalize">{data.metal}</h3>
              <span className="text-zinc-500 text-xs">{symbol} · per 10g</span>
            </div>
          </div>
          <SmartIndicator change={data.change} changePercent={data.changePercent} />
        </div>

        {/* Price */}
        <PriceFlash change={data.change}>
          <div className="mb-4">
            <CountUpNumber
              value={data.price}
              prefix="₹"
              className="text-3xl font-bold text-white tracking-tight"
            />
            <div className="flex items-center gap-2 mt-1">
              <span className={cn(
                "text-sm font-medium",
                data.change > 0 ? "text-emerald-400" : data.change < 0 ? "text-rose-400" : "text-zinc-400"
              )}>
                {data.change > 0 ? "+" : ""}₹{data.change.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </PriceFlash>

        {/* Sparkline */}
        <div className="mb-4">
          <SparklineChart data={data.sparkline} color={metalColor} className="w-full" width={260} height={50} />
        </div>

        {/* 24h Range */}
        <div className="flex justify-between text-xs text-zinc-500">
          <div>
            <span className="block text-zinc-600">24h Low</span>
            <span className="text-zinc-300 font-medium">₹{data.low24h.toLocaleString("en-IN")}</span>
          </div>
          <div className="text-right">
            <span className="block text-zinc-600">24h High</span>
            <span className="text-zinc-300 font-medium">₹{data.high24h.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
