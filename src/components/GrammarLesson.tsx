import { BookOpen, CheckCircle2, XCircle, AlertTriangle, ArrowRight } from "lucide-react";
import type { GrammarLesson as GrammarLessonType } from "../types";

interface GrammarLessonProps {
  lesson: GrammarLessonType;
  categoryNameZh: string;
  categoryName: string;
  onStartPractice: () => void;
}

export function GrammarLesson({
  lesson,
  categoryNameZh,
  categoryName,
  onStartPractice,
}: GrammarLessonProps) {
  return (
    <div className="flex-1 flex flex-col p-8 overflow-y-auto">
      <div className="max-w-2xl mx-auto w-full space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-border/20">
          <h3 className="text-base font-semibold text-text-primary flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-accent animate-float" />
            核心语法点拨
          </h3>
          <button
            onClick={onStartPractice}
            className="px-4 py-1.5 bg-gradient-to-r from-accent to-accent-light hover:from-accent-hover hover:to-accent text-white rounded-lg font-medium flex items-center gap-1.5 transition-all text-xs shadow-md shadow-accent/15"
          >
            开始练习
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Rules */}
        {lesson.rules.map((rule, i) => (
          <div
            key={i}
            className="relative bg-surface rounded-2xl p-6 border border-border border-l-3 border-l-accent animate-fade-in"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            {/* Step number badge */}
            <div className="absolute -top-3 -left-3 w-7 h-7 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center shadow-lg shadow-accent/30 ring-2 ring-surface">
              {i + 1}
            </div>

            <h3 className="text-lg font-semibold text-accent-light mb-2">
              {rule.title}
            </h3>
            <p className="text-text-secondary text-sm mb-4 leading-relaxed">
              {rule.description}
            </p>
            <div className="space-y-3">
              {rule.examples.map((ex, j) => (
                <div key={j} className="space-y-2">
                  <div className="flex items-start gap-2 text-sm bg-correct/8 rounded-lg px-3 py-2 border border-correct/10">
                    <CheckCircle2 className="w-4 h-4 text-correct shrink-0 mt-0.5" />
                    <span className="text-text-primary">{ex.correct}</span>
                  </div>
                  {ex.incorrect && (
                    <div className="flex items-start gap-2 text-sm bg-wrong/8 rounded-lg px-3 py-2 border border-wrong/10">
                      <XCircle className="w-4 h-4 text-wrong shrink-0 mt-0.5" />
                      <span className="text-text-muted line-through">{ex.incorrect}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Common mistakes */}
        <div className="bg-surface rounded-2xl p-6 border border-wrong/20 animate-fade-in">
          <h3 className="text-lg font-semibold text-wrong flex items-center gap-2 mb-5">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
            常见易错点
          </h3>
          <div className="relative pl-5">
            {/* Timeline line */}
            <div className="absolute left-2 top-2 bottom-2 w-px bg-wrong/20" />

            <div className="space-y-4">
              {lesson.commonMistakes.map((m, i) => (
                <div key={i} className="relative bg-wrong/5 rounded-xl p-4 space-y-2">
                  {/* Timeline dot with number */}
                  <div className="absolute -left-5 top-4 w-5 h-5 rounded-full bg-wrong/80 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-surface">
                    {i + 1}
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <XCircle className="w-4 h-4 text-wrong shrink-0 mt-0.5" />
                    <span className="text-wrong line-through">{m.mistake}</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-correct shrink-0 mt-0.5" />
                    <span className="text-correct">{m.correction}</span>
                  </div>
                  <p className="text-xs text-text-muted pl-6">{m.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Start practice CTA */}
        <div className="text-center pb-4">
          <button
            onClick={onStartPractice}
            className="px-8 py-3 bg-gradient-to-r from-accent to-accent-light hover:from-accent-hover hover:to-accent text-white rounded-xl font-medium inline-flex items-center gap-2 transition-all shadow-lg shadow-accent/25 animate-pulse-glow"
          >
            学完了，开始练习
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
