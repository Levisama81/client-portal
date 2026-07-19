import { ButtonLink } from "@/components/ui/Button";
import { IconCheck } from "@/components/ui/Icons";
import { PLAN } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";

type PlanCardProps = {
  currentPlan: "free" | "pro";
};

export function PlanCard({ currentPlan }: PlanCardProps) {
  const isPro = currentPlan === "pro";

  return (
    <div className="relative overflow-hidden border border-forest bg-forest text-paper">
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-chartreuse/15"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-white/5"
        aria-hidden
      />
      <div className="relative grid gap-8 p-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:p-10">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-chartreuse">
            One paid plan
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {PLAN.name}
          </h2>
          <p className="mt-3 max-w-md text-paper/70">
            Everything a founder needs to run client work: invoices, billing,
            and a calm admin surface—without the bloat.
          </p>
          <ul className="mt-7 space-y-3">
            {PLAN.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-chartreuse" />
                <span className="text-paper/90">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-4xl tracking-tight text-chartreuse">
              {formatCurrency(PLAN.priceCents)}
            </span>
            <span className="text-sm text-paper/55">/ month</span>
          </div>
          <p className="mt-2 text-sm text-paper/55">
            Cancel anytime. Mock checkout for client demos.
          </p>
          {isPro ? (
            <div className="mt-6 flex items-center gap-2 rounded-[4px] border border-chartreuse/40 bg-chartreuse/15 px-4 py-3 text-sm text-chartreuse">
              <IconCheck className="h-4 w-4" />
              You&apos;re on Portico Pro
            </div>
          ) : (
            <ButtonLink
              href="/billing/checkout"
              className="mt-6 w-full"
              size="lg"
            >
              Upgrade to Pro
            </ButtonLink>
          )}
        </div>
      </div>
    </div>
  );
}
