"use client";

import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/components/layout/AppHeader";
import { useAppShell } from "@/components/layout/AppShell";
import { Metric } from "@/components/ui/Metric";
import { IconSearch } from "@/components/ui/Icons";
import { InvoiceTable } from "@/components/invoices/InvoiceTable";
import { fetchInvoices } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import {
  invoiceSummary,
  type Invoice,
  type InvoiceStatus,
} from "@/lib/types";

const FILTERS: { id: InvoiceStatus | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "paid", label: "Paid" },
  { id: "pending", label: "Pending" },
  { id: "overdue", label: "Overdue" },
];

export default function InvoicesPage() {
  const { openMenu } = useAppShell();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [filter, setFilter] = useState<InvoiceStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const summary = invoiceSummary(invoices);

  const counts = useMemo(
    () => ({
      all: invoices.length,
      paid: invoices.filter((i) => i.status === "paid").length,
      pending: invoices.filter((i) => i.status === "pending").length,
      overdue: invoices.filter((i) => i.status === "overdue").length,
    }),
    [invoices],
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const rows = await fetchInvoices();
        if (!cancelled) setInvoices(rows);
      } catch (e) {
        if (!cancelled)
          setError(e instanceof Error ? e.message : "Failed to load invoices");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <AppHeader
        title="Invoices"
        subtitle="Live invoice list from your Supabase project."
        onMenu={openMenu}
      />

      {error ? (
        <p className="border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      ) : null}

      <section className="animate-fade-up border border-line bg-paper px-5 py-2 sm:px-0 sm:py-6">
        <div className="grid sm:grid-cols-3">
          <Metric
            label="Paid"
            value={loading ? "…" : formatCurrency(summary.paid)}
          />
          <Metric
            label="Pending"
            value={loading ? "…" : formatCurrency(summary.pending)}
          />
          <Metric
            label="Overdue"
            value={loading ? "…" : formatCurrency(summary.overdue)}
          />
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

      {loading ? (
        <p className="text-sm text-muted">Loading invoices…</p>
      ) : (
        <InvoiceTable invoices={invoices} filter={filter} query={query} />
      )}
    </div>
  );
}
