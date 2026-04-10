"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface PriceFlashProps {
  change: number;
  children: React.ReactNode;
}

export default function PriceFlash({ change, children }: PriceFlashProps) {
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 600);
    return () => clearTimeout(t);
  }, [change]);

  const color = change > 0 ? "rgba(52,211,153,0.2)" : change < 0 ? "rgba(251,113,133,0.2)" : "rgba(0,0,0,0)";

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={change}
        initial={{ backgroundColor: flash ? color : "rgba(0,0,0,0)" }}
        animate={{ backgroundColor: "rgba(0,0,0,0)" }}
        transition={{ duration: 0.6 }}
        className="rounded-lg"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
