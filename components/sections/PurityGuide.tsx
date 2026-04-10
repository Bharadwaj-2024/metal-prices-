"use client";

import { motion } from "framer-motion";
import { purityLevels } from "@/data/purityData";
import { Gem } from "lucide-react";

export default function PurityGuide() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-3">Gold Purity Guide</h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Understand karats, purity percentages, and which grade is right for your needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {purityLevels.map((level, i) => (
            <motion.div
              key={level.karat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-6 hover:border-amber-500/20 transition-all group"
            >
              {/* Karat Badge */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/20 to-yellow-600/10 flex items-center justify-center border border-amber-500/20 group-hover:border-amber-500/40 transition-colors">
                  <Gem size={20} className="text-amber-400" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-white">{level.karat}K</span>
                  <span className="text-xs text-zinc-500 block">{level.purity}% Pure</span>
                </div>
              </div>

              {/* Purity Bar */}
              <div className="w-full h-2 rounded-full bg-zinc-800 mb-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${level.purity}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-500"
                />
              </div>

              <p className="text-zinc-400 text-sm mb-3 leading-relaxed">{level.description}</p>
              <p className="text-zinc-500 text-xs">
                <span className="text-zinc-600 font-medium">Common use:</span> {level.commonUse}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
