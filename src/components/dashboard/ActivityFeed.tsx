import type { ActivityItem } from "@/lib/types";

const toneDot: Record<ActivityItem["tone"], string> = {
  paid: "bg-success",
  pending: "bg-warning",
  overdue: "bg-danger",
  system: "bg-forest/40",
};

type ActivityFeedProps = {
  items: ActivityItem[];
  loading?: boolean;
};

export function ActivityFeed({ items, loading }: ActivityFeedProps) {
  return (
    <div className="border border-line bg-paper">
      <div className="border-b border-line px-5 py-4">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
          Activity
        </p>
        <h3 className="mt-1 font-display text-xl text-forest">What’s moving</h3>
      </div>
      {loading ? (
        <p className="px-5 py-8 text-sm text-muted">Loading activity…</p>
      ) : items.length === 0 ? (
        <p className="px-5 py-8 text-sm text-muted">No activity yet</p>
      ) : (
        <ul className="stagger divide-y divide-line">
          {items.map((item) => (
            <li
              key={item.id}
              className="animate-fade-up flex gap-3 px-5 py-3.5 transition hover:bg-canvas/50"
            >
              <span
                className={`mt-1.5 h-2 w-2 shrink-0 rounded-[2px] ${toneDot[item.tone]}`}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="truncate text-sm font-medium text-forest">
                    {item.title}
                  </p>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted">
                    {item.time}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-muted">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
