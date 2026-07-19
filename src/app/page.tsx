import { Logo } from "@/components/brand/Logo";
import { PortalPreview } from "@/components/brand/PortalPreview";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrow } from "@/components/ui/Icons";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-canvas">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 55% at 85% 15%, #c8f16944, transparent), radial-gradient(ellipse 45% 40% at 5% 90%, #043f2e14, transparent)",
        }}
      />

      <header className="relative z-10 flex items-center justify-between px-5 py-5 md:px-10">
        <Logo />
        <nav className="flex items-center gap-2 sm:gap-3">
          <a
            href="#product"
            className="hidden text-sm text-muted transition hover:text-forest sm:inline"
          >
            Product
          </a>
          <ButtonLink href="/login" variant="secondary" size="sm">
            Sign in
          </ButtonLink>
        </nav>
      </header>

      <main className="relative z-10">
        {/* Hero: brand + one line + CTA + dominant product visual */}
        <section className="mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-7xl items-center gap-10 px-5 pb-16 pt-6 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pb-20">
          <div className="animate-fade-up max-w-xl">
            <h1 className="font-display text-[clamp(3.25rem,10vw,7rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-forest">
              Portico
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted sm:text-xl">
              Your clients&apos; private entrance—calm dashboards, clear
              invoices, one paid plan.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href="/login" size="lg" className="gap-2">
                Enter the portal
                <IconArrow className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/login" variant="ghost" size="lg">
                Try the demo
              </ButtonLink>
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Auth · Billing · Invoices · Admin
            </p>
          </div>

          <div className="animate-fade-up delay-2 relative">
            <div
              className="pointer-events-none absolute -inset-6 -z-10 bg-[radial-gradient(circle_at_center,#c8f16933,transparent_65%)]"
              aria-hidden
            />
            <div className="animate-float">
              <PortalPreview />
            </div>
          </div>
        </section>

        {/* Below fold — one job: prove the product surfaces */}
        <section
          id="product"
          className="border-t border-line bg-paper/60 px-5 py-20 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <p className="animate-fade-up text-xs font-medium uppercase tracking-[0.18em] text-muted">
              Built for review
            </p>
            <h2 className="animate-fade-up delay-1 mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-forest sm:text-4xl">
              The MVP path clients ask for—without the template look.
            </h2>

            <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Sign in",
                  body: "Session-based demo auth. Prefilled credentials, instant access.",
                },
                {
                  step: "02",
                  title: "Run the portal",
                  body: "Dashboard pulse, invoice filters, collection rate, live activity.",
                },
                {
                  step: "03",
                  title: "Upgrade & admin",
                  body: "One Pro plan, mock Stripe checkout, founder-facing MRR view.",
                },
              ].map((item, i) => (
                <article
                  key={item.step}
                  className={`animate-fade-up bg-canvas p-7 transition hover:bg-paper delay-${i + 1}`}
                >
                  <span className="font-mono text-xs text-muted">{item.step}</span>
                  <h3 className="mt-3 font-display text-2xl text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-forest bg-forest px-7 py-8 text-paper sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-2xl tracking-tight sm:text-3xl">
                  Ready to walk a client through it?
                </p>
                <p className="mt-2 text-sm text-paper/65">
                  Demo login works with any password.
                </p>
              </div>
              <ButtonLink href="/login" size="lg">
                Open demo
              </ButtonLink>
            </div>
          </div>
        </section>

        <footer className="flex items-center justify-between px-5 py-8 text-xs text-muted md:px-10">
          <span className="font-display text-sm text-forest">Portico</span>
          <span>UI portfolio piece · Supabase & Stripe next</span>
        </footer>
      </main>
    </div>
  );
}
