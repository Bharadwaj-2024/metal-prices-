"use client";

import { useState, useCallback, useMemo } from "react";
import { purityLevels } from "@/data/purityData";

interface CalculatorState {
  weight: number;
  purityIndex: number;
  metalPrice: number;
  makingChargePercent: number;
  gstPercent: number;
}

export function useCalculator(baseGoldPrice: number) {
  const [state, setState] = useState<CalculatorState>({
    weight: 10,
    purityIndex: 1, // 22K default
    metalPrice: baseGoldPrice,
    makingChargePercent: 12,
    gstPercent: 3,
  });

  const setWeight = useCallback((weight: number) => setState((s) => ({ ...s, weight })), []);
  const setPurityIndex = useCallback((i: number) => setState((s) => ({ ...s, purityIndex: i })), []);
  const setMakingCharge = useCallback((p: number) => setState((s) => ({ ...s, makingChargePercent: p })), []);

  const result = useMemo(() => {
    const purity = purityLevels[state.purityIndex];
    const purityFactor = purity.purity / 100;
    const basePrice = (baseGoldPrice || state.metalPrice) * (state.weight / 10);
    const metalCost = basePrice * purityFactor;
    const makingCharge = metalCost * (state.makingChargePercent / 100);
    const subtotal = metalCost + makingCharge;
    const gst = subtotal * (state.gstPercent / 100);
    const total = subtotal + gst;

    return {
      purityLabel: purity.label,
      purityPercent: purity.purity,
      metalCost: Math.round(metalCost),
      makingCharge: Math.round(makingCharge),
      gst: Math.round(gst),
      total: Math.round(total),
    };
  }, [state, baseGoldPrice]);

  return { ...state, ...result, setWeight, setPurityIndex, setMakingCharge };
}
