"use client";

import {
  getPracticeById,
  type Practice,
  type PracticeCategory,
} from "@/data/itilData";
import { usePracticeDrawer } from "./PracticeDrawerContext";

const CATEGORY_STYLES: Record<PracticeCategory, string> = {
  General:
    "bg-cat-general-bg text-cat-general-ink border-cat-general-border hover:border-cat-general-ink/40",
  Servicio:
    "bg-cat-service-bg text-cat-service-ink border-cat-service-border hover:border-cat-service-ink/40",
  Técnica:
    "bg-cat-technical-bg text-cat-technical-ink border-cat-technical-border hover:border-cat-technical-ink/40",
};

const CATEGORY_DOT: Record<PracticeCategory, string> = {
  General: "bg-cat-general-ink",
  Servicio: "bg-cat-service-ink",
  Técnica: "bg-cat-technical-ink",
};

interface PracticeBadgeProps {
  practice?: Practice;
  practiceId?: string;
  label?: string;
  category?: PracticeCategory;
  className?: string;
}

export function PracticeBadge({
  practice,
  practiceId,
  label,
  category,
  className = "",
}: PracticeBadgeProps) {
  const { openPractice } = usePracticeDrawer();

  const resolvedPractice =
    practice ?? (practiceId ? getPracticeById(practiceId) : undefined);
  const resolvedCategory = resolvedPractice?.category ?? category;
  const resolvedLabel =
    label ?? resolvedPractice?.name ?? practiceId ?? "Práctica";
  const target = resolvedPractice ?? practiceId;

  const styleClasses = resolvedCategory
    ? CATEGORY_STYLES[resolvedCategory]
    : "bg-surface text-ink border-hairline hover:border-border-strong";

  const dotClasses = resolvedCategory
    ? CATEGORY_DOT[resolvedCategory]
    : "bg-ink-muted";

  return (
    <button
      type="button"
      onClick={() => {
        if (target) {
          openPractice(target);
        }
      }}
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-display text-xs font-medium leading-none transition-colors cursor-pointer ${styleClasses} ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClasses}`}
        aria-hidden="true"
      />
      <span>{resolvedLabel}</span>
    </button>
  );
}
