"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import {
  caseStudies,
  getPracticeById,
  getStrategicPracticeById,
  type PracticeCategory,
} from "@/data/itilData";
import { usePracticeDrawer } from "./PracticeDrawerContext";
import { GuidingPrincipleBadge } from "./GuidingPrincipleBadge";

type RubricTab = "diagnostico" | "propuesta" | "cierre";

const CASE_SHORT_LABELS: Record<string, { mobile: string; desktop: string }> = {
  "aes-chile-atacama": { mobile: "AES Chile", desktop: "AES Chile" },
  "tarapaca-logistica-zofri": {
    mobile: "Tarapacá Log.",
    desktop: "Tarapacá Logística",
  },
  "teck-quebrada-blanca": { mobile: "Teck QB", desktop: "Teck QB" },
};

const RUBRIC_TABS: { id: RubricTab; index: string; label: string }[] = [
  { id: "diagnostico", index: "01", label: "Diagnóstico" },
  { id: "propuesta", index: "02", label: "Propuesta ITIL" },
  { id: "cierre", index: "03", label: "Cierre" },
];

const CATEGORY_TAG: Record<PracticeCategory, string> = {
  General: "bg-cat-general-bg text-cat-general-ink border-cat-general-border",
  Servicio: "bg-cat-service-bg text-cat-service-ink border-cat-service-border",
  Técnica:
    "bg-cat-technical-bg text-cat-technical-ink border-cat-technical-border",
};

