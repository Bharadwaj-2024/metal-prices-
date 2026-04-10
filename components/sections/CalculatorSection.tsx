"use client";

import { motion } from "framer-motion";
import { usePriceStore } from "@/store/usePriceStore";
import { useCalculator } from "@/hooks/useCalculator";
import { purityLevels } from "@/data/purityData";
import { Calculator, Scale, Percent } from "lucide-react";

export default function CalculatorSection() {
  const goldPrice = usePriceStore((s) => s.prices.gold?.price || 72000);
  const calc = useCalculator(goldPrice);

  return (
    <section id="calculator" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-3">
            Jewellery Price Calculator
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Estimate the total cost of your gold jewellery with purity, weight, making charges, and GST.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Input */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-6 space-y-6">
            {/* Weight */}
            <div>
              <label className="flex items-center gap-2 text-sm text-zinc-400 mb-3">
                <Scale size={14} /> Weight (grams)
              </label>
              <input
                type="range"
                min={1}
                max={100}
                value={calc.weight}
                onChange={(e) => calc.setWeight(+e.target.value)}
                className="w-full accent-amber-500"
              />
              <div className="flex justify-between mt-2 text-sm">
                <span className="text-zinc-500">1g</span>
                <span className="text-white font-semibold text-lg">{calc.weight}g</span>
                <span className="text-zinc-500">100g</span>
              </div>
            </div>

            {/* Purity */}
            <div>
              <label className="flex items-center gap-2 text-sm text-zinc-400 mb-3">
                <Percent size={14} /> Purity (Karat)
              </label>
              <div className="grid grid-cols-2 gap-2">
                {purityLevels.map((p, i) => (
                  <button
                    key={p.karat}
                    onClick={() => calc.setPurityIndex(i)}
                    className={`px-4 py-3 rounded-xl text-sm text-left transition-all border ${
                      calc.purityIndex === i
                        ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                        : "bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:bg-white/[0.05]"
                    }`}
                  >
                    <span className="font-semibold">{p.karat}K</span>
                    <span className="text-xs block mt-0.5 opacity-70">{p.purity}% pure</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Making Charge */}
            <div>
              <label className="flex items-center gap-2 text-sm text-zinc-400 mb-3">
                <Calculator size={14} /> Making Charges: {calc.makingChargePercent}%
              </label>
              <input
                type="range"
                min={5}
                max={25}
                value={calc.makingChargePercent}
                onChange={(e) => calc.setMakingCharge(+e.target.value)}
                className="w-full accent-amber-500"
              />
              <div className="flex justify-between mt-2 text-xs text-zinc-500">
                <span>5%</span>
                <span>25%</span>
              </div>
            </div>
          </div>

          {/* Result */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-6">
            <h3 className="text-white font-semibold text-lg mb-6">Price Breakdown</h3>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between py-3 border-b border-white/[0.05]">
                <span className="text-zinc-400 text-sm">Metal Cost ({calc.purityLabel})</span>
                <span className="text-white font-medium">₹{calc.metalCost.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-white/[0.05]">
                <span className="text-zinc-400 text-sm">Making Charges ({calc.makingChargePercent}%)</span>
                <span className="text-white font-medium">₹{calc.makingCharge.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-white/[0.05]">
                <span className="text-zinc-400 text-sm">GST (3%)</span>
                <span className="text-white font-medium">₹{calc.gst.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-amber-500/10 to-yellow-500/5 border border-amber-500/20 p-6 text-center">
              <span className="text-amber-400/80 text-sm block mb-2">Estimated Total</span>
              <span className="text-3xl font-bold text-white">₹{calc.total.toLocaleString("en-IN")}</span>
              <span className="text-zinc-500 text-xs block mt-2">
                For {calc.weight}g of {calc.purityLabel} gold
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
