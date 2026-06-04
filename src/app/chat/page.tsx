"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ChatSidebar from "@/components/ChatSidebar";
import ChatWindow from "@/components/ChatWindow";
import { getStageFromSearchParams } from "@/lib/stage";

function ChatContent() {
  const searchParams = useSearchParams();
  const stage = getStageFromSearchParams(searchParams.get("stage"));

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Sidebar - hidden on mobile, togglable later */}
      <div className="hidden lg:flex lg:w-72 lg:shrink-0">
        <ChatSidebar currentStage={stage} />
      </div>

      {/* Main chat area */}
      <div className="flex flex-1 flex-col bg-[#0A0E1A]">
        <ChatWindow stage={stage} />
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-[#0A0E1A]">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#0077FF] border-t-transparent" />
            <span className="text-sm text-slate-400">加载中...</span>
          </div>
        </div>
      }
    >
      <ChatContent />
    </Suspense>
  );
}
