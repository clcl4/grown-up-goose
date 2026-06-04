"use client";

import Link from "next/link";

interface CardItem {
  emoji: string;
  label: string;
  subtitle: string;
  stage: string;
}

const cards: CardItem[] = [
  {
    emoji: "🎓",
    label: "大一/大二：初探索er",
    subtitle: "探索鹅厂职业地图",
    stage: "freshman",
  },
  {
    emoji: "🔍",
    label: "大三：找实习er",
    subtitle: "寻找我的鹅厂位置",
    stage: "junior",
  },
  {
    emoji: "🚀",
    label: "大四/研究生：准入职er",
    subtitle: "准备加入鹅厂大家庭",
    stage: "senior",
  },
];

export default function StageCards() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full max-w-4xl px-4">
      {cards.map((card, i) => (
        <Link
          key={card.stage}
          href={`/chat?stage=${card.stage}`}
          className="tencent-card flex-1 p-6 text-center cursor-pointer group
                     animate-fade-in-up"
          style={{ animationDelay: `${i * 200}ms` }}
        >
          <div className="text-3xl sm:text-4xl mb-3">{card.emoji}</div>
          <div className="text-base sm:text-lg font-semibold text-white mb-1 group-hover:text-[#0077FF] transition-colors">
            {card.label}
          </div>
          <div className="text-sm text-slate-400">{card.subtitle}</div>
        </Link>
      ))}
    </div>
  );
}
