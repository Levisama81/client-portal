"use client";

import { formatCurrency } from "@/lib/format";
import type { RevenuePoint } from "@/lib/types";

type RevenueChartProps = {
  series: RevenuePoint[];
  loading?: boolean;
  className?: string;
};

export function RevenueChart({
  series,
  loading,
  className = "",
}: RevenueChartProps) {
  if (loading || series.length === 0) {
    return (
      <div className={`border border-line bg-paper px-5 py-10 ${className}`}>
        <p className="text-sm text-muted">
          {loading ? "Loading revenue…" : "No revenue data yet"}
        </p>
      </div>
    );
  }

  const max = Math.max(...series.map((d) => d.cents));
  const points = series
    .map((d, i) => {
      const x = (i / (series.length - 1)) * 100;
      const y = 100 - (d.cents / max) * 78 - 8;
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,100 ${points} 100,100`;
  const latest = series[series.length - 1];
  const prev = series[series.length - 2] ?? latest;
  const delta =
    prev.cents === 0 ? 0 : ((latest.cents - prev.cents) / prev.cents) * 100;

  return (
    <div className={`border border-line bg-paper ${className}`}>
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
            Collected revenue
          </p>
          <p className="mt-1 font-mono text-2xl tracking-tight text-forest">
            {formatCurrency(latest.cents)}
          </p>
        </div>
        <span className="rounded-[4px] bg-chartreuse/50 px-2 py-1 font-mono text-xs text-forest">
          {delta >= 0 ? "+" : ""}
          {delta.toFixed(1)}% MoM
        </span>
      </div>
      <div className="relative px-3 pb-2 pt-4">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-40 w-full overflow-visible"
          role="img"
          aria-label="Revenue over recent months"
        >
          <defs>
            <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#043f2e" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#043f2e" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[25, 50, 75].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="#d5dcc8"
              strokeWidth="0.4"
            />
          ))}
          <polygon points={areaPoints} fill="url(#revFill)" />
          <polyline
            className="chart-line"
            points={points}
            fill="none"
            stroke="#043f2e"
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          {series.map((d, i) => {
            const x = (i / (series.length - 1)) * 100;
            const y = 100 - (d.cents / max) * 78 - 8;
            return (
              <circle
                key={d.month}
                cx={x}
                cy={y}
                r="1.4"
                fill="#c8f169"
                stroke="#043f2e"
                strokeWidth="0.6"
              />
            );
          })}
        </svg>
        <div className="mt-1 flex justify-between px-1 pb-3 text-[10px] uppercase tracking-[0.12em] text-muted">
          {series.map((d) => (
            <span key={d.month}>{d.month}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
