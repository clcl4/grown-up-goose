"use client";

import Link from "next/link";
import { stageConfigs } from "@/lib/stage";
import type { Stage } from "@/lib/stage";

interface ChatSidebarProps {
  currentStage: Stage;
}

const allStages = [
  stageConfigs.freshman,
  stageConfigs.junior,
  stageConfigs.senior,
];

export default function ChatSidebar({ currentStage }: ChatSidebarProps) {
  const current = stageConfigs[currentStage];

  return (
    <aside className="flex h-full w-full flex-col border-r border-[#1E293B] bg-[#0D1117] lg:w-72">
      {/* Header */}
      <div className="border-b border-[#1E293B] px-5 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0077FF] to-[#4DA3FF] text-sm">
            🐧
          </div>
          <span className="gradient-text text-lg font-bold">未来鹅</span>
        </Link>
      </div>

      {/* Current stage info */}
      <div className="border-b border-[#1E293B] px-5 py-5">
        <div className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">
          当前阶段
        </div>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">{current.emoji}</span>
          <div>
            <div className="text-sm font-semibold text-white">{current.label}</div>
            <div className="text-xs text-[#0077FF]">{current.subtitle}</div>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-slate-400">
          {current.description}
        </p>
      </div>

      {/* Stage switcher */}
      <div className="px-4 py-4">
        <div className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500">
          切换阶段
        </div>
        <div className="flex flex-col gap-2">
          {allStages.map((s) => (
            <Link
              key={s.key}
              href={`/chat?stage=${s.key}`}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 ${
                currentStage === s.key
                  ? "bg-[#0077FF]/10 border border-[#0077FF]/30 text-[#0077FF]"
                  : "text-slate-400 hover:bg-[#1E293B]/50 hover:text-slate-200"
              }`}
            >
              <span className="text-base">{s.emoji}</span>
              <div>
                <div className="text-xs font-medium">{s.label}</div>
                <div className="text-[10px] opacity-60">{s.subtitle}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto border-t border-[#1E293B] px-5 py-3">
        <p className="text-[10px] leading-relaxed text-slate-600">
          本助手由 AI 驱动，信息仅供参考。
          <br />
          涉及法律、合同等重大事项，请咨询专业人士。
        </p>
      </div>
    </aside>
  );
}
