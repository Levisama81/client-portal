"use client";

import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Client } from "@/lib/mock-data";

export function ClientsTable({ clients }: { clients: Client[] }) {
  return (
    <div className="overflow-x-auto border border-line bg-paper">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
            <th className="px-4 py-3 font-medium">Client</th>
            <th className="px-4 py-3 font-medium">Company</th>
            <th className="px-4 py-3 font-medium">Plan</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Joined</th>
            <th className="px-4 py-3 font-medium text-right">MRR</th>
          </tr>
        </thead>
        <tbody className="stagger">
          {clients.map((client) => (
            <tr
              key={client.id}
              className="animate-fade-up border-b border-line/80 last:border-b-0 transition hover:bg-canvas/60"
            >
              <td className="px-4 py-3.5">
                <div className="font-medium text-forest">{client.name}</div>
                <div className="text-xs text-muted">{client.email}</div>
              </td>
              <td className="px-4 py-3.5 text-forest">{client.company}</td>
              <td className="px-4 py-3.5">
                <StatusBadge status={client.plan} />
              </td>
              <td className="px-4 py-3.5">
                <StatusBadge status={client.status} />
              </td>
              <td className="px-4 py-3.5 text-muted">
                {formatDate(client.joinedAt)}
              </td>
              <td className="px-4 py-3.5 text-right font-mono text-forest">
                {formatCurrency(client.mrrCents)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
