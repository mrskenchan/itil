"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Eye,
  Lock,
  RotateCcw,
  X,
} from "lucide-react";
import {
  quizQuestions,
  versusTraps,
  rubricDefenseItems,
  getPracticeById,
  getStrategicPracticeById,
  type QuizQuestion,
  type VersusTrap,
} from "@/data/itilData";
import { PracticeBadge } from "./PracticeBadge";
import { GuidingPrincipleBadge } from "./GuidingPrincipleBadge";
import { usePracticeDrawer } from "./PracticeDrawerContext";

type TrainerMode = "quiz" | "versus" | "rubrica";

interface TrainerProgress {
  quizCorrectIds: string[];
  versusCorrectIds: string[];
  rubricMasteredIds: string[];
}

const STORAGE_KEY = "itil4-repaso-trainer-v2";

const EMPTY_PROGRESS: TrainerProgress = {
  quizCorrectIds: [],
  versusCorrectIds: [],
  rubricMasteredIds: [],
};

const MODE_TABS: { id: TrainerMode; label: string }[] = [
  { id: "quiz", label: "Quiz" },
  { id: "versus", label: "Versus" },
  { id: "rubrica", label: "Rúbrica" },
];

interface RoundSummaryProps {
  title: string;
  score: number;
  total: number;
  missedPracticeIds: string[];
  hasMissed: boolean;
  onRetryMissed: () => void;
  onNewRound: () => void;
}

