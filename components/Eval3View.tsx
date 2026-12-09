"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import {
  allPractices,
  strategicPractices,
  getPracticeById,
  type Practice,
  type PracticeCategory,
} from "@/data/itilData";
import {
  dsiCaseStudy,
  eval3QuizItems,
  type Eval3QuizItem,
} from "@/data/eval3Data";
import type { Eval3TabId } from "./navigation";
import { PracticeBadge } from "./PracticeBadge";
import { usePracticeDrawer } from "./PracticeDrawerContext";

type CategoryFilter = "Todas" | PracticeCategory;
type DsiSubTab = "contexto" | "practicas" | "conclusion";

const CATEGORY_ORDER: PracticeCategory[] = ["General", "Servicio", "Técnica"];

const CATEGORY_FULL_TITLE: Record<PracticeCategory, string> = {
  General: "Prácticas de Gestión General",
  Servicio: "Prácticas de Gestión de Servicios",
  Técnica: "Prácticas de Gestión Técnica",
};

const CATEGORY_TAG: Record<PracticeCategory, string> = {
  General: "bg-cat-general-bg text-cat-general-ink border-cat-general-border",
  Servicio: "bg-cat-service-bg text-cat-service-ink border-cat-service-border",
  Técnica:
    "bg-cat-technical-bg text-cat-technical-ink border-cat-technical-border",
};

const CATEGORY_DOT: Record<PracticeCategory, string> = {
  General: "bg-cat-general-ink",
  Servicio: "bg-cat-service-ink",
  Técnica: "bg-cat-technical-ink",
};

