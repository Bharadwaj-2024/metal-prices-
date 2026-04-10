"use client";

import { motion } from "framer-motion";
import { usePriceStore } from "@/store/usePriceStore";
import { cities } from "@/data/cities";
import { useCityStore } from "@/store/useCityStore";
import { MapPin } from "lucide-react";

export default function CityPriceTable() {
  const prices = usePriceStore((s) => s.prices);
  const selectedCity = useCityStore((s) => s.selectedCity);
  const gold = prices.gold;

  if (!gold) return null;

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-3">
            Gold Prices Across India
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            City-wise 22K and 24K gold prices per 10 grams. Your city is highlighted.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="text-left px-6 py-4 text-xs text-zinc-500 font-medium uppercase tracking-wider">
                    City
                  </th>
                  <th className="text-right px-6 py-4 text-xs text-zinc-500 font-medium uppercase tracking-wider">
                    24K (per 10g)
                  </th>
                  <th className="text-right px-6 py-4 text-xs text-zinc-500 font-medium uppercase tracking-wider">
                    22K (per 10g)
                  </th>
                  <th className="text-right px-6 py-4 text-xs text-zinc-500 font-medium uppercase tracking-wider">
                    18K (per 10g)
                  </th>
                </tr>
              </thead>
              <tbody>
                {cities.map((city, i) => {
                  const price24k = gold.price + city.offset;
                  const price22k = Math.round(price24k * 0.916);
                  const price18k = Math.round(price24k * 0.75);
                  const isSelected = city.name === selectedCity;

                  return (
                    <motion.tr
                      key={city.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.03 }}
                      className={`border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors ${
                        isSelected ? "bg-amber-500/[0.06]" : ""
                      }`}
                    >
                      <td className="px-6 py-3.5">
                        <span className="flex items-center gap-2 text-sm">
                          {isSelected && <MapPin size={14} className="text-amber-400" />}
                          <span className={isSelected ? "text-amber-400 font-semibold" : "text-white"}>
                            {city.name}
                          </span>
                          <span className="text-zinc-600 text-xs">{city.state}</span>
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right text-sm text-white font-medium">
                        ₹{price24k.toLocaleString("en-IN")}
                      </td>
                      <td className="px-6 py-3.5 text-right text-sm text-zinc-300">
                        ₹{price22k.toLocaleString("en-IN")}
                      </td>
                      <td className="px-6 py-3.5 text-right text-sm text-zinc-400">
                        ₹{price18k.toLocaleString("en-IN")}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
