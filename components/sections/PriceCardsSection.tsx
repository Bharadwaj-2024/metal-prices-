"use client";

import { usePriceStore } from "@/store/usePriceStore";
import PriceCard from "@/components/ui/PriceCard";
import { metalTypes } from "@/data/purityData";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";

export default function PriceCardsSection() {
  const prices = usePriceStore((s) => s.prices);
  const lastUpdated = usePriceStore((s) => s.lastUpdated);

  return (
    <section id="prices" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-3">
            Live Metal Prices
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Real-time prices per 10 grams across gold, silver, and platinum — updated every minute.
          </p>
          {lastUpdated && (
            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-zinc-600">
              <RefreshCw size={12} className="animate-spin" style={{ animationDuration: "3s" }} />
              Last updated: {new Date(lastUpdated).toLocaleTimeString("en-IN")}
            </div>
          )}
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {metalTypes.map((metal) => {
            const data = prices[metal.id];
            if (!data) return null;
            return (
              <PriceCard
                key={metal.id}
                data={data}
                gradient={metal.gradient}
                metalColor={metal.color}
                symbol={metal.symbol}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
