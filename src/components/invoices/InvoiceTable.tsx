"use client";

import { StatusBadge } from "@/components/ui/StatusBadge";
import { IconDownload } from "@/components/ui/Icons";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Invoice, InvoiceStatus } from "@/lib/mock-data";

type InvoiceTableProps = {
  invoices: Invoice[];
  filter?: InvoiceStatus | "all";
  compact?: boolean;
  query?: string;
};

export function InvoiceTable({
  invoices,
  filter = "all",
  compact = false,
  query = "",
}: InvoiceTableProps) {
  const q = query.trim().toLowerCase();
  const rows = invoices.filter((i) => {
    const statusOk = filter === "all" || i.status === filter;
    const queryOk =
      !q ||
      i.number.toLowerCase().includes(q) ||
      i.client.toLowerCase().includes(q) ||
      i.description.toLowerCase().includes(q);
    return statusOk && queryOk;
  });

  if (rows.length === 0) {
    return (
      <div className="border border-dashed border-line bg-paper/60 px-6 py-16 text-center">
        <p className="font-display text-xl text-forest">No invoices match</p>
        <p className="mt-2 text-sm text-muted">
          Try another filter or clear your search.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-line bg-paper">
      <table className="w-full min-w-[680px] text-left text-sm">
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
            <th className="px-4 py-3 font-medium">Invoice</th>
            <th className="px-4 py-3 font-medium">Client</th>
            {!compact ? (
              <th className="px-4 py-3 font-medium">Issued</th>
            ) : null}
            <th className="px-4 py-3 font-medium">Due</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium text-right">Amount</th>
            <th className="px-4 py-3 font-medium text-right">
              <span className="sr-only">Download</span>
            </th>
          </tr>
        </thead>
        <tbody className="stagger">
          {rows.map((invoice) => (
            <tr
              key={invoice.id}
              className="animate-fade-up border-b border-line/80 last:border-b-0 transition hover:bg-canvas/70"
            >
              <td className="px-4 py-3.5">
                <div className="font-mono text-forest">{invoice.number}</div>
                <div className="mt-0.5 text-xs text-muted">
                  {invoice.description}
                </div>
              </td>
              <td className="px-4 py-3.5 text-forest">{invoice.client}</td>
              {!compact ? (
                <td className="px-4 py-3.5 text-muted">
                  {formatDate(invoice.issuedAt)}
                </td>
              ) : null}
              <td className="px-4 py-3.5 text-muted">
                {formatDate(invoice.dueAt)}
              </td>
              <td className="px-4 py-3.5">
                <StatusBadge status={invoice.status} />
              </td>
              <td className="px-4 py-3.5 text-right font-mono text-forest">
                {formatCurrency(invoice.amountCents)}
              </td>
              <td className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  className="inline-flex rounded-[4px] p-1.5 text-muted transition hover:bg-canvas hover:text-forest"
                  title={`Download ${invoice.number} (demo)`}
                  onClick={() =>
                    alert(
                      `Demo: would download ${invoice.number}.pdf — wire to Stripe/Supabase later.`,
                    )
                  }
                >
                  <IconDownload />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
