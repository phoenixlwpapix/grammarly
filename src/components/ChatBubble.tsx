import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { ChatMessage, Question } from "../types";
import { sendMessage, isAIConfigured } from "../services/gemini";
import { MessageCircle, X, Send, Bot, User, Trash2 } from "lucide-react";

interface ChatBubbleProps {
  currentQuestion: Question | null;
  questionNumber: number;
  totalQuestions: number;
}

export function ChatBubble({ currentQuestion, questionNumber, totalQuestions }: ChatBubbleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const aiConfigured = isAIConfigured();

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content: "你好！我是你的KET英语语法导师。关于当前题目或任何语法问题，都可以问我！",
          timestamp: Date.now(),
        },
      ]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendText = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text.trim(),
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await sendMessage(
        messages,
        currentQuestion,
        questionNumber,
        totalQuestions,
        userMessage.content
      );

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "抱歉，出错了，请重试。",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => handleSendText(input);

  const quickActions = [
    { label: "解释这道题", text: "请解释一下这道题的考点和正确答案" },
    { label: "为什么选这个", text: "请解释为什么正确答案是对的，其他选项为什么不对" },
    { label: "相关语法", text: "请讲解一下这道题涉及的语法知识点" },
    { label: "举个例子", text: "请用简单的例句帮我理解这道题的语法规则" },
  ];

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "你好！我是你的KET英语语法导师。关于当前题目或任何语法问题，都可以问我！",
        timestamp: Date.now(),
      },
    ]);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-accent hover:bg-accent-hover text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 animate-pulse-glow z-40"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-4 pointer-events-none">
          <div className="bg-bg-secondary border border-border rounded-2xl shadow-2xl w-full max-w-md h-[500px] flex flex-col pointer-events-auto animate-slide-up">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">AI Grammar Tutor</h3>
                  <p className="text-xs text-text-muted">Powered by Gemini</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleClearChat}
                  className="p-2 hover:bg-bg-hover rounded-lg transition-colors"
                  title="Clear chat"
                >
                  <Trash2 className="w-4 h-4 text-text-muted" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-bg-hover rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-text-muted" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl ${
                      message.role === "user"
                        ? "bg-accent text-white rounded-br-md"
                        : "bg-chat-ai text-text-primary rounded-bl-md"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {message.role === "assistant" && (
                        <Bot className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      )}
                      {message.role === "user" && (
                        <User className="w-4 h-4 text-white mt-0.5 shrink-0" />
                      )}
                      {message.role === "assistant" ? (
                        <div className="text-sm prose prose-invert prose-sm max-w-none">
                          <ReactMarkdown
                            components={{
                              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                              ul: ({ children }) => <ul className="list-disc pl-4 mb-2">{children}</ul>,
                              ol: ({ children }) => <ol className="list-decimal pl-4 mb-2">{children}</ol>,
                              li: ({ children }) => <li className="mb-1">{children}</li>,
                              strong: ({ children }) => <strong className="text-accent-light font-semibold">{children}</strong>,
                              em: ({ children }) => <em className="text-text-secondary">{children}</em>,
                              code: ({ children }) => <code className="bg-bg-tertiary px-1.5 py-0.5 rounded text-accent-light text-xs">{children}</code>,
                              pre: ({ children }) => <pre className="bg-bg-tertiary p-2 rounded-lg mb-2 overflow-x-auto">{children}</pre>,
                              blockquote: ({ children }) => <blockquote className="border-l-2 border-accent/50 pl-3 italic text-text-secondary mb-2">{children}</blockquote>,
                            }}
                          >
                            {message.content}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-chat-ai p-3 rounded-2xl rounded-bl-md">
                    <div className="flex items-center gap-2">
                      <Bot className="w-4 h-4 text-accent" />
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-accent rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                        <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-border">
              {!aiConfigured ? (
                <div className="p-4">
                  <div className="bg-wrong-bg/20 border border-wrong-border rounded-xl p-3">
                    <p className="text-sm text-wrong">
                      ⚠️ AI未配置。请在 .env.local 中添加 VITE_GEMINI_API_KEY
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {currentQuestion && !isLoading && (
                    <div className="px-4 pt-3 flex flex-wrap gap-1.5">
                      {quickActions.map((action) => (
                        <button
                          key={action.label}
                          onClick={() => handleSendText(action.text)}
                          className="px-3 py-1.5 text-xs bg-bg-tertiary hover:bg-accent/15 hover:text-accent-light text-text-secondary border border-border hover:border-accent/30 rounded-full transition-colors"
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-2 p-4">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyPress}
                      placeholder="问关于语法的问题..."
                      disabled={isLoading}
                      className="flex-1 bg-bg-tertiary border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent disabled:opacity-50"
                    />
                    <button
                      onClick={handleSend}
                      disabled={!input.trim() || isLoading}
                      className="w-11 h-11 bg-accent hover:bg-accent-hover disabled:bg-bg-tertiary disabled:text-text-muted text-white rounded-xl flex items-center justify-center transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
