"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { Stage } from "@/lib/stage";
import { stageConfigs } from "@/lib/stage";
import ChatMessage from "./ChatMessage";
import type { Message } from "./ChatMessage";
import ChatInput from "./ChatInput";

export type { Message };

interface ChatWindowProps {
  stage: Stage;
}

export default function ChatWindow({ stage }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  // Auto-send initial message
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const config = stageConfigs[stage];
    const initMsg: Message = {
      role: "user",
      content: config.initMessage,
    };

    setMessages([initMsg]);
    fetchAIResponse([initMsg]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const fetchAIResponse = useCallback(
    async (currentMessages: Message[]) => {
      setIsLoading(true);
      try {
        const { callDeepSeekClient } = await import("@/lib/deepseekClient");
        const content = await callDeepSeekClient(currentMessages, stage);
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "抱歉，我暂时无法回复，请稍后再试。你可以检查网络连接或联系管理员确认 API 配置。",
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [stage]
  );

  const handleSend = useCallback(
    (content: string) => {
      const userMsg: Message = { role: "user", content };
      const updatedMessages = [...messages, userMsg];
      setMessages(updatedMessages);
      fetchAIResponse(updatedMessages);
    },
    [messages, fetchAIResponse]
  );

  const config = stageConfigs[stage];

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-[#1E293B] px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#0077FF] to-[#4DA3FF] text-base">
          🐧
        </div>
        <div>
          <div className="text-sm font-semibold text-white">未来鹅 FutureGo</div>
          <div className="text-xs text-slate-500">
            {config.emoji} {config.label} · {config.subtitle}
          </div>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-5 py-6">
        {messages.map((msg, i) => (
          <ChatMessage key={i} message={msg} />
        ))}
        {isLoading && (
          <ChatMessage
            message={{ role: "assistant", content: "" }}
            isLoading
          />
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <ChatInput stage={stage} onSend={handleSend} disabled={isLoading} />
    </div>
  );
}
