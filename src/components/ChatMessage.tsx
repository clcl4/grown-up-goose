"use client";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

export default function ChatMessage({
  message,
  isLoading,
}: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"} mb-6 animate-fade-in-up`}
    >
      {/* Avatar */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm ${
          isUser
            ? "bg-[#0077FF]/20 text-[#0077FF]"
            : "bg-gradient-to-br from-[#0077FF] to-[#4DA3FF] text-white"
        }`}
      >
        {isUser ? "我" : "🐧"}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[75%] text-sm leading-relaxed ${
          isUser ? "chat-bubble-user" : "chat-bubble-ai"
        } ${isLoading ? "animate-pulse" : ""}`}
      >
        {isLoading ? (
          <div className="flex items-center gap-1 py-1">
            <span className="inline-block h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="inline-block h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="inline-block h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        ) : (
          <div className="whitespace-pre-wrap break-words">{message.content}</div>
        )}
      </div>
    </div>
  );
}
