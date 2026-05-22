import { Category, QuestionAnswer } from "../types";
import {
  Clock, Wand2, Sparkles, MapPin, FileText, User,
  Link, HelpCircle, Undo2, GitBranch, Infinity, Boxes,
  Scale, Workflow, BookOpen, CheckCircle2, Brain, Compass,
  Trophy, BarChart3, Target
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Clock, Wand2, Sparkles, MapPin, FileText, User,
  Link, HelpCircle, Undo2, GitBranch, Infinity, Boxes,
  Scale, Workflow, Brain, Compass,
};

interface HomeProps {
  categories: Category[];
  answeredIds: Set<string>;
  categoryAnswers: Record<string, QuestionAnswer[]>;
  onSelectCategory: (id: string) => void;
}

function MiniRing({ progress, size = 40 }: { progress: number; size?: number }) {
  const r = (size - 6) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (progress / 100) * circumference;
  const isComplete = progress === 100;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          className="stroke-bg-tertiary"
          strokeWidth="3"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          className={isComplete ? "stroke-emerald-500" : "stroke-accent"}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[9px] font-bold text-text-secondary">
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  );
}

export function Home({ categories, answeredIds, categoryAnswers, onSelectCategory }: HomeProps) {
  // Stats calculations
  const totalCategories = categories.length;
  const completedCategories = categories.filter(
    (c) => c.questions.length > 0 && c.questions.every((q) => answeredIds.has(q.id))
  ).length;
  const allAnswers = Object.values(categoryAnswers).flat();
  const overallAccuracy =
    allAnswers.length > 0
      ? Math.round((allAnswers.filter((a) => a.isCorrect).length / allAnswers.length) * 100)
      : 0;

  return (
    <div className="flex-1 flex flex-col items-center overflow-y-auto bg-bg-primary relative">
      {/* Top gradient overlay for depth */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />

      <div className="max-w-6xl w-full relative z-10 px-6 py-8">
        {/* Hero */}
        <div className="mb-6 text-center animate-fade-in">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 flex items-center justify-center gap-2.5">
            <BookOpen className="w-6.5 h-6.5 text-accent animate-float" />
            <span className="text-gradient">KET 语法练习平台</span>
          </h1>
          <p className="text-sm text-text-secondary max-w-xl mx-auto">
            选择下方测试板块开始练习。共有 {categories.length} 个语法核心考点，全面覆盖 KET 考试要求。
          </p>
        </div>

        {/* Stats summary row - Compact Inline Pills */}
        <div className="flex items-center justify-center gap-3 flex-wrap mb-8 animate-fade-in text-xs">
          <div className="glass rounded-lg px-3 py-1.5 flex items-center gap-2 border border-border/30">
            <Boxes className="w-3.5 h-3.5 text-accent" />
            <span className="text-text-muted">考点:</span>
            <strong className="text-text-primary font-bold">{totalCategories}</strong>
          </div>
          <div className="glass rounded-lg px-3 py-1.5 flex items-center gap-2 border border-border/30">
            <Trophy className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-text-muted">已完成:</span>
            <strong className="text-text-primary font-bold">{completedCategories}</strong>
          </div>
          <div className="glass rounded-lg px-3 py-1.5 flex items-center gap-2 border border-border/30">
            <Target className="w-3.5 h-3.5 text-accent-light" />
            <span className="text-text-muted">正确率:</span>
            <strong className="text-text-primary font-bold">{overallAccuracy}%</strong>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
          {categories.map((category, index) => {
            const IconComponent = iconMap[category.icon] || Clock;
            const answeredCount = category.questions.filter(q => answeredIds.has(q.id)).length;
            const totalCount = category.questions.length;
            const progress = totalCount > 0 ? (answeredCount / totalCount) * 100 : 0;
            const isCompleted = answeredCount === totalCount;

            // Calculate accuracy for this category
            const answers = categoryAnswers[category.id] || [];
            const correctCount = answers.filter(a => a.isCorrect).length;
            const accuracy = answers.length > 0 ? Math.round((correctCount / answers.length) * 100) : 0;

            return (
              <button
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                className="group relative flex flex-col text-left animate-scale-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Gradient border glow wrapper */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/0 via-accent/0 to-accent-light/0 group-hover:from-accent/30 group-hover:via-accent/10 group-hover:to-accent-light/30 transition-all duration-500 opacity-0 group-hover:opacity-100" />

                <div className="relative flex flex-col flex-1 bg-bg-secondary border border-border rounded-2xl p-6 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1 transition-all duration-300">
                  {isCompleted && (
                    <div className="absolute top-4 right-4 text-emerald-400">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  )}

                  <div className="w-12 h-12 rounded-xl bg-bg-tertiary group-hover:bg-gradient-to-br group-hover:from-accent/20 group-hover:to-accent-light/10 flex items-center justify-center transition-all duration-300 mb-5">
                    <IconComponent className="w-6 h-6 text-text-secondary group-hover:text-accent-light transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold text-text-primary mb-1 group-hover:text-accent-light transition-colors line-clamp-1">
                    {category.nameZh}
                  </h3>
                  <p className="text-sm text-text-muted mb-6 line-clamp-1">
                    {category.name}
                  </p>

                  {/* Bottom stats: ring + info */}
                  <div className="mt-auto pt-4 border-t border-border flex items-center gap-3">
                    <MiniRing progress={progress} />
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-medium text-text-secondary">
                        {answeredCount}/{totalCount} 题
                      </span>
                      {answers.length > 0 && (
                        <span className="text-[11px] text-text-muted">
                          正确率 {accuracy}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
