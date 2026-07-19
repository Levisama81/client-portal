"use client";

import { AppHeader } from "@/components/layout/AppHeader";
import { useAppShell } from "@/components/layout/AppShell";
import { CheckoutForm } from "@/components/billing/CheckoutForm";
import { ButtonLink } from "@/components/ui/Button";

export default function CheckoutPage() {
  const { openMenu } = useAppShell();

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <AppHeader
        title="Checkout"
        subtitle="Complete your mock upgrade to Portico Pro."
        onMenu={openMenu}
        action={
          <ButtonLink href="/billing" variant="ghost" size="sm">
            ← Back
          </ButtonLink>
        }
      />
      <div className="animate-fade-up">
        <CheckoutForm />
      </div>
    </div>
  );
}
