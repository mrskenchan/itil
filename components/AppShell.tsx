"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  NAV_ITEMS,
  EVAL3_NAV_ITEMS,
  getActiveNavItem,
  type Eval3TabId,
} from "./navigation";
import { ModuleCombobox, type StudyModuleId } from "./ModuleCombobox";
import { Eval3View } from "./Eval3View";

const MODULE_STORAGE_KEY = "itil4-active-module-v1";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const activeItem = getActiveNavItem(pathname);

  const [activeModule, setActiveModule] = useState<StudyModuleId>("eval4");
  const [eval3Tab, setEval3Tab] = useState<Eval3TabId>("practicas");
  const [hydrated, setHydrated] = useState(false);

  // Hydrate last selected module from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(MODULE_STORAGE_KEY);
      if (saved === "eval3" || saved === "eval4") {
        setActiveModule(saved);
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist selected module
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(MODULE_STORAGE_KEY, activeModule);
    } catch {
      // Ignore storage write errors
    }
  }, [activeModule, hydrated]);

  const handleModuleChange = (nextModule: StudyModuleId) => {
    if (nextModule === activeModule) return;
    setActiveModule(nextModule);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="min-h-dvh overflow-x-clip bg-canvas text-ink">
      {/* Mobile Fixed Compact Header */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-hairline bg-surface px-4 md:hidden">
        <Link
          href="/"
          onClick={() => {
            if (activeModule !== "eval4") {
              handleModuleChange("eval4");
            }
          }}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="font-display text-sm font-semibold tracking-tight text-ink">
            ITIL 4
          </span>
        </Link>

        <ModuleCombobox
          value={activeModule}
          onChange={handleModuleChange}
          align="right"
        />
      </header>

      {/* Desktop Top Navigation Bar */}
      <header className="sticky top-0 z-30 hidden h-16 border-b border-hairline bg-surface md:block">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              onClick={() => {
                if (activeModule !== "eval4") {
                  handleModuleChange("eval4");
                }
              }}
              className="font-display text-base font-semibold tracking-tight text-ink"
            >
              ITIL 4
            </Link>
            <span className="h-4 w-px bg-hairline" aria-hidden="true" />
            <ModuleCombobox
              value={activeModule}
              onChange={handleModuleChange}
              align="left"
            />
          </div>

          {activeModule === "eval4" ? (
            <nav
              aria-label="Navegación principal Evaluación 4"
              className="flex h-full items-center gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeItem.id === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative flex h-full items-center gap-2 px-3.5 font-display text-sm transition-colors ${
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
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute inset-x-3.5 bottom-0 h-[2px] bg-accent"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          ) : (
            <nav
              aria-label="Navegación principal Evaluación 3"
              className="flex h-full items-center gap-1"
            >
              {EVAL3_NAV_ITEMS.map((item) => {
                const isActive = eval3Tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      setEval3Tab(item.id);
                      window.scrollTo({ top: 0, behavior: "instant" });
                    }}
                    className={`relative flex h-full items-center gap-2 px-3.5 font-display text-sm transition-colors cursor-pointer ${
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
                        layoutId="desktop-eval3-indicator"
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute inset-x-3.5 bottom-0 h-[2px] bg-accent"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-5xl px-4 pt-20 pb-24 md:px-6 md:pt-10 md:pb-16">
        {/* Keep Eval 4 mounted so switching to Eval 3 and back never loses state */}
        <motion.div
          animate={{
            opacity: activeModule === "eval4" ? 1 : 0,
            y: activeModule === "eval4" ? 0 : 6,
          }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className={activeModule === "eval4" ? "block" : "hidden"}
        >
          {children}
        </motion.div>

        {activeModule === "eval3" && (
          <motion.div
            key="module-eval3"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <Eval3View activeTab={eval3Tab} />
          </motion.div>
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label={
          activeModule === "eval4"
            ? "Navegación móvil Evaluación 4"
            : "Navegación móvil Evaluación 3"
        }
        className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-surface pb-safe md:hidden"
      >
        {activeModule === "eval4" ? (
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
                  <Icon
                    className="h-4 w-4"
                    strokeWidth={isActive ? 2 : 1.75}
                  />
                  <span className="font-display text-[11px] font-medium leading-none tracking-wide">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="grid h-16 grid-cols-3">
            {EVAL3_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = eval3Tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    setEval3Tab(item.id);
                    window.scrollTo({ top: 0, behavior: "instant" });
                  }}
                  className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                    isActive ? "text-accent" : "text-ink-secondary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-eval3-indicator"
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute inset-x-5 top-0 h-[2px] bg-accent"
                    />
                  )}
                  <Icon
                    className="h-4 w-4"
                    strokeWidth={isActive ? 2 : 1.75}
                  />
                  <span className="font-display text-[11px] font-medium leading-none tracking-wide">
                    {item.mobileLabel}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </nav>
    </div>
  );
}
