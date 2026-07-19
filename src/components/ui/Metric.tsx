type MetricProps = {
  label: string;
  value: string;
  hint?: string;
  accent?: boolean;
};

export function Metric({ label, value, hint }: MetricProps) {
  return (
    <div className="border-b border-line py-5 first:pt-0 last:border-b-0 last:pb-0 sm:border-b-0 sm:border-r sm:px-6 sm:py-0 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
        {label}
      </p>
      <p className="mt-2 font-mono text-2xl tracking-tight text-forest tabular-nums sm:text-[1.85rem]">
        {value}
      </p>
      {hint ? <p className="mt-1.5 text-sm text-muted">{hint}</p> : null}
    </div>
  );
}
