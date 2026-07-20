"use client";

import { formatCurrency } from "@/lib/format";
import type { RevenuePoint } from "@/lib/types";

type MrrBarsProps = {
  series: RevenuePoint[];
  loading?: boolean;
};

export function MrrBars({ series, loading }: MrrBarsProps) {
  if (loading || series.length === 0) {
    return (
      <div className="border border-line bg-paper p-5">
        <p className="text-sm text-muted">
          {loading ? "Loading revenue…" : "No revenue data"}
        </p>
      </div>
    );
  }

  const max = Math.max(...series.map((d) => d.cents));

  return (
    <div className="border border-line bg-paper p-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
            Revenue trend
          </p>
          <p className="mt-1 font-display text-xl text-forest">
            Last {series.length} months
          </p>
        </div>
        <p className="font-mono text-sm text-forest">
          {formatCurrency(series[series.length - 1].cents)}
        </p>
      </div>
      <div className="mt-6 flex h-36 items-end gap-2">
        {series.map((d, i) => {
          const h = Math.max(12, (d.cents / max) * 100);
          return (
            <div
              key={d.month}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <div className="flex h-28 w-full items-end">
                <div
                  className="chart-bar w-full bg-forest transition hover:bg-ink"
                  style={{
                    height: `${h}%`,
                    animationDelay: `${i * 0.06}s`,
                  }}
                  title={formatCurrency(d.cents)}
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-muted">
                {d.month}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
