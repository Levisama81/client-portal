type CollectionRingProps = {
  paid: number;
  pending: number;
  overdue: number;
};

export function CollectionRing({ paid, pending, overdue }: CollectionRingProps) {
  const total = paid + pending + overdue || 1;
  const rate = Math.round((paid / total) * 100);
  const r = 42;
  const c = 2 * Math.PI * r;
  const paidLen = (paid / total) * c;
  const pendingLen = (pending / total) * c;
  const overdueLen = (overdue / total) * c;

  return (
    <div className="flex h-full flex-col border border-line bg-paper p-5">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
        Collection rate
      </p>
      <div className="relative mx-auto mt-4 flex h-40 w-40 items-center justify-center">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#d5dcc8"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#1a6b45"
            strokeWidth="8"
            strokeDasharray={`${paidLen} ${c - paidLen}`}
            strokeLinecap="butt"
          />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#b87a12"
            strokeWidth="8"
            strokeDasharray={`${pendingLen} ${c - pendingLen}`}
            strokeDashoffset={-paidLen}
          />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#b33a2e"
            strokeWidth="8"
            strokeDasharray={`${overdueLen} ${c - overdueLen}`}
            strokeDashoffset={-(paidLen + pendingLen)}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-3xl tracking-tight text-forest">
            {rate}%
          </span>
          <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
            paid
          </span>
        </div>
      </div>
      <ul className="mt-auto space-y-2 pt-4 text-xs">
        <li className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-muted">
            <span className="h-2 w-2 bg-success" /> Paid
          </span>
        </li>
        <li className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-muted">
            <span className="h-2 w-2 bg-warning" /> Pending
          </span>
        </li>
        <li className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-muted">
            <span className="h-2 w-2 bg-danger" /> Overdue
          </span>
        </li>
      </ul>
    </div>
  );
}
