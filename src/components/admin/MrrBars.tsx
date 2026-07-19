"use client";

import { REVENUE_SERIES } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";

export function MrrBars() {
  const max = Math.max(...REVENUE_SERIES.map((d) => d.cents));

  return (
    <div className="border border-line bg-paper p-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
            Revenue trend
          </p>
          <p className="mt-1 font-display text-xl text-forest">Last 7 months</p>
        </div>
        <p className="font-mono text-sm text-forest">
          {formatCurrency(REVENUE_SERIES[REVENUE_SERIES.length - 1].cents)}
        </p>
      </div>
      <div className="mt-6 flex h-36 items-end gap-2">
        {REVENUE_SERIES.map((d, i) => {
          const h = Math.max(12, (d.cents / max) * 100);
          return (
            <div key={d.month} className="flex flex-1 flex-col items-center gap-2">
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
