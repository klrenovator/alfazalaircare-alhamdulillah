import type { Locale } from "@/lib/i18n/config";

/**
 * The blog index headline, kept out of the component so the paginated routes
 * can reuse the exact same words for their titles.
 */
export const blogIndexCopy: Record<
  Locale,
  { eyebrow: string; title: string; description: string }
> = {
  en: {
    eyebrow: "Guides",
    title: "Straight answers about air-cond, written by people who fix them",
    description:
      "Sizing, cleaning, refrigerants and running costs — explained without sales pressure. These are the questions we answer every week, written down properly.",
  },
  ms: {
    eyebrow: "Panduan",
    title: "Jawapan terus tentang aircond, ditulis oleh mereka yang membaikinya",
    description:
      "Saiz, cucian, refrigeran dan kos operasi — diterangkan tanpa tekanan jualan. Ini soalan yang kami jawab setiap minggu, ditulis dengan betul.",
  },
  zh: {
    eyebrow: "指南",
    title: "关于空调的直接答案，由真正动手维修的人撰写",
    description:
      "匹数、清洗、冷媒与运行成本 —— 没有销售压力地讲清楚。这些是我们每周都在回答的问题，现在认真写下来。",
  },
};
