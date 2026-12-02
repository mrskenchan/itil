"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  valueChainActivities,
  type ValueChainActivityId,
} from "@/data/itilData";

interface ValueChainMapProps {
  activeIds: ValueChainActivityId[];
  valueChainRole: string;
}

export function ValueChainMap({
  activeIds,
  valueChainRole,
}: ValueChainMapProps) {
  const [selectedId, setSelectedId] = useState<ValueChainActivityId | null>(
    null
  );

  // Reset open detail when switching practices
  useEffect(() => {
    setSelectedId(null);
  }, [valueChainRole]);

  const selectedActivity = selectedId
    ? valueChainActivities.find((a) => a.id === selectedId)
    : null;

  return (
    <div className="rounded-sm border border-hairline bg-surface p-4 md:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
          CADENA DE VALOR DEL SERVICIO (SVC)
        </span>
        <span className="index-num text-[10px] uppercase tracking-wider text-accent">
          TOCA UN NODO ACTIVO
        </span>
      </div>

      {/* 2x3 grid on mobile (375px), 6 inline on desktop */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
        {valueChainActivities.map((activity) => {
          const isActive = activeIds.includes(activity.id);
          const isSelected = selectedId === activity.id;

          if (!isActive) {
            return (
              <div
                key={activity.id}
                aria-disabled="true"
                className="flex flex-col justify-between gap-1.5 rounded-sm border border-hairline bg-canvas px-2.5 py-2.5 opacity-40"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="index-num text-[10px] text-ink-muted">
                    {activity.code.replace("SVC ", "")}
                  </span>
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-border-strong"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-display text-xs font-medium leading-tight text-ink-secondary">
                  {activity.shortLabel}
                </span>
              </div>
            );
          }

          return (
            <button
              key={activity.id}
              type="button"
              onClick={() =>
                setSelectedId((prev) =>
                  prev === activity.id ? null : activity.id
                )
              }
              aria-pressed={isSelected}
              className={`flex flex-col justify-between gap-1.5 rounded-sm border px-2.5 py-2.5 text-left transition-colors cursor-pointer ${
                isSelected
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-accent/45 bg-surface text-ink hover:border-accent"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="index-num text-[10px] font-medium text-accent">
                  {activity.code.replace("SVC ", "")}
                </span>
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
              </div>
              <span
                className={`font-display text-xs font-semibold leading-tight ${
                  isSelected ? "text-accent" : "text-ink"
                }`}
              >
                {activity.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Expandable brief role text when an active node is tapped */}
      <AnimatePresence mode="wait">
        {selectedActivity && (
          <motion.div
            key={selectedActivity.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mt-3.5 border-t border-hairline pt-3.5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-display text-xs font-semibold text-accent">
                {selectedActivity.name}
              </span>
              <span className="index-num text-[10px] uppercase tracking-wider text-ink-muted">
                {selectedActivity.code}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-ink">
              {valueChainRole}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
              {selectedActivity.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
