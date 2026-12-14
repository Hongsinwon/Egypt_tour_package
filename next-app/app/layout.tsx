import type { Metadata } from "next";
import { Cinzel, Noto_Sans_KR } from "next/font/google";
import "./reset.css";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-cinzel",
});

const notoSansKr = Noto_Sans_KR({
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto",
  preload: false,
});

export const metadata: Metadata = {
  title: "파라오의 호캉스 · 이집트 9박 12일",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${cinzel.variable} ${notoSansKr.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
