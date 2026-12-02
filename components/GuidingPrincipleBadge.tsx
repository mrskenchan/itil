"use client";

import {
  getGuidingPrincipleById,
  type GuidingPrinciple,
} from "@/data/itilData";
import { usePracticeDrawer } from "./PracticeDrawerContext";

interface GuidingPrincipleBadgeProps {
  principle?: GuidingPrinciple;
  principleId?: string;
  className?: string;
}

export function GuidingPrincipleBadge({
  principle,
  principleId,
  className = "",
}: GuidingPrincipleBadgeProps) {
  const { openGuidingPrinciple } = usePracticeDrawer();

  const resolved =
    principle ?? (principleId ? getGuidingPrincipleById(principleId) : undefined);

  if (!resolved) return null;

  return (
    <button
      type="button"
      onClick={() => openGuidingPrinciple(resolved)}
      className={`inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-canvas px-2.5 py-1 text-left font-display text-xs font-medium leading-tight text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer ${className}`}
    >
      <span className="index-num text-[11px] font-semibold text-accent">
        {resolved.code}
      </span>
      <span className="text-ink-muted" aria-hidden="true">
        ·
      </span>
      <span>{resolved.name}</span>
    </button>
  );
}
