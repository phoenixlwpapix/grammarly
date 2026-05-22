import { useState } from "react";
import {
  BookOpen, RotateCcw, Sun, Moon, FileBarChart, BookX, Home, Dices
} from "lucide-react";
import { ConfirmModal } from "./ConfirmModal";
import { ActiveView, PracticeMode } from "../types";

interface SidebarProps {
  answeredIds: Set<string>;
  totalQuestions: number;
  onRestart: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  allComplete: boolean;
  onShowReport: () => void;
  wrongCount: number;
  activeView: ActiveView;
  onShowHome: () => void;
  onShowWrongBook: () => void;
  onMixedRandom: () => void;
  practiceMode?: PracticeMode;
}

export function Sidebar({
  answeredIds,
  totalQuestions,
  onRestart,
  theme,
  onToggleTheme,
  allComplete,
  onShowReport,
  wrongCount,
  activeView,
  onShowHome,
  onShowWrongBook,
  onMixedRandom,
  practiceMode,
}: SidebarProps) {
  const [showRestartModal, setShowRestartModal] = useState(false);
  const hasProgress = answeredIds.size > 0;

  return (
    <aside className="w-72 bg-bg-secondary border-r border-border flex flex-col">
      <div className="p-5 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-text-primary">KET 语法练习</h1>
              <p className="text-xs text-text-muted">Grammar Practice Quiz</p>
            </div>
          </div>
          <button
            onClick={onToggleTheme}
            className="w-9 h-9 rounded-lg bg-bg-tertiary hover:bg-bg-hover flex items-center justify-center transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-text-secondary" />
            ) : (
              <Moon className="w-4 h-4 text-text-secondary" />
            )}
          </button>
        </div>
      </div>

      <div className="px-3 pt-3">
        <div className="bg-bg-tertiary rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-text-muted mb-1">总进度</p>
            <p className="text-2xl font-bold text-accent-light">
              {answeredIds.size}
              <span className="text-text-muted text-sm font-normal"> / {totalQuestions}</span>
            </p>
          </div>
          {hasProgress && (
            <button
              onClick={() => setShowRestartModal(true)}
              className="w-9 h-9 rounded-lg bg-wrong/10 hover:bg-wrong/20 border border-wrong/30 flex items-center justify-center transition-colors"
              aria-label="重新开始"
            >
              <RotateCcw className="w-4 h-4 text-wrong" />
            </button>
          )}
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-2 mt-4">
        <button
          onClick={onShowHome}
          className={`w-full py-3 px-4 rounded-xl font-medium flex items-center gap-3 transition-colors ${
            activeView === "home" || activeView === "quiz"
              ? "bg-accent/15 border border-accent/30 text-accent-light"
              : "bg-bg-tertiary hover:bg-bg-hover text-text-secondary border border-transparent"
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="flex-1 text-left">首页</span>
        </button>

        <button
          onClick={onShowWrongBook}
          className={`w-full py-3 px-4 rounded-xl font-medium flex items-center gap-3 transition-colors ${
            activeView === "wrongBook"
              ? "bg-wrong/15 border border-wrong/30 text-wrong"
              : "bg-bg-tertiary hover:bg-bg-hover text-text-secondary border border-transparent"
          }`}
        >
          <BookX className="w-5 h-5" />
          <span className="flex-1 text-left">错题本</span>
          {wrongCount > 0 && (
            <span className="bg-wrong text-white text-xs px-2 py-0.5 rounded-full min-w-[24px] text-center">
              {wrongCount}
            </span>
          )}
        </button>

        <button
          onClick={onMixedRandom}
          className={`w-full py-3 px-4 rounded-xl font-medium flex items-center gap-3 transition-colors ${
            practiceMode === "mixedRandom" && activeView === "quiz"
              ? "bg-accent/15 border border-accent/30 text-accent-light"
              : "bg-bg-tertiary hover:bg-bg-hover text-text-secondary border border-transparent"
          }`}
        >
          <Dices className="w-5 h-5" />
          <span className="flex-1 text-left">随机练习</span>
        </button>

        {allComplete && (
          <button
            onClick={onShowReport}
            className="w-full py-3 px-4 bg-accent hover:bg-accent-hover text-white rounded-xl font-medium flex items-center gap-3 transition-colors animate-fade-in mt-2"
          >
            <FileBarChart className="w-5 h-5" />
            <span className="flex-1 text-left">学习报告</span>
          </button>
        )}
      </nav>

      <ConfirmModal
        open={showRestartModal}
        title="重新开始"
        description="确定要清除所有进度重新开始吗？此操作无法撤销。"
        confirmText="确认重置"
        cancelText="取消"
        variant="danger"
        onConfirm={() => {
          setShowRestartModal(false);
          onRestart();
        }}
        onCancel={() => setShowRestartModal(false)}
      />
    </aside>
  );
}
