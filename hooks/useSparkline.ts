"use client";

import { useMemo } from "react";

export function useSparkline(data: number[]) {
  return useMemo(() => {
    if (!data || data.length < 2) return { path: "", min: 0, max: 0, trend: 0 };

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const width = 120;
    const height = 40;
    const stepX = width / (data.length - 1);

    const points = data.map((value, i) => ({
      x: i * stepX,
      y: height - ((value - min) / range) * height,
    }));

    const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
    const trend = data[data.length - 1] - data[0];

    return { path, min, max, trend, points };
  }, [data]);
}
