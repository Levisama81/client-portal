"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AppHeader } from "@/components/layout/AppHeader";
import { useAppShell } from "@/components/layout/AppShell";
import { ButtonLink } from "@/components/ui/Button";
import { Metric } from "@/components/ui/Metric";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { IconArrow } from "@/components/ui/Icons";
import { InvoiceTable } from "@/components/invoices/InvoiceTable";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { CollectionRing } from "@/components/dashboard/CollectionRing";
import {
  fetchActivity,
  fetchInvoices,
  fetchRevenueSeries,
} from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import {
  invoiceSummary,
  type ActivityItem,
  type Invoice,
  type RevenuePoint,
} from "@/lib/types";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { openMenu, user } = useAppShell();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [revenue, setRevenue] = useState<RevenuePoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const summary = invoiceSummary(invoices);
  const first = user?.name.split(" ")[0];

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [inv, act, rev] = await Promise.all([
          fetchInvoices(),
          fetchActivity(),
          fetchRevenueSeries(),
        ]);
        if (!cancelled) {
          setInvoices(inv);
          setActivity(act);
          setRevenue(rev);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load dashboard");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-9">
      <AppHeader
        title="Dashboard"
        subtitle={`${greeting()}${first ? `, ${first}` : ""}. Live data from Supabase.`}
        onMenu={openMenu}
        action={
          user?.plan === "pro" ? (
            <ButtonLink href="/invoices" variant="secondary" size="sm">
              Invoices
            </ButtonLink>
          ) : (
            <ButtonLink href="/billing" size="sm" className="gap-1.5">
              Upgrade
              <IconArrow className="h-3.5 w-3.5" />
            </ButtonLink>
          )
        }
      />

      {error ? (
        <p className="border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      ) : null}

      <section className="animate-fade-up border border-line bg-paper px-5 py-2 sm:px-0 sm:py-6">
        <div className="grid sm:grid-cols-3">
          <Metric
            label="Collected"
            value={loading ? "…" : formatCurrency(summary.paid)}
            hint="Paid invoices"
          />
          <Metric
            label="Outstanding"
            value={loading ? "…" : formatCurrency(summary.pending)}
            hint="Awaiting payment"
          />
          <Metric
            label="Overdue"
            value={loading ? "…" : formatCurrency(summary.overdue)}
            hint="Needs follow-up"
          />
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.35fr_0.75fr]">
        <div className="animate-fade-up delay-1 space-y-5">
          <RevenueChart series={revenue} loading={loading} />
          <div>
            <div className="mb-3 flex items-end justify-between">
              <h2 className="font-display text-2xl font-semibold text-forest">
                Recent invoices
              </h2>
              <Link
                href="/invoices"
                className="text-sm font-medium text-forest underline-offset-4 hover:underline"
              >
                View all
              </Link>
            </div>
            <InvoiceTable invoices={invoices.slice(0, 5)} compact />
          </div>
        </div>

        <div className="animate-fade-up delay-2 space-y-5">
          <CollectionRing
            paid={summary.paid}
            pending={summary.pending}
            overdue={summary.overdue}
          />
          <ActivityFeed items={activity} loading={loading} />
          <div className="border border-line bg-paper p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-muted">
              Current plan
            </p>
            <div className="mt-2 flex items-center gap-2">
              <h3 className="font-display text-xl text-forest">
                {user?.plan === "pro" ? "Portico Pro" : "Free"}
              </h3>
              <StatusBadge status={user?.plan === "pro" ? "pro" : "free"} />
            </div>
            <p className="mt-2 text-sm text-muted">
              {user?.plan === "pro"
                ? "Plan stored on your Supabase profile."
                : "Upgrade writes Pro to your profile in Supabase."}
            </p>
            <ButtonLink
              href="/billing"
              variant={user?.plan === "pro" ? "secondary" : "primary"}
              className="mt-4"
              size="sm"
            >
              {user?.plan === "pro" ? "Manage billing" : "See Portico Pro"}
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
