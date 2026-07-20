"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/AppHeader";
import { useAppShell } from "@/components/layout/AppShell";
import { PlanCard } from "@/components/billing/PlanCard";
import { IconCheck } from "@/components/ui/Icons";
import type { PlanId } from "@/lib/types";

export default function BillingPage() {
  const { openMenu, user, refreshUser } = useAppShell();
  const [plan, setPlanState] = useState<PlanId>("free");

  useEffect(() => {
    setPlanState(user?.plan ?? "free");
  }, [user]);

  useEffect(() => {
    void refreshUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refresh once on mount
  }, []);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <AppHeader
        title="Billing"
        subtitle="One paid plan. Upgrade writes Pro to your Supabase profile."
        onMenu={openMenu}
      />
      <div className="animate-fade-up">
        <PlanCard currentPlan={plan} />
      </div>

      <div className="animate-fade-up delay-1 grid gap-4 sm:grid-cols-3">
        {[
          "Checkout updates profiles.plan",
          "Auth session via Supabase",
          "Stripe can replace mock later",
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
