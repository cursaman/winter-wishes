import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "겨울의 안부 — 크리스마스와 새해 인사",
  description: "크리스마스와 새해, 소중한 사람에게 겨울의 안부를 전하세요.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
