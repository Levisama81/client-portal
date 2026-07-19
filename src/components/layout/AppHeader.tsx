"use client";

import type { ReactNode } from "react";

type AppHeaderProps = {
  title: string;
  subtitle?: string;
  onMenu: () => void;
  action?: ReactNode;
};

export function AppHeader({ title, subtitle, onMenu, action }: AppHeaderProps) {
  return (
    <header className="flex items-start justify-between gap-4 border-b border-line pb-6">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onMenu}
          className="mt-1.5 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-[4px] border border-line bg-paper text-forest transition hover:border-forest/30 md:hidden"
          aria-label="Open menu"
        >
          <span className="block h-0.5 w-4 bg-forest" />
          <span className="block h-0.5 w-4 bg-forest" />
          <span className="block h-0.5 w-3 self-start bg-forest ml-[11px]" />
        </button>
        <div className="animate-fade-up">
          <h1 className="font-display text-3xl font-semibold tracking-[-0.035em] text-forest sm:text-[2.5rem]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
      {action ? <div className="shrink-0 animate-fade-in">{action}</div> : null}
    </header>
  );
}
