"use client";

import { motion } from "framer-motion";
import { Star, Shield, MapPin } from "lucide-react";
import type { Shop } from "@/data/shops";

interface ShopCardProps {
  shop: Shop;
  index: number;
}

export default function ShopCard({ shop, index }: ShopCardProps) {
  const tagColors = {
    budget: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    mid: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    premium: "bg-purple-500/15 text-purple-400 border-purple-500/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -2 }}
      className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-5 hover:border-white/[0.12] transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-white font-semibold text-base">{shop.name}</h4>
          <div className="flex items-center gap-1 mt-1 text-zinc-500 text-xs">
            <MapPin size={12} />
            {shop.city}
          </div>
        </div>
        <div className="flex items-center gap-1">
          {shop.certified && (
            <Shield size={14} className="text-blue-400" />
          )}
          <span className={`text-xs px-2 py-0.5 rounded-full border ${tagColors[shop.priceTag]}`}>
            {shop.priceTag}
          </span>
        </div>
      </div>

      <p className="text-zinc-400 text-sm mb-3">{shop.speciality}</p>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          <Star size={14} className="text-amber-400 fill-amber-400" />
          <span className="text-white text-sm font-medium">{shop.rating}</span>
        </div>
        <span className="text-zinc-600 text-xs">({shop.reviews.toLocaleString()} reviews)</span>
      </div>
    </motion.div>
  );
}
