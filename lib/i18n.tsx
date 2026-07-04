"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Question, Archetype, Dimension } from "@/types";
import questionsZh from "@/data/questions.json";
import archetypesZh from "@/data/archetypes.json";
import dimensionsZh from "@/data/dimensions.json";
import questionsEn from "@/data/en/questions.json";
import archetypesEn from "@/data/en/archetypes.json";
import dimensionsEn from "@/data/en/dimensions.json";

// ============================================================
// Types
// ============================================================

export type Language = "zh" | "en";

interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  name: (n: { zh: string; en: string }) => string;
  questions: Question[];
  archetypes: Archetype[];
  dimensions: Dimension[];
}

// ============================================================
// UI Translations Dictionary
// ============================================================

const translations: Record<string, Record<string, string>> = {
  // Header
  "nav.start_test": { zh: "开始测试", en: "Take the Test" },
  "nav.home": { zh: "关系人格测试", en: "Relationship Test" },

  // Hero
  "hero.title": { zh: "关系人格测试", en: "Relationship Archetype Test" },
  "hero.subtitle": { zh: "\"你是如何经营人与人之间关系的？\"", en: "\"How do you nurture your connections with others?\"" },
  "hero.desc": { zh: "24道生活化的问题 · 发现你的关系人格原型 · 更懂自己也更懂他人", en: "24 everyday questions · Discover your relationship archetype · Understand yourself and others better" },
  "hero.cta": { zh: "开始测试", en: "Take the Test" },

  // Home sections
  "home.dimensions_title": { zh: "🌸 四大关系维度", en: "🌸 Four Relationship Dimensions" },
  "home.dimensions_subtitle": { zh: "每种关系风格都可以用这四个维度来描述", en: "Every relationship style can be described through these four dimensions" },
  "home.archetypes_title": { zh: "🎀 八种关系人格", en: "🎀 Eight Relationship Archetypes" },
  "home.archetypes_subtitle": { zh: "每種人格都是一種獨特的关系风格", en: "Each archetype represents a unique relationship style" },
  "home.bottom_text": { zh: "准备好了吗？发现你的关系人格 🌸", en: "Ready? Discover your relationship archetype 🌸" },

  // Test page
  "test.progress": { zh: "进度", en: "Progress" },
  "test.question_number": { zh: "第 {n} 题 / 共 {t} 题", en: "Question {n} of {t}" },
  "test.prev": { zh: "上一题", en: "Previous" },
  "test.next": { zh: "下一题", en: "Next" },
  "test.auto_advance": { zh: "已自动跳转到下一题 ✨", en: "Auto-advanced to next question ✨" },
  "test.thanks_low": { zh: "感谢你的坦诚回答 💭", en: "Thank you for your honest answer 💭" },
  "test.thanks_mid": { zh: "收到你的答案 ✨", en: "Answer received ✨" },
  "test.thanks_high": { zh: "谢谢你真诚的分享 🌸", en: "Thank you for sharing sincerely 🌸" },
  "test.complete": { zh: "测试完成！正在生成你的结果...", en: "Test complete! Generating your results..." },

  // Results - general
  "results.loading": { zh: "加载中...", en: "Loading..." },
  "results.secondary_label": { zh: "🌙 你的副人格", en: "🌙 Your Secondary Archetype" },
  "results.secondary_note": { zh: "你的分数在两个类型之间非常接近，这代表你的关系风格是两种特质的融合。人格不是绝对的标签，而是连续的光谱 🌈", en: "Your scores are very close between two types, meaning your relationship style is a blend of both. Personality is not an absolute label — it's a continuous spectrum 🌈" },
  "results.radar_title": { zh: "四维分数详情", en: "Dimension Score Breakdown" },
  "results.analysis_title": { zh: "📖 人格分析", en: "📖 Analysis" },
  "results.strengths_title": { zh: "✨ 你的优势", en: "✨ Your Strengths" },
  "results.blindspots_title": { zh: "🌙 潜在盲点", en: "🌙 Potential Blind Spots" },
  "results.advice_title": { zh: "💌 给你的关系建议", en: "💌 Relationship Advice for You" },
  "results.growth_title": { zh: "🌱 成长建议", en: "🌱 Growth Suggestions" },
  "results.compatible_title": { zh: "🤝 适合相处的人格", en: "🤝 Compatible Archetypes" },
  "results.conflict_title": { zh: "⚡ 容易发生冲突的人格", en: "⚡ Potential Conflict Archetypes" },
  "results.conflict_note": { zh: "冲突不代表不合适，只是相处方式不同——了解差异也是成长的一部分 🌿", en: "Conflict doesn't mean incompatibility — just different approaches to connection. Understanding differences is part of growth 🌿" },
  "results.share": { zh: "分享结果", en: "Share Results" },
  "results.download": { zh: "下载图片", en: "Download Image" },
  "results.retake": { zh: "重新测试", en: "Retake Test" },
  "results.download_soon": { zh: "图片下载功能即将上线 🎨", en: "Image download coming soon 🎨" },
  "results.copied": { zh: "已复制分享文案到剪贴板 📋", en: "Copied to clipboard 📋" },

  // Likert options
  "likert.1": { zh: "非常不同意", en: "Strongly Disagree" },
  "likert.2": { zh: "不同意", en: "Disagree" },
  "likert.3": { zh: "一般", en: "Neutral" },
  "likert.4": { zh: "同意", en: "Agree" },
  "likert.5": { zh: "非常同意", en: "Strongly Agree" },

  // Footer
  "footer.tagline": { zh: "🌿 关系人格测试 — 了解你经营关系的方式", en: "🌿 Relationship Archetype Test — Discover how you nurture your connections" },
  "footer.disclaimer": { zh: "本测试仅供自我探索参考，并非临床心理评估。", en: "This test is for self-exploration only and is not a clinical psychological assessment." },

  // Language toggle
  "lang.switch": { zh: "EN", en: "中文" },
};

// ============================================================
// Context
// ============================================================

const I18nContext = createContext<I18nContextValue | null>(null);

// ============================================================
// Provider
// ============================================================

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("zh");

  // Load saved language on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("relationship-test-lang") as Language | null;
    if (saved === "zh" || saved === "en") {
      setLangState(saved);
    }
  }, []);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    if (typeof window !== "undefined") {
      localStorage.setItem("relationship-test-lang", newLang);
    }
  }, []);

  const t = useCallback(
    (key: string): string => {
      return translations[key]?.[lang] ?? key;
    },
    [lang]
  );

  const questions = (lang === "en" ? questionsEn : questionsZh) as Question[];
  const archetypes = (lang === "en" ? archetypesEn : archetypesZh) as Archetype[];
  const dimensions = (lang === "en" ? dimensionsEn : dimensionsZh) as Dimension[];

  const name = useCallback(
    (n: { zh: string; en: string }) => (lang === "en" ? n.en : n.zh),
    [lang]
  );

  return (
    <I18nContext.Provider value={{ lang, setLang, t, name, questions, archetypes, dimensions }}>
      {children}
    </I18nContext.Provider>
  );
}

// ============================================================
// Hook
// ============================================================

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
