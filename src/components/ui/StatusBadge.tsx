import type { InvoiceStatus } from "@/lib/mock-data";

const styles: Record<
  InvoiceStatus | "active" | "trial" | "churned" | "free" | "pro",
  string
> = {
  paid: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  overdue: "bg-danger/10 text-danger",
  active: "bg-success/10 text-success",
  trial: "bg-forest/10 text-forest",
  churned: "bg-muted/15 text-muted",
  free: "bg-line/60 text-muted",
  pro: "bg-chartreuse/40 text-forest",
};

const labels: Record<string, string> = {
  paid: "Paid",
  pending: "Pending",
  overdue: "Overdue",
  active: "Active",
  trial: "Trial",
  churned: "Churned",
  free: "Free",
  pro: "Pro",
};

export function StatusBadge({
  status,
}: {
  status: InvoiceStatus | "active" | "trial" | "churned" | "free" | "pro";
}) {
  return (
    <span
      className={`inline-flex items-center rounded-[4px] px-2 py-0.5 text-xs font-medium tracking-wide ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
