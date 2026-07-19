"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { PortalPreview } from "@/components/brand/PortalPreview";
import { Button } from "@/components/ui/Button";
import { IconArrow } from "@/components/ui/Icons";
import { isSignedIn, signIn } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("maya@northwind.studio");
  const [password, setPassword] = useState("portico-demo");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isSignedIn()) router.replace("/dashboard");
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.includes("@")) {
      setError("Enter a valid email to continue.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    signIn(email, password);
    router.push("/dashboard");
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-forest lg:flex lg:flex-col lg:justify-between lg:p-10 xl:p-14">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 10%, #c8f16940, transparent 40%), radial-gradient(circle at 0% 100%, #ffffff10, transparent 45%)",
          }}
        />
        <Logo light href="/" />
        <div className="relative">
          <h1 className="max-w-lg font-display text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-paper xl:text-6xl">
            A quieter door for louder work.
          </h1>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-paper/60">
            Step into the client chamber—invoices, billing, and admin in one
            botanical calm.
          </p>
          <div className="animate-float mt-10 max-w-md origin-bottom-left scale-[0.92]">
            <PortalPreview className="border-white/10" />
          </div>
        </div>
        <p className="relative font-mono text-[11px] uppercase tracking-[0.18em] text-chartreuse/90">
          Demo · any password works
        </p>
      </section>

      <section className="flex flex-col justify-center bg-canvas px-6 py-14 sm:px-12">
        <div className="mx-auto w-full max-w-md animate-fade-up">
          <div className="mb-10 lg:hidden">
            <Logo href="/" />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
            Welcome back
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-forest sm:text-4xl">
            Sign in
          </h2>
          <p className="mt-2 text-muted">
            Prefilled demo account—change the email if you like.
          </p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-5">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-muted">
                Email
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field"
                autoComplete="email"
                required
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-muted">
                Password
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field"
                autoComplete="current-password"
                required
              />
            </label>
            {error ? (
              <p className="text-sm text-danger" role="alert">
                {error}
              </p>
            ) : null}
            <Button
              type="submit"
              size="lg"
              className="w-full gap-2"
              disabled={loading}
            >
              {loading ? "Signing in…" : "Enter Portico"}
              {!loading ? <IconArrow className="h-4 w-4" /> : null}
            </Button>
          </form>

          <div className="mt-8 border border-line bg-paper/80 px-4 py-3 text-xs leading-relaxed text-muted">
            <span className="font-medium text-forest">Tip for demos:</span> walk
            Dashboard → Invoices → Billing checkout → Admin. Plan upgrades
            persist in this browser.
          </div>
        </div>
      </section>
    </div>
  );
}
