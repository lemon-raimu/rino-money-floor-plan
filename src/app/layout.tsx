import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rino式 お金の間取り帳",
  description: "収入・支出・貯金・NISA予定額から、お金の流れを家計の間取りとして見える化するWebアプリ"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
