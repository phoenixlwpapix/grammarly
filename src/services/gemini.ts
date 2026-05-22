import { GoogleGenAI } from "@google/genai";
import { ChatMessage, Question } from "../types";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const ai = API_KEY && API_KEY !== "YOUR_API_KEY_HERE" 
  ? new GoogleGenAI({ apiKey: API_KEY })
  : null;

const KET_SYSTEM_PROMPT = `你是一位友好的英语语法导师，帮助学生准备KET（Key English Test）考试。
请遵循以下原则：
- 用清晰简洁的中文解释语法规则
- 给出KET水平的例句
- 保持耐心和鼓励的态度
- 回答要简洁易懂
- 如果不知道答案，坦诚承认并帮助学生找到答案
- 可以使用markdown格式来增强可读性（如加粗、列表等）`;

export const generateContextPrompt = (
  question: Question,
  questionNumber: number,
  totalQuestions: number,
  userQuestion: string
): string => {
  return `
当前题目 (${questionNumber}/${totalQuestions}):
"${question.question}"
选项: ${question.options.map((opt, i) => `${i + 1}. ${opt}`).join(', ')}

学生的问题: ${userQuestion}

请用中文提供一个有帮助的、简洁的回答。`;
};

export const sendMessage = async (
  messages: ChatMessage[],
  currentQuestion: Question | null,
  questionNumber: number,
  totalQuestions: number,
  userMessage: string
): Promise<string> => {
  if (!ai) {
    return "⚠️ AI Chat is not available. Please add your Gemini API key to .env.local as VITE_GEMINI_API_KEY";
  }

  const history = messages
    .filter(m => m.role === "user" || m.role === "assistant")
    .map(m => ({
      role: m.role === "user" ? "user" as const : "model" as const,
      parts: [{ text: m.content }],
    }));

  const contents = currentQuestion 
    ? [
        { role: "user" as const, parts: [{ text: KET_SYSTEM_PROMPT }] },
        ...history,
        { 
          role: "user" as const, 
          parts: [{ text: generateContextPrompt(currentQuestion, questionNumber, totalQuestions, userMessage) }] 
        }
      ]
    : [
        { role: "user" as const, parts: [{ text: KET_SYSTEM_PROMPT }] },
        ...history,
        { role: "user" as const, parts: [{ text: userMessage }] }
      ];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents,
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    });

    return response.text || "抱歉，我无法生成回答，请重试。";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "抱歉，遇到错误。请检查API密钥后重试。";
  }
};

export const isAIConfigured = (): boolean => {
  return !!ai;
};

export interface CategoryScore {
  name: string;
  nameZh: string;
  correct: number;
  total: number;
  percentage: number;
  wrongQuestions: { question: string; correctAnswer: string; userAnswer: string }[];
}

export const generateLearningReport = async (
  categoryScores: CategoryScore[]
): Promise<string> => {
  if (!ai) {
    return "⚠️ AI 未配置，无法生成学习报告。请在 .env.local 中添加 VITE_GEMINI_API_KEY。";
  }

  const totalCorrect = categoryScores.reduce((a, c) => a + c.correct, 0);
  const totalQuestions = categoryScores.reduce((a, c) => a + c.total, 0);
  const overallPercentage = Math.round((totalCorrect / totalQuestions) * 100);

  const scoreDetails = categoryScores.map(c => {
    const wrongDetail = c.wrongQuestions.length > 0
      ? `\n    错题: ${c.wrongQuestions.map(w => `"${w.question}" (选了: ${w.userAnswer}, 正确: ${w.correctAnswer})`).join('; ')}`
      : '';
    return `  - ${c.nameZh} (${c.name}): ${c.correct}/${c.total} (${c.percentage}%)${wrongDetail}`;
  }).join('\n');

  const prompt = `你是一位专业的英语学习分析师。学生刚刚完成了 KET（Key English Test）语法练习的全部题目。请根据以下数据生成一份详细的学习报告。

## 练习数据
- 总正确率: ${totalCorrect}/${totalQuestions} (${overallPercentage}%)
- 各分类详情:
${scoreDetails}

## 报告要求
请用markdown格式生成报告，包含以下部分：

1. **总体评价** — 一句话概括整体表现
2. **强项分析** — 列出正确率 ≥ 75% 的分类，简要说明掌握情况
3. **弱项分析** — 列出正确率 < 75% 的分类，分析错误模式并给出针对性建议
4. **错题精析** — 挑选 3-5 道典型错题，解释正确用法和记忆技巧
5. **学习建议** — 给出接下来的复习计划和优先级建议

语气保持鼓励和专业，用中文回答。`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        temperature: 0.7,
        maxOutputTokens: 2000,
      },
    });

    return response.text || "抱歉，无法生成学习报告，请重试。";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "抱歉，生成报告时遇到错误。请检查网络连接后重试。";
  }
};