export function CasosView() {
  const { openPractice } = usePracticeDrawer();
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    caseStudies[0].id
  );
  const [activeTab, setActiveTab] = useState<RubricTab>("diagnostico");

  const activeCase =
    caseStudies.find((c) => c.id === selectedCaseId) ?? caseStudies[0];

  return (
    <div className="space-y-6">
      {/* Top Case Selector (Segmented Control) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
            02 / CASOS DE ESTUDIO · RÚBRICA
          </span>
          <span className="index-num text-[11px] text-ink-muted">
            3 CASOS
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Seleccionar caso de estudio"
          className="grid grid-cols-3 rounded-sm border border-hairline bg-surface p-1"
        >
          {caseStudies.map((study) => {
            const isSelected = study.id === activeCase.id;
            const labels = CASE_SHORT_LABELS[study.id] ?? {
              mobile: study.company,
              desktop: study.company,
            };
            return (
              <button
                key={study.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCaseId(study.id)}
                className={`rounded-sm px-2 py-2.5 font-display text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                  isSelected
                    ? "bg-ink text-surface"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                <span className="sm:hidden">{labels.mobile}</span>
                <span className="hidden sm:inline">{labels.desktop}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Case Header */}
      <header className="space-y-2 border-b border-hairline pb-5">
        <p className="index-num text-[11px] uppercase tracking-wider text-accent">
          {activeCase.sector}
        </p>
        <h1 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl">
          {activeCase.company}
        </h1>
      </header>

      {/* Rubric 3-block Sub-Navigation */}
      <div
        role="tablist"
        aria-label="Secciones de rúbrica del caso"
        className="grid grid-cols-3 border-b border-hairline"
      >
        {RUBRIC_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center justify-center gap-1.5 px-2 pb-3 pt-1 font-display text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                isActive ? "text-ink" : "text-ink-secondary hover:text-ink"
              }`}
            >
              <span
                className={`index-num hidden text-[11px] sm:inline ${
                  isActive ? "text-accent" : "text-ink-muted"
                }`}
              >
                {tab.index}
              </span>
              <span className="truncate">{tab.label}</span>
              {isActive && (
                <motion.span
                  layoutId="case-subnav-indicator"
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Sub-view Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeCase.id}-${activeTab}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {activeTab === "diagnostico" && (
            <div className="space-y-6">
              {/* Contexto */}
              <section className="rounded-sm border border-hairline bg-surface p-4 md:p-5">
                <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                  01 / CONTEXTO OPERACIONAL
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink md:text-[15px]">
                  {activeCase.contextSummary}
                </p>
              </section>

              {/* Problemas actuales */}
              <section className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-base font-semibold text-ink">
                    Problemas Actuales
                  </h2>
                  <span className="index-num text-[11px] text-ink-muted">
                    {activeCase.problems.length} HALLAZGOS
                  </span>
                </div>

                <ul className="divide-y divide-hairline rounded-sm border border-hairline bg-surface">
                  {activeCase.problems.map((problem, idx) => (
                    <li
                      key={problem}
                      className="flex items-start gap-3.5 px-4 py-3.5 md:px-5"
                    >
                      <span className="index-num mt-0.5 text-xs text-ink-muted">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-relaxed text-ink">
                        {problem}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Impacto en eficiencia y cliente */}
              <section className="rounded-sm border border-hairline bg-surface p-4 md:p-5">
                <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                  IMPACTO EN EFICIENCIA Y CLIENTE
                </p>
                <p className="mt-2.5 border-l-2 border-accent pl-3.5 text-sm leading-relaxed text-ink md:text-[15px]">
                  {activeCase.businessImpact}
                </p>
              </section>
            </div>
          )}

          {activeTab === "propuesta" && (
            <div className="space-y-5">
              {activeCase.appliedPractices.map((item, idx) => {
                const practice = getPracticeById(item.practiceId);
                const strategic = getStrategicPracticeById(item.practiceId);

                return (
                  <article
                    key={item.practiceId}
                    className="rounded-sm border border-hairline bg-surface"
                  >
                    {/* Practice Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-4 py-3.5 md:px-5">
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <span className="index-num text-xs text-ink-muted">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            openPractice(practice ?? item.practiceId)
                          }
                          className="group inline-flex items-center gap-1.5 text-left font-display text-base font-semibold text-ink transition-colors hover:text-accent cursor-pointer"
                        >
                          <span>{practice?.name ?? item.practiceId}</span>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-accent"
                            strokeWidth={1.75}
                          />
                        </button>
                        {practice && (
                          <span
                            className={`inline-flex rounded-sm border px-1.5 py-0.5 font-display text-[10px] font-medium ${CATEGORY_TAG[practice.category]}`}
                          >
                            {practice.category}
                          </span>
                        )}
                      </div>

                      {strategic && (
                        <Link
                          href={`/?practica=${strategic.id}`}
                          className="inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-canvas px-2.5 py-1 font-display text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                        >
                          <Compass className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>Infografía {strategic.code}</span>
                        </Link>
                      )}
                    </div>

                    {/* Justification + Actions + Expected Benefits */}
                    <div className="space-y-5 p-4 md:p-5">
                      <div>
                        <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                          JUSTIFICACIÓN
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink">
                          {item.justification}
                        </p>
                      </div>

                      <div className="border-t border-hairline pt-4">
                        <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                          ACCIONES CONCRETAS DE TI
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {item.itActions.map((action, actionIdx) => (
                            <li
                              key={action}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                            >
                              <span className="index-num mt-0.5 text-[11px] text-ink-muted">
                                {String(actionIdx + 1).padStart(2, "0")}
                              </span>
                              <span>{action}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-hairline pt-4">
                        <p className="index-num text-[11px] uppercase tracking-wider text-accent">
                          BENEFICIOS TANGIBLES
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {item.expectedBenefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                            >
                              <span
                                className="index-num mt-0.5 text-xs font-medium text-accent"
                                aria-hidden="true"
                              >
                                +
                              </span>
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {item.guidingPrincipleIds.length > 0 && (
                        <div className="border-t border-hairline pt-4">
                          <div className="flex items-center justify-between gap-2">
                            <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                              PRINCIPIOS GUÍA APLICADOS
                            </p>
                            <span className="index-num text-[10px] text-ink-muted">
                              TOCA PARA VER EJEMPLO
                            </span>
                          </div>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {item.guidingPrincipleIds.map((principleId) => (
                              <GuidingPrincipleBadge
                                key={principleId}
                                principleId={principleId}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {activeTab === "cierre" && (
            <section className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-base font-semibold text-ink">
                  Recomendaciones Finales
                </h2>
                <span className="index-num text-[11px] text-ink-muted">
                  CIERRE EJECUTIVO
                </span>
              </div>

              <ol className="divide-y divide-hairline rounded-sm border border-hairline bg-surface">
                {activeCase.keyRecommendations.map((rec, idx) => (
                  <li
                    key={rec}
                    className="flex items-start gap-3.5 px-4 py-4 md:px-5"
                  >
                    <span className="index-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-hairline bg-canvas text-[11px] font-medium text-ink">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-ink md:text-[15px]">
                      {rec}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
