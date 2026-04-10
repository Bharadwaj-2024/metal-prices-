"use client";

import { useCityStore } from "@/store/useCityStore";
import { cities } from "@/data/cities";
import { MapPin, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CitySelector() {
  const { selectedCity, setCity } = useCityStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] transition-colors text-sm text-zinc-300"
      >
        <MapPin size={14} className="text-amber-400" />
        <span>{selectedCity}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 right-0 w-56 max-h-72 overflow-y-auto rounded-xl bg-zinc-900/95 backdrop-blur-xl border border-white/[0.1] shadow-2xl z-50"
          >
            {cities.map((city) => (
              <button
                key={city.name}
                onClick={() => { setCity(city.name); setOpen(false); }}
                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-white/[0.06] transition-colors flex items-center justify-between ${
                  selectedCity === city.name ? "text-amber-400 bg-amber-400/[0.06]" : "text-zinc-300"
                }`}
              >
                <span>{city.name}</span>
                <span className="text-zinc-600 text-xs">{city.state}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
