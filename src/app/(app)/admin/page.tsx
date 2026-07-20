"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/AppHeader";
import { useAppShell } from "@/components/layout/AppShell";
import { ClientsTable } from "@/components/admin/ClientsTable";
import { MrrBars } from "@/components/admin/MrrBars";
import { Metric } from "@/components/ui/Metric";
import { fetchClients, fetchRevenueSeries } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import {
  adminMrr,
  type Client,
  type RevenuePoint,
} from "@/lib/types";

export default function AdminPage() {
  const { openMenu } = useAppShell();
  const [clients, setClients] = useState<Client[]>([]);
  const [revenue, setRevenue] = useState<RevenuePoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const mrr = adminMrr(clients);
  const active = clients.filter((c) => c.status === "active").length;
  const pro = clients.filter((c) => c.plan === "pro").length;
  const trial = clients.filter((c) => c.status === "trial").length;
  const churned = clients.filter((c) => c.status === "churned").length;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [c, r] = await Promise.all([
          fetchClients(),
          fetchRevenueSeries(),
        ]);
        if (!cancelled) {
          setClients(c);
          setRevenue(r);
        }
      } catch (e) {
        if (!cancelled)
          setError(e instanceof Error ? e.message : "Failed to load admin");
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
        title="Admin"
        subtitle="Founder snapshot from Supabase—clients, plans, and MRR."
        onMenu={openMenu}
      />

      {error ? (
        <p className="border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      ) : null}

      <section className="animate-fade-up border border-line bg-paper px-5 py-2 sm:px-0 sm:py-6">
        <div className="grid sm:grid-cols-4">
          <Metric
            label="MRR"
            value={loading ? "…" : formatCurrency(mrr)}
            hint="Active plans"
          />
          <Metric
            label="Active"
            value={loading ? "…" : String(active)}
            hint="Paying or live"
          />
          <Metric
            label="Pro seats"
            value={loading ? "…" : String(pro)}
            hint="On Portico Pro"
          />
          <Metric
            label="Trials"
            value={loading ? "…" : String(trial)}
            hint="In evaluation"
          />
        </div>
      </section>

      <section className="animate-fade-up delay-1 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <MrrBars series={revenue} loading={loading} />
        <div className="border border-forest bg-forest p-6 text-paper">
          <p className="text-xs uppercase tracking-[0.14em] text-chartreuse">
            Plan mix
          </p>
          <h3 className="mt-2 font-display text-2xl">Workspace health</h3>
          <div className="mt-6 space-y-4">
            <MixRow
              label="Pro"
              value={pro}
              total={Math.max(clients.length, 1)}
              accent
            />
            <MixRow
              label="Trial"
              value={trial}
              total={Math.max(clients.length, 1)}
            />
            <MixRow
              label="Churned"
              value={churned}
              total={Math.max(clients.length, 1)}
            />
          </div>
          <p className="mt-6 text-sm text-paper/55">
            Client rows live in Supabase. Plan toggles can be wired next.
          </p>
        </div>
      </section>

      <section className="animate-fade-up delay-2 space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-forest">
            Clients
          </h2>
          <p className="text-sm text-muted">
            {loading ? "…" : `${clients.length} workspaces`}
          </p>
        </div>
        {loading ? (
          <p className="text-sm text-muted">Loading clients…</p>
        ) : (
          <ClientsTable clients={clients} />
        )}
      </section>
    </div>
  );
}

function MixRow({
  label,
  value,
  total,
  accent,
}: {
  label: string;
  value: number;
  total: number;
  accent?: boolean;
}) {
  const pct = Math.round((value / total) * 100);
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="text-paper/75">{label}</span>
        <span className="font-mono text-paper">
          {value} · {pct}%
        </span>
      </div>
      <div className="h-1.5 overflow-hidden bg-white/10">
        <div
          className={`h-full transition-all duration-700 ${
            accent ? "bg-chartreuse" : "bg-paper/50"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
