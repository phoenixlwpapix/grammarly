import { useMemo } from "react";
import { Question, Category, QuestionAnswer, PracticeMode } from "../types";
import { CheckCircle2, XCircle, ArrowRight, ArrowLeft, RotateCcw, Timer, Shuffle, Target, BookX, Sparkles, Trophy, Dices } from "lucide-react";

interface QuizAreaProps {
  category: Category;
  currentQuestionIndex: number;
  question: Question;
  answers: QuestionAnswer[];
  selectedOptionIndex: number | null;
  isAnswered: boolean;
  correctCount: number;
  onSelectOption: (index: number) => void;
  onNextQuestion: () => void;
  onPrevQuestion: () => void;
  onRestart: () => void;
  practiceMode?: PracticeMode;
  timerRemaining?: number;
  displayQuestions?: Question[];
}

/** Pure CSS confetti strips for the completion screen */
function Confetti() {
  const colors = ["#6c5ce7", "#a29bfe", "#00cec9", "#fd79a8", "#fdcb6e", "#e17055", "#55efc4"];
  const pieces = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 1.8}s`,
    duration: `${1.8 + Math.random() * 1.5}s`,
    size: `${5 + Math.random() * 6}px`,
    rotation: `${Math.random() * 360}deg`,
  }));
  return (
    <div className="confetti-container">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            transform: `rotate(${p.rotation})`,
          }}
        />
      ))}
    </div>
  );
}

export function QuizArea({
  category,
  currentQuestionIndex,
  question,
  answers,
  selectedOptionIndex,
  isAnswered,
  correctCount,
  onSelectOption,
  onNextQuestion,
  onPrevQuestion,
  onRestart,
  practiceMode = "sequential",
  timerRemaining,
  displayQuestions,
}: QuizAreaProps) {
  const questions = displayQuestions || category.questions;
  const totalQuestions = questions.length;
  const isCorrect = selectedOptionIndex === question?.correctIndex;
  const isComplete = currentQuestionIndex >= totalQuestions;

  // Progress percentage for the top bar
  const progressPercent = useMemo(() => {
    const answeredCount = answers.length;
    return totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;
  }, [answers.length, totalQuestions]);

  // ── Completion Screen ──
  if (isComplete) {
    const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const circumference = 2 * Math.PI * 54;
    const strokeOffset = circumference - (percentage / 100) * circumference;

    const isPerfect = percentage === 100;
    const isGreat = percentage >= 75;
    const isOk = percentage >= 50;

    const emoji = isPerfect ? "🎉" : isGreat ? "👏" : isOk ? "💪" : "📚";
    const message = isPerfect
      ? "完美通关！"
      : isGreat
        ? "表现优秀！"
        : isOk
          ? "还不错，继续加油！"
          : "多练习几次吧！";
    const ringColor = isPerfect || isGreat ? "stroke-correct" : isOk ? "stroke-accent" : "stroke-wrong";

    return (
      <div className="flex-1 flex items-center justify-start pt-12 flex-col p-8 overflow-y-auto animate-scale-in relative">
        {(isPerfect || isGreat) && <Confetti />}

        <div className="text-center max-w-md w-full relative z-10">
          {/* Category label */}
          <p className="text-sm text-text-muted mb-1">{category.name}</p>
          <h2 className="text-lg font-semibold text-text-secondary mb-8">{category.nameZh}</h2>

          {/* Score ring */}
          <div className="relative w-40 h-40 mx-auto mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60" cy="60" r="54"
                fill="none"
                className="stroke-bg-tertiary"
                strokeWidth="7"
              />
              <circle
                cx="60" cy="60" r="54"
                fill="none"
                className={ringColor}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-gradient">{percentage}%</span>
              <span className="text-xs text-text-muted mt-0.5">正确率</span>
            </div>
          </div>

          {/* Emoji & message */}
          <div className="text-5xl mb-3 animate-bounce-in">{emoji}</div>
          <h3 className="text-2xl font-bold text-text-primary mb-1">{message}</h3>
          <p className="text-text-secondary mb-8">
            你答对了 <span className="text-correct font-bold">{correctCount}</span> / <span className="font-bold">{totalQuestions}</span> 题
          </p>

          {/* Per-question result dots */}
          <div className="glass rounded-2xl p-5 mb-8">
            <p className="text-xs text-text-muted mb-3 flex items-center gap-1.5 justify-center">
              <Sparkles className="w-3.5 h-3.5" />
              答题详情
            </p>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {questions.map((q, i) => {
                const answer = answers.find(a => a.questionId === q.id);
                const dotCorrect = answer?.isCorrect;
                return (
                  <div
                    key={q.id}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                      answer
                        ? dotCorrect
                          ? "bg-correct/15 text-correct border border-correct/30"
                          : "bg-wrong/15 text-wrong border border-wrong/30"
                        : "bg-bg-tertiary text-text-muted border border-border"
                    }`}
                    style={{ animationDelay: `${i * 30}ms` }}
                  >
                    {i + 1}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action button */}
          <button
            onClick={onRestart}
            className="px-8 py-3.5 bg-gradient-to-r from-accent to-accent-light hover:from-accent-hover hover:to-accent text-white rounded-xl font-medium inline-flex items-center gap-2 transition-all shadow-lg shadow-accent/20 hover:shadow-accent/40 animate-pulse-glow"
          >
            <RotateCcw className="w-4 h-4" />
            再试一次
          </button>
        </div>
      </div>
    );
  }

  // ── Quiz Screen ──
  return (
    <div className="flex-1 flex flex-col p-8 pt-4 overflow-y-auto">
      <div className="max-w-2xl mx-auto w-full space-y-5">
        {/* Question card */}
        <div className="relative bg-surface rounded-2xl shadow-lg border border-border/50 overflow-hidden animate-fade-in" key={question?.id}>
          {/* Top progress bar embedded in card */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-bg-tertiary">
            <div
              className="h-full bg-gradient-to-r from-accent to-accent-light transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="p-6 pt-7">
            {/* Stepper dots */}
            <div className="flex items-center gap-1.5 mb-5 flex-wrap">
              {questions.map((q, i) => {
                const answer = answers.find(a => a.questionId === q.id);
                const isCurrent = i === currentQuestionIndex;
                let dotClass = "w-2.5 h-2.5 rounded-full transition-all duration-300 ";

                if (answer) {
                  dotClass += answer.isCorrect ? "bg-correct" : "bg-wrong";
                } else {
                  dotClass += "border border-text-muted/40 bg-transparent";
                }

                if (isCurrent) {
                  dotClass += " stepper-dot-active scale-125";
                }

                return <div key={q.id} className={dotClass} />;
              })}
            </div>

            {/* Question text */}
            <div className="flex items-start gap-3 mb-5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent/30 to-accent-light/10 flex items-center justify-center text-accent font-bold text-sm shrink-0 border border-accent/20">
                {currentQuestionIndex + 1}
              </div>
              <p className="text-xl text-text-primary leading-relaxed">{question.question}</p>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {question.options.map((option, index) => {
                const isSelected = selectedOptionIndex === index;
                const isCorrectOption = index === question.correctIndex;

                let buttonClass = "option-accent-bar w-full p-3.5 rounded-xl flex items-center gap-4 transition-all duration-200 border-2 ";
                let feedbackAnim = "";

                if (!isAnswered) {
                  buttonClass += "border-border hover:border-accent/40 hover:bg-surface-hover hover:scale-[1.01] text-text-primary cursor-pointer";
                } else {
                  if (isCorrectOption) {
                    buttonClass += "border-correct bg-correct-bg text-correct";
                    feedbackAnim = isSelected ? "animate-correct-pulse" : "";
                  } else if (isSelected && !isCorrectOption) {
                    buttonClass += "border-wrong bg-wrong-bg text-wrong";
                    feedbackAnim = "animate-shake animate-wrong-pulse";
                  } else {
                    buttonClass += "border-border/30 text-text-muted opacity-40";
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => !isAnswered && onSelectOption(index)}
                    disabled={isAnswered}
                    className={`${buttonClass} ${feedbackAnim}`}
                  >
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-semibold shrink-0 transition-colors ${
                      isAnswered && isCorrectOption
                        ? "bg-correct/20 text-correct"
                        : isAnswered && isSelected && !isCorrectOption
                          ? "bg-wrong/20 text-wrong"
                          : "bg-bg-tertiary text-text-secondary"
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1 text-left text-base">{option}</span>
                    {isAnswered && isCorrectOption && (
                      <CheckCircle2 className="w-5 h-5 text-correct animate-bounce-in" />
                    )}
                    {isAnswered && isSelected && !isCorrectOption && (
                      <XCircle className="w-5 h-5 text-wrong animate-bounce-in" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Explanation card */}
        {isAnswered && (
          <div className={`rounded-2xl p-6 border animate-slide-up ${
            isCorrect
              ? "bg-correct/5 border-correct/20"
              : "bg-wrong/5 border-wrong/20"
          }`}>
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                isCorrect ? "bg-correct-bg" : "bg-wrong-bg"
              }`}>
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-correct" />
                ) : (
                  <XCircle className="w-5 h-5 text-wrong" />
                )}
              </div>
              <div className="flex-1">
                <p className={`font-semibold mb-1 ${isCorrect ? "text-correct" : "text-wrong"}`}>
                  {isCorrect ? "正确！" : "错误"}
                </p>
                <p className="text-text-secondary text-sm leading-relaxed">{question.explanationZh}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pb-4">
          <button
            onClick={onPrevQuestion}
            disabled={currentQuestionIndex === 0}
            className={`px-6 py-3 rounded-xl font-medium flex items-center gap-2 transition-all ${
              currentQuestionIndex > 0
                ? "bg-bg-tertiary hover:bg-bg-hover text-text-primary border border-border hover:border-border-light"
                : "bg-bg-tertiary/50 text-text-muted/40 cursor-not-allowed border border-transparent"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            上一题
          </button>

          {isAnswered && (
            <button
              onClick={onNextQuestion}
              className="px-6 py-3 bg-gradient-to-r from-accent to-accent-light hover:from-accent-hover hover:to-accent text-white rounded-xl font-medium flex items-center gap-2 transition-all shadow-lg shadow-accent/20 hover:shadow-accent/30 animate-fade-in"
            >
              {currentQuestionIndex < totalQuestions - 1 ? "下一题" : (
                <>
                  <Trophy className="w-4 h-4" />
                  完成
                </>
              )}
              {currentQuestionIndex < totalQuestions - 1 && <ArrowRight className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
