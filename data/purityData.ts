export interface PurityLevel {
  karat: number;
  purity: number; // percentage
  label: string;
  description: string;
  commonUse: string;
}

export const purityLevels: PurityLevel[] = [
  {
    karat: 24,
    purity: 99.9,
    label: "24K — Pure Gold",
    description: "The purest form of gold, with 99.9% gold content. Extremely soft and malleable.",
    commonUse: "Gold bars, coins, and investment-grade bullion",
  },
  {
    karat: 22,
    purity: 91.6,
    label: "22K — Standard Jewellery",
    description: "The most popular purity for Indian jewellery. 91.6% gold mixed with copper/silver for durability.",
    commonUse: "Traditional Indian jewellery, wedding sets, chains",
  },
  {
    karat: 18,
    purity: 75.0,
    label: "18K — Designer Gold",
    description: "75% gold content, offering a good balance of purity and strength for intricate designs.",
    commonUse: "Contemporary jewellery, diamond settings, watches",
  },
  {
    karat: 14,
    purity: 58.3,
    label: "14K — Everyday Wear",
    description: "58.3% gold, highly durable and resistant to scratching. Popular in western markets.",
    commonUse: "Everyday rings, bracelets, affordable fine jewellery",
  },
];

export interface MetalType {
  id: string;
  name: string;
  symbol: string;
  color: string;
  gradient: string;
}

export const metalTypes: MetalType[] = [
  {
    id: "gold",
    name: "Gold",
    symbol: "XAU",
    color: "#F59E0B",
    gradient: "from-amber-400 to-yellow-600",
  },
  {
    id: "silver",
    name: "Silver",
    symbol: "XAG",
    color: "#94A3B8",
    gradient: "from-slate-300 to-zinc-500",
  },
  {
    id: "platinum",
    name: "Platinum",
    symbol: "XPT",
    color: "#A3E635",
    gradient: "from-lime-300 to-emerald-500",
  },
];
