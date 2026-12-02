import { Suspense } from "react";
import { EstrategiasView } from "@/components/EstrategiasView";

export default function EstrategiasPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-sm border border-hairline bg-surface p-6">
          <p className="index-num text-xs text-ink-muted">
            CARGANDO PRÁCTICAS ESTRATÉGICAS...
          </p>
        </div>
      }
    >
      <EstrategiasView />
    </Suspense>
  );
}
