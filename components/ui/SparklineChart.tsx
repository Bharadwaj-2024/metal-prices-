"use client";

import { useSparkline } from "@/hooks/useSparkline";

interface SparklineChartProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  className?: string;
}

export default function SparklineChart({
  data,
  width = 120,
  height = 40,
  color,
  className = "",
}: SparklineChartProps) {
  const { path, trend } = useSparkline(data);

  if (!data || data.length < 2) return null;

  const strokeColor = color || (trend >= 0 ? "#34d399" : "#fb7185");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={className}
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id={`grad-${strokeColor}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.3" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`${path} L ${width} ${height} L 0 ${height} Z`}
        fill={`url(#grad-${strokeColor})`}
      />
      <path
        d={path}
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
