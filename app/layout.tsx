import type { Metadata } from "next";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { I18nProvider } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "关系人格测试 — 你是如何经营人与人之间关系的？",
  description:
    "一个治愈系的关系人格测试，通过24道生活化问题，发现你经营关系的方式。包含8种关系人格原型，四维评分模型，帮助你更懂自己也更懂他人。",
  keywords: ["关系人格测试", "人格测试", "关系模式", "心理测试", "治愈"],
  openGraph: {
    title: "关系人格测试",
    description: "你是如何经营人与人之间关系的？",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-brand-bg">
        <ThemeProvider>
          <I18nProvider>
            <TooltipProvider>
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <Toaster position="top-center" richColors />
            </TooltipProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
