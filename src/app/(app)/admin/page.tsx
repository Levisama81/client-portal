"use client";

import { AppHeader } from "@/components/layout/AppHeader";
import { useAppShell } from "@/components/layout/AppShell";
import { ClientsTable } from "@/components/admin/ClientsTable";
import { MrrBars } from "@/components/admin/MrrBars";
import { Metric } from "@/components/ui/Metric";
import { formatCurrency } from "@/lib/format";
import { CLIENTS, adminMrr } from "@/lib/mock-data";

export default function AdminPage() {
  const { openMenu } = useAppShell();
  const mrr = adminMrr(CLIENTS);
  const active = CLIENTS.filter((c) => c.status === "active").length;
  const pro = CLIENTS.filter((c) => c.plan === "pro").length;
  const trial = CLIENTS.filter((c) => c.status === "trial").length;
  const churned = CLIENTS.filter((c) => c.status === "churned").length;

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <AppHeader
        title="Admin"
        subtitle="Founder snapshot—clients, plans, and monthly revenue at a glance."
        onMenu={openMenu}
      />

      <section className="animate-fade-up border border-line bg-paper px-5 py-2 sm:px-0 sm:py-6">
        <div className="grid sm:grid-cols-4">
          <Metric label="MRR" value={formatCurrency(mrr)} hint="Active plans" />
          <Metric label="Active" value={String(active)} hint="Paying or live" />
          <Metric label="Pro seats" value={String(pro)} hint="On Portico Pro" />
          <Metric label="Trials" value={String(trial)} hint="In evaluation" />
        </div>
      </section>

      <section className="animate-fade-up delay-1 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <MrrBars />
        <div className="border border-forest bg-forest p-6 text-paper">
          <p className="text-xs uppercase tracking-[0.14em] text-chartreuse">
            Plan mix
          </p>
          <h3 className="mt-2 font-display text-2xl">Workspace health</h3>
          <div className="mt-6 space-y-4">
            <MixRow label="Pro" value={pro} total={CLIENTS.length} accent />
            <MixRow label="Trial" value={trial} total={CLIENTS.length} />
            <MixRow label="Churned" value={churned} total={CLIENTS.length} />
          </div>
          <p className="mt-6 text-sm text-paper/55">
            Toggle plans live once Supabase lands. For now this is the review
            story founders care about.
          </p>
        </div>
      </section>

      <section className="animate-fade-up delay-2 space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-forest">
            Clients
          </h2>
          <p className="text-sm text-muted">{CLIENTS.length} workspaces</p>
        </div>
        <ClientsTable clients={CLIENTS} />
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
