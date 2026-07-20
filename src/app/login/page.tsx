"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { PortalPreview } from "@/components/brand/PortalPreview";
import { Button } from "@/components/ui/Button";
import { IconArrow } from "@/components/ui/Icons";
import { isSignedIn, signIn, signUp } from "@/lib/auth";

type Mode = "signin" | "signup";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      if (await isSignedIn()) router.replace("/dashboard");
    })();
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result =
      mode === "signin"
        ? await signIn(email, password)
        : await signUp(email, password, fullName, company);

    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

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
            Supabase auth + live invoices, billing, and admin—ready for client
            demos.
          </p>
          <div className="animate-float mt-10 max-w-md origin-bottom-left scale-[0.92]">
            <PortalPreview className="border-white/10" />
          </div>
        </div>
        <p className="relative font-mono text-[11px] uppercase tracking-[0.18em] text-chartreuse/90">
          Powered by Supabase
        </p>
      </section>

      <section className="flex flex-col justify-center bg-canvas px-6 py-14 sm:px-12">
        <div className="mx-auto w-full max-w-md animate-fade-up">
          <div className="mb-10 lg:hidden">
            <Logo href="/" />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
            {mode === "signin" ? "Welcome back" : "Create account"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-forest sm:text-4xl">
            {mode === "signin" ? "Sign in" : "Sign up"}
          </h2>
          <p className="mt-2 text-muted">
            {mode === "signin"
              ? "Use your Portico account."
              : "Create a workspace—profile is stored in Supabase."}
          </p>

          <div className="mt-6 flex gap-2 border border-line bg-paper p-1">
            {(["signin", "signup"] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setError("");
                }}
                className={`flex-1 rounded-[3px] py-2 text-sm font-medium transition ${
                  mode === m
                    ? "bg-forest text-paper"
                    : "text-muted hover:text-forest"
                }`}
              >
                {m === "signin" ? "Sign in" : "Sign up"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === "signup" ? (
              <>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-muted">
                    Full name
                  </span>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="field"
                    placeholder="Maya Chen"
                    required
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-muted">
                    Company
                  </span>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="field"
                    placeholder="Northwind Studio"
                    required
                  />
                </label>
              </>
            ) : null}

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
                autoComplete={
                  mode === "signin" ? "current-password" : "new-password"
                }
                minLength={6}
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
              {loading
                ? mode === "signin"
                  ? "Signing in…"
                  : "Creating…"
                : mode === "signin"
                  ? "Enter Portico"
                  : "Create account"}
              {!loading ? <IconArrow className="h-4 w-4" /> : null}
            </Button>
          </form>

          <div className="mt-8 border border-line bg-paper/80 px-4 py-3 text-xs leading-relaxed text-muted">
            <span className="font-medium text-forest">Tip:</span> In Supabase →
            Authentication → Providers → Email, turn off{" "}
            <span className="text-forest">Confirm email</span> for instant demo
            signups.
          </div>
        </div>
      </section>
    </div>
  );
}
