"use client";

import { motion } from "framer-motion";
import { usePriceStore } from "@/store/usePriceStore";

export default function ComparisonStrip() {
  const prices = usePriceStore((s) => s.prices);

  const items = [
    { label: "Gold 22K", value: prices.gold ? Math.round(prices.gold.price * 0.916) : 0, suffix: "/10g" },
    { label: "Gold 24K", value: prices.gold?.price || 0, suffix: "/10g" },
    { label: "Silver", value: prices.silver?.price || 0, suffix: "/kg" },
    { label: "Platinum", value: prices.platinum?.price || 0, suffix: "/10g" },
  ];

  return (
    <section className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-gradient-to-r from-amber-500/5 via-purple-500/5 to-emerald-500/5 border border-white/[0.08] p-6"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {items.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <span className="text-zinc-500 text-xs block mb-1">{item.label}</span>
                <span className="text-white text-xl font-bold">
                  ₹{item.value.toLocaleString("en-IN")}
                </span>
                <span className="text-zinc-600 text-xs block">{item.suffix}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
