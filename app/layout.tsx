import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "民法典合同审查系统",
  description: "基于《中华人民共和国民法典》的智能合同审查工具",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
