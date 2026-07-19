"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import {
  IconAdmin,
  IconBilling,
  IconDashboard,
  IconInvoices,
} from "@/components/ui/Icons";
import { getCurrentUser, signOut } from "@/lib/auth";
import { useEffect, useState } from "react";
import type { SessionUser } from "@/lib/mock-data";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: IconDashboard },
  { href: "/invoices", label: "Invoices", icon: IconInvoices },
  { href: "/billing", label: "Billing", icon: IconBilling },
  { href: "/admin", label: "Admin", icon: IconAdmin },
];

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, [pathname]);

  function handleSignOut() {
    signOut();
    router.push("/login");
  }

  const initials =
    user?.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2) ?? "PC";

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-forest/45 backdrop-blur-[2px] transition duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[16rem] flex-col bg-forest text-paper transition-transform duration-300 ease-out md:static md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 pb-1 pt-6">
          <Logo href="/dashboard" light />
          <button
            type="button"
            onClick={onClose}
            className="rounded-[4px] p-1.5 text-paper/70 transition hover:bg-white/10 md:hidden"
            aria-label="Close menu"
          >
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <p className="px-5 pb-7 text-[10px] uppercase tracking-[0.18em] text-paper/40">
          Client chamber
        </p>

        <nav className="flex flex-1 flex-col gap-0.5 px-3">
          {NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`group relative flex items-center gap-2.5 rounded-[4px] px-3 py-2.5 text-sm transition ${
                  active
                    ? "bg-chartreuse font-medium text-forest"
                    : "text-paper/70 hover:bg-white/8 hover:text-paper"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${active ? "text-forest" : "text-paper/45 group-hover:text-paper/80"}`}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="m-3 mt-auto border border-white/10 bg-white/5 p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-[4px] bg-chartreuse font-mono text-xs font-medium text-forest">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-paper">
                {user?.name ?? "Guest"}
              </p>
              <p className="truncate text-[11px] text-paper/45">
                {user?.company}
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="rounded-[3px] bg-chartreuse/20 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-chartreuse">
              {user?.plan === "pro" ? "Pro" : "Free"}
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              className="text-xs text-paper/50 transition hover:text-paper"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
