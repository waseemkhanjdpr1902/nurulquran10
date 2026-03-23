"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Bot, User, Loader2, X, MessageSquare } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "What is the meaning of Surah Al-Fatiha?",
  "Tell me about the story of Prophet Yusuf",
  "What does the Quran say about patience?",
  "Explain the concept of Tawakkul in Islam",
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "As-salamu alaykum! 🌙 I'm your NurulQuran AI guide. Ask me anything about the Quran — verses, tafsir, Islamic history, Arabic meanings, or how to apply Quranic wisdom in your life.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || loading) return;

    setInput("");
    setError("");
    setLoading(true);

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: messageText },
    ];
    setMessages(newMessages);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: messageText,
          history: messages.slice(-10), // send last 10 messages for context
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      setMessages([
        ...newMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
      setMessages(newMessages); // Keep user message but remove loading
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <section id="ai-assistant" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-gold/70 text-sm uppercase tracking-widest font-semibold mb-3">
            <div className="w-8 h-px bg-gold/40" />
            Powered by Claude AI
            <div className="w-8 h-px bg-gold/40" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-parchment mb-4">
            Your Quranic AI Guide
          </h2>
          <p className="text-parchment/55 text-lg max-w-xl mx-auto">
            Ask questions about any verse, surah, Islamic concept, or seek guidance
            from the Quran's timeless wisdom.
          </p>
        </div>

        {/* Chat Container */}
        <div className="glass-card rounded-3xl overflow-hidden">
          {/* Chat Header */}
          <div className="px-6 py-4 border-b border-gold/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lapis-500/80 to-lapis-700 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-semibold text-parchment text-sm">NurulQuran AI</div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" />
                <span className="text-parchment/50 text-xs">Online · Powered by Claude</span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto px-4 py-6 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-lapis-500/80 to-lapis-700 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot size={14} className="text-white" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "chat-bubble-user text-parchment/90 rounded-tr-sm"
                      : "chat-bubble-ai text-parchment/85 rounded-tl-sm"
                  }`}
                >
                  {msg.content.split("\n").map((line, j) => (
                    <span key={j}>
                      {line}
                      {j < msg.content.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </div>

                {msg.role === "user" && (
                  <div className="w-8 h-8 rounded-xl bg-gold/20 border border-gold/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <User size={14} className="text-gold" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-lapis-500/80 to-lapis-700 flex items-center justify-center flex-shrink-0">
                  <Bot size={14} className="text-white" />
                </div>
                <div className="chat-bubble-ai rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex gap-1.5 items-center">
                    <div className="w-2 h-2 rounded-full bg-lapis-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 rounded-full bg-lapis-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 rounded-full bg-lapis-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                <X size={14} />
                {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length <= 1 && (
            <div className="px-4 pb-4">
              <p className="text-parchment/40 text-xs mb-2 px-1">Suggested questions:</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-xs px-3 py-1.5 rounded-full glass-card text-parchment/60 hover:text-gold hover:border-gold/30 transition-all"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="px-4 pb-4 border-t border-gold/10 pt-4">
            <div className="flex gap-3 items-end">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about any verse, surah, or Islamic topic..."
                rows={1}
                className="input-field flex-1 rounded-2xl px-4 py-3 text-sm resize-none min-h-[44px] max-h-32"
                style={{ height: "auto" }}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className={`p-3 rounded-xl transition-all duration-200 flex-shrink-0 ${
                  input.trim() && !loading
                    ? "btn-gold shadow-gold"
                    : "bg-white/5 text-parchment/30 cursor-not-allowed"
                }`}
              >
                {loading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </div>
            <p className="text-parchment/30 text-xs text-center mt-2">
              AI responses are for educational purposes. Consult qualified scholars for religious rulings.
            </p>
          </div>
        </div>

        {/* Features row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {[
            { icon: "📖", title: "Tafsir Insights", desc: "Deep verse explanations from classical scholars" },
            { icon: "🌍", title: "50+ Languages", desc: "Translations and explanations in your language" },
            { icon: "🔍", title: "Topic Search", desc: "Find verses related to any life situation" },
          ].map((f) => (
            <div key={f.title} className="glass-card rounded-2xl p-5 text-center">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-parchment/90 text-sm mb-1">{f.title}</div>
              <div className="text-parchment/50 text-xs leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
