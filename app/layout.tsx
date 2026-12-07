import type { Metadata } from "next";
import "./globals.css";
import "@/style/global.scss";

export const metadata: Metadata = {
  title: "하진이의 첫 번째 생일",
  description: "하진이의 첫 번째 생일에 초대합니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`h-full antialiased`}>
      <body>{children}</body>
    </html>
  );
}
