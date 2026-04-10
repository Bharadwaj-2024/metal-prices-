"use client";

import { motion } from "framer-motion";
import { insights } from "@/data/insights";
import {
  TrendingUp,
  Calendar,
  Building2,
  BarChart3,
  Smartphone,
  Zap,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={18} />,
  Calendar: <Calendar size={18} />,
  Building2: <Building2 size={18} />,
  BarChart3: <BarChart3 size={18} />,
  Smartphone: <Smartphone size={18} />,
  Zap: <Zap size={18} />,
};

const categoryColors: Record<string, string> = {
  market: "text-emerald-400 bg-emerald-500/10",
  tip: "text-blue-400 bg-blue-500/10",
  news: "text-amber-400 bg-amber-500/10",
  analysis: "text-purple-400 bg-purple-500/10",
};

export default function InsightCards() {
  return (
    <section id="insights" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-3">Market Insights</h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Expert analysis, tips, and breaking news from the precious metals market.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {insights.map((insight, i) => (
            <motion.article
              key={insight.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-6 hover:border-white/[0.12] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${categoryColors[insight.category]}`}>
                  {iconMap[insight.icon]}
                </div>
                <span className={`text-xs font-medium uppercase tracking-wider ${categoryColors[insight.category].split(" ")[0]}`}>
                  {insight.category}
                </span>
                <span className="text-zinc-600 text-xs ml-auto">{insight.timestamp}</span>
              </div>
              <h3 className="text-white font-semibold mb-2 group-hover:text-amber-400 transition-colors">
                {insight.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{insight.summary}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
