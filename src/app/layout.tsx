import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "未来鹅 FutureGo - 大学生职业成长陪伴",
  description:
    "从考场毕业，步入职场。未来鹅陪你了解腾讯职业地图、实习机会与入职权益。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-[#060910] antialiased">{children}</body>
    </html>
  );
}
