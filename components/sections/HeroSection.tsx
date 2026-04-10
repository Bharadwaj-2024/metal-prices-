"use client";

import { motion } from "framer-motion";
import { usePriceStore } from "@/store/usePriceStore";
import CountUpNumber from "@/components/ui/CountUpNumber";
import SmartIndicator from "@/components/ui/SmartIndicator";
import { ArrowRight, Sparkles, Shield, Clock } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

/* ---- Particle Background ---- */
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; r: number; dx: number; dy: number; alpha: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 158, 11, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(animate);
    }
    animate();
  }, []);

  useEffect(() => {
    draw();
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

/* ---- Hero Section ---- */
export default function HeroSection() {
  const prices = usePriceStore((s) => s.prices);
  const gold = prices.gold;

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.08),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(168,85,247,0.05),transparent_60%)]" />
      <ParticleBackground />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium mb-6"
            >
              <Sparkles size={12} />
              Live Precious Metal Prices
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              Track Gold &amp;{" "}
              <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
                Precious Metals
              </span>{" "}
              in Real Time
            </h1>

            <p className="text-lg text-zinc-400 max-w-xl mb-8 leading-relaxed">
              Live prices from 16+ Indian cities, detailed purity guides, price calculator, and expert market insights — all in one beautiful dashboard.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#prices"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-900 font-semibold text-sm hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300 hover:scale-[1.02]"
              >
                View Live Prices
                <ArrowRight size={16} />
              </a>
              <a
                href="#calculator"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.05] border border-white/[0.1] text-white font-medium text-sm hover:bg-white/[0.08] transition-all"
              >
                Price Calculator
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-6 text-xs text-zinc-500">
              <span className="flex items-center gap-1.5">
                <Shield size={14} className="text-emerald-400" />
                BIS Certified Data
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-blue-400" />
                Updated Every Minute
              </span>
            </div>
          </motion.div>

          {/* Right - Live Price Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:block"
          >
            {gold && (
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-amber-500/20 to-purple-500/10 rounded-3xl blur-2xl" />
                <div className="relative rounded-3xl bg-zinc-900/80 backdrop-blur-xl border border-white/[0.08] p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-xl font-bold text-zinc-900">
                        Au
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-xl">Gold 24K</h3>
                        <span className="text-zinc-500 text-sm">XAU · per 10 grams</span>
                      </div>
                    </div>
                    <SmartIndicator change={gold.change} changePercent={gold.changePercent} size="lg" />
                  </div>

                  <div className="mb-6">
                    <CountUpNumber
                      value={gold.price}
                      prefix="₹"
                      className="text-5xl font-bold text-white tracking-tight"
                    />
                    <p className="text-zinc-500 mt-2 text-sm">
                      {gold.change > 0 ? "+" : ""}₹{gold.change.toLocaleString("en-IN")} today
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-white/[0.03] p-4 border border-white/[0.05]">
                      <span className="text-zinc-500 text-xs block mb-1">24h High</span>
                      <span className="text-white font-semibold">₹{gold.high24h.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] p-4 border border-white/[0.05]">
                      <span className="text-zinc-500 text-xs block mb-1">24h Low</span>
                      <span className="text-white font-semibold">₹{gold.low24h.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
