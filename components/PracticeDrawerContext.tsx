"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getGuidingPrincipleById,
  getPracticeById,
  type GuidingPrinciple,
  type Practice,
} from "@/data/itilData";
import { PracticeDrawer } from "./PracticeDrawer";

type DrawerMode = "practice" | "principle";

interface PracticeDrawerContextValue {
  isOpen: boolean;
  drawerMode: DrawerMode;
  selectedPractice: Practice | null;
  selectedPracticeId: string | null;
  selectedPrinciple: GuidingPrinciple | null;
  openPractice: (practiceOrId: Practice | string) => void;
  openGuidingPrinciple: (principleOrId: GuidingPrinciple | string) => void;
  closePractice: () => void;
}

const PracticeDrawerContext = createContext<PracticeDrawerContextValue | null>(
  null
);

export function PracticeDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<DrawerMode>("practice");
  const [selectedPractice, setSelectedPractice] = useState<Practice | null>(
    null
  );
  const [selectedPracticeId, setSelectedPracticeId] = useState<string | null>(
    null
  );
  const [selectedPrinciple, setSelectedPrinciple] =
    useState<GuidingPrinciple | null>(null);

  const openPractice = useCallback((practiceOrId: Practice | string) => {
    setDrawerMode("practice");
    setSelectedPrinciple(null);
    if (typeof practiceOrId === "string") {
      const found = getPracticeById(practiceOrId) ?? null;
      setSelectedPractice(found);
      setSelectedPracticeId(practiceOrId);
    } else {
      setSelectedPractice(practiceOrId);
      setSelectedPracticeId(practiceOrId.id);
    }
    setIsOpen(true);
  }, []);

  const openGuidingPrinciple = useCallback(
    (principleOrId: GuidingPrinciple | string) => {
      setDrawerMode("principle");
      setSelectedPractice(null);
      setSelectedPracticeId(null);
      if (typeof principleOrId === "string") {
        setSelectedPrinciple(getGuidingPrincipleById(principleOrId) ?? null);
      } else {
        setSelectedPrinciple(principleOrId);
      }
      setIsOpen(true);
    },
    []
  );

  const closePractice = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      drawerMode,
      selectedPractice,
      selectedPracticeId,
      selectedPrinciple,
      openPractice,
      openGuidingPrinciple,
      closePractice,
    }),
    [
      isOpen,
      drawerMode,
      selectedPractice,
      selectedPracticeId,
      selectedPrinciple,
      openPractice,
      openGuidingPrinciple,
      closePractice,
    ]
  );

  return (
    <PracticeDrawerContext.Provider value={value}>
      {children}
      <PracticeDrawer
        isOpen={isOpen}
        mode={drawerMode}
        practice={selectedPractice}
        practiceId={selectedPracticeId}
        principle={selectedPrinciple}
        onClose={closePractice}
        onSelectPractice={openPractice}
      />
    </PracticeDrawerContext.Provider>
  );
}

export function usePracticeDrawer() {
  const ctx = useContext(PracticeDrawerContext);
  if (!ctx) {
    throw new Error(
      "usePracticeDrawer debe usarse dentro de PracticeDrawerProvider"
    );
  }
  return ctx;
}
