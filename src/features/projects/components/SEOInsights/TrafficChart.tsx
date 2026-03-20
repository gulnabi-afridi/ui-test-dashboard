"use client";

import { AreaChart, Area, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { TrafficHistory } from "../../types";
import { formatNumber } from "@/lib/format";

interface TrafficChartProps {
  data: TrafficHistory[];
}

export default function TrafficChart({ data }: TrafficChartProps) {
  return (
    <div className="w-full h-[140px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="trafficGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0080FF" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#0080FF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 14, fill: "#8C8C8C" }}
            tickFormatter={formatNumber}
            width={34}
            tickCount={3}
          />
          <Tooltip
            contentStyle={{
              background: "#fff",
              border: "1px solid #E9EAEB",
              borderRadius: 8,
              fontSize: 12,
            }}
            formatter={(value) => [formatNumber(Number(value)), "Traffic"]}
          />
          <Area
            type="monotone"
            dataKey="TRAFFIC"
            stroke="#0080FF"
            strokeWidth={2}
            fill="url(#trafficGradient)"
            dot={false}
            activeDot={{ r: 4, fill: "#0080FF" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
