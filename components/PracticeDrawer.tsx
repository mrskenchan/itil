"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import {
  getPracticeById,
  getStrategicPracticeById,
  type GuidingPrinciple,
  type Practice,
  type PracticeCategory,
} from "@/data/itilData";

interface PracticeDrawerProps {
  isOpen: boolean;
  mode: "practice" | "principle";
  practice: Practice | null;
  practiceId: string | null;
  principle: GuidingPrinciple | null;
  onClose: () => void;
  onSelectPractice: (practiceOrId: Practice | string) => void;
}

const CATEGORY_TAG_STYLES: Record<PracticeCategory, string> = {
  General: "bg-cat-general-bg text-cat-general-ink border-cat-general-border",
  Servicio: "bg-cat-service-bg text-cat-service-ink border-cat-service-border",
  Técnica:
    "bg-cat-technical-bg text-cat-technical-ink border-cat-technical-border",
};

const CATEGORY_FULL_LABELS: Record<PracticeCategory, string> = {
  General: "Gestión General",
  Servicio: "Gestión de Servicios",
  Técnica: "Gestión Técnica",
};

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

export function PracticeDrawer({
  isOpen,
  mode,
  practice,
  practiceId,
  principle,
  onClose,
  onSelectPractice,
}: PracticeDrawerProps) {
  const isDesktop = useIsDesktop();
  const strategicDetail =
    mode === "practice" && practice
      ? getStrategicPracticeById(practice.id)
      : undefined;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const panelVariants = isDesktop
    ? {
        initial: { x: "100%", opacity: 1 },
        animate: { x: 0, opacity: 1 },
        exit: { x: "100%", opacity: 1 },
      }
    : {
        initial: { y: "100%", opacity: 1 },
        animate: { y: 0, opacity: 1 },
        exit: { y: "100%", opacity: 1 },
      };

  const titleText =
    mode === "principle"
      ? principle?.name ?? "Principio Guía"
      : practice?.name ?? "Ficha de práctica";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="practice-drawer-title"
        >
          {/* Scrim */}
          <motion.div
            key="practice-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/35"
            aria-hidden="true"
          />

          {/* Bottom Sheet (mobile) / Side Modal (desktop) */}
          <motion.aside
            key={isDesktop ? "drawer-desktop" : "drawer-mobile"}
            variants={panelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={
              isDesktop
                ? "fixed inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-hairline bg-surface"
                : "fixed inset-x-0 bottom-0 flex max-h-[85dvh] flex-col rounded-t-xl border-t border-hairline bg-surface pb-safe"
            }
          >
            {/* Mobile grab handle */}
            {!isDesktop && (
              <div className="flex justify-center pt-3 pb-1">
                <span
                  className="h-1 w-10 rounded-full bg-border-strong"
                  aria-hidden="true"
                />
              </div>
            )}

            {/* Header */}
            <header className="flex items-start justify-between gap-4 border-b border-hairline px-5 py-4 md:px-6 md:py-5">
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {mode === "principle" ? (
                    <>
                      <span className="index-num text-[11px] font-semibold uppercase tracking-wider text-accent">
                        PRINCIPIO GUÍA · {principle?.code ?? "ITIL 4"}
                      </span>
                      <span className="inline-flex items-center rounded-sm border border-hairline bg-canvas px-2 py-0.5 font-display text-[11px] font-medium text-ink-secondary">
                        ITIL 4
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                        {strategicDetail
                          ? `ESTRATÉGICA · ${strategicDetail.code}`
                          : practiceId
                            ? `ITIL 4 · ${practiceId}`
                            : "ITIL 4 · PRÁCTICA"}
                      </span>
                      {practice && (
                        <span
                          className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-display text-[11px] font-medium ${CATEGORY_TAG_STYLES[practice.category]}`}
                        >
                          {CATEGORY_FULL_LABELS[practice.category]}
                        </span>
                      )}
                    </>
                  )}
                </div>

                <h2
                  id="practice-drawer-title"
                  className="font-display text-lg font-semibold leading-snug text-ink md:text-xl"
                >
                  {titleText}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar panel de detalle"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-hairline bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </header>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 md:px-6 md:py-6">
              {mode === "principle" && principle ? (
                <div className="space-y-6">
                  <section className="space-y-2">
                    <h3 className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                      01 / Definición
                    </h3>
                    <p className="text-[15px] leading-relaxed text-ink">
                      {principle.shortDesc}
                    </p>
                  </section>

                  <section className="space-y-2.5 border-t border-hairline pt-5">
                    <h3 className="index-num text-[11px] uppercase tracking-wider text-accent">
                      02 / Ejemplo práctico
                    </h3>
                    <p className="border-l-2 border-accent pl-3.5 text-sm leading-relaxed text-ink">
                      {principle.practicalExample}
                    </p>
                  </section>
                </div>
              ) : mode === "practice" && practice ? (
                <div className="space-y-6">
                  <section className="space-y-2">
                    <h3 className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                      01 / Propósito
                    </h3>
                    <p className="text-[15px] leading-relaxed text-ink">
                      {strategicDetail?.purpose ?? practice.shortDesc}
                    </p>
                  </section>

                  {strategicDetail && (
                    <>
                      <section className="space-y-2 border-t border-hairline pt-5">
                        <h3 className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                          02 / Cadena de Valor del Servicio
                        </h3>
                        <p className="text-sm leading-relaxed text-ink-secondary">
                          {strategicDetail.valueChainRole}
                        </p>
                      </section>

                      <section className="space-y-3 border-t border-hairline pt-5">
                        <h3 className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                          03 / Sinergias clave
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {strategicDetail.synergies.map((syn) => {
                            const related = getPracticeById(syn.practiceId);
                            return (
                              <button
                                key={syn.practiceId}
                                type="button"
                                onClick={() =>
                                  onSelectPractice(related ?? syn.practiceId)
                                }
                                className="inline-flex items-center gap-1 rounded-sm border border-hairline bg-canvas px-2.5 py-1 font-display text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
                              >
                                <span>{related?.name ?? syn.practiceId}</span>
                                <ArrowUpRight
                                  className="h-3 w-3 text-ink-muted"
                                  strokeWidth={1.75}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </section>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-start justify-center gap-2 rounded-sm border border-dashed border-border-strong bg-canvas p-5">
                  <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                    ESTADO · NO ENCONTRADO
                  </span>
                  <p className="font-display text-sm font-medium text-ink">
                    No se encontró el elemento solicitado en el catálogo.
                  </p>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
