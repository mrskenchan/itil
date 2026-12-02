"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import {
  symptomMatrix,
  getPracticeById,
  getStrategicPracticeById,
  type SymptomScenario,
} from "@/data/itilData";
import { PracticeBadge } from "./PracticeBadge";
import { usePracticeDrawer } from "./PracticeDrawerContext";

function DiagnosticPanel({ scenario }: { scenario: SymptomScenario }) {
  const { openPractice } = usePracticeDrawer();
  const leadPractice = getPracticeById(scenario.leadPracticeId);
  const leadStrategic = getStrategicPracticeById(scenario.leadPracticeId);

  return (
    <motion.div
      key={scenario.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="space-y-5 rounded-sm border border-hairline bg-surface p-4 md:p-5"
    >
      {/* Práctica Líder */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="index-num text-[11px] uppercase tracking-wider text-accent">
            PRÁCTICA LÍDER
          </span>
          {leadStrategic && (
            <span className="index-num text-[11px] text-ink-muted">
              ESTRATÉGICA · {leadStrategic.code}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => openPractice(leadPractice ?? scenario.leadPracticeId)}
            className="group inline-flex items-center gap-1.5 text-left font-display text-lg font-semibold text-ink transition-colors hover:text-accent cursor-pointer"
          >
            <span>{leadPractice?.name ?? scenario.leadPracticeId}</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-accent"
              strokeWidth={1.75}
            />
          </button>
          {leadPractice && (
            <p className="text-sm leading-relaxed text-ink-secondary">
              {leadPractice.shortDesc}
            </p>
          )}
        </div>

        <Link
          href={`/?practica=${scenario.leadPracticeId}`}
          className="inline-flex w-full items-center justify-between gap-2 rounded-sm border border-ink bg-ink px-3.5 py-2.5 font-display text-xs font-medium text-surface transition-colors hover:bg-accent hover:border-accent sm:w-auto sm:justify-start"
        >
          <span>Ir al Roadmap en Estrategias</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
        </Link>
      </div>

      {/* Prácticas de Apoyo */}
      <div className="space-y-2.5 border-t border-hairline pt-4">
        <div className="flex items-center justify-between">
          <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
            PRÁCTICAS DE APOYO
          </span>
          <span className="index-num text-[10px] text-ink-muted">
            TOCA PARA VER FICHA
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {scenario.supportPracticeIds.map((supportId) => (
            <PracticeBadge key={supportId} practiceId={supportId} />
          ))}
        </div>
      </div>

      {/* Lógica de combinación */}
      <div className="space-y-1.5 border-t border-hairline pt-4">
        <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
          LÓGICA DE COMBINACIÓN
        </span>
        <p className="border-l-2 border-accent pl-3 text-sm leading-relaxed text-ink">
          {scenario.whyItWorks}
        </p>
      </div>
    </motion.div>
  );
}

export function RadarView() {
  const [selectedId, setSelectedId] = useState<string>(symptomMatrix[0].id);

  const activeScenario =
    symptomMatrix.find((item) => item.id === selectedId) ?? symptomMatrix[0];

  return (
    <div className="space-y-6">
      <header className="space-y-2 border-b border-hairline pb-5">
        <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
          03 / RADAR · DIAGNÓSTICO RÁPIDO
        </p>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          Síntoma → Prácticas Aplicables
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Selecciona el síntoma que ocurre en la operación para identificar la
          práctica líder y sus sinergias inmediatas.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Vertical list of tactile symptom buttons */}
        <div className="space-y-2.5 lg:col-span-6">
          {symptomMatrix.map((item, idx) => {
            const isSelected = item.id === activeScenario.id;
            return (
              <div key={item.id} className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-expanded={isSelected}
                  className={`flex w-full items-start gap-3 rounded-sm border p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "border-ink bg-surface"
                      : "border-hairline bg-surface hover:border-border-strong"
                  }`}
                >
                  <span
                    className={`index-num mt-0.5 text-xs font-semibold ${
                      isSelected ? "text-accent" : "text-ink-muted"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`flex-1 text-sm leading-relaxed ${
                      isSelected
                        ? "font-medium text-ink"
                        : "text-ink-secondary"
                    }`}
                  >
                    {item.symptom}
                  </span>
                  <ChevronRight
                    className={`mt-0.5 h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? "rotate-90 text-accent lg:rotate-0"
                        : "text-ink-muted"
                    }`}
                    strokeWidth={1.75}
                  />
                </button>

                {/* Mobile inline diagnostic panel right below selected symptom */}
                <div className="lg:hidden">
                  <AnimatePresence mode="wait">
                    {isSelected && <DiagnosticPanel scenario={item} />}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop sticky diagnostic panel */}
        <div className="hidden lg:col-span-6 lg:block lg:sticky lg:top-24">
          <AnimatePresence mode="wait">
            <DiagnosticPanel scenario={activeScenario} />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
