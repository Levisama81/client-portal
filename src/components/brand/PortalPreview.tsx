import { formatCurrency } from "@/lib/format";

/** Decorative product preview for landing / login — not interactive */
export function PortalPreview({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden border border-line bg-paper shadow-[0_24px_60px_-28px_rgba(4,63,46,0.45)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-line bg-forest px-4 py-3">
        <span className="h-2 w-2 rounded-[2px] bg-chartreuse" />
        <span className="font-display text-sm tracking-tight text-paper">
          Portico
        </span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-paper/45">
          live preview
        </span>
      </div>
      <div className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[5.5rem_1fr]">
        <div className="space-y-2 border-r border-line bg-forest/95 px-2 py-4">
          {["Dash", "Inv", "Bill", "Admin"].map((label, i) => (
            <div
              key={label}
              className={`rounded-[3px] px-1.5 py-1.5 text-center text-[9px] uppercase tracking-wider ${
                i === 0
                  ? "bg-chartreuse text-forest"
                  : "text-paper/50"
              }`}
            >
              {label}
            </div>
          ))}
        </div>
        <div className="bg-canvas p-3 sm:p-4">
          <p className="font-display text-lg text-forest sm:text-xl">Dashboard</p>
          <p className="mt-0.5 text-[10px] text-muted">Northwind Studio</p>
          <div className="mt-3 grid grid-cols-3 gap-px border border-line bg-line">
            {[
              { l: "Collected", v: formatCurrency(2160000) },
              { l: "Open", v: formatCurrency(1360000) },
              { l: "Overdue", v: formatCurrency(890000) },
            ].map((m) => (
              <div key={m.l} className="bg-paper px-2 py-2.5">
                <p className="text-[8px] uppercase tracking-wider text-muted">
                  {m.l}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-forest sm:text-xs">
                  {m.v}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3 border border-line bg-paper p-2.5">
            <svg
              viewBox="0 0 120 36"
              className="h-12 w-full"
              preserveAspectRatio="none"
              aria-hidden
            >
              <polyline
                points="0,28 20,22 40,24 60,14 80,16 100,8 120,10"
                fill="none"
                stroke="#043f2e"
                strokeWidth="1.5"
              />
              <polyline
                points="0,36 20,28 40,30 60,18 80,20 100,12 120,14 120,36 0,36"
                fill="#043f2e"
                opacity="0.08"
              />
            </svg>
          </div>
          <div className="mt-3 space-y-1.5">
            {[
              { n: "PRT-1066", s: "Pending", a: "$4,800" },
              { n: "PRT-1063", s: "Paid", a: "$2,100" },
              { n: "PRT-1059", s: "Pending", a: "$5,600" },
            ].map((row) => (
              <div
                key={row.n}
                className="flex items-center justify-between border border-line/80 bg-paper px-2 py-1.5 text-[10px]"
              >
                <span className="font-mono text-forest">{row.n}</span>
                <span className="text-muted">{row.s}</span>
                <span className="font-mono text-forest">{row.a}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
