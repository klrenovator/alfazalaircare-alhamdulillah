import type { Locale } from "@/lib/i18n/config";

/**
 * Interface strings for the calculator tools.
 *
 * Every string here is translated in all three languages. The calculation
 * functions never touch these — they return numbers, and the page formats them
 * with `Intl.NumberFormat` per locale — so the result is identical in English,
 * Malay and Chinese.
 */
export interface ToolUi {
  toolsTitle: string;
  toolsEyebrow: string;
  toolsLead: string;
  inputs: string;
  inputsHint: string;
  results: string;
  resultsEmpty: string;
  reset: string;
  calculate: string;
  sendResults: string;
  requestQuote: string;
  emailResults: string;
  professionalAssessment: string;
  estimateOnly: string;
  estimateOnlyBody: string;
  included: string;
  notIncluded: string;
  perUnit: string;
  total: string;
  units: string;
  unit: string;
  breakdown: string;
  aboutTool: string;
  howToUse: string;
  methodology: string;
  workedExample: string;
  goodToKnow: string;
  faqs: string;
  relatedTools: string;
  relatedServices: string;
  allTools: string;
  searchTools: string;
  searchPlaceholder: string;
  allCategories: string;
  noResults: string;
  calculateNow: string;
  searchToolsHint: string;
  liveTools: string;
  needHelp: string;
  needHelpBody: string;
  invalid: string;
  optional: string;
  disclaimer: string;
  lastReviewed: string;
}

