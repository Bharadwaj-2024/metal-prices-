"use client";

import { motion } from "framer-motion";
import { Activity, Globe, Bell, Shield, BarChart3, Smartphone } from "lucide-react";

const features = [
  {
    icon: <Activity size={22} />,
    title: "Live Price Updates",
    description: "Prices refresh every 60 seconds from multiple global data sources.",
    color: "text-emerald-400 bg-emerald-500/10",
  },
  {
    icon: <Globe size={22} />,
    title: "16+ Indian Cities",
    description: "City-wise gold prices with regional offsets for accurate local pricing.",
    color: "text-blue-400 bg-blue-500/10",
  },
  {
    icon: <BarChart3 size={22} />,
    title: "Interactive Charts",
    description: "Historical trends with selectable timeframes and metal types.",
    color: "text-purple-400 bg-purple-500/10",
  },
  {
    icon: <Shield size={22} />,
    title: "BIS Certified Data",
    description: "All prices reference Bureau of Indian Standards certified rates.",
    color: "text-amber-400 bg-amber-500/10",
  },
  {
    icon: <Bell size={22} />,
    title: "Price Alerts",
    description: "Set custom alerts to get notified when prices hit your target.",
    color: "text-rose-400 bg-rose-500/10",
  },
  {
    icon: <Smartphone size={22} />,
    title: "Mobile Optimised",
    description: "Fully responsive design that works seamlessly on any device.",
    color: "text-cyan-400 bg-cyan-500/10",
  },
];

export default function FeatureHighlights() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-3">Why Lucent Market?</h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            The most comprehensive precious metals dashboard, built for Indian investors and jewellery buyers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-6 hover:border-white/[0.12] transition-all"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                {f.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
