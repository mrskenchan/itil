"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export type StudyModuleId = "eval4" | "eval3";

interface ModuleOption {
  id: StudyModuleId;
  code: string;
  mobileLabel: string;
  fullLabel: string;
  subtitle: string;
}

export const STUDY_MODULES: ModuleOption[] = [
  {
    id: "eval4",
    code: "EV. 4",
    mobileLabel: "Ev. 4 · Estratégicas",
    fullLabel: "Evaluación 4 · Prácticas Estratégicas",
    subtitle: "7 prácticas, casos regionales, radar y entrenador",
  },
  {
    id: "eval3",
    code: "EV. 3",
    mobileLabel: "Ev. 3 · Caso DSI",
    fullLabel: "Evaluación 3 · 34 Prácticas y Caso DSI",
    subtitle: "Explorador completo, resolución DSI y repaso",
  },
];

interface ModuleComboboxProps {
  value: StudyModuleId;
  onChange: (nextModule: StudyModuleId) => void;
  align?: "left" | "right";
}

export function ModuleCombobox({
  value,
  onChange,
  align = "left",
}: ModuleComboboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current =
    STUDY_MODULES.find((item) => item.id === value) ?? STUDY_MODULES[0];

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Seleccionar módulo de evaluación"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`inline-flex max-w-full items-center gap-2 rounded-sm border px-2.5 py-1.5 text-left transition-colors cursor-pointer ${
          isOpen
            ? "border-ink bg-surface text-ink"
            : "border-hairline bg-canvas text-ink hover:border-border-strong"
        }`}
      >
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
          aria-hidden="true"
        />
        <span className="truncate font-display text-xs font-medium leading-none sm:hidden">
          {current.mobileLabel}
        </span>
        <span className="hidden truncate font-display text-xs font-medium leading-none sm:inline">
          {current.fullLabel}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 ${
            isOpen ? "rotate-180 text-ink" : ""
          }`}
          strokeWidth={1.75}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="listbox"
            aria-label="Módulos disponibles"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={`absolute top-full z-50 mt-1.5 w-[276px] rounded-sm border border-hairline bg-surface p-1 sm:w-[324px] ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            <div className="border-b border-hairline px-2.5 py-1.5">
              <span className="index-num text-[10px] uppercase tracking-wider text-ink-muted">
                CAMBIAR MÓDULO DE ESTUDIO
              </span>
            </div>

            <div className="mt-1 space-y-1">
              {STUDY_MODULES.map((option) => {
                const isSelected = option.id === value;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(option.id);
                      setIsOpen(false);
                    }}
                    className={`flex w-full items-start justify-between gap-2.5 rounded-sm border px-2.5 py-2.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "border-accent-border bg-accent-soft/65 text-ink"
                        : "border-transparent bg-surface text-ink hover:bg-canvas"
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`index-num text-[10px] font-semibold uppercase tracking-wider ${
                            isSelected ? "text-accent" : "text-ink-muted"
                          }`}
                        >
                          {option.code}
                        </span>
                        <span className="truncate font-display text-xs font-semibold text-ink">
                          {option.fullLabel.replace(/^Evaluación \d · /, "")}
                        </span>
                      </div>
                      <p className="text-[11px] leading-snug text-ink-secondary">
                        {option.subtitle}
                      </p>
                    </div>

                    {isSelected && (
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                        strokeWidth={2}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