export const toolUi: Record<Locale, ToolUi> = {
  en: {
    toolsTitle: "Free Aircon Calculators & Online Tools",
    toolsEyebrow: "Calculators",
    toolsLead:
      "Calculate your aircon requirements, estimate electricity costs and explore the right cooling solutions for your home or business.",
    inputs: "Your details",
    inputsHint: "Every result updates as you type.",
    results: "Your estimate",
    resultsEmpty: "Enter your details to see the estimate.",
    reset: "Reset",
    calculate: "Calculate",
    sendResults: "Send these results on WhatsApp",
    requestQuote: "Request a quotation",
    emailResults: "Email these results",
    professionalAssessment: "Get a professional assessment",
    estimateOnly: "This is an estimate, not a quotation.",
    estimateOnlyBody:
      "The figures come from the published price list and standard cooling-load factors. A site check confirms the final number before any work starts.",
    included: "Included",
    notIncluded: "Quoted separately after a site check",
    perUnit: "Per unit",
    total: "Estimated total",
    units: "units",
    unit: "unit",
    breakdown: "How the number was reached",
    aboutTool: "About this calculator",
    howToUse: "How to use it",
    methodology: "Method and assumptions",
    workedExample: "Worked example",
    goodToKnow: "Good to know",
    faqs: "Questions about this calculator",
    relatedTools: "Related calculators",
    relatedServices: "Related services",
    allTools: "All tools",
    searchTools: "Find a tool",
    searchPlaceholder: "Search by name or purpose, e.g. BTU, electricity, installation",
    allCategories: "All categories",
    noResults: "No tool matches that search yet.",
    calculateNow: "Calculate now",
    searchToolsHint: "Search filters the cards below as you type.",
    liveTools: "tools live",
    needHelp: "Want a human to check the numbers?",
    needHelpBody:
      "Send the details on WhatsApp — the technical team will confirm availability and a written price. Nothing is booked automatically.",
    invalid: "Check this value",
    optional: "optional",
    disclaimer:
      "Estimates only. Alfazal Air Care confirms the final price in writing after a site check. No booking is created by using a calculator.",
    lastReviewed: "Reviewed 30 November 2026",
  },
  ms: {
    toolsTitle: "Kalkulator & Alat Aircond Percuma",
    toolsEyebrow: "Kalkulator",
    toolsLead:
      "Kira keperluan aircond anda, anggarkan kos elektrik dan terokai penyelesaian penyejukan yang sesuai untuk rumah atau perniagaan anda.",
    inputs: "Maklumat anda",
    inputsHint: "Setiap keputusan berubah semasa anda menaip.",
    results: "Anggaran anda",
    resultsEmpty: "Masukkan maklumat anda untuk melihat anggaran.",
    reset: "Set semula",
    calculate: "Kira",
    sendResults: "Hantar keputusan ini melalui WhatsApp",
    requestQuote: "Minta sebut harga",
    emailResults: "E-mel keputusan ini",
    professionalAssessment: "Dapatkan penilaian profesional",
    estimateOnly: "Ini anggaran, bukan sebut harga.",
    estimateOnlyBody:
      "Angka diambil daripada senarai harga yang diterbitkan dan faktor beban penyejukan standard. Pemeriksaan di tapak mengesahkan angka akhir sebelum kerja bermula.",
    included: "Termasuk",
    notIncluded: "Disebut berasingan selepas pemeriksaan tapak",
    perUnit: "Seunit",
    total: "Jumlah anggaran",
    units: "unit",
    unit: "unit",
    breakdown: "Cara angka ini diperoleh",
    aboutTool: "Tentang kalkulator ini",
    howToUse: "Cara menggunakannya",
    methodology: "Kaedah dan andaian",
    workedExample: "Contoh pengiraan",
    goodToKnow: "Perlu diketahui",
    faqs: "Soalan tentang kalkulator ini",
    relatedTools: "Kalkulator berkaitan",
    relatedServices: "Perkhidmatan berkaitan",
    allTools: "Semua alat",
    searchTools: "Cari alat",
    searchPlaceholder: "Cari mengikut nama atau tujuan, cth. BTU, elektrik, pemasangan",
    allCategories: "Semua kategori",
    noResults: "Belum ada alat yang sepadan dengan carian itu.",
    calculateNow: "Kira sekarang",
    searchToolsHint: "Carian menapis kad di bawah semasa anda menaip.",
    liveTools: "alat tersedia",
    needHelp: "Mahu manusia semak angka ini?",
    needHelpBody:
      "Hantar butiran melalui WhatsApp — pasukan teknikal akan mengesahkan kekosongan dan harga bertulis. Tiada tempahan dibuat secara automatik.",
    invalid: "Semak nilai ini",
    optional: "pilihan",
    disclaimer:
      "Anggaran sahaja. Alfazal Air Care mengesahkan harga akhir secara bertulis selepas pemeriksaan tapak. Tiada tempahan tercipta dengan menggunakan kalkulator.",
    lastReviewed: "Disemak 30 November 2026",
  },
  zh: {
    toolsTitle: "免费空调计算器与在线工具",
    toolsEyebrow: "计算器",
    toolsLead: "计算空调需求、估算电费，并为住家或商业空间找到合适的制冷方案。",
    inputs: "您的资料",
    inputsHint: "输入时结果会即时更新。",
    results: "您的估算",
    resultsEmpty: "请输入资料以查看估算结果。",
    reset: "重置",
    calculate: "计算",
    sendResults: "把这些结果发送到 WhatsApp",
    requestQuote: "索取报价",
    emailResults: "电邮这些结果",
    professionalAssessment: "获取专业评估",
    estimateOnly: "这是估算，不是报价单。",
    estimateOnlyBody:
      "数字来自公开价目表与标准制冷负荷系数。最终金额会在上门检查后、动工前以书面确认。",
    included: "包含",
    notIncluded: "现场检查后另行报价",
    perUnit: "每台",
    total: "估算总计",
    units: "台",
    unit: "台",
    breakdown: "数字是怎么得来的",
    aboutTool: "关于这个计算器",
    howToUse: "使用方法",
    methodology: "方法与假设",
    workedExample: "计算示例",
    goodToKnow: "须知",
    faqs: "关于此计算器的常见问题",
    relatedTools: "相关计算器",
    relatedServices: "相关服务",
    allTools: "所有工具",
    searchTools: "寻找工具",
    searchPlaceholder: "按名称或用途搜索，例如 BTU、电费、安装",
    allCategories: "所有类别",
    noResults: "暂时没有符合搜索的工具。",
    calculateNow: "立即计算",
    searchToolsHint: "输入时下方卡片会即时筛选。",
    liveTools: "个工具已上线",
    needHelp: "想请真人核对数字？",
    needHelpBody:
      "把资料发到 WhatsApp —— 技术团队会确认时段与书面价格。不会自动完成预约。",
    invalid: "请检查此数值",
    optional: "选填",
    disclaimer:
      "仅供参考估算。Alfazal Air Care 会在上门检查后以书面确认最终价格。使用计算器不会产生任何预约。",
    lastReviewed: "2026 年 11 月 30 日复核",
  },
};

/** Format a number for display in a locale, with fixed decimals. */
export function fmt(value: number, locale: Locale, decimals = 0): string {
  return new Intl.NumberFormat(locale === "zh" ? "zh-MY" : locale === "ms" ? "ms-MY" : "en-MY", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/** Format ringgit: whole values keep their value, decimals keep two places. */
export function ringgit(value: number, locale: Locale, decimals = 2): string {
  return `RM ${fmt(value, locale, decimals)}`;
}
