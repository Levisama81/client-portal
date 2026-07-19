"use client";

import { useMemo, useState } from "react";
import { AppHeader } from "@/components/layout/AppHeader";
import { useAppShell } from "@/components/layout/AppShell";
import { Metric } from "@/components/ui/Metric";
import { IconSearch } from "@/components/ui/Icons";
import { InvoiceTable } from "@/components/invoices/InvoiceTable";
import { formatCurrency } from "@/lib/format";
import { INVOICES, invoiceSummary, type InvoiceStatus } from "@/lib/mock-data";

const FILTERS: { id: InvoiceStatus | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "paid", label: "Paid" },
  { id: "pending", label: "Pending" },
  { id: "overdue", label: "Overdue" },
];

export default function InvoicesPage() {
  const { openMenu } = useAppShell();
  const [filter, setFilter] = useState<InvoiceStatus | "all">("all");
  const [query, setQuery] = useState("");
  const summary = invoiceSummary(INVOICES);

  const counts = useMemo(() => {
    return {
      all: INVOICES.length,
      paid: INVOICES.filter((i) => i.status === "paid").length,
      pending: INVOICES.filter((i) => i.status === "pending").length,
      overdue: INVOICES.filter((i) => i.status === "overdue").length,
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <AppHeader
        title="Invoices"
        subtitle="Track what went out, what’s waiting, and what needs a nudge."
        onMenu={openMenu}
      />

      <section className="animate-fade-up border border-line bg-paper px-5 py-2 sm:px-0 sm:py-6">
        <div className="grid sm:grid-cols-3">
          <Metric label="Paid" value={formatCurrency(summary.paid)} />
          <Metric label="Pending" value={formatCurrency(summary.pending)} />
          <Metric label="Overdue" value={formatCurrency(summary.overdue)} />
        </div>
      </section>

      <div className="animate-fade-up flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-[4px] px-3.5 py-2 text-sm font-medium transition ${
                filter === f.id
                  ? "bg-forest text-paper"
                  : "border border-line bg-paper text-muted hover:border-forest/30 hover:text-forest"
              }`}
            >
              {f.label}
              <span
                className={`ml-1.5 font-mono text-[10px] ${
                  filter === f.id ? "text-chartreuse" : "text-muted/70"
                }`}
              >
                {counts[f.id]}
              </span>
            </button>
          ))}
        </div>
        <label className="relative block w-full sm:w-64">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search invoices…"
            className="field pl-9"
          />
        </label>
      </div>

      <InvoiceTable invoices={INVOICES} filter={filter} query={query} />
    </div>
  );
}
