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
import { getCurrentUser } from "@/lib/auth";
import { formatCurrency } from "@/lib/format";
import { INVOICES, invoiceSummary, type SessionUser } from "@/lib/mock-data";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { openMenu } = useAppShell();
  const [user, setUser] = useState<SessionUser | null>(null);
  const summary = invoiceSummary(INVOICES);
  const first = user?.name.split(" ")[0];

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-9">
      <AppHeader
        title="Dashboard"
        subtitle={`${greeting()}${first ? `, ${first}` : ""}. Here’s the pulse of your portal.`}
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

      <section className="animate-fade-up border border-line bg-paper px-5 py-2 sm:px-0 sm:py-6">
        <div className="grid sm:grid-cols-3">
          <Metric
            label="Collected"
            value={formatCurrency(summary.paid)}
            hint="Paid invoices"
          />
          <Metric
            label="Outstanding"
            value={formatCurrency(summary.pending)}
            hint="Awaiting payment"
          />
          <Metric
            label="Overdue"
            value={formatCurrency(summary.overdue)}
            hint="Needs follow-up"
            accent
          />
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.35fr_0.75fr]">
        <div className="animate-fade-up delay-1 space-y-5">
          <RevenueChart />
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
            <InvoiceTable invoices={INVOICES.slice(0, 5)} compact />
          </div>
        </div>

        <div className="animate-fade-up delay-2 space-y-5">
          <CollectionRing
            paid={summary.paid}
            pending={summary.pending}
            overdue={summary.overdue}
          />
          <ActivityFeed />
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
                ? "Full access unlocked for this demo session."
                : "Upgrade to walk the full billing + admin story."}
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
