"use client";

import { useState, useRef, useCallback } from "react";
import type { Stage } from "@/lib/stage";

interface ChatInputProps {
  stage: Stage;
  onSend: (content: string) => void;
  disabled: boolean;
}

export default function ChatInput({
  stage,
  onSend,
  disabled,
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const placeholders: Record<Stage, string> = {
    freshman: "输入你的问题，比如：腾讯有哪些技术岗位？",
    junior: "输入你的问题，比如：实习面试需要准备什么？",
    senior: "输入你的问题，比如：试用期有哪些权益？",
  };

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }, [input, disabled, onSend]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const handleInput = useCallback(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
    }
  }, []);

  return (
    <div className="border-t border-[#1E293B] bg-[#0D1117] px-4 py-3 lg:px-6">
      <div className="flex items-end gap-3">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          placeholder={placeholders[stage]}
          rows={1}
          disabled={disabled}
          className="flex-1 resize-none rounded-xl border border-[#1E293B] bg-[#111827] px-4 py-3
                     text-sm text-slate-200 placeholder-slate-600 outline-none
                     transition-all duration-200 focus:border-[#0077FF]/50 focus:ring-1 focus:ring-[#0077FF]/20
                     disabled:opacity-50"
        />
        <button
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl
                     bg-[#0077FF] text-white transition-all duration-200
                     hover:bg-[#0066DD] active:scale-95
                     disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 2L11 13" />
            <path d="M22 2L15 22L11 13L2 9L22 2Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
