"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { IconCheck } from "@/components/ui/Icons";
import { setPlan } from "@/lib/auth";
import { PLAN } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";

export function CheckoutForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [card, setCard] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("12 / 28");
  const [cvc, setCvc] = useState("424");
  const [name, setName] = useState("Maya Chen");
  const [step, setStep] = useState<"form" | "processing">("form");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStep("processing");
    await new Promise((r) => setTimeout(r, 1400));
    setPlan("pro");
    router.push("/billing/success");
  }

  if (step === "processing") {
    return (
      <div className="flex flex-col items-center justify-center border border-line bg-paper px-6 py-20 text-center">
        <span className="h-2 w-2 animate-pulse-soft rounded-[2px] bg-forest" />
        <p className="mt-4 font-display text-2xl text-forest">
          Confirming payment…
        </p>
        <p className="mt-2 text-sm text-muted">Talking to mock Stripe</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        onSubmit={handleSubmit}
        className="border border-line bg-paper p-6 sm:p-8"
      >
        <div className="mb-8 border-b border-line pb-6">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">
            Mock Stripe checkout
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-forest">
            Payment details
          </h2>
        </div>

        <div className="space-y-5">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-muted">
              Cardholder
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field"
              required
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-muted">
              Card number
            </span>
            <input
              value={card}
              onChange={(e) => setCard(e.target.value)}
              className="field font-mono"
              required
            />
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-muted">
                Expiry
              </span>
              <input
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className="field font-mono"
                required
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-muted">
                CVC
              </span>
              <input
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                className="field font-mono"
                required
              />
            </label>
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="mt-8 w-full"
          disabled={loading}
        >
          Pay {formatCurrency(PLAN.priceCents)}
        </Button>
        <p className="mt-3 text-center text-xs text-muted">
          Demo only — no real charge. Test card UI.
        </p>
      </form>

      <aside className="border border-forest bg-forest p-6 text-paper sm:p-8">
        <p className="text-xs uppercase tracking-[0.14em] text-chartreuse">
          Order summary
        </p>
        <h3 className="mt-2 font-display text-2xl">{PLAN.name}</h3>
        <div className="mt-6 flex items-baseline justify-between border-b border-white/15 pb-4">
          <span className="text-paper/65">Monthly</span>
          <span className="font-mono text-xl text-chartreuse">
            {formatCurrency(PLAN.priceCents)}
          </span>
        </div>
        <ul className="mt-5 space-y-2.5">
          {PLAN.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-paper/80">
              <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-chartreuse" />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex items-center justify-between font-medium">
          <span>Due today</span>
          <span className="font-mono text-xl">
            {formatCurrency(PLAN.priceCents)}
          </span>
        </div>
      </aside>
    </div>
  );
}
