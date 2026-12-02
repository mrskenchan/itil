"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { NAV_ITEMS, getActiveNavItem } from "./navigation";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const activeItem = getActiveNavItem(pathname);

  return (
    <div className="min-h-dvh overflow-x-clip bg-canvas text-ink">
      {/* Mobile Fixed Compact Header */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-hairline bg-surface px-4 md:hidden">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-display text-sm font-semibold tracking-tight text-ink">
            ITIL 4
          </span>
          <span
            className="h-3.5 w-px bg-hairline"
            aria-hidden="true"
          />
          <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
            MANUAL
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span className="index-num text-[11px] font-medium uppercase tracking-wider text-ink">
            {activeItem.index} · {activeItem.label}
          </span>
        </div>
      </header>

      {/* Desktop Top Navigation Bar */}
      <header className="sticky top-0 z-30 hidden h-16 border-b border-hairline bg-surface md:block">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-display text-base font-semibold tracking-tight text-ink">
              ITIL 4
            </span>
            <span className="h-4 w-px bg-hairline" aria-hidden="true" />
            <span className="font-display text-xs font-medium uppercase tracking-wider text-ink-secondary">
              7 Prácticas Estratégicas
            </span>
          </Link>

          <nav aria-label="Navegación principal" className="flex h-full items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeItem.id === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex h-full items-center gap-2 px-4 font-display text-sm transition-colors ${
                    isActive
                      ? "font-medium text-ink"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <span
                    className={`index-num text-[11px] ${
                      isActive ? "text-accent" : "text-ink-muted"
                    }`}
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>

                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-indicator"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-4 bottom-0 h-[2px] bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-5xl px-4 pt-20 pb-24 md:px-6 md:pt-10 md:pb-16">
        {children}
      </main>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Navegación móvil"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-surface pb-safe md:hidden"
      >
        <div className="grid h-16 grid-cols-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem.id === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? "text-accent" : "text-ink-secondary"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-indicator"
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute inset-x-3 top-0 h-[2px] bg-accent"
                  />
                )}
                <Icon className="h-4 w-4" strokeWidth={isActive ? 2 : 1.75} />
                <span className="font-display text-[11px] font-medium leading-none tracking-wide">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
