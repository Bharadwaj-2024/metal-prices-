"use client";

import { useLivePrices } from "@/hooks/useLivePrices";
import PriceTicker from "@/components/layout/PriceTicker";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import PriceCardsSection from "@/components/sections/PriceCardsSection";
import ComparisonStrip from "@/components/sections/ComparisonStrip";
import CityPriceTable from "@/components/sections/CityPriceTable";
import ChartSection from "@/components/sections/ChartSection";
import CalculatorSection from "@/components/sections/CalculatorSection";
import PurityGuide from "@/components/sections/PurityGuide";
import InsightCards from "@/components/sections/InsightCard";
import FeatureHighlights from "@/components/sections/FeatureHighlights";
import ShopsSection from "@/components/sections/ShopsSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  // Initialize live prices (auto-refetch every 60s)
  useLivePrices();

  return (
    <div className="flex flex-col min-h-screen">
      <PriceTicker />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <PriceCardsSection />
        <ComparisonStrip />
        <CityPriceTable />
        <ChartSection />
        <CalculatorSection />
        <PurityGuide />
        <InsightCards />
        <FeatureHighlights />
        <ShopsSection />
      </main>

      <Footer />
    </div>
  );
}
