"use client";

import { Gem } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-zinc-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center">
                <Gem size={16} className="text-zinc-900" />
              </div>
              <span className="text-lg font-bold text-white">
                Lucent<span className="text-amber-400">Market</span>
              </span>
            </a>
            <p className="text-zinc-500 text-sm leading-relaxed">
              India&apos;s most trusted precious metals price tracker. Live rates, expert insights, and comprehensive tools.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-medium mb-4 text-sm">Metals</h4>
            <ul className="space-y-2.5 text-zinc-500 text-sm">
              <li><a href="#prices" className="hover:text-white transition-colors">Gold Prices</a></li>
              <li><a href="#prices" className="hover:text-white transition-colors">Silver Prices</a></li>
              <li><a href="#prices" className="hover:text-white transition-colors">Platinum Prices</a></li>
              <li><a href="#charts" className="hover:text-white transition-colors">Price Charts</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 text-sm">Tools</h4>
            <ul className="space-y-2.5 text-zinc-500 text-sm">
              <li><a href="#calculator" className="hover:text-white transition-colors">Price Calculator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Purity Guide</a></li>
              <li><a href="#insights" className="hover:text-white transition-colors">Market Insights</a></li>
              <li><a href="#shops" className="hover:text-white transition-colors">Trusted Shops</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 text-sm">Legal</h4>
            <ul className="space-y-2.5 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-xs">
            © {new Date().getFullYear()} LucentMarket. All rights reserved. Prices are indicative.
          </p>
          <div className="flex items-center gap-4 text-zinc-600 text-xs">
            <span>Gold API Partner</span>
            <span>•</span>
            <span>BIS Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