function RoundSummaryCard({
  title,
  score,
  total,
  missedPracticeIds,
  hasMissed,
  onRetryMissed,
  onNewRound,
}: RoundSummaryProps) {
  const { openPractice } = usePracticeDrawer();
  const uniquePracticeIds = Array.from(new Set(missedPracticeIds));
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="space-y-5 rounded-sm border border-hairline bg-surface p-5 md:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-4">
        <div>
          <p className="index-num text-[11px] uppercase tracking-wider text-accent">
            CIERRE DE RONDA · {title}
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
            {score} / {total} aciertos
          </h2>
        </div>
        <span className="index-num text-lg font-medium text-ink-secondary">
          {percent}%
        </span>
      </div>

      {uniquePracticeIds.length > 0 ? (
        <div className="space-y-3">
          <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
            DIAGNÓSTICO DE BRECHAS · PRÁCTICAS A REFORZAR
          </p>
          <ul className="divide-y divide-hairline rounded-sm border border-hairline bg-canvas">
            {uniquePracticeIds.map((practiceId) => {
              const practice = getPracticeById(practiceId);
              const strategic = getStrategicPracticeById(practiceId);
              return (
                <li
                  key={practiceId}
                  className="flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-3"
                >
                  <div className="min-w-0">
                    <span className="text-xs text-ink-muted">Reforzar: </span>
                    <button
                      type="button"
                      onClick={() => openPractice(practice ?? practiceId)}
                      className="font-display text-sm font-semibold text-ink underline-offset-2 hover:text-accent hover:underline cursor-pointer"
                    >
                      {practice?.name ?? practiceId}
                    </button>
                  </div>

                  {strategic ? (
                    <Link
                      href={`/?practica=${strategic.id}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-hairline bg-surface px-2.5 py-1.5 font-display text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <Compass className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Infografía {strategic.code}</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openPractice(practice ?? practiceId)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-hairline bg-surface px-2.5 py-1.5 font-display text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
                    >
                      <span>Ver ficha</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="rounded-sm border border-[#166534]/35 bg-[#F0FDF4] px-4 py-3">
          <p className="font-display text-sm font-medium text-[#14532D]">
            Ronda perfecta sin brechas detectadas.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
        {hasMissed && (
          <button
            type="button"
            onClick={onRetryMissed}
            className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-ink bg-ink px-4 py-3 font-display text-xs font-medium text-surface transition-colors hover:border-accent hover:bg-accent cursor-pointer sm:text-sm"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Repasar solo falladas</span>
          </button>
        )}
        <button
          type="button"
          onClick={onNewRound}
          className={`inline-flex items-center justify-center gap-1.5 rounded-sm border px-4 py-3 font-display text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
            hasMissed
              ? "border-border-strong bg-surface text-ink hover:border-ink"
              : "sm:col-span-2 border-ink bg-ink text-surface hover:border-accent hover:bg-accent"
          }`}
        >
          <span>Nueva ronda</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </motion.section>
  );
}

export function RepasoView() {
  const { openPractice } = usePracticeDrawer();

  const [mode, setMode] = useState<TrainerMode>("quiz");
  const [progress, setProgress] = useState<TrainerProgress>(EMPTY_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  // --- Quiz round state ---
  const [quizDeck, setQuizDeck] = useState<QuizQuestion[]>(quizQuestions);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSelectedOption, setQuizSelectedOption] = useState<string | null>(
    null
  );
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizMissedIds, setQuizMissedIds] = useState<string[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);

  // --- Versus round state ---
  const [versusDeck, setVersusDeck] = useState<VersusTrap[]>(versusTraps);
  const [versusIndex, setVersusIndex] = useState(0);
  const [versusSelected, setVersusSelected] = useState<"A" | "B" | null>(null);
  const [versusCorrectCount, setVersusCorrectCount] = useState(0);
  const [versusMissedIds, setVersusMissedIds] = useState<string[]>([]);
  const [versusFinished, setVersusFinished] = useState(false);

  // --- Rubric defense state ---
  const [rubricDeferredOrder, setRubricDeferredOrder] = useState<string[]>([]);
  const [revealedLayers, setRevealedLayers] = useState<number[]>([]);

  // Hydrate persisted progress
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<TrainerProgress>;
        setProgress({
          quizCorrectIds: Array.isArray(parsed.quizCorrectIds)
            ? parsed.quizCorrectIds.filter((id) =>
                quizQuestions.some((q) => q.id === id)
              )
            : [],
          versusCorrectIds: Array.isArray(parsed.versusCorrectIds)
            ? parsed.versusCorrectIds.filter((id) =>
                versusTraps.some((v) => v.id === id)
              )
            : [],
          rubricMasteredIds: Array.isArray(parsed.rubricMasteredIds)
            ? parsed.rubricMasteredIds.filter((id) =>
                rubricDefenseItems.some((r) => r.id === id)
              )
            : [],
        });
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist progress
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage write errors
    }
  }, [progress, hydrated]);

  // Active mode summary metrics for top bar
  const modeMetric = useMemo(() => {
    if (mode === "quiz") {
      return {
        label: "aciertos históricos",
        done: progress.quizCorrectIds.length,
        total: quizQuestions.length,
      };
    }
    if (mode === "versus") {
      return {
        label: "trampas superadas",
        done: progress.versusCorrectIds.length,
        total: versusTraps.length,
      };
    }
    return {
      label: "casos dominados",
      done: progress.rubricMasteredIds.length,
      total: rubricDefenseItems.length,
    };
  }, [mode, progress]);

  const progressPercent =
    modeMetric.total > 0
      ? Math.round((modeMetric.done / modeMetric.total) * 100)
      : 0;

  // --- Quiz Handlers ---
  const currentQuiz = quizDeck[quizIndex] ?? null;

  const handleQuizSelect = (optionId: string) => {
    if (!currentQuiz || quizSelectedOption !== null) return;
    setQuizSelectedOption(optionId);
    const isCorrect = optionId === currentQuiz.correctOptionId;
    if (isCorrect) {
      setQuizCorrectCount((c) => c + 1);
      setProgress((prev) => ({
        ...prev,
        quizCorrectIds: prev.quizCorrectIds.includes(currentQuiz.id)
          ? prev.quizCorrectIds
          : [...prev.quizCorrectIds, currentQuiz.id],
      }));
    } else {
      setQuizMissedIds((prev) =>
        prev.includes(currentQuiz.id) ? prev : [...prev, currentQuiz.id]
      );
    }
  };

  const handleQuizNext = () => {
    if (quizIndex + 1 >= quizDeck.length) {
      setQuizFinished(true);
    } else {
      setQuizIndex((i) => i + 1);
      setQuizSelectedOption(null);
    }
  };

  const startQuizRound = (deck: QuizQuestion[]) => {
    setQuizDeck(deck);
    setQuizIndex(0);
    setQuizSelectedOption(null);
    setQuizCorrectCount(0);
    setQuizMissedIds([]);
    setQuizFinished(false);
  };

  // --- Versus Handlers ---
  const currentVersus = versusDeck[versusIndex] ?? null;

  const handleVersusSelect = (choice: "A" | "B") => {
    if (!currentVersus || versusSelected !== null) return;
    setVersusSelected(choice);
    const isCorrect = choice === currentVersus.correct;
    if (isCorrect) {
      setVersusCorrectCount((c) => c + 1);
      setProgress((prev) => ({
        ...prev,
        versusCorrectIds: prev.versusCorrectIds.includes(currentVersus.id)
          ? prev.versusCorrectIds
          : [...prev.versusCorrectIds, currentVersus.id],
      }));
    } else {
      setVersusMissedIds((prev) =>
        prev.includes(currentVersus.id) ? prev : [...prev, currentVersus.id]
      );
    }
  };

  const handleVersusNext = () => {
    if (versusIndex + 1 >= versusDeck.length) {
      setVersusFinished(true);
    } else {
      setVersusIndex((i) => i + 1);
      setVersusSelected(null);
    }
  };

  const startVersusRound = (deck: VersusTrap[]) => {
    setVersusDeck(deck);
    setVersusIndex(0);
    setVersusSelected(null);
    setVersusCorrectCount(0);
    setVersusMissedIds([]);
    setVersusFinished(false);
  };

  // --- Rubric Queue & Handlers ---
  const rubricQueue = useMemo(() => {
    const masteredSet = new Set(progress.rubricMasteredIds);
    const remaining = rubricDefenseItems.filter(
      (item) => !masteredSet.has(item.id)
    );
    return [...remaining].sort((a, b) => {
      const idxA = rubricDeferredOrder.indexOf(a.id);
      const idxB = rubricDeferredOrder.indexOf(b.id);
      if (idxA === -1 && idxB === -1) return 0;
      if (idxA === -1) return -1;
      if (idxB === -1) return 1;
      return idxA - idxB;
    });
  }, [progress.rubricMasteredIds, rubricDeferredOrder]);

  const currentRubric = rubricQueue[0] ?? null;

  const revealLayer = (layerNumber: number) => {
    setRevealedLayers((prev) =>
      prev.includes(layerNumber) ? prev : [...prev, layerNumber]
    );
  };

  const revealNextLayer = () => {
    for (const num of [1, 2, 3, 4]) {
      if (!revealedLayers.includes(num)) {
        revealLayer(num);
        return;
      }
    }
  };

  const handleRubricMastered = () => {
    if (!currentRubric) return;
    setProgress((prev) => ({
      ...prev,
      rubricMasteredIds: prev.rubricMasteredIds.includes(currentRubric.id)
        ? prev.rubricMasteredIds
        : [...prev.rubricMasteredIds, currentRubric.id],
    }));
    setRubricDeferredOrder((prev) =>
      prev.filter((id) => id !== currentRubric.id)
    );
    setRevealedLayers([]);
  };

  const handleRubricDefer = () => {
    if (!currentRubric) return;
    setRubricDeferredOrder((prev) => [
      ...prev.filter((id) => id !== currentRubric.id),
      currentRubric.id,
    ]);
    setRevealedLayers([]);
  };

  // Global reset
  const handleResetAll = () => {
    setProgress(EMPTY_PROGRESS);
    startQuizRound(quizQuestions);
    startVersusRound(versusTraps);
    setRubricDeferredOrder([]);
    setRevealedLayers([]);
  };

  const hasAnyProgress =
    progress.quizCorrectIds.length > 0 ||
    progress.versusCorrectIds.length > 0 ||
    progress.rubricMasteredIds.length > 0 ||
    quizIndex > 0 ||
    versusIndex > 0 ||
    rubricDeferredOrder.length > 0;

  return (
    <div className="space-y-6">
      {/* Header + Mode Switcher */}
      <header className="space-y-4 border-b border-hairline pb-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
              04 / REPASO · ENTRENADOR ITIL 4
            </p>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              Entrenamiento de Examen y Defensa
            </h1>
          </div>

          <button
            type="button"
            onClick={handleResetAll}
            disabled={!hasAnyProgress}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-hairline bg-surface px-2.5 py-1.5 font-display text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Reiniciar</span>
          </button>
        </div>

        {/* 3-mode Segmented Control */}
        <div
          role="tablist"
          aria-label="Modo de entrenamiento"
          className="grid grid-cols-3 rounded-sm border border-hairline bg-surface p-1"
        >
          {MODE_TABS.map((tab) => {
            const isSelected = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setMode(tab.id)}
                className={`rounded-sm px-2 py-2.5 font-display text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                  isSelected
                    ? "bg-ink text-surface"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Compact Progress Meter for Active Sub-mode */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="index-num text-xs font-medium text-ink">
              {modeMetric.done} / {modeMetric.total} {modeMetric.label}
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

      {/* Sub-mode Workspace */}
      <div className="mx-auto max-w-2xl">
        <AnimatePresence mode="wait">
          {/* ==============================================================
           * SUB-MODO 1: QUIZ (DECISIÓN RÁPIDA)
           * ============================================================ */}
          {mode === "quiz" && (
            <motion.div
              key="mode-quiz"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {quizFinished || !currentQuiz ? (
                <RoundSummaryCard
                  title="QUIZ"
                  score={quizCorrectCount}
                  total={quizDeck.length}
                  missedPracticeIds={quizMissedIds
                    .map(
                      (id) =>
                        quizQuestions.find((q) => q.id === id)
                          ?.relatedPracticeId
                    )
                    .filter((id): id is string => Boolean(id))}
                  hasMissed={quizMissedIds.length > 0}
                  onRetryMissed={() => {
                    const missedDeck = quizQuestions.filter((q) =>
                      quizMissedIds.includes(q.id)
                    );
                    startQuizRound(
                      missedDeck.length > 0 ? missedDeck : quizQuestions
                    );
                  }}
                  onNewRound={() => startQuizRound(quizQuestions)}
                />
              ) : (
                <AnimatePresence mode="wait">
                  <motion.article
                    key={currentQuiz.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="space-y-5 rounded-sm border border-hairline bg-surface p-4 md:p-6"
                  >
                    <div className="flex items-center justify-between border-b border-hairline pb-3">
                      <span className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                        DECISIÓN RÁPIDA
                      </span>
                      <span className="index-num text-xs font-medium text-ink">
                        {String(quizIndex + 1).padStart(2, "0")} /{" "}
                        {String(quizDeck.length).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="font-display text-base font-medium leading-snug text-ink md:text-lg">
                      {currentQuiz.scenario}
                    </p>

                    {/* 4 Tactile Answer Buttons */}
                    <div className="space-y-2.5">
                      {currentQuiz.options.map((option) => {
                        const isLocked = quizSelectedOption !== null;
                        const isPicked = quizSelectedOption === option.id;
                        const isCorrect =
                          option.id === currentQuiz.correctOptionId;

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

                        return (
                          <button
                            key={option.id}
                            type="button"
                            disabled={isLocked}
                            onClick={() => handleQuizSelect(option.id)}
                            className={`flex min-h-[48px] w-full items-center gap-3 rounded-sm border px-3.5 py-3 text-left transition-colors ${
                              isLocked ? "cursor-default" : "cursor-pointer"
                            } ${stateClasses}`}
                          >
                            <span className="index-num flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-current/25 text-[11px] font-semibold uppercase">
                              {option.id}
                            </span>
                            <span className="flex-1 font-display text-sm font-medium leading-snug">
                              {option.label}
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

                    {/* Feedback Panel */}
                    {quizSelectedOption !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="space-y-4 border-t border-hairline pt-4"
                      >
                        <div className="space-y-1.5">
                          <span
                            className={`index-num text-[11px] font-semibold uppercase tracking-wider ${
                              quizSelectedOption === currentQuiz.correctOptionId
                                ? "text-[#166534]"
                                : "text-[#9A3412]"
                            }`}
                          >
                            {quizSelectedOption === currentQuiz.correctOptionId
                              ? "RESPUESTA CORRECTA"
                              : "RESPUESTA INCORRECTA"}
                          </span>
                          <p className="border-l-2 border-accent pl-3 text-sm leading-relaxed text-ink">
                            {currentQuiz.explanation}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          {getStrategicPracticeById(
                            currentQuiz.relatedPracticeId
                          ) ? (
                            <Link
                              href={`/?practica=${currentQuiz.relatedPracticeId}`}
                              className="inline-flex items-center gap-1.5 font-display text-xs font-medium text-accent hover:underline"
                            >
                              <Compass
                                className="h-3.5 w-3.5"
                                strokeWidth={1.75}
                              />
                              <span>Ver práctica en Estrategias</span>
                            </Link>
                          ) : (
                            <PracticeBadge
                              practiceId={currentQuiz.relatedPracticeId}
                            />
                          )}

                          <button
                            type="button"
                            onClick={handleQuizNext}
                            className="inline-flex items-center gap-1.5 rounded-sm border border-ink bg-ink px-4 py-2.5 font-display text-xs font-medium text-surface transition-colors hover:border-accent hover:bg-accent cursor-pointer"
                          >
                            <span>
                              {quizIndex + 1 >= quizDeck.length
                                ? "Ver resumen"
                                : "Siguiente"}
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
                </AnimatePresence>
              )}
            </motion.div>
          )}

          {/* ==============================================================
           * SUB-MODO 2: VERSUS (TRAMPAS DE EXAMEN)
           * ============================================================ */}
          {mode === "versus" && (
            <motion.div
              key="mode-versus"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {versusFinished || !currentVersus ? (
                <RoundSummaryCard
                  title="VERSUS"
                  score={versusCorrectCount}
                  total={versusDeck.length}
                  missedPracticeIds={versusMissedIds
                    .map((id) => {
                      const item = versusTraps.find((v) => v.id === id);
                      if (!item) return undefined;
                      return item.correct === "A"
                        ? item.optionA.practiceId
                        : item.optionB.practiceId;
                    })
                    .filter((id): id is string => Boolean(id))}
                  hasMissed={versusMissedIds.length > 0}
                  onRetryMissed={() => {
                    const missedDeck = versusTraps.filter((v) =>
                      versusMissedIds.includes(v.id)
                    );
                    startVersusRound(
                      missedDeck.length > 0 ? missedDeck : versusTraps
                    );
                  }}
                  onNewRound={() => startVersusRound(versusTraps)}
                />
              ) : (
                <AnimatePresence mode="wait">
                  <motion.article
                    key={currentVersus.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="space-y-5 rounded-sm border border-hairline bg-surface p-4 md:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                      <span className="index-num text-[11px] font-semibold uppercase tracking-wider text-accent">
                        {currentVersus.pairTitle}
                      </span>
                      <span className="index-num text-xs font-medium text-ink">
                        {String(versusIndex + 1).padStart(2, "0")} /{" "}
                        {String(versusDeck.length).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="font-display text-base font-medium leading-snug text-ink md:text-lg">
                      {currentVersus.prompt}
                    </p>

                    {/* 2 Large Tactile Buttons (stacked on 375px, side-by-side on sm+) */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {(["A", "B"] as const).map((side) => {
                        const opt =
                          side === "A"
                            ? currentVersus.optionA
                            : currentVersus.optionB;
                        const isLocked = versusSelected !== null;
                        const isPicked = versusSelected === side;
                        const isCorrect = currentVersus.correct === side;

                        let stateClasses =
                          "border-hairline bg-canvas text-ink hover:border-ink";
                        if (isLocked) {
                          if (isCorrect) {
                            stateClasses =
                              "border-[#166534] bg-[#F0FDF4] text-[#14532D]";
                          } else if (isPicked && !isCorrect) {
                            stateClasses =
                              "border-[#9A3412] bg-[#FFF7ED] text-[#7C2D12]";
                          } else {
                            stateClasses =
                              "border-hairline bg-canvas text-ink-muted opacity-60";
                          }
                        }

                        return (
                          <button
                            key={side}
                            type="button"
                            disabled={isLocked}
                            onClick={() => handleVersusSelect(side)}
                            className={`flex min-h-[72px] flex-col justify-between gap-2 rounded-sm border p-4 text-left transition-colors ${
                              isLocked ? "cursor-default" : "cursor-pointer"
                            } ${stateClasses}`}
                          >
                            <div className="flex w-full items-center justify-between">
                              <span className="index-num text-[11px] font-semibold uppercase tracking-wider opacity-75">
                                OPCIÓN {side}
                              </span>
                              {isLocked && isCorrect && (
                                <Check
                                  className="h-4 w-4 text-[#166534]"
                                  strokeWidth={2}
                                />
                              )}
                              {isLocked && isPicked && !isCorrect && (
                                <X
                                  className="h-4 w-4 text-[#9A3412]"
                                  strokeWidth={2}
                                />
                              )}
                            </div>
                            <span className="font-display text-sm font-semibold leading-snug md:text-base">
                              {opt.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Key Distinction Reveal */}
                    {versusSelected !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="space-y-4 border-t border-hairline pt-4"
                      >
                        <div className="space-y-1.5">
                          <span className="index-num text-[11px] font-semibold uppercase tracking-wider text-accent">
                            REGLA MNEMOTÉCNICA
                          </span>
                          <p className="border-l-2 border-accent pl-3 text-sm font-medium leading-relaxed text-ink">
                            {currentVersus.keyDistinction}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-2">
                            <PracticeBadge
                              practiceId={currentVersus.optionA.practiceId}
                            />
                            <PracticeBadge
                              practiceId={currentVersus.optionB.practiceId}
                            />
                          </div>

                          <button
                            type="button"
                            onClick={handleVersusNext}
                            className="inline-flex items-center gap-1.5 rounded-sm border border-ink bg-ink px-4 py-2.5 font-display text-xs font-medium text-surface transition-colors hover:border-accent hover:bg-accent cursor-pointer"
                          >
                            <span>
                              {versusIndex + 1 >= versusDeck.length
                                ? "Ver resumen"
                                : "Siguiente"}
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
                </AnimatePresence>
              )}
            </motion.div>
          )}

          {/* ==============================================================
           * SUB-MODO 3: RÚBRICA (DEFENSA POR CAPAS)
           * ============================================================ */}
          {mode === "rubrica" && (
            <motion.div
              key="mode-rubrica"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {!currentRubric ? (
                <div className="space-y-4 rounded-sm border border-hairline bg-surface p-6 text-center">
                  <p className="index-num text-xs uppercase tracking-wider text-accent">
                    RÚBRICA COMPLETADA · {progress.rubricMasteredIds.length} /{" "}
                    {rubricDefenseItems.length}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-ink">
                    Dominaste todos los desafíos de defensa
                  </h2>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-secondary">
                    Reinicia los casos de rúbrica para volver a practicar tu
                    estructura oral paso a paso.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setProgress((prev) => ({
                        ...prev,
                        rubricMasteredIds: [],
                      }));
                      setRubricDeferredOrder([]);
                      setRevealedLayers([]);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-ink bg-ink px-4 py-2.5 font-display text-xs font-medium text-surface transition-colors hover:border-accent hover:bg-accent cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Practicar rúbrica de nuevo</span>
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRubric.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="space-y-4"
                  >
                    {/* Fixed Context & Problem Statement Card */}
                    <section className="space-y-2.5 rounded-sm border border-hairline bg-surface p-4 md:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="index-num text-[11px] font-semibold uppercase tracking-wider text-accent">
                          {currentRubric.companyContext}
                        </span>
                        <span className="index-num text-[11px] text-ink-muted">
                          PENDIENTES · {rubricQueue.length}
                        </span>
                      </div>
                      <p className="font-display text-base font-medium leading-snug text-ink md:text-lg">
                        {currentRubric.problemStatement}
                      </p>
                    </section>

                    {/* Progressive 4 Rubric Layers */}
                    <div className="space-y-2.5">
                      {/* Layer 01: Impact */}
                      <div className="rounded-sm border border-hairline bg-surface">
                        {!revealedLayers.includes(1) ? (
                          <button
                            type="button"
                            onClick={() => revealLayer(1)}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-canvas cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="index-num text-xs font-semibold text-ink-muted">
                                01
                              </span>
                              <span className="font-display text-sm font-medium text-ink">
                                Impacto en el negocio
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 font-display text-xs text-ink-muted">
                              <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
                              <span>Revelar</span>
                            </span>
                          </button>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="space-y-1.5 p-4"
                          >
                            <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                              01. IMPACTO EN EL NEGOCIO
                            </p>
                            <p className="text-sm leading-relaxed text-ink">
                              {currentRubric.layers.impact}
                            </p>
                          </motion.div>
                        )}
                      </div>

                      {/* Layer 02: Applicable Practice */}
                      <div className="rounded-sm border border-hairline bg-surface">
                        {!revealedLayers.includes(2) ? (
                          <button
                            type="button"
                            onClick={() => revealLayer(2)}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-canvas cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="index-num text-xs font-semibold text-ink-muted">
                                02
                              </span>
                              <span className="font-display text-sm font-medium text-ink">
                                Práctica ITIL aplicable
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 font-display text-xs text-ink-muted">
                              <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
                              <span>Revelar</span>
                            </span>
                          </button>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="space-y-2.5 p-4"
                          >
                            <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                              02. PRÁCTICA ITIL APLICABLE
                            </p>
                            <div className="flex flex-wrap items-center justify-between gap-2.5">
                              <button
                                type="button"
                                onClick={() =>
                                  openPractice(currentRubric.layers.practiceId)
                                }
                                className="group inline-flex items-center gap-1.5 font-display text-base font-semibold text-ink hover:text-accent cursor-pointer"
                              >
                                <span>
                                  {getPracticeById(
                                    currentRubric.layers.practiceId
                                  )?.name ?? currentRubric.layers.practiceId}
                                </span>
                                <ArrowUpRight
                                  className="h-4 w-4 text-ink-muted group-hover:text-accent"
                                  strokeWidth={1.75}
                                />
                              </button>

                              {getStrategicPracticeById(
                                currentRubric.layers.practiceId
                              ) && (
                                <Link
                                  href={`/?practica=${currentRubric.layers.practiceId}`}
                                  className="inline-flex items-center gap-1 rounded-sm border border-hairline bg-canvas px-2.5 py-1 font-display text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                                >
                                  <Compass
                                    className="h-3.5 w-3.5"
                                    strokeWidth={1.75}
                                  />
                                  <span>Ver Roadmap</span>
                                </Link>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {/* Layer 03: Concrete IT Actions */}
                      <div className="rounded-sm border border-hairline bg-surface">
                        {!revealedLayers.includes(3) ? (
                          <button
                            type="button"
                            onClick={() => revealLayer(3)}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-canvas cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="index-num text-xs font-semibold text-ink-muted">
                                03
                              </span>
                              <span className="font-display text-sm font-medium text-ink">
                                Acciones concretas de TI
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 font-display text-xs text-ink-muted">
                              <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
                              <span>Revelar</span>
                            </span>
                          </button>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="space-y-2.5 p-4"
                          >
                            <p className="index-num text-[11px] uppercase tracking-wider text-ink-muted">
                              03. ACCIONES CONCRETAS DE TI
                            </p>
                            <ul className="space-y-2">
                              {currentRubric.layers.itActions.map(
                                (action, idx) => (
                                  <li
                                    key={action}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                                  >
                                    <span className="index-num mt-0.5 text-[11px] text-ink-muted">
                                      {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <span>{action}</span>
                                  </li>
                                )
                              )}
                            </ul>
                          </motion.div>
                        )}
                      </div>

                      {/* Layer 04: Benefit + Guiding Principle */}
                      <div className="rounded-sm border border-hairline bg-surface">
                        {!revealedLayers.includes(4) ? (
                          <button
                            type="button"
                            onClick={() => revealLayer(4)}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-canvas cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="index-num text-xs font-semibold text-ink-muted">
                                04
                              </span>
                              <span className="font-display text-sm font-medium text-ink">
                                Beneficio tangible + Principio Guía
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 font-display text-xs text-ink-muted">
                              <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
                              <span>Revelar</span>
                            </span>
                          </button>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="space-y-3 p-4"
                          >
                            <p className="index-num text-[11px] uppercase tracking-wider text-accent">
                              04. BENEFICIO TANGIBLE + PRINCIPIO GUÍA
                            </p>
                            <p className="border-l-2 border-accent pl-3 text-sm leading-relaxed text-ink">
                              {currentRubric.layers.benefitAndPrinciple}
                            </p>
                            <div>
                              <GuidingPrincipleBadge
                                principleId={
                                  currentRubric.layers.guidingPrincipleId
                                }
                              />
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* Reveal Next Step CTA or Self-Assessment Bar */}
                    {revealedLayers.length < 4 ? (
                      <button
                        type="button"
                        onClick={revealNextLayer}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-ink bg-ink px-4 py-3 font-display text-xs font-medium text-surface transition-colors hover:border-accent hover:bg-accent cursor-pointer sm:text-sm"
                      >
                        <Eye className="h-4 w-4" strokeWidth={1.75} />
                        <span>
                          Revelar siguiente paso ({revealedLayers.length + 1} /
                          4)
                        </span>
                      </button>
                    ) : (
                      <div className="grid grid-cols-2 gap-3 pt-1">
                        <button
                          type="button"
                          onClick={handleRubricDefer}
                          className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-border-strong bg-surface px-3 py-3 font-display text-xs font-medium text-ink transition-colors hover:border-ink cursor-pointer sm:text-sm"
                        >
                          <RotateCcw
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                          <span>Repasar luego</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleRubricMastered}
                          className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-accent bg-accent px-3 py-3 font-display text-xs font-medium text-surface transition-colors hover:border-accent-hover hover:bg-accent-hover cursor-pointer sm:text-sm"
                        >
                          <Check className="h-4 w-4" strokeWidth={2} />
                          <span>Dominado</span>
                        </button>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
