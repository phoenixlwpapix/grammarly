import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import { Timer } from "lucide-react";
import {
  Sidebar, QuizArea, ChatBubble, LearningReport,
  GrammarLesson, WrongBook, PracticeModeTabs, Home
} from "./components";
import { categories } from "./data/questions";
import { getLessonByCategoryId } from "./data/lessons";
import type { QuestionAnswer, PracticeMode, ActiveView, Question } from "./types";
import { useTimer } from "./hooks/useTimer";

interface QuizProgress {
  currentCategoryId: string;
  categoryAnswers: Record<string, QuestionAnswer[]>;
  masteredIds: string[];
}

const STORAGE_KEY = "ket-grammar-progress";
const TIMER_SECONDS = 20;

const loadProgress = (): QuizProgress | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Failed to load progress:", e);
  }
  return null;
};

const saveProgress = (progress: QuizProgress) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error("Failed to save progress:", e);
  }
};

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Collect all wrong question IDs (non-mastered) from answers */
function collectWrongQuestionIds(
  categoryAnswers: Record<string, QuestionAnswer[]>,
  masteredIds: Set<string>,
): Set<string> {
  const ids = new Set<string>();
  for (const answers of Object.values(categoryAnswers)) {
    for (const a of answers) {
      if (!a.isCorrect && !masteredIds.has(a.questionId)) {
        ids.add(a.questionId);
      }
    }
  }
  return ids;
}

/** Find the Question objects for a set of question IDs, across all categories */
function findQuestionsByIds(ids: Set<string>): Question[] {
  const result: Question[] = [];
  for (const cat of categories) {
    for (const q of cat.questions) {
      if (ids.has(q.id)) result.push(q);
    }
  }
  return result;
}

/** Find which category a question belongs to */
function findCategoryForQuestion(questionId: string): string | null {
  for (const cat of categories) {
    if (cat.questions.some((q) => q.id === questionId)) return cat.id;
  }
  return null;
}

