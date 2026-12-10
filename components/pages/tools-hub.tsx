import Link from "next/link";
import { ArrowRight, BadgeCheck, MousePointerClick, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { HomeCta } from "@/components/sections/home-cta";
import { GuideBand } from "@/components/sections/guide-links";
import { guideSet } from "@/lib/content/guides";
import { ToolsDirectory } from "@/components/tools/tools-directory";
import { FaqList } from "@/components/faq-list";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { siteUrl } from "@/lib/site";
import { liveTools, toolHref, toolsHubHref } from "@/lib/tools/registry";
import { toolUi } from "@/lib/tools/i18n";
import type { Faq } from "@/lib/content/types";
import { getBreadcrumbSchema, getFaqSchema, graph } from "@/lib/structured-data";

const copy = {
  en: {
    title: "Aircon Calculators & Estimators",
    intro: [
      "Eight working tools, built on the same numbers the technician uses on site. Every one updates as you type, shows its method, and sends the result to WhatsApp with your inputs attached — so the conversation starts from your room, not from a guess.",
      "Nothing here asks you to sign up, and nothing quotes a price that has not been published. Where a combination needs a site check, the tool says so plainly instead of inventing a figure.",
    ],
    pillars: [
      {
        title: "Real arithmetic, stated method",
        body: "Cooling loads use tropical factors; costs use the published price table; energy uses the tariff you enter.",
      },
      {
        title: "Results you can send",
        body: "Each tool builds a WhatsApp message from your own inputs, so nothing has to be retyped or remembered.",
      },
      {
        title: "Honest edges",
        body: "Estimates say they are estimates, unpriced work is named and left unpriced, and safety questions end with a professional.",
      },
    ],
    faqs: [
      {
        question: "Are these calculators free?",
        answer: "Yes. Every tool on this page is free, needs no account, and runs entirely in your browser — the numbers are not stored anywhere.",
      },
      {
        question: "How accurate are the estimates?",
        answer: "Capacity figures follow a documented cooling-load method and are usually within one standard size of a site survey. Price estimates reproduce the published rate card exactly. Both are estimates until a technician confirms on site, which is why every page says so.",
      },
      {
        question: "Do I have to book anything after using a tool?",
        answer: "No. Using a calculator does not create a booking or a callback. If you want one, use the contact page or WhatsApp link and you will get a reply during working hours.",
      },
      {
        question: "Can the results be used for a commercial project?",
        answer: "The capacity and energy tools are fine for early sizing and budgeting. Commercial or multi-unit projects need a measured survey, and the installation estimator will tell you when a figure has to come from a site check.",
      },
    ] as Faq[],
  },
  ms: {
    title: "Kalkulator & Penganggar Aircond",
    intro: [
      "Lapan alat berfungsi, dibina atas angka yang sama digunakan juruteknik di tapak. Setiap satu dikemas kini semasa anda menaip, menunjukkan kaedahnya, dan menghantar keputusan ke WhatsApp bersama input anda — supaya perbualan bermula dari bilik anda, bukan tekaan.",
      "Tiada apa di sini meminta anda mendaftar, dan tiada harga yang disebut tanpa diterbitkan. Jika sesuatu gabungan memerlukan pemeriksaan tapak, alat itu menyatakannya dan tidak mereka angka.",
    ],
    pillars: [
      {
        title: "Aritmetik sebenar, kaedah dinyatakan",
        body: "Beban penyejukan menggunakan faktor tropika; kos menggunakan jadual harga rasmi; tenaga menggunakan tarif yang anda masukkan.",
      },
      {
        title: "Keputusan boleh dihantar",
        body: "Setiap alat membina mesej WhatsApp daripada input anda sendiri, jadi tiada perlu ditaip semula.",
      },
      {
        title: "Batasan yang jujur",
        body: "Anggaran menyatakan ia anggaran, kerja tanpa harga dinamakan tanpa harga, dan soalan keselamatan berakhir dengan profesional.",
      },
    ],
    faqs: [
      {
        question: "Adakah kalkulator ini percuma?",
        answer: "Ya. Setiap alat di halaman ini percuma, tidak memerlukan akaun, dan berjalan sepenuhnya dalam pelayar anda — angka tidak disimpan di mana-mana.",
      },
      {
        question: "Berapa tepat anggaran ini?",
        answer: "Angka kapasiti mengikut kaedah beban penyejukan yang didokumenkan dan biasanya dalam satu saiz standard daripada tinjauan tapak. Anggaran harga menyalin senarai kadar rasmi dengan tepat. Kedua-duanya anggaran sehingga juruteknik mengesahkan di tapak, sebab itu setiap halaman menyatakannya.",
      },
      {
        question: "Adakah saya perlu menempah apa-apa selepas menggunakan alat ini?",
        answer: "Tidak. Menggunakan kalkulator tidak mencipta tempahan atau panggilan balik. Jika anda mahukan satu, gunakan halaman hubungi atau pautan WhatsApp dan anda akan menerima balasan dalam waktu bekerja.",
      },
      {
        question: "Bolehkah keputusan digunakan untuk projek komersial?",
        answer: "Alat kapasiti dan tenaga sesuai untuk saiz awal dan bajet. Projek komersial atau berbilang unit memerlukan tinjauan terukur, dan penganggar pemasangan akan memberitahu bila angka perlu datang daripada pemeriksaan tapak.",
      },
    ] as Faq[],
  },
  zh: {
    title: "空调计算器与估算工具",
    intro: [
      "八个真正会算的工具，用的是技师在现场使用的同一套数字。每个工具都随输入即时更新、公开计算方法，并能把你的输入连同结果发送到 WhatsApp —— 让对话从你的房间开始，而不是从猜测开始。",
      "这里没有注册要求，也不会报出未公开的价格。遇到必须看现场的组合，工具会直接说明，而不是编一个数字。",
    ],
    pillars: [
      {
        title: "真实计算，公开方法",
        body: "制冷负荷采用热带系数；费用采用公开价目表；电费采用你输入的电价。",
      },
      {
        title: "结果可直接发送",
        body: "每个工具都用你自己的输入生成 WhatsApp 讯息，不必重新输入。",
      },
      {
        title: "诚实的边界",
        body: "估算会说明是估算，未定价的工程只列项不标价，安全相关问题最终交由专业人员处理。",
      },
    ],
    faqs: [
      {
        question: "这些计算器免费吗？",
        answer: "免费。本页每个工具都无需账号，完全在浏览器中运行 —— 数字不会存储在任何地方。",
      },
      {
        question: "估算有多准？",
        answer: "容量数字依照有据可查的冷负荷方法，通常与现场勘查相差不超过一个标准尺寸。价格估算完全复现公开价目表。两者在技师现场确认前都只是估算，所以每个页面都会说明。",
      },
      {
        question: "用完之后需要预约吗？",
        answer: "不需要。使用计算器不会产生预约或回电。如果你想预约，请用联系页面或 WhatsApp 链接，我们会在营业时间内回复。",
      },
      {
        question: "结果能用于商业项目吗？",
        answer: "容量与电费工具适合早期选型与预算。商业或多机项目需要实测勘查；当某个数字必须来自看场时，安装估算器会告诉你。",
      },
    ] as Faq[],
  },
} as const;

const icons = [BadgeCheck, MousePointerClick, ShieldCheck];

export function ToolsHubPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const ui = toolUi[locale];
  const c = copy[locale];

  const toolGuides = guideSet("tools", 2);
  const guidesHeading = locale === "en" ? "The reasoning behind the numbers" : locale === "ms" ? "Sebab di sebalik angka" : "数字背后的道理";
  const guidesIntro = locale === "en" ? "The two guides these calculators follow, for when you want the working rather than the answer." : locale === "ms" ? "Dua panduan yang menjadi asas kalkulator ini, untuk bila anda mahu jalan kerjanya, bukan hanya jawapan." : "这些计算器依据的两篇指南 —— 想看清推算过程而不只是结果时读它们。";

  return (
    <>
      <JsonLd
        id="tools-hub-schema"
        data={graph([
          {
            "@type": "CollectionPage",
            name: c.title,
            description: ui.toolsLead,
            url: `${siteUrl}${toolsHubHref(locale)}`,
            inLanguage: locale === "en" ? "en-MY" : locale === "ms" ? "ms-MY" : "zh-MY",
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: liveTools.length,
              itemListElement: liveTools.map((tool, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: tool.title[locale],
                url: `${siteUrl}${toolHref(locale, tool.slug)}`,
              })),
            },
          },
          getFaqSchema(c.faqs, toolsHubHref(locale)),
          getBreadcrumbSchema([
            { name: t.nav.home, path: href(locale, "home") },
            { name: c.title, path: `/aircon-calculators` },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={ui.toolsEyebrow}
        title={c.title}
        description={ui.toolsLead}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: c.title },
        ]}
      />

      <section className="bg-white py-10 sm:py-12 lg:py-14">
        <div className="container-page">
          <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-10">
            <div className="space-y-3">
              {c.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[14px] leading-relaxed text-ink-600">
                  {paragraph}
                </p>
              ))}
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-[12.5px] font-medium text-ink-500">
                <span>{liveTools.length} {ui.liveTools}</span>
                <Link href={href(locale, "pricing")} className="text-brand-700 hover:underline">
                  {t.nav.pricing}
                </Link>
                <Link href={href(locale, "contact")} className="text-brand-700 hover:underline">
                  {ui.requestQuote}
                </Link>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {c.pillars.map((pillar, index) => {
                const Icon = icons[index] ?? BadgeCheck;
                return (
                  <li key={pillar.title} className="rounded-2xl border border-border bg-muted/30 p-4">
                    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white text-brand-700 ring-1 ring-brand-100">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <p className="mt-2 font-display text-[13.5px] font-bold text-ink-950">{pillar.title}</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-ink-600">{pillar.body}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-10">
            <ToolsDirectory locale={locale} />
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_20rem] lg:gap-10">
            <section aria-labelledby="hub-faqs">
              <h2
                id="hub-faqs"
                className="font-display text-[1.35rem] font-extrabold tracking-tight text-ink-950"
              >
                {ui.faqs}
              </h2>
              <FaqList items={c.faqs} />
            </section>

            <aside className="rounded-2xl border border-border bg-white p-5">
              <h2 className="font-display text-[15px] font-bold text-ink-950">{ui.needHelp}</h2>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-600">{ui.needHelpBody}</p>
              <Link
                href={href(locale, "contact")}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-semibold text-white shadow-soft transition hover:bg-brand-700"
              >
                {ui.professionalAssessment}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <GuideBand locale={locale} posts={toolGuides} heading={guidesHeading} description={guidesIntro} />

      <HomeCta locale={locale} />
    </>
  );
}
