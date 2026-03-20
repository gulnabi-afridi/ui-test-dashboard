"use client";

import { formatNumber } from "@/lib/format";

interface MetricChangeProps {
  current: number;
  old: number | null;
  format?: boolean;
}

export default function MetricChange({ current, old, format }: MetricChangeProps) {
  if (old === null) return null;

  const diff = current - old;
  if (diff === 0) return null;

  const isPositive = diff > 0;
  const display = format ? formatNumber(Math.abs(diff)) : Math.abs(diff).toString();

  return (
    <span
      className={`text-[14px] font-medium ${
        isPositive ? "text-[#067647]" : "text-[#F08700]"
      }`}
    >
      {isPositive ? "+" : "-"}{display}
    </span>
  );
}
