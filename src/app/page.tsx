"use client";

import { useState, useCallback } from "react";
import TypewriterText from "@/components/TypewriterText";
import StageCards from "@/components/StageCards";

const fullText = `过去十几年，我们只练习过怎么当好一个学生；
但从今天起，你得学会——
怎么看透工资条，
怎么用好五险一金，
怎么签下不吃亏的合同。
别担心，这次不用摸着石头过河。
未来鹅陪你，从考场毕业，步入职场。`;

export default function HomePage() {
  const [typingDone, setTypingDone] = useState(false);

  const handleTypingComplete = useCallback(() => {
    setTypingDone(true);
  }, []);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {/* Background gradient effects */}
      <div className="pointer-events-none absolute inset-0">
        {/* Top-left glow */}
        <div className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#0077FF] opacity-[0.04] blur-[120px]" />
        {/* Bottom-right glow */}
        <div className="absolute -bottom-32 -right-32 h-[400px] w-[400px] rounded-full bg-[#0077FF] opacity-[0.06] blur-[100px]" />
        {/* Center subtle gradient */}
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#0077FF]/5 to-transparent blur-[80px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,119,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,119,255,0.3) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Logo / Title */}
      <div className="relative mb-12 flex flex-col items-center">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0077FF] to-[#4DA3FF] text-2xl shadow-lg shadow-[#0077FF]/20">
            🐧
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            <span className="gradient-text">未来鹅</span>
            <span className="text-slate-400 font-normal text-lg sm:text-xl ml-2">
              FutureGo
            </span>
          </h1>
        </div>
        <p className="text-sm text-slate-500">大学生职业成长陪伴</p>
      </div>

      {/* Typewriter section */}
      <div className="relative mb-16 w-full max-w-3xl px-6 text-center">
        <div className="min-h-[200px] sm:min-h-[180px]">
          <TypewriterText
            text={fullText}
            speed={55}
            onComplete={handleTypingComplete}
          />
        </div>
      </div>

      {/* Stage cards */}
      <div
        className={`relative flex w-full justify-center transition-all duration-1000 ${
          typingDone
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        {typingDone && <StageCards />}
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 text-center text-xs text-slate-600">
        <p>腾讯 · 雇主品牌与校园招聘</p>
      </div>
    </main>
  );
}
