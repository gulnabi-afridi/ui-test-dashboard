"use client";

interface DomainRatingGaugeProps {
  value: number;
  max?: number;
}

export default function DomainGauge({ value, max = 100 }: DomainRatingGaugeProps) {
  const percentage = value / max;
  const angle = percentage * 180;

  const radius = 80;
  const cx = 100;
  const cy = 100;
  const strokeWidth = 18;

  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const startAngle = 180;
  const endAngle = startAngle - angle;

  const x1 = cx + radius * Math.cos(toRad(startAngle));
  const y1 = cy - radius * Math.sin(toRad(startAngle));
  const x2 = cx + radius * Math.cos(toRad(endAngle));
  const y2 = cy - radius * Math.sin(toRad(endAngle));

  const bgX = cx + radius * Math.cos(toRad(0));
  const bgY = cy - radius * Math.sin(toRad(0));

  const largeArc = angle > 180 ? 1 : 0;

  return (
    <svg
      width="100%"
      viewBox="0 0 200 118"
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E9EAEB" />
          <stop offset="100%" stopColor="#E9EAEB" />
        </linearGradient>
        <linearGradient id="valueGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(0,128,255,0.15)" />
          <stop offset="100%" stopColor="#0080FF" />
        </linearGradient>
      </defs>

      <path
        d={`M ${x1} ${y1} A ${radius} ${radius} 0 1 1 ${bgX} ${bgY}`}
        fill="none"
        stroke="url(#bgGradient)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {angle > 0 && (
        <path
          d={`M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`}
          fill="none"
          stroke="url(#valueGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
