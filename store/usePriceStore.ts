"use client";

import { create } from "zustand";

export interface MetalPrice {
  metal: string;
  price: number;
  change: number;
  changePercent: number;
  high24h: number;
  low24h: number;
  timestamp: number;
  sparkline: number[];
}

interface PriceState {
  prices: Record<string, MetalPrice>;
  isLoading: boolean;
  lastUpdated: number | null;
  setPrices: (prices: Record<string, MetalPrice>) => void;
  setLoading: (loading: boolean) => void;
}

export const usePriceStore = create<PriceState>()((set) => ({
  prices: {},
  isLoading: true,
  lastUpdated: null,
  setPrices: (prices) => set({ prices, lastUpdated: Date.now(), isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
}));
