"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import {
  strategicPractices,
  getPracticeById,
  type ContextDomain,
  type PracticeCategory,
} from "@/data/itilData";
import { usePracticeDrawer } from "./PracticeDrawerContext";
import { ValueChainMap } from "./ValueChainMap";

const CONTEXT_SHORT_LABELS: Record<ContextDomain, string> = {
  "Industrial / Energía": "Industrial",
  Logística: "Logística",
  "Corporativo TI": "Corporativo",
};

const CATEGORY_DOT: Record<PracticeCategory, string> = {
  General: "bg-cat-general-ink",
  Servicio: "bg-cat-service-ink",
  Técnica: "bg-cat-technical-ink",
};

const CATEGORY_TAG: Record<PracticeCategory, string> = {
  General: "bg-cat-general-bg text-cat-general-ink border-cat-general-border",
  Servicio: "bg-cat-service-bg text-cat-service-ink border-cat-service-border",
  Técnica:
    "bg-cat-technical-bg text-cat-technical-ink border-cat-technical-border",
};

export function EstrategiasView() {
  const searchParams = useSearchParams();
  const { openPractice } = usePracticeDrawer();

  const [selectedId, setSelectedId] = useState<string>(
    strategicPractices[0].id
  );
  const [selectedContext, setSelectedContext] = useState<ContextDomain>(
    "Industrial / Energía"
  );
  const [collapsedSteps, setCollapsedSteps] = useState<Record<string, boolean>>(
    {}
  );

  // Sync with ?practica=<id> when navigating from Casos / Radar / Repaso
  useEffect(() => {
    const paramId = searchParams.get("practica");
    if (
      paramId &&
      strategicPractices.some((practice) => practice.id === paramId)
    ) {
      setSelectedId(paramId);
    }
  }, [searchParams]);

  const activePractice =
    strategicPractices.find((p) => p.id === selectedId) ??
    strategicPractices[0];

  const activeContextItem =
    activePractice.contexts.find((c) => c.context === selectedContext) ??
    activePractice.contexts[0];

  const activePracticeMeta = getPracticeById(activePractice.id);

  const toggleStep = (stepKey: string) => {
    setCollapsedSteps((prev) => ({
      ...prev,
      [stepKey]: !prev[stepKey],
    }));
  };

  return (
    <div className="space-y-8">
      {/* Top Horizontal Selector (01..07) with smooth snap-x */}
      <div className="-mx-4 border-b border-hairline bg-canvas px-4 pb-4 md:mx-0 md:px-0">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
            01 / PRÁCTICAS ESTRATÉGICAS · ITIL 4
          </span>
          <span className="index-num text-[11px] text-ink-muted">
            {activePractice.code} / 07
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Seleccionar práctica estratégica"
          className="no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1"
        >
          {strategicPractices.map((practice) => {
            const isSelected = practice.id === activePractice.id;
            return (
              <button
                key={practice.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedId(practice.id);
                  setCollapsedSteps({});
                }}
                className={`snap-start shrink-0 inline-flex items-center gap-2 rounded-sm border px-3 py-2 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "border-ink bg-ink text-surface"
                    : "border-hairline bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                <span
                  className={`index-num text-xs font-medium ${
                    isSelected ? "text-surface/75" : "text-ink-muted"
                  }`}
                >
                  {practice.code}
                </span>
                <span className="font-display text-xs font-medium whitespace-nowrap md:text-sm">
                  {practice.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Practice Content */}
      <AnimatePresence mode="wait">
        <motion.article
          key={activePractice.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="space-y-10"
        >
          {/* 1. Editorial Hero */}
          <header className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-3.5">
                <span className="index-num text-4xl font-light leading-none tracking-tight text-ink-muted md:text-5xl">
                  {activePractice.code}
                </span>
                <h1 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl">
                  {activePractice.name}
                </h1>
              </div>

              {activePracticeMeta && (
                <span
                  className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-display text-[11px] font-medium ${CATEGORY_TAG[activePracticeMeta.category]}`}
                >
                  {activePracticeMeta.category}
                </span>
              )}
            </div>

            {/* Purpose with left technical accent rule */}
            <p className="border-l-2 border-accent pl-4 text-base leading-relaxed text-ink md:text-lg">
              {activePractice.purpose}
            </p>

            {/* Service Value Chain visual mini-map */}
            <ValueChainMap
              activeIds={activePractice.activeValueChainIds}
              valueChainRole={activePractice.valueChainRole}
            />
          </header>

          {/* 2. Vertical Infographic / Roadmap */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-hairline pb-2.5">
              <h2 className="font-display text-base font-semibold text-ink md:text-lg">
                Roadmap de Ejecución
              </h2>
              <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                {activePractice.roadmapSteps.length} PASOS
              </span>
            </div>

            <ol className="relative space-y-0">
              {activePractice.roadmapSteps.map((step, index) => {
                const isLast = index === activePractice.roadmapSteps.length - 1;
                const stepKey = `${activePractice.id}-${step.stepNumber}`;
                const isCollapsed = Boolean(collapsedSteps[stepKey]);

                return (
                  <li key={step.stepNumber} className="relative flex gap-3.5 pb-5 last:pb-0">
                    {/* Vertical timeline track + numbered node */}
                    <div className="flex flex-col items-center">
                      <span className="index-num flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-ink bg-surface text-[11px] font-semibold text-ink">
                        {step.stepNumber}
                      </span>
                      {!isLast && (
                        <span
                          className="mt-1.5 w-px flex-1 bg-hairline"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {/* Step card */}
                    <div className="min-w-0 flex-1 rounded-sm border border-hairline bg-surface">
                      <button
                        type="button"
                        onClick={() => toggleStep(stepKey)}
                        aria-expanded={!isCollapsed}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
                      >
                        <span className="font-display text-sm font-semibold text-ink md:text-[15px]">
                          {step.title}
                        </span>
                        {isCollapsed ? (
                          <ChevronDown
                            className="h-4 w-4 shrink-0 text-ink-muted"
                            strokeWidth={1.75}
                          />
                        ) : (
                          <ChevronUp
                            className="h-4 w-4 shrink-0 text-ink-muted"
                            strokeWidth={1.75}
                          />
                        )}
                      </button>

                      {!isCollapsed && (
                        <div className="border-t border-hairline px-4 py-3">
                          <p className="text-sm leading-relaxed text-ink-secondary">
                            {step.detail}
                          </p>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* 3. Conceptos Clave (Spec-sheet Grid) */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-hairline pb-2.5">
              <h2 className="font-display text-base font-semibold text-ink md:text-lg">
                Conceptos Clave
              </h2>
              <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                FICHA TÉCNICA
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {activePractice.keyConcepts.map((concept, idx) => (
                <div
                  key={concept.term}
                  className="rounded-sm border border-hairline bg-surface p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-ink">
                      {concept.term}
                    </h3>
                    <span className="index-num text-[10px] text-ink-muted">
                      C{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {concept.definition}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Aplicación por Contexto */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-hairline pb-2.5">
              <h2 className="font-display text-base font-semibold text-ink md:text-lg">
                Aplicación por Contexto
              </h2>
              <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                3 ENTORNOS
              </span>
            </div>

            <div className="rounded-sm border border-hairline bg-surface">
              {/* Compact 3-way segmented control */}
              <div
                role="tablist"
                aria-label="Seleccionar contexto operativo"
                className="grid grid-cols-3 border-b border-hairline bg-canvas p-1"
              >
                {activePractice.contexts.map((ctx) => {
                  const isActive = ctx.context === activeContextItem.context;
                  return (
                    <button
                      key={ctx.context}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedContext(ctx.context)}
                      className={`rounded-sm px-2 py-2 font-display text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "border border-hairline bg-surface text-ink"
                          : "border border-transparent text-ink-secondary hover:text-ink"
                      }`}
                    >
                      <span className="sm:hidden">
                        {CONTEXT_SHORT_LABELS[ctx.context]}
                      </span>
                      <span className="hidden sm:inline">{ctx.context}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeContextItem.context}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="p-4 md:p-5"
                >
                  <p className="index-num text-[11px] uppercase tracking-wider text-accent">
                    {activeContextItem.context}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink md:text-[15px]">
                    {activeContextItem.howToApply}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* 5. Prácticas en Conjunto (Sinergias) */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-hairline pb-2.5">
              <h2 className="font-display text-base font-semibold text-ink md:text-lg">
                Prácticas en Conjunto
              </h2>
              <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                TOCA PARA DEFINICIÓN
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {activePractice.synergies.map((synergy) => {
                const practice = getPracticeById(synergy.practiceId);
                return (
                  <button
                    key={synergy.practiceId}
                    type="button"
                    onClick={() => openPractice(practice ?? synergy.practiceId)}
                    className="group flex flex-col items-start gap-2 rounded-sm border border-hairline bg-surface p-4 text-left transition-colors hover:border-accent cursor-pointer"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        {practice && (
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${CATEGORY_DOT[practice.category]}`}
                            aria-hidden="true"
                          />
                        )}
                        <span className="truncate font-display text-sm font-semibold text-ink group-hover:text-accent">
                          {practice?.name ?? synergy.practiceId}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-accent"
                        strokeWidth={1.75}
                      />
                    </div>

                    {practice && (
                      <span
                        className={`inline-flex rounded-sm border px-1.5 py-0.5 font-display text-[10px] font-medium ${CATEGORY_TAG[practice.category]}`}
                      >
                        {practice.category}
                      </span>
                    )}

                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {synergy.reason}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 6. Beneficios Tangibles */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-hairline pb-2.5">
              <h2 className="font-display text-base font-semibold text-ink md:text-lg">
                Beneficios Tangibles
              </h2>
              <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                IMPACTO MEDIBLE
              </span>
            </div>

            <ul className="divide-y divide-hairline rounded-sm border border-hairline bg-surface">
              {activePractice.tangibleBenefits.map((benefit, idx) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3.5 px-4 py-3.5 md:px-5"
                >
                  <span className="index-num mt-0.5 text-xs font-medium text-accent">
                    +{String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed text-ink md:text-[15px]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
