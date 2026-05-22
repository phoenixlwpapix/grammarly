import { useState, useMemo } from "react";
import {
  BookX, Filter, CheckCircle2, XCircle, RotateCcw, Star, ArrowLeft,
  ChevronDown, ChevronUp, Target,
} from "lucide-react";
import { categories } from "../data/questions";
import type { QuestionAnswer } from "../types";

interface WrongBookProps {
  categoryAnswers: Record<string, QuestionAnswer[]>;
  masteredIds: Set<string>;
  onToggleMastered: (questionId: string) => void;
  onRetryWrong: (questionIds: string[]) => void;
  onBack: () => void;
}

export function WrongBook({
  categoryAnswers,
  masteredIds,
  onToggleMastered,
  onRetryWrong,
  onBack,
}: WrongBookProps) {
  const [filterCategoryId, setFilterCategoryId] = useState<string>("all");
  const [showMastered, setShowMastered] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const wrongQuestions = useMemo(() => {
    const result: {
      questionId: string;
      categoryId: string;
      categoryNameZh: string;
      questionText: string;
      options: string[];
      correctIndex: number;
      selectedIndex: number;
      explanationZh: string;
      mastered: boolean;
    }[] = [];

    for (const cat of categories) {
      const answers = categoryAnswers[cat.id] || [];
      for (const ans of answers) {
        if (!ans.isCorrect && ans.selectedIndex !== null) {
          const q = cat.questions.find((x) => x.id === ans.questionId);
          if (q) {
            result.push({
              questionId: q.id,
              categoryId: cat.id,
              categoryNameZh: cat.nameZh,
              questionText: q.question,
              options: q.options,
              correctIndex: q.correctIndex,
              selectedIndex: ans.selectedIndex,
              explanationZh: q.explanationZh,
              mastered: masteredIds.has(q.id),
            });
          }
        }
      }
    }
    return result;
  }, [categoryAnswers, masteredIds]);

  const filtered = useMemo(() => {
    let list = wrongQuestions;
    if (filterCategoryId !== "all") {
      list = list.filter((q) => q.categoryId === filterCategoryId);
    }
    if (!showMastered) {
      list = list.filter((q) => !q.mastered);
    }
    return list;
  }, [wrongQuestions, filterCategoryId, showMastered]);

  const wrongCategories = useMemo(() => {
    const ids = new Set(wrongQuestions.map((q) => q.categoryId));
    return categories.filter((c) => ids.has(c.id));
  }, [wrongQuestions]);

  const handleRetryAll = () => {
    const ids = filtered.map((q) => q.questionId);
    if (ids.length === 0) return;
    onRetryWrong(ids);
  };

  const handleRetrySingle = (questionId: string) => {
    onRetryWrong([questionId]);
  };

  const totalWrong = wrongQuestions.filter((q) => !q.mastered).length;
  const totalMastered = wrongQuestions.filter((q) => q.mastered).length;

  const statCards = [
    {
      label: "总错题",
      value: wrongQuestions.length,
      icon: BookX,
      gradient: "from-wrong/15 to-wrong/5",
      indicator: "bg-wrong",
      iconColor: "text-wrong",
    },
    {
      label: "待攻克",
      value: totalWrong,
      icon: Target,
      gradient: "from-accent/15 to-accent/5",
      indicator: "bg-accent-light",
      iconColor: "text-accent-light",
    },
    {
      label: "已掌握",
      value: totalMastered,
      icon: Star,
      gradient: "from-correct/15 to-correct/5",
      indicator: "bg-correct",
      iconColor: "text-correct",
    },
  ] as const;

  return (
    <div className="flex-1 flex flex-col p-8 overflow-y-auto">
      <div className="max-w-2xl mx-auto w-full space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-9 h-9 rounded-lg bg-bg-tertiary hover:bg-bg-hover flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-text-secondary" />
            </button>
            <div>
              <h2 className="text-xl font-semibold text-text-primary flex items-center gap-2">
                <BookX className="w-5 h-5 text-wrong" />
                错题本
              </h2>
              <p className="text-xs text-text-muted mt-0.5">
                {totalWrong} 道待攻克 {totalMastered > 0 && `/ ${totalMastered} 道已掌握`}
              </p>
            </div>
          </div>
          {filtered.length > 0 && (
            <button
              onClick={handleRetryAll}
              className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-sm font-medium flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              重新练习 ({filtered.length})
            </button>
          )}
        </div>

        {/* Stats bar */}
        {wrongQuestions.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            {statCards.map((s) => (
              <div
                key={s.label}
                className={`relative overflow-hidden rounded-xl border border-border bg-gradient-to-br ${s.gradient} p-4 text-center animate-scale-in`}
              >
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-10 rounded-b ${s.indicator}`} />
                <s.icon className={`w-5 h-5 mx-auto mb-1.5 ${s.iconColor} opacity-70`} />
                <p className={`text-xl font-bold ${s.iconColor}`}>{s.value}</p>
                <p className="text-xs text-text-muted mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Filters */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Filter className="w-3.5 h-3.5" />
            筛选：
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setFilterCategoryId("all")}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                filterCategoryId === "all"
                  ? "bg-accent text-white shadow-[0_0_12px_var(--color-accent-glow)]"
                  : "bg-bg-tertiary text-text-secondary hover:bg-bg-hover border border-border"
              }`}
            >
              全部分类
            </button>
            {wrongCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilterCategoryId(c.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                  filterCategoryId === c.id
                    ? "bg-accent text-white shadow-[0_0_12px_var(--color-accent-glow)]"
                    : "bg-bg-tertiary text-text-secondary hover:bg-bg-hover border border-border"
                }`}
              >
                {c.nameZh}
              </button>
            ))}

            <div className="ml-auto shrink-0">
              <button
                onClick={() => setShowMastered((v) => !v)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                  showMastered
                    ? "bg-correct/15 text-correct border border-correct/30"
                    : "bg-bg-tertiary text-text-muted hover:bg-bg-hover border border-border"
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${showMastered ? "fill-current" : ""}`} />
                显示已掌握
              </button>
            </div>
          </div>
        </div>

        {/* Empty state */}
        {wrongQuestions.length === 0 && (
          <div className="bg-surface rounded-2xl p-12 border border-border text-center animate-scale-in">
            <div className="text-4xl mb-3 animate-float">🎉</div>
            <h3 className="text-lg font-semibold text-text-primary mb-1">还没有错题</h3>
            <p className="text-sm text-text-muted">全部答对了，继续保持！</p>
          </div>
        )}

        {wrongQuestions.length > 0 && filtered.length === 0 && (
          <div className="bg-surface rounded-2xl p-12 border border-border text-center animate-scale-in">
            <div className="text-4xl mb-3 animate-float">✨</div>
            <h3 className="text-lg font-semibold text-text-primary mb-1">筛选范围内没有错题</h3>
            <p className="text-sm text-text-muted">试试调整筛选条件</p>
          </div>
        )}

        {/* Wrong question cards */}
        {filtered.map((q, i) => {
          const isExpanded = expandedIds.has(q.questionId);
          return (
            <div
              key={q.questionId}
              className={`bg-surface rounded-2xl border transition-all animate-scale-in ${
                q.mastered ? "border-correct/20 opacity-70" : "border-border"
              }`}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {/* Collapsed header — always visible */}
              <div className="flex items-start justify-between gap-3 p-5 pb-4">
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-medium text-accent-light bg-accent/10 px-2 py-0.5 rounded-md">
                    {q.categoryNameZh}
                  </span>
                  <p className="text-text-primary mt-2 text-lg">{q.questionText}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => handleRetrySingle(q.questionId)}
                    className="w-8 h-8 rounded-lg bg-accent/10 text-accent-light hover:bg-accent/20 border border-accent/20 flex items-center justify-center transition-all"
                    title="重新练习这道题"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onToggleMastered(q.questionId)}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                      q.mastered
                        ? "bg-correct/15 text-correct border border-correct/30"
                        : "bg-bg-tertiary text-text-muted hover:bg-bg-hover border border-border"
                    }`}
                    title={q.mastered ? "取消已掌握" : "标记为已掌握"}
                  >
                    <Star className={`w-4 h-4 ${q.mastered ? "fill-current" : ""}`} />
                  </button>
                  <button
                    onClick={() => toggleExpanded(q.questionId)}
                    className="w-8 h-8 rounded-lg bg-bg-tertiary text-text-muted hover:bg-bg-hover border border-border flex items-center justify-center transition-all"
                    title={isExpanded ? "收起详情" : "展开详情"}
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div className="px-5 pb-5 space-y-3 animate-fade-in">
                  <div className="space-y-1.5">
                    {q.options.map((opt, idx) => {
                      const isCorrect = idx === q.correctIndex;
                      const isWrongSelected = idx === q.selectedIndex && !isCorrect;
                      return (
                        <div
                          key={idx}
                          className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg ${
                            isCorrect
                              ? "bg-correct/10 text-correct"
                              : isWrongSelected
                                ? "bg-wrong/10 text-wrong"
                                : "text-text-muted"
                          }`}
                        >
                          <span className="w-5 text-center font-medium">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="flex-1">{opt}</span>
                          {isCorrect && <CheckCircle2 className="w-3.5 h-3.5" />}
                          {isWrongSelected && <XCircle className="w-3.5 h-3.5" />}
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-bg-tertiary rounded-lg p-3 text-sm text-text-secondary">
                    {q.explanationZh}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
