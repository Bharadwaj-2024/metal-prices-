"use client";

import { useQuery } from "@tanstack/react-query";
import { usePriceStore, MetalPrice } from "@/store/usePriceStore";
import { useEffect } from "react";

interface PriceResponse {
  source: string;
  timestamp: number;
  gold: MetalPrice;
  silver: MetalPrice;
  platinum: MetalPrice;
}

async function fetchPrices(): Promise<PriceResponse> {
  const res = await fetch("/api/prices");
  if (!res.ok) throw new Error("Failed to fetch prices");
  return res.json();
}

export function useLivePrices() {
  const setPrices = usePriceStore((s) => s.setPrices);
  const setLoading = usePriceStore((s) => s.setLoading);
  const prices = usePriceStore((s) => s.prices);
  const isLoading = usePriceStore((s) => s.isLoading);
  const lastUpdated = usePriceStore((s) => s.lastUpdated);

  const query = useQuery({
    queryKey: ["prices"],
    queryFn: fetchPrices,
    refetchInterval: 60_000,
    staleTime: 30_000,
  });

  useEffect(() => {
    if (query.data) {
      setPrices({
        gold: query.data.gold,
        silver: query.data.silver,
        platinum: query.data.platinum,
      });
    }
    if (query.isLoading) setLoading(true);
  }, [query.data, query.isLoading, setPrices, setLoading]);

  return { prices, isLoading, lastUpdated, refetch: query.refetch, source: query.data?.source };
}