function App() {
  const savedProgress = loadProgress();

  const [currentCategoryId, setCurrentCategoryId] = useState(
    savedProgress?.currentCategoryId || categories[0].id
  );
  const [categoryAnswers, setCategoryAnswers] = useState<Record<string, QuestionAnswer[]>>(
    savedProgress?.categoryAnswers || {}
  );
  const [masteredIds, setMasteredIds] = useState<Set<string>>(
    () => new Set(savedProgress?.masteredIds || [])
  );
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("ket-grammar-theme");
      if (saved === "light" || saved === "dark") return saved;
    }
    return "dark";
  });

  const [activeView, setActiveView] = useState<ActiveView>("home");
  const [practiceMode, setPracticeMode] = useState<PracticeMode>("sequential");
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[] | null>(null);
  // Holds the specific wrong questions for wrongRetry mode
  const [retryQuestions, setRetryQuestions] = useState<Question[] | null>(null);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const newTheme = prev === "dark" ? "light" : "dark";
      localStorage.setItem("ket-grammar-theme", newTheme);
      return newTheme;
    });
  }, []);

  const currentCategory = categories.find((cat) => cat.id === currentCategoryId)!;

  // Determine which questions to display based on mode
  const displayQuestions = useMemo((): Question[] => {
    if ((practiceMode === "wrongRetry" || practiceMode === "mixedRandom") && retryQuestions) {
      return retryQuestions;
    }
    if (practiceMode === "random" && shuffledQuestions) {
      return shuffledQuestions;
    }
    if (practiceMode === "weakness") {
      // Collect ONLY wrong questions (not all) from weak categories
      const wrongIds = collectWrongQuestionIds(categoryAnswers, masteredIds);
      const weakWrongQuestions: Question[] = [];
      for (const cat of categories) {
        const answers = categoryAnswers[cat.id] || [];
        if (answers.length === 0) continue;
        const correctRate = answers.filter((a) => a.isCorrect).length / answers.length;
        if (correctRate < 0.75) {
          for (const q of cat.questions) {
            if (wrongIds.has(q.id)) weakWrongQuestions.push(q);
          }
        }
      }
      return weakWrongQuestions.length > 0 ? shuffleArray(weakWrongQuestions) : currentCategory.questions;
    }
    return currentCategory.questions;
  }, [practiceMode, shuffledQuestions, retryQuestions, currentCategory, categoryAnswers, masteredIds]);

  // Build a "virtual category" for display
  const effectiveCategory = useMemo(() => {
    if (practiceMode === "wrongRetry") {
      return { ...currentCategory, questions: displayQuestions, nameZh: "错题重练", name: "Wrong Answer Retry" };
    }
    if (practiceMode === "mixedRandom") {
      return { ...currentCategory, questions: displayQuestions, nameZh: "随机练习", name: "Mixed Random" };
    }
    if (practiceMode === "weakness") {
      return { ...currentCategory, questions: displayQuestions, nameZh: "弱项强化", name: "Weakness Focus" };
    }
    if (practiceMode === "random") {
      return { ...currentCategory, questions: displayQuestions };
    }
    return currentCategory;
  }, [practiceMode, currentCategory, displayQuestions]);

  const currentAnswers = useMemo(() => {
    if (practiceMode === "wrongRetry" || practiceMode === "mixedRandom" || practiceMode === "weakness" || practiceMode === "random") {
      const qIds = new Set(displayQuestions.map((q) => q.id));
      const allAnswers: QuestionAnswer[] = [];
      for (const answers of Object.values(categoryAnswers)) {
        for (const a of answers) {
          if (qIds.has(a.questionId)) allAnswers.push(a);
        }
      }
      return allAnswers;
    }
    return categoryAnswers[currentCategoryId] || [];
  }, [categoryAnswers, currentCategoryId, practiceMode, displayQuestions]);

  const currentQuestionIndex = useMemo(() => {
    const answeredQIds = new Set(currentAnswers.map((a) => a.questionId));
    const idx = displayQuestions.findIndex((q) => !answeredQIds.has(q.id));
    if (idx === -1) return displayQuestions.length - 1;
    return idx;
  }, [currentAnswers, displayQuestions]);

  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const displayQuestionIndex = manualIndex !== null ? manualIndex : currentQuestionIndex;
  const currentQuestion = displayQuestions[displayQuestionIndex];
  const currentAnswer = currentAnswers.find((a) => a.questionId === currentQuestion?.id);
  const isAnswered = currentAnswer !== undefined;

  const correctCount = useMemo(() => {
    return currentAnswers.filter((a) => a.isCorrect).length;
  }, [currentAnswers]);

  // Timer for timed mode
  const handleTimerTimeout = useCallback(() => {
    if (currentQuestion && !isAnswered) {
      const wrongIdx = currentQuestion.options.findIndex((_, i) => i !== currentQuestion.correctIndex);
      handleSelectOption(wrongIdx >= 0 ? wrongIdx : 0);
    }
  }, [currentQuestion, isAnswered]);

  const timer = useTimer(TIMER_SECONDS, handleTimerTimeout);

  useEffect(() => {
    if (practiceMode === "timed" && !isAnswered && currentQuestion) {
      timer.reset();
    } else if (practiceMode === "timed" && isAnswered) {
      timer.stop();
    }
  }, [practiceMode, displayQuestionIndex, isAnswered, currentQuestion]);

  // Save progress
  useEffect(() => {
    const progress: QuizProgress = {
      currentCategoryId,
      categoryAnswers,
      masteredIds: Array.from(masteredIds),
    };
    saveProgress(progress);
  }, [currentCategoryId, categoryAnswers, masteredIds]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
    } else {
      root.classList.remove("light");
    }
  }, [theme]);

  const handleSelectCategory = useCallback((id: string) => {
    setCurrentCategoryId(id);
    setManualIndex(null);
    setActiveView("quiz");
    setRetryQuestions(null);
    if (practiceMode === "learn") setPracticeMode("sequential");
    if (practiceMode === "wrongRetry") setPracticeMode("sequential");
    if (practiceMode === "mixedRandom") setPracticeMode("sequential");
    if (practiceMode === "random") {
      const cat = categories.find((c) => c.id === id)!;
      setShuffledQuestions(shuffleArray(cat.questions));
    }
  }, [practiceMode]);

  const handleSelectOption = useCallback((index: number) => {
    if (!currentQuestion) return;
    const isCorrect = index === currentQuestion.correctIndex;
    const catId = findCategoryForQuestion(currentQuestion.id) || currentCategoryId;

    setCategoryAnswers((prev) => {
      const existing = prev[catId] || [];
      const filtered = existing.filter((a) => a.questionId !== currentQuestion.id);
      return {
        ...prev,
        [catId]: [
          ...filtered,
          { questionId: currentQuestion.id, selectedIndex: index, isCorrect },
        ],
      };
    });
    setManualIndex(displayQuestionIndex);
  }, [currentCategoryId, currentQuestion, displayQuestionIndex]);

  const handleNextQuestion = useCallback(() => {
    if (displayQuestionIndex < displayQuestions.length - 1) {
      setManualIndex(displayQuestionIndex + 1);
    } else {
      setManualIndex(displayQuestions.length);
    }
  }, [displayQuestionIndex, displayQuestions.length]);

  const handlePrevQuestion = useCallback(() => {
    if (displayQuestionIndex > 0) {
      setManualIndex(displayQuestionIndex - 1);
    }
  }, [displayQuestionIndex]);

  const handleRestart = useCallback(() => {
    setCategoryAnswers({});
    setCurrentCategoryId(categories[0].id);
    setManualIndex(null);
    setMasteredIds(new Set());
    setRetryQuestions(null);
    setPracticeMode("sequential");
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const handleRestartCategory = useCallback(() => {
    if ((practiceMode === "wrongRetry" || practiceMode === "mixedRandom") && retryQuestions) {
      // Re-clear answers for retry / mixedRandom questions
      const idsToRemove = new Set(retryQuestions.map((q) => q.id));
      setCategoryAnswers((prev) => {
        const next: Record<string, QuestionAnswer[]> = {};
        for (const [catId, answers] of Object.entries(prev)) {
          const filtered = answers.filter((a) => !idsToRemove.has(a.questionId));
          if (filtered.length > 0) next[catId] = filtered;
        }
        return next;
      });
    } else if (practiceMode === "weakness") {
      // Clear wrong answers for weak categories
      setCategoryAnswers((prev) => {
        const next: Record<string, QuestionAnswer[]> = {};
        for (const [catId, answers] of Object.entries(prev)) {
          const correctRate = answers.filter((a) => a.isCorrect).length / answers.length;
          if (correctRate < 0.75) {
            const correctOnly = answers.filter((a) => a.isCorrect);
            if (correctOnly.length > 0) next[catId] = correctOnly;
          } else {
            next[catId] = answers;
          }
        }
        return next;
      });
    } else {
      setCategoryAnswers((prev) => {
        const next = { ...prev };
        delete next[currentCategoryId];
        return next;
      });
    }
    setManualIndex(null);
    if (practiceMode === "random") {
      setShuffledQuestions(shuffleArray(currentCategory.questions));
    }
  }, [currentCategoryId, practiceMode, currentCategory, retryQuestions]);

  const handleChangePracticeMode = useCallback((mode: PracticeMode) => {
    setPracticeMode(mode);
    setManualIndex(null);
    setRetryQuestions(null);

    if (mode === "random") {
      setShuffledQuestions(shuffleArray(currentCategory.questions));
    } else {
      setShuffledQuestions(null);
    }

    if (mode === "weakness") {
      // Clear wrong answers from weak categories so they can be re-attempted
      setCategoryAnswers((prev) => {
        const next: Record<string, QuestionAnswer[]> = {};
        for (const [catId, answers] of Object.entries(prev)) {
          const correctRate = answers.filter((a) => a.isCorrect).length / answers.length;
          if (correctRate < 0.75) {
            const correctOnly = answers.filter((a) => a.isCorrect);
            if (correctOnly.length > 0) next[catId] = correctOnly;
          } else {
            next[catId] = answers;
          }
        }
        return next;
      });
    }

    if (mode !== "learn") {
      setActiveView("quiz");
    }
  }, [currentCategory]);

  // ── Wrong book helpers ──

  const wrongCount = useMemo(() => {
    return collectWrongQuestionIds(categoryAnswers, masteredIds).size;
  }, [categoryAnswers, masteredIds]);

  const handleToggleMastered = useCallback((questionId: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  }, []);

  const handleRetryWrong = useCallback((questionIds: string[]) => {
    const idsSet = new Set(questionIds);

    // 1. Collect the actual Question objects
    const questions = findQuestionsByIds(idsSet);
    if (questions.length === 0) return;

    // 2. Clear wrong answers for these questions
    setCategoryAnswers((prev) => {
      const next: Record<string, QuestionAnswer[]> = {};
      for (const [catId, answers] of Object.entries(prev)) {
        const filtered = answers.filter((a) => !idsSet.has(a.questionId));
        if (filtered.length > 0) next[catId] = filtered;
      }
      return next;
    });

    // 3. Enter wrongRetry mode with only these questions
    setRetryQuestions(questions);
    setPracticeMode("wrongRetry");
    setActiveView("quiz");
    setManualIndex(null);
  }, []);

  // ── Mixed random (one question per category) ──

  const handleMixedRandom = useCallback(() => {
    const picked: Question[] = [];
    for (const cat of categories) {
      if (cat.questions.length === 0) continue;
      const randomIndex = Math.floor(Math.random() * cat.questions.length);
      picked.push(cat.questions[randomIndex]);
    }
    if (picked.length === 0) return;

    // Clear previous answers for the picked questions so they can be re-attempted
    const idsSet = new Set(picked.map((q) => q.id));
    setCategoryAnswers((prev) => {
      const next: Record<string, QuestionAnswer[]> = {};
      for (const [catId, answers] of Object.entries(prev)) {
        const filtered = answers.filter((a) => !idsSet.has(a.questionId));
        if (filtered.length > 0) next[catId] = filtered;
      }
      return next;
    });

    setRetryQuestions(picked);
    setPracticeMode("mixedRandom");
    setActiveView("quiz");
    setManualIndex(null);
  }, []);

  // Weak categories detection
  const hasWeakCategories = useMemo(() => {
    for (const cat of categories) {
      const answers = categoryAnswers[cat.id] || [];
      if (answers.length === 0) continue;
      const correctRate = answers.filter((a) => a.isCorrect).length / answers.length;
      if (correctRate < 0.75) return true;
    }
    return false;
  }, [categoryAnswers]);

  const [showReport, setShowReport] = useState(false);

  const answeredIds = useMemo(() => {
    const ids = new Set<string>();
    for (const answers of Object.values(categoryAnswers)) {
      for (const a of answers) {
        ids.add(a.questionId);
      }
    }
    return ids;
  }, [categoryAnswers]);

  const totalQuestionCount = useMemo(
    () => categories.reduce((a, c) => a + c.questions.length, 0),
    []
  );
  const allComplete = answeredIds.size >= totalQuestionCount;

  const wasCompleteRef = useRef(allComplete);
  useEffect(() => {
    if (allComplete && !wasCompleteRef.current) {
      setShowReport(true);
    }
    wasCompleteRef.current = allComplete;
  }, [allComplete]);

  const currentLesson = getLessonByCategoryId(currentCategoryId);

  return (
    <div className="min-h-screen bg-bg-primary flex">
      <Sidebar
        answeredIds={answeredIds}
        totalQuestions={totalQuestionCount}
        onRestart={handleRestart}
        theme={theme}
        onToggleTheme={toggleTheme}
        allComplete={allComplete}
        onShowReport={() => setShowReport(true)}
        wrongCount={wrongCount}
        activeView={activeView}
        onShowHome={() => setActiveView("home")}
        onShowWrongBook={() => setActiveView("wrongBook")}
        onMixedRandom={handleMixedRandom}
        practiceMode={practiceMode}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Unified compact single-row Header */}
        {activeView === "quiz" && (
          <div className="px-8 py-3 flex items-center justify-between border-b border-border/20 bg-bg-secondary/40 backdrop-blur-md sticky top-0 z-20">
            {/* Left: Category Title & Status Badge */}
            <div className="flex items-center gap-3">
              <h2 className="text-base font-bold text-text-primary tracking-wide">
                {currentCategory.nameZh}
              </h2>
              
              {/* If in Quiz (not learn mode) */}
              {practiceMode !== "learn" && (
                <>
                  <span className="text-text-muted/40 font-light">|</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-bg-tertiary px-2 py-0.5 rounded-md text-text-secondary border border-border/40 font-semibold font-mono">
                      {displayQuestionIndex + 1} / {displayQuestions.length}
                    </span>
                    
                    {practiceMode === "timed" && timer.remaining !== undefined && (
                      <span className={`text-xs px-2 py-0.5 rounded-md font-bold font-mono inline-flex items-center gap-1 transition-colors ${
                        timer.remaining <= 5 
                          ? "bg-wrong/15 text-wrong border border-wrong/30 animate-pulse" 
                          : "bg-accent/15 text-accent-light border border-accent/30"
                      }`}>
                        <Timer className="w-3 h-3" />
                        {timer.remaining}s
                      </span>
                    )}
                    
                    {/* Mode badge if not sequential */}
                    {practiceMode !== "sequential" && (
                      <span className={`text-xs px-2 py-0.5 rounded-md font-medium inline-flex items-center gap-1 border ${
                        practiceMode === "random" ? "bg-accent/10 text-accent-light border-accent/25" :
                        practiceMode === "weakness" ? "bg-correct/10 text-correct border-correct/25" :
                        practiceMode === "wrongRetry" ? "bg-wrong/10 text-wrong border-wrong/25" : ""
                      }`}>
                        {practiceMode === "random" && "随机"}
                        {practiceMode === "weakness" && "弱项强化"}
                        {practiceMode === "wrongRetry" && "错题重练"}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Right: Compact PracticeModeTabs (hidden during wrongRetry or mixedRandom) */}
            {practiceMode !== "wrongRetry" && practiceMode !== "mixedRandom" && (
              <PracticeModeTabs
                mode={practiceMode}
                onChangeMode={handleChangePracticeMode}
                hasWeakCategories={hasWeakCategories}
              />
            )}
          </div>
        )}

        {/* Main content area */}
        {activeView === "home" ? (
          <Home
            categories={categories}
            answeredIds={answeredIds}
            categoryAnswers={categoryAnswers}
            onSelectCategory={handleSelectCategory}
          />
        ) : activeView === "wrongBook" ? (
          <WrongBook
            categoryAnswers={categoryAnswers}
            masteredIds={masteredIds}
            onToggleMastered={handleToggleMastered}
            onRetryWrong={handleRetryWrong}
            onBack={() => setActiveView("home")}
          />
        ) : practiceMode === "learn" && currentLesson ? (
          <GrammarLesson
            lesson={currentLesson}
            categoryNameZh={currentCategory.nameZh}
            categoryName={currentCategory.name}
            onStartPractice={() => setPracticeMode("sequential")}
          />
        ) : (
          <QuizArea
            category={effectiveCategory}
            currentQuestionIndex={displayQuestionIndex}
            question={currentQuestion}
            answers={currentAnswers}
            selectedOptionIndex={currentAnswer?.selectedIndex ?? null}
            isAnswered={isAnswered}
            correctCount={correctCount}
            onSelectOption={handleSelectOption}
            onNextQuestion={handleNextQuestion}
            onPrevQuestion={handlePrevQuestion}
            onRestart={handleRestartCategory}
            practiceMode={practiceMode}
            timerRemaining={practiceMode === "timed" ? timer.remaining : undefined}
            displayQuestions={displayQuestions}
          />
        )}
      </div>

      <ChatBubble
        currentQuestion={currentQuestion}
        questionNumber={displayQuestionIndex + 1}
        totalQuestions={displayQuestions.length}
      />

      {showReport && (
        <LearningReport
          categoryAnswers={categoryAnswers}
          onClose={() => setShowReport(false)}
        />
      )}
    </div>
  );
}

export default App;
