export interface Insight {
  id: string;
  title: string;
  summary: string;
  category: "market" | "tip" | "news" | "analysis";
  icon: string; // lucide icon name
  timestamp: string;
}

export const insights: Insight[] = [
  {
    id: "1",
    title: "Gold Hits Record Highs Amid Global Uncertainty",
    summary:
      "Gold prices surged past ₹72,000/10g as geopolitical tensions and central bank buying drive demand for safe-haven assets.",
    category: "market",
    icon: "TrendingUp",
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    title: "Best Time to Buy? Seasonal Trends Revealed",
    summary:
      "Historical data shows July-August typically offers the best prices. Wedding season demand peaks in November-February, pushing prices up 3-5%.",
    category: "tip",
    icon: "Calendar",
    timestamp: "5 hours ago",
  },
  {
    id: "3",
    title: "RBI Increases Gold Reserves by 19 Tonnes",
    summary:
      "The Reserve Bank of India added 19 tonnes of gold to its reserves in Q1, signalling continued confidence in the precious metal.",
    category: "news",
    icon: "Building2",
    timestamp: "1 day ago",
  },
  {
    id: "4",
    title: "Silver Outperforms Gold in Industrial Demand",
    summary:
      "Silver demand from solar panel manufacturing is up 28% YoY. Analysts predict continued industrial-driven price appreciation.",
    category: "analysis",
    icon: "BarChart3",
    timestamp: "1 day ago",
  },
  {
    id: "5",
    title: "Digital Gold vs Physical: What Experts Recommend",
    summary:
      "Financial advisors increasingly recommend digital gold for investment portfolios, citing lower costs and higher liquidity.",
    category: "tip",
    icon: "Smartphone",
    timestamp: "2 days ago",
  },
  {
    id: "6",
    title: "Platinum Demand Rises with EV Catalyst Growth",
    summary:
      "Fuel cell vehicle adoption drives platinum catalyst demand up 15%. Prices expected to strengthen through 2025.",
    category: "analysis",
    icon: "Zap",
    timestamp: "3 days ago",
  },
];
