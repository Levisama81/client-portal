"use client";

import { AppHeader } from "@/components/layout/AppHeader";
import { useAppShell } from "@/components/layout/AppShell";
import { ButtonLink } from "@/components/ui/Button";
import { IconCheck } from "@/components/ui/Icons";

export default function BillingSuccessPage() {
  const { openMenu } = useAppShell();

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <AppHeader
        title="You're in"
        subtitle="Portico Pro is active on this demo session."
        onMenu={openMenu}
      />
      <div className="animate-fade-up border border-forest bg-forest p-8 text-paper sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-[4px] bg-chartreuse px-2.5 py-1 text-xs font-medium uppercase tracking-[0.14em] text-forest">
          <IconCheck className="h-3.5 w-3.5" />
          Payment confirmed
        </span>
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Welcome to Portico Pro
        </h2>
        <p className="mt-3 max-w-sm text-paper/70">
          Your plan badge updated across the app. Pro is stored on your
          Supabase profile—show a client the admin view next.
        </p>
        <ul className="mt-6 space-y-2 text-sm text-paper/75">
          {[
            "Pro badge in the top bar",
            "Billing shows active plan",
            "Admin MRR story unlocked",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <IconCheck className="h-4 w-4 text-chartreuse" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/dashboard">Go to dashboard</ButtonLink>
          <ButtonLink href="/admin" variant="secondary">
            Open admin
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
