import { useMemo } from "react";
import { BookOpen, List, Shuffle, Timer, Target } from "lucide-react";
import type { PracticeMode } from "../types";

interface PracticeModeTabsProps {
  mode: PracticeMode;
  onChangeMode: (mode: PracticeMode) => void;
  hasWeakCategories: boolean;
}

const modes: { id: PracticeMode; label: string; icon: typeof List; description: string }[] = [
  { id: "learn", label: "学习", icon: BookOpen, description: "语法讲解" },
  { id: "sequential", label: "顺序", icon: List, description: "逐题练习" },
  { id: "random", label: "随机", icon: Shuffle, description: "打乱题序" },
  { id: "timed", label: "限时", icon: Timer, description: "倒计时挑战" },
  { id: "weakness", label: "弱项", icon: Target, description: "薄弱点强化" },
];

export function PracticeModeTabs({
  mode,
  onChangeMode,
  hasWeakCategories,
}: PracticeModeTabsProps) {
  const activeIndex = useMemo(
    () => modes.findIndex((m) => m.id === mode),
    [mode],
  );

  return (
    <div className="relative inline-flex items-center gap-0.5 bg-bg-tertiary rounded-lg p-1 border border-border/40 w-fit">
      {/* Sliding pill indicator */}
      <div
        className="absolute top-1 bottom-1 rounded-md transition-transform duration-300 ease-out"
        style={{
          width: `calc((100% - 8px) / ${modes.length})`,
          background: "linear-gradient(135deg, var(--color-accent), var(--color-accent-light))",
          boxShadow: "0 2px 6px var(--color-accent-glow)",
          transform: `translateX(calc(${activeIndex} * 100% + ${activeIndex} * 2px))`,
          left: "4px",
        }}
      />

      {modes.map((m) => {
        const Icon = m.icon;
        const isActive = mode === m.id;
        const isDisabled = m.id === "weakness" && !hasWeakCategories;

        return (
          <button
            key={m.id}
            onClick={() => !isDisabled && onChangeMode(m.id)}
            disabled={isDisabled}
            title={isDisabled ? "还没有弱项分类" : m.description}
            className={`relative z-10 flex items-center justify-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
              isActive
                ? "text-white"
                : isDisabled
                  ? "text-text-muted/30 cursor-not-allowed"
                  : "text-text-muted hover:text-text-primary hover:bg-bg-hover/40"
            }`}
          >
            <Icon
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isActive ? "scale-105" : ""
              }`}
            />
            <span>{m.label}</span>
          </button>
        );
      })}
    </div>
  );
}

