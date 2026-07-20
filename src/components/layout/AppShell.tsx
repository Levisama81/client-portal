"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { getSessionUser, isSignedIn } from "@/lib/auth";
import type { SessionUser } from "@/lib/types";

const AppShellContext = createContext<{
  openMenu: () => void;
  user: SessionUser | null;
  refreshUser: () => Promise<void>;
}>({
  openMenu: () => undefined,
  user: null,
  refreshUser: async () => undefined,
});

export function useAppShell() {
  return useContext(AppShellContext);
}

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const refreshUser = useCallback(async () => {
    const profile = await getSessionUser();
    setUser(profile);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const signedIn = await isSignedIn();
      if (!signedIn) {
        router.replace("/login");
        return;
      }
      const profile = await getSessionUser();
      if (!cancelled) {
        setUser(profile);
        setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router, pathname]);

  if (!ready) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-canvas">
        <span className="h-2 w-2 animate-pulse-soft rounded-[2px] bg-forest" />
        <p className="animate-fade-in font-display text-xl text-forest">
          Opening Portico…
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        user={user}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-line bg-paper/80 px-4 py-3 backdrop-blur-sm md:px-8">
          <div className="min-w-0">
            <p className="truncate text-sm text-muted">
              <span className="font-medium text-forest">{user?.company}</span>
              <span className="mx-2 text-line">·</span>
              <span className="hidden sm:inline">{user?.email}</span>
              <span className="sm:hidden">{user?.name}</span>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-[4px] border border-line px-2.5 py-1 text-[11px] text-muted sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-success" />
              Supabase live
            </span>
            <span className="rounded-[4px] bg-forest px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-chartreuse">
              {user?.plan === "pro" ? "Pro" : "Free"}
            </span>
          </div>
        </div>
        <main className="flex-1 px-4 py-8 md:px-8 md:py-10">
          <AppShellContext.Provider
            value={{
              openMenu: () => setMenuOpen(true),
              user,
              refreshUser,
            }}
          >
            {children}
          </AppShellContext.Provider>
        </main>
      </div>
    </div>
  );
}
