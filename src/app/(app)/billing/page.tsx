"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/AppHeader";
import { useAppShell } from "@/components/layout/AppShell";
import { PlanCard } from "@/components/billing/PlanCard";
import { IconCheck } from "@/components/ui/Icons";
import { getPlan } from "@/lib/auth";
import type { PlanId } from "@/lib/mock-data";

export default function BillingPage() {
  const { openMenu } = useAppShell();
  const [plan, setPlanState] = useState<PlanId>("free");

  useEffect(() => {
    setPlanState(getPlan());
  }, []);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <AppHeader
        title="Billing"
        subtitle="One paid plan. No maze of tiers—just Portico Pro."
        onMenu={openMenu}
      />
      <div className="animate-fade-up">
        <PlanCard currentPlan={plan} />
      </div>

      <div className="animate-fade-up delay-1 grid gap-4 sm:grid-cols-3">
        {[
          "Mock Stripe checkout",
          "Plan persists in browser",
          "Ready for real Stripe later",
        ].map((text) => (
          <div
            key={text}
            className="flex items-start gap-2.5 border border-line bg-paper px-4 py-3 text-sm text-muted"
          >
            <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            {text}
          </div>
        ))}
      </div>
    </div>
  );
}