const DSI_SUBTABS: { id: DsiSubTab; index: string; label: string; shortLabel: string }[] = [
  { id: "contexto", index: "01", label: "Contexto y Problemas", shortLabel: "Contexto" },
  { id: "practicas", index: "02", label: "7 Prácticas y Acciones", shortLabel: "7 Prácticas" },
  { id: "conclusion", index: "03", label: "Conclusión", shortLabel: "Conclusión" },
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/* ============================================================================
 * SUB-VISTA 1: EXPLORADOR DE LAS 34 PRÁCTICAS
 * ========================================================================== */

function PracticesExplorerSection() {
  const { openPractice } = usePracticeDrawer();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("Todas");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const dsiMap = useMemo(
    () =>
      new Map(dsiCaseStudy.selectedPractices.map((p) => [p.practiceId, p])),
    []
  );

  const strategicMap = useMemo(
    () => new Map(strategicPractices.map((p) => [p.id, p])),
    []
  );

  const counts = useMemo(() => {
    const general = allPractices.filter((p) => p.category === "General").length;
    const servicio = allPractices.filter((p) => p.category === "Servicio").length;
    const tecnica = allPractices.filter((p) => p.category === "Técnica").length;
    return {
      Todas: allPractices.length,
      General: general,
      Servicio: servicio,
      Técnica: tecnica,
    };
  }, []);

  const filteredPractices = useMemo(() => {
    const q = normalizeText(query.trim());
    return allPractices.filter((practice) => {
      if (categoryFilter !== "Todas" && practice.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        normalizeText(practice.name).includes(q) ||
        normalizeText(practice.shortDesc).includes(q) ||
        normalizeText(practice.category).includes(q)
      );
    });
  }, [query, categoryFilter]);

  const grouped = useMemo(() => {
    const categories =
      categoryFilter === "Todas" ? CATEGORY_ORDER : [categoryFilter];
    return categories
      .map((cat) => ({
        category: cat,
        items: filteredPractices.filter((p) => p.category === cat),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredPractices, categoryFilter]);

  const filterOptions: { id: CategoryFilter; label: string }[] = [
    { id: "Todas", label: `Todas (${counts.Todas})` },
    { id: "General", label: `Generales (${counts.General})` },
    { id: "Servicio", label: `Servicio (${counts.Servicio})` },
    { id: "Técnica", label: `Técnicas (${counts.Técnica})` },
  ];

  return (
    <div className="space-y-6">
      <header className="space-y-2 border-b border-hairline pb-5">
        <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
          EV. 3 · 01 / CATÁLOGO COMPLETO ITIL 4
        </p>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          Explorador de las 34 Prácticas
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Filtra por categoría o busca por palabra clave. Toca cualquier
          práctica para ver si pertenece al Caso DSI o a las 7 Estratégicas.
        </p>
      </header>

      {/* Search + Pill Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar práctica o concepto (ej. incidentes, CMDB, riesgos)..."
            aria-label="Buscar entre las 34 prácticas de ITIL 4"
            className="w-full rounded-sm border border-hairline bg-surface py-2.5 pl-10 pr-9 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Limpiar búsqueda"
              className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-sm text-ink-muted hover:text-ink cursor-pointer"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filtrar por categoría de práctica"
          className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5"
        >
          {filterOptions.map((opt) => {
            const isSelected = categoryFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setCategoryFilter(opt.id)}
                className={`shrink-0 rounded-sm border px-3 py-1.5 font-display text-xs font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? "border-ink bg-ink text-surface"
                    : "border-hairline bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Practice List */}
      {grouped.length === 0 ? (
        <div className="rounded-sm border border-dashed border-border-strong bg-surface p-6 text-center">
          <p className="font-display text-sm font-medium text-ink">
            Sin coincidencias para «{query}»
          </p>
          <p className="mt-1 text-xs text-ink-secondary">
            Prueba con otro término o selecciona «Todas (34)».
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {grouped.map((group) => (
            <section key={group.category} className="space-y-3">
              <div className="flex items-baseline justify-between border-b border-hairline pb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${CATEGORY_DOT[group.category]}`}
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-sm font-semibold text-ink md:text-base">
                    {CATEGORY_FULL_TITLE[group.category]}
                  </h2>
                </div>
                <span className="index-num text-[11px] text-ink-muted">
                  {group.items.length} PRÁCTICAS
                </span>
              </div>

              <div className="divide-y divide-hairline rounded-sm border border-hairline bg-surface">
                {group.items.map((practice: Practice, idx: number) => {
                  const isExpanded = expandedId === practice.id;
                  const dsiMatch = dsiMap.get(practice.id);
                  const strategicMatch = strategicMap.get(practice.id);

                  return (
                    <div key={practice.id} className="transition-colors">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) =>
                            prev === practice.id ? null : practice.id
                          )
                        }
                        aria-expanded={isExpanded}
                        className="flex w-full items-start gap-3 px-4 py-3.5 text-left hover:bg-canvas/60 cursor-pointer md:px-5"
                      >
                        <span className="index-num mt-0.5 text-[11px] text-ink-muted">
                          {String(idx + 1).padStart(2, "0")}
                        </span>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-sm font-semibold text-ink">
                              {practice.name}
                            </span>
                            <span
                              className={`inline-flex rounded-sm border px-1.5 py-0.5 font-display text-[10px] font-medium ${CATEGORY_TAG[practice.category]}`}
                            >
                              {practice.category}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-ink-secondary md:text-sm">
                            {practice.shortDesc}
                          </p>
                        </div>

                        <ChevronDown
                          className={`mt-0.5 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 ${
                            isExpanded ? "rotate-180 text-ink" : ""
                          }`}
                          strokeWidth={1.75}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.16, ease: "easeOut" }}
                            className="border-t border-hairline bg-canvas/70 px-4 py-3.5 md:px-5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="flex flex-wrap items-center gap-2">
                                {dsiMatch && (
                                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-accent-border bg-accent-soft px-2 py-1 font-display text-[11px] font-medium text-accent">
                                    <span className="index-num font-semibold">
                                      DSI · {dsiMatch.code}
                                    </span>
                                    <span>Incluida en Caso DSI</span>
                                  </span>
                                )}
                                {strategicMatch && (
                                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-ink/20 bg-surface px-2 py-1 font-display text-[11px] font-medium text-ink">
                                    <span className="index-num text-accent">
                                      EV. 4 · {strategicMatch.code}
                                    </span>
                                    <span>Práctica Estratégica</span>
                                  </span>
                                )}
                                {!dsiMatch && !strategicMatch && (
                                  <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                                    PRÁCTICA DE CATÁLOGO GENERAL ITIL 4
                                  </span>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => openPractice(practice)}
                                className="inline-flex items-center gap-1 rounded-sm border border-hairline bg-surface px-2.5 py-1 font-display text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
                              >
                                <span>Abrir ficha</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5"
                                  strokeWidth={1.75}
                                />
                              </button>
                            </div>

                            {dsiMatch && (
                              <p className="mt-2.5 border-l-2 border-accent pl-3 text-xs leading-relaxed text-ink">
                                <span className="font-display font-semibold">
                                  Rol en DSI:{" "}
                                </span>
                                {dsiMatch.relevanceInDsi}
                              </p>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * SUB-VISTA 2: CASO DATASTREAM INNOVATIONS (DSI) — RESOLUCIÓN EV. 3
 * ========================================================================== */

function DsiCaseSection() {
  const { openPractice } = usePracticeDrawer();
  const [subTab, setSubTab] = useState<DsiSubTab>("contexto");
  const [expandedCode, setExpandedCode] = useState<string | null>("01");

  return (
    <div className="space-y-6">
      <header className="space-y-2 border-b border-hairline pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="index-num text-[11px] uppercase tracking-wider text-accent">
            EV. 3 · 02 / RESOLUCIÓN DE CASO
          </span>
          <span className="index-num text-[11px] text-ink-muted">
            FUNDADA EN {dsiCaseStudy.founded}
          </span>
        </div>
        <h1 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl">
          {dsiCaseStudy.company}
        </h1>
        <p className="text-xs uppercase tracking-wider text-ink-secondary">
          {dsiCaseStudy.sector}
        </p>
      </header>

      {/* 3 Sub-tabs matching Eval 3 rubric */}
      <div
        role="tablist"
        aria-label="Secciones del caso DSI"
        className="grid grid-cols-3 border-b border-hairline"
      >
        {DSI_SUBTABS.map((tab) => {
          const isActive = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSubTab(tab.id)}
              className={`relative flex items-center justify-center gap-1.5 px-1.5 pb-3 pt-1 font-display text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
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
              <span className="sm:hidden">{tab.shortLabel}</span>
              <span className="hidden sm:inline">{tab.label}</span>
              {isActive && (
                <motion.span
                  layoutId="dsi-subnav-indicator"
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={subTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {subTab === "contexto" && (
            <div className="space-y-6">
              <section className="rounded-sm border border-hairline bg-surface p-4 md:p-5">
                <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                  ANTECEDENTES DE LA ORGANIZACIÓN
                </p>
                <p className="mt-2 border-l-2 border-accent pl-3.5 text-sm leading-relaxed text-ink md:text-[15px]">
                  {dsiCaseStudy.context}
                </p>
              </section>

              <section className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-base font-semibold text-ink">
                    3 Dolores Principales Detectados
                  </h2>
                  <span className="index-num text-[11px] text-ink-muted">
                    DIAGNÓSTICO
                  </span>
                </div>

                <div className="space-y-3">
                  {dsiCaseStudy.coreProblems.map((problem) => (
                    <article
                      key={problem.code}
                      className="rounded-sm border border-hairline bg-surface p-4 md:p-5"
                    >
                      <div className="flex items-start gap-3">
                        <span className="index-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-hairline bg-canvas text-[11px] font-semibold text-accent">
                          {problem.code}
                        </span>
                        <div className="space-y-1">
                          <h3 className="font-display text-sm font-semibold text-ink md:text-[15px]">
                            {problem.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-ink-secondary">
                            {problem.detail}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}

          {subTab === "practicas" && (
            <div className="space-y-3">
              {dsiCaseStudy.selectedPractices.map((item) => {
                const isOpen = expandedCode === item.code;
                return (
                  <article
                    key={item.practiceId}
                    className="rounded-sm border border-hairline bg-surface"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCode((prev) =>
                          prev === item.code ? null : item.code
                        )
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-canvas/50 cursor-pointer md:px-5"
                    >
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <span className="index-num text-xs font-semibold text-accent">
                          {item.code}
                        </span>
                        <span className="font-display text-sm font-semibold text-ink md:text-base">
                          {item.name}
                        </span>
                        <span
                          className={`inline-flex rounded-sm border px-1.5 py-0.5 font-display text-[10px] font-medium ${CATEGORY_TAG[item.category]}`}
                        >
                          {item.category}
                        </span>
                      </div>

                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 ${
                          isOpen ? "rotate-180 text-ink" : ""
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="space-y-5 border-t border-hairline px-4 py-4 md:px-5 md:py-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1 space-y-1.5">
                              <p className="index-num text-[11px] uppercase tracking-wider text-accent">
                                RELEVANCIA EN DSI
                              </p>
                              <p className="text-sm leading-relaxed text-ink">
                                {item.relevanceInDsi}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => openPractice(item.practiceId)}
                              className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-hairline bg-canvas px-2.5 py-1 font-display text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
                            >
                              <span>Ficha ITIL</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                strokeWidth={1.75}
                              />
                            </button>
                          </div>

                          <div className="border-t border-hairline pt-4">
                            <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                              PROPÓSITO
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                              {item.purpose}
                            </p>
                          </div>

                          <div className="border-t border-hairline pt-4">
                            <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                              ACCIONES CONCRETAS DE TI
                            </p>
                            <ul className="mt-2.5 space-y-2">
                              {item.concreteActions.map((action, idx) => (
                                <li
                                  key={action}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                                >
                                  <span className="index-num mt-0.5 text-[11px] text-ink-muted">
                                    {String(idx + 1).padStart(2, "0")}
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
                              {item.tangibleBenefits.map((benefit) => (
                                <li
                                  key={benefit}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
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
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          )}

          {subTab === "conclusion" && (
            <section className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-base font-semibold text-ink">
                  Importancia de ITIL 4 para DSI
                </h2>
                <span className="index-num text-[11px] text-ink-muted">
                  SÍNTESIS FINAL
                </span>
              </div>

              <ol className="divide-y divide-hairline rounded-sm border border-hairline bg-surface">
                {dsiCaseStudy.conclusionPoints.map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-start gap-3.5 px-4 py-4 md:px-5"
                  >
                    <span className="index-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-hairline bg-canvas text-[11px] font-semibold text-ink">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-ink md:text-[15px]">
                      {point}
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

/* ============================================================================
 * SUB-VISTA 3: REPASO EV. 3 (PRÁCTICA RÁPIDA — 8 PREGUNTAS)
 * ========================================================================== */

function Eval3QuizSection() {
  const { openPractice } = usePracticeDrawer();
  const [deck, setDeck] = useState<Eval3QuizItem[]>(eval3QuizItems);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const currentItem = deck[index] ?? null;
  const answeredCount = finished
    ? deck.length
    : index + (selectedOption !== null ? 1 : 0);
  const progressPercent =
    deck.length > 0 ? Math.round((answeredCount / deck.length) * 100) : 0;

  const startRound = (nextDeck: Eval3QuizItem[]) => {
    setDeck(nextDeck);
    setIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setMissedIds([]);
    setFinished(false);
  };

  const handleSelect = (optionId: string) => {
    if (!currentItem || selectedOption !== null) return;
    setSelectedOption(optionId);
    if (optionId === currentItem.correctOptionId) {
      setCorrectCount((c) => c + 1);
    } else {
      setMissedIds((prev) =>
        prev.includes(currentItem.id) ? prev : [...prev, currentItem.id]
      );
    }
  };

  const handleNext = () => {
    if (index + 1 >= deck.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const uniqueMissedPracticeIds = Array.from(
    new Set(
      missedIds
        .map(
          (id) =>
            eval3QuizItems.find((item) => item.id === id)?.relatedPracticeId
        )
        .filter((id): id is string => Boolean(id))
    )
  );

  return (
    <div className="space-y-6">
      <header className="space-y-4 border-b border-hairline pb-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
              EV. 3 · 03 / PRÁCTICA RÁPIDA
            </p>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              Repaso Evaluación 3
            </h1>
          </div>

          <button
            type="button"
            onClick={() => startRound(eval3QuizItems)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-hairline bg-surface px-2.5 py-1.5 font-display text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Reiniciar</span>
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="index-num text-xs font-medium text-ink">
              {correctCount} / {deck.length} aciertos
            </span>
            <span className="index-num text-[11px] text-ink-muted">
              {progressPercent}%
            </span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-hairline">
            <div
              className="h-full bg-accent transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-2xl">
        <AnimatePresence mode="wait">
          {finished || !currentItem ? (
            <motion.section
              key="ev3-summary"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="space-y-5 rounded-sm border border-hairline bg-surface p-5 md:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-4">
                <div>
                  <p className="index-num text-[11px] uppercase tracking-wider text-accent">
                    CIERRE DE RONDA · EVALUACIÓN 3
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
                    {correctCount} / {deck.length} aciertos
                  </h2>
                </div>
                <span className="index-num text-lg font-medium text-ink-secondary">
                  {deck.length > 0
                    ? Math.round((correctCount / deck.length) * 100)
                    : 0}
                  %
                </span>
              </div>

              {uniqueMissedPracticeIds.length > 0 ? (
                <div className="space-y-3">
                  <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                    PRÁCTICAS A REFORZAR
                  </p>
                  <ul className="divide-y divide-hairline rounded-sm border border-hairline bg-canvas">
                    {uniqueMissedPracticeIds.map((practiceId) => {
                      const practice = getPracticeById(practiceId);
                      return (
                        <li
                          key={practiceId}
                          className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-3"
                        >
                          <span className="font-display text-sm font-semibold text-ink">
                            {practice?.name ?? practiceId}
                          </span>
                          <button
                            type="button"
                            onClick={() => openPractice(practice ?? practiceId)}
                            className="inline-flex items-center gap-1 rounded-sm border border-hairline bg-surface px-2.5 py-1 font-display text-xs font-medium text-ink hover:border-accent hover:text-accent cursor-pointer"
                          >
                            <span>Ver ficha</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              strokeWidth={1.75}
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : (
                <div className="rounded-sm border border-[#166534]/35 bg-[#F0FDF4] px-4 py-3">
                  <p className="font-display text-sm font-medium text-[#14532D]">
                    Dominaste todas las preguntas de Evaluación 3.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {missedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      startRound(
                        eval3QuizItems.filter((item) =>
                          missedIds.includes(item.id)
                        )
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-ink bg-ink px-4 py-3 font-display text-xs font-medium text-surface transition-colors hover:border-accent hover:bg-accent cursor-pointer sm:text-sm"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Repasar solo falladas</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startRound(eval3QuizItems)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-sm border px-4 py-3 font-display text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                    missedIds.length > 0
                      ? "border-border-strong bg-surface text-ink hover:border-ink"
                      : "sm:col-span-2 border-ink bg-ink text-surface hover:border-accent hover:bg-accent"
                  }`}
                >
                  <span>Nueva ronda</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </motion.section>
          ) : (
            <motion.article
              key={currentItem.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="space-y-5 rounded-sm border border-hairline bg-surface p-4 md:p-6"
            >
              <div className="flex items-center justify-between gap-2 border-b border-hairline pb-3">
                <span className="index-num rounded-sm border border-hairline bg-canvas px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                  {currentItem.kind === "categoria"
                    ? "CLASIFICACIÓN · 34 PRÁCTICAS"
                    : "APLICACIÓN · CASO DSI"}
                </span>
                <span className="index-num text-xs font-medium text-ink">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(deck.length).padStart(2, "0")}
                </span>
              </div>

              <p className="font-display text-base font-medium leading-snug text-ink md:text-lg">
                {currentItem.prompt}
              </p>

              <div className="space-y-2.5">
                {currentItem.options.map((opt, optIdx) => {
                  const isLocked = selectedOption !== null;
                  const isPicked = selectedOption === opt.id;
                  const isCorrect = opt.id === currentItem.correctOptionId;

                  let stateClasses =
                    "border-hairline bg-surface text-ink hover:border-border-strong";
                  if (isLocked) {
                    if (isCorrect) {
                      stateClasses =
                        "border-[#166534] bg-[#F0FDF4] text-[#14532D]";
                    } else if (isPicked && !isCorrect) {
                      stateClasses =
                        "border-[#9A3412] bg-[#FFF7ED] text-[#7C2D12]";
                    } else {
                      stateClasses =
                        "border-hairline bg-canvas text-ink-muted opacity-65";
                    }
                  }

                  const optionCode = String.fromCharCode(65 + optIdx);

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isLocked}
                      onClick={() => handleSelect(opt.id)}
                      className={`flex min-h-[48px] w-full items-center gap-3 rounded-sm border px-3.5 py-3 text-left transition-colors ${
                        isLocked ? "cursor-default" : "cursor-pointer"
                      } ${stateClasses}`}
                    >
                      <span className="index-num flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-current/25 text-[11px] font-semibold">
                        {optionCode}
                      </span>
                      <span className="flex-1 font-display text-sm font-medium leading-snug">
                        {opt.label}
                      </span>
                      {isLocked && isCorrect && (
                        <Check
                          className="h-4 w-4 shrink-0 text-[#166534]"
                          strokeWidth={2}
                        />
                      )}
                      {isLocked && isPicked && !isCorrect && (
                        <X
                          className="h-4 w-4 shrink-0 text-[#9A3412]"
                          strokeWidth={2}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="space-y-4 border-t border-hairline pt-4"
                >
                  <div className="space-y-1.5">
                    <span
                      className={`index-num text-[11px] font-semibold uppercase tracking-wider ${
                        selectedOption === currentItem.correctOptionId
                          ? "text-[#166534]"
                          : "text-[#9A3412]"
                      }`}
                    >
                      {selectedOption === currentItem.correctOptionId
                        ? "RESPUESTA CORRECTA"
                        : "RESPUESTA INCORRECTA"}
                    </span>
                    <p className="border-l-2 border-accent pl-3 text-sm leading-relaxed text-ink">
                      {currentItem.explanation}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <PracticeBadge practiceId={currentItem.relatedPracticeId} />

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-ink bg-ink px-4 py-2.5 font-display text-xs font-medium text-surface transition-colors hover:border-accent hover:bg-accent cursor-pointer"
                    >
                      <span>
                        {index + 1 >= deck.length ? "Ver resumen" : "Siguiente"}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        strokeWidth={1.75}
                      />
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================
 * VISTA PRINCIPAL EVAL 3
 * ========================================================================== */

interface Eval3ViewProps {
  activeTab: Eval3TabId;
}

export function Eval3View({ activeTab }: Eval3ViewProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      >
        {activeTab === "practicas" && <PracticesExplorerSection />}
        {activeTab === "caso-dsi" && <DsiCaseSection />}
        {activeTab === "repaso" && <Eval3QuizSection />}
      </motion.div>
    </AnimatePresence>
  );
}
