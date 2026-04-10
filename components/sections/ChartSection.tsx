"use client";

import { motion } from "framer-motion";
import { usePriceStore } from "@/store/usePriceStore";
import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const timeframes = ["1D", "1W", "1M", "3M", "1Y"];

function generateChartData(base: number, points: number) {
  const data = [];
  let price = base;
  const now = Date.now();
  const interval = (24 * 60 * 60 * 1000) / points;

  for (let i = 0; i < points; i++) {
    price += (Math.random() - 0.48) * (base * 0.004);
    data.push({
      time: new Date(now - (points - i) * interval).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      price: Math.round(price),
    });
  }
  return data;
}

export default function ChartSection() {
  const prices = usePriceStore((s) => s.prices);
  const [selectedMetal, setSelectedMetal] = useState("gold");
  const [timeframe, setTimeframe] = useState("1D");

  const metalPrice = prices[selectedMetal]?.price || 72000;
  const pointsMap: Record<string, number> = { "1D": 24, "1W": 48, "1M": 30, "3M": 60, "1Y": 52 };
  const chartData = generateChartData(metalPrice, pointsMap[timeframe]);

  const metals = [
    { id: "gold", label: "Gold", color: "#F59E0B" },
    { id: "silver", label: "Silver", color: "#94A3B8" },
    { id: "platinum", label: "Platinum", color: "#A3E635" },
  ];

  const activeMetal = metals.find((m) => m.id === selectedMetal)!;

  return (
    <section id="charts" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-3">Price Charts</h2>
          <p className="text-zinc-400">Interactive historical price trends</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-6"
        >
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex gap-2">
              {metals.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMetal(m.id)}
                  className={`px-4 py-2 text-sm rounded-xl transition-all ${
                    selectedMetal === m.id
                      ? "bg-white/[0.1] text-white font-medium border border-white/[0.15]"
                      : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="flex gap-1 bg-white/[0.03] rounded-xl p-1">
              {timeframes.map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                    timeframe === tf
                      ? "bg-white/[0.1] text-white font-medium"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={activeMetal.color} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={activeMetal.color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="time"
                  stroke="rgba(255,255,255,0.15)"
                  tick={{ fill: "#71717a", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.15)"
                  tick={{ fill: "#71717a", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  domain={["auto", "auto"]}
                  tickFormatter={(v: number) => `₹${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgb(24 24 27 / 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    color: "#fff",
                    fontSize: "13px",
                  }}
                  formatter={(value) => [`₹${Number(value).toLocaleString("en-IN")}`, activeMetal.label]}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke={activeMetal.color}
                  strokeWidth={2}
                  fill="url(#chartGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
