import { useState, useEffect, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import { X, RefreshCw, FileBarChart, Trophy, Target, AlertTriangle, TrendingUp } from "lucide-react";
import { categories } from "../data/questions";
import type { QuestionAnswer } from "../types";
import { generateLearningReport, isAIConfigured, type CategoryScore } from "../services/gemini";

interface LearningReportProps {
  categoryAnswers: Record<string, QuestionAnswer[]>;
  onClose: () => void;
}

export function LearningReport({ categoryAnswers, onClose }: LearningReportProps) {
  const [report, setReport] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const categoryScores: CategoryScore[] = categories.map(cat => {
    const answers = categoryAnswers[cat.id] || [];
    const correct = answers.filter(a => a.isCorrect).length;
    const total = cat.questions.length;
    const wrongQuestions = answers
      .filter(a => !a.isCorrect)
      .map(a => {
        const q = cat.questions.find(q => q.id === a.questionId)!;
        return {
          question: q.question,
          correctAnswer: q.options[q.correctIndex],
          userAnswer: a.selectedIndex !== null ? q.options[a.selectedIndex] : "未作答",
        };
      });

    return {
      name: cat.name,
      nameZh: cat.nameZh,
      correct,
      total,
      percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
      wrongQuestions,
    };
  });

  const totalCorrect = categoryScores.reduce((a, c) => a + c.correct, 0);
  const totalQuestions = categoryScores.reduce((a, c) => a + c.total, 0);
  const overallPercentage = Math.round((totalCorrect / totalQuestions) * 100);

  const weakCategories = categoryScores.filter(c => c.percentage < 75);
  const strongCategories = categoryScores.filter(c => c.percentage >= 75);

  const fetchReport = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const result = await generateLearningReport(categoryScores);
      setReport(result);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAIConfigured()) {
      fetchReport();
    } else {
      setReport("⚠️ AI 未配置，无法生成详细分析。请在 .env.local 中添加 VITE_GEMINI_API_KEY。");
      setLoading(false);
    }
  }, [fetchReport]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-3xl max-h-[90vh] bg-bg-secondary rounded-2xl border border-border shadow-2xl flex flex-col overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <FileBarChart className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-text-primary">学习报告</h2>
              <p className="text-xs text-text-muted">AI 智能分析</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-bg-tertiary hover:bg-bg-hover flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-text-secondary" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Stats overview */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-surface rounded-xl p-4 border border-border text-center">
              <Trophy className="w-5 h-5 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold text-text-primary">{overallPercentage}%</p>
              <p className="text-xs text-text-muted">总正确率</p>
            </div>
            <div className="bg-surface rounded-xl p-4 border border-border text-center">
              <Target className="w-5 h-5 text-correct mx-auto mb-2" />
              <p className="text-2xl font-bold text-correct">{totalCorrect}</p>
              <p className="text-xs text-text-muted">答对题数</p>
            </div>
            <div className="bg-surface rounded-xl p-4 border border-border text-center">
              <TrendingUp className="w-5 h-5 text-accent-light mx-auto mb-2" />
              <p className="text-2xl font-bold text-accent-light">{strongCategories.length}</p>
              <p className="text-xs text-text-muted">强项分类</p>
            </div>
            <div className="bg-surface rounded-xl p-4 border border-border text-center">
              <AlertTriangle className="w-5 h-5 text-wrong mx-auto mb-2" />
              <p className="text-2xl font-bold text-wrong">{weakCategories.length}</p>
              <p className="text-xs text-text-muted">需加强</p>
            </div>
          </div>

          {/* Category breakdown bars */}
          <div className="bg-surface rounded-xl p-4 border border-border">
            <p className="text-sm font-medium text-text-primary mb-3">各分类正确率</p>
            <div className="space-y-2.5">
              {categoryScores.map(cat => (
                <div key={cat.name} className="flex items-center gap-3">
                  <span className="text-xs text-text-secondary w-28 shrink-0 truncate">{cat.nameZh}</span>
                  <div className="flex-1 h-2 bg-bg-tertiary rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        cat.percentage >= 75 ? "bg-correct" : cat.percentage >= 50 ? "bg-accent" : "bg-wrong"
                      }`}
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                  <span className={`text-xs font-medium w-10 text-right ${
                    cat.percentage >= 75 ? "text-correct" : cat.percentage >= 50 ? "text-accent-light" : "text-wrong"
                  }`}>
                    {cat.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Report */}
          <div className="bg-surface rounded-xl p-5 border border-border">
            <p className="text-sm font-medium text-text-primary mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              AI 智能分析
            </p>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3">
                <RefreshCw className="w-6 h-6 text-accent animate-spin" />
                <p className="text-sm text-text-muted">正在分析你的学习数据...</p>
              </div>
            ) : error ? (
              <div className="text-center py-8">
                <p className="text-sm text-wrong mb-3">生成报告失败</p>
                <button
                  onClick={fetchReport}
                  className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg text-sm transition-colors"
                >
                  重试
                </button>
              </div>
            ) : (
              <div className="prose prose-sm max-w-none text-text-secondary
                [&_h1]:text-text-primary [&_h1]:text-lg [&_h1]:font-bold [&_h1]:mt-4 [&_h1]:mb-2
                [&_h2]:text-text-primary [&_h2]:text-base [&_h2]:font-semibold [&_h2]:mt-4 [&_h2]:mb-2
                [&_h3]:text-text-primary [&_h3]:text-sm [&_h3]:font-semibold [&_h3]:mt-3 [&_h3]:mb-1
                [&_strong]:text-text-primary
                [&_ul]:space-y-1 [&_ol]:space-y-1
                [&_li]:text-sm
                [&_p]:text-sm [&_p]:leading-relaxed
                [&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-3 [&_blockquote]:text-text-muted
                [&_code]:bg-bg-tertiary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-accent-light [&_code]:text-xs
              ">
                <ReactMarkdown>{report}</ReactMarkdown>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
