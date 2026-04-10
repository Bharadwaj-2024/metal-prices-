"use client";

import { motion } from "framer-motion";
import { shops } from "@/data/shops";
import ShopCard from "@/components/ui/ShopCard";

export default function ShopsSection() {
  return (
    <section id="shops" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-3">Trusted Jewellers</h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            BIS-certified jewellery stores across India with verified ratings and customer reviews.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {shops.map((shop, i) => (
            <ShopCard key={shop.id} shop={shop} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
