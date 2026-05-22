export interface Question {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    explanationZh: string;
}

export interface QuestionAnswer {
    questionId: string;
    selectedIndex: number | null;
    isCorrect: boolean;
}

export interface Category {
    id: string;
    name: string;
    nameZh: string;
    icon: string;
    questions: Question[];
}

export interface QuizState {
    currentCategoryId: string;
    currentQuestionIndex: number;
    selectedOptionIndex: number | null;
    isAnswered: boolean;
    correctCount: number;
    answeredIds: Set<string>;
}

export interface ChatMessage {
    id: string;
    role: "user" | "assistant" | "system";
    content: string;
    timestamp: number;
}

export type PracticeMode = "learn" | "sequential" | "random" | "timed" | "weakness" | "wrongRetry" | "mixedRandom";

export type ActiveView = "home" | "quiz" | "wrongBook";

export interface GrammarRule {
    title: string;
    description: string;
    examples: { correct: string; incorrect?: string }[];
}

export interface GrammarLesson {
    categoryId: string;
    rules: GrammarRule[];
    commonMistakes: { mistake: string; correction: string; tip: string }[];
}

export interface WrongQuestion {
    question: Question;
    categoryId: string;
    categoryNameZh: string;
    selectedIndex: number;
    mastered: boolean;
}
