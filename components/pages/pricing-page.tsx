import Link from "next/link";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { HomeCta } from "@/components/sections/home-cta";
import { services } from "@/lib/content";
import { priceFactors } from "@/lib/content/pricing";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { getBreadcrumbSchema, getPricingSchema, graph } from "@/lib/structured-data";

const copy = {
  en: {
    eyebrow: "Pricing",
    title: "What air-cond work actually costs",
    description:
      "These are starting prices for the most common jobs in Kuala Lumpur and Selangor. Below them you will find what changes the figure — because an honest price list tells you both.",
    colService: "Service",
    colIncluded: "What is included",
    colFrom: "From",
    factorsTitle: "What changes the final price",
    factorsBody:
      "A price that never changes is a price that was not checked. These are the conditions that move the figure, and we confirm every one of them before work starts.",
    ctaTitle: "Want a firm number for your unit?",
    ctaBody:
      "Send a photo and your area on WhatsApp. We will give you a range immediately and a fixed price on site.",
    disclaimer:
      "Prices shown are preview figures derived from our market research and are pending final owner approval. Your written quotation is the binding figure.",
    warranty: "Every job includes a written workmanship warranty.",
    notIncluded: "Not included in these figures",
  },
  ms: {
    eyebrow: "Harga",
    title: "Berapa sebenarnya kos kerja aircond",
    description:
      "Ini harga permulaan untuk kerja paling biasa di Kuala Lumpur dan Selangor. Di bawahnya anda akan dapati apa yang mengubah angka — kerana senarai harga yang jujur memberitahu kedua-duanya.",
    colService: "Perkhidmatan",
    colIncluded: "Apa yang termasuk",
    colFrom: "Dari",
    factorsTitle: "Apa yang mengubah harga akhir",
    factorsBody:
      "Harga yang tidak pernah berubah ialah harga yang tidak diperiksa. Ini syarat yang menggerakkan angka, dan kami sahkan setiap satunya sebelum kerja bermula.",
    ctaTitle: "Mahu angka tetap untuk unit anda?",
    ctaBody:
      "Hantar gambar dan kawasan anda di WhatsApp. Kami beri julat serta-merta dan harga tetap di lokasi.",
    disclaimer:
      "Harga yang dipaparkan ialah angka pratonton daripada kajian pasaran kami dan menunggu kelulusan akhir pemilik. Sebut harga bertulis anda ialah angka yang mengikat.",
    warranty: "Setiap kerja termasuk waranti kerja bertulis.",
    notIncluded: "Tidak termasuk dalam angka ini",
  },
  zh: {
    eyebrow: "价格",
    title: "空调工程到底要花多少钱",
    description:
      "以下是吉隆坡与雪兰莪最常见工程项目的起价。下方列出会影响金额的条件 —— 因为诚实的价目表必须把两边都说明白。",
    colService: "服务",
    colIncluded: "包含内容",
    colFrom: "起价",
    factorsTitle: "什么会改变最终价格",
    factorsBody:
      "从不改变的价格，就是从未核对过的价格。以下是会影响金额的条件，每一项都会在动工前与您确认。",
    ctaTitle: "想知道您这台机器的确切价格？",
    ctaBody: "用 WhatsApp 传照片与地区给我们。我们会立即给出区间，现场确认固定价格。",
    disclaimer:
      "所示价格为市场调研得出的预览数字，仍待业主最终核准。您手上的书面报价才是具约束力的金额。",
    warranty: "每项工程均附书面施工保修。",
    notIncluded: "以下费用不包含在内",
  },
};

/** Price rows — each maps to a service route and a verified starting figure. */
const rows: {
  route: (typeof services)[number]["route"];
  price: string;
  included: Record<Locale, string>;
}[] = [
  {
    route: "servicing",
    price: "RM 99",
    included: {
      en: "Wall 1.0–1.5 HP · filter, blower, coil face, drain flush, gas check",
      ms: "Dinding 1.0–1.5 HP · penapis, blower, permukaan gegelung, saliran, semakan gas",
      zh: "壁挂 1.0–1.5 匹 · 滤网、风轮、盘管表面、排水疏通、冷媒检查",
    },
  },
  {
    route: "chemicalWash",
    price: "RM 160",
    included: {
      en: "Wall 1.0–1.5 HP · full dismantle, coil-safe wash, drain treatment, airflow test",
      ms: "Dinding 1.0–1.5 HP · buka penuh, cucian selamat gegelung, rawatan saliran, ujian aliran",
      zh: "壁挂 1.0–1.5 匹 · 整机拆洗、不伤盘管清洁、排水处理、风量测试",
    },
  },
  {
    route: "chemicalOverhaul",
    price: "RM 220",
    included: {
      en: "Wall 1.0–1.5 HP · unit removed, coil front and back, recharge to weight",
      ms: "Dinding 1.0–1.5 HP · unit ditanggalkan, gegelung depan dan belakang, isi semula ikut berat",
      zh: "壁挂 1.0–1.5 匹 · 拆机、正反面盘管、按重量充注",
    },
  },
  {
    route: "installation",
    price: "RM 250",
    included: {
      en: "Wall 1.0–1.5 HP labour · 7 ft pipe + wiring + drain, vacuum, commissioning",
      ms: "Buruh dinding 1.0–1.5 HP · paip 7 kaki + pendawaian + saliran, vakum, pentauliahan",
      zh: "壁挂 1.0–1.5 匹人工 · 7 英尺铜管＋电线＋排水管、抽真空、调试",
    },
  },
  {
    route: "gasTopUp",
    price: "RM 130",
    included: {
      en: "R32 · wall 1.0–1.5 HP · leak test first, then recharge to pressure",
      ms: "R32 · dinding 1.0–1.5 HP · ujian kebocoran dahulu, kemudian isi ke tekanan",
      zh: "R32 · 壁挂 1.0–1.5 匹 · 先检漏，再按压力充注",
    },
  },
  {
    route: "repair",
    price: "RM 88",
    included: {
      en: "Diagnostic · waived when the repair proceeds on the same visit",
      ms: "Diagnostik · dikreditkan jika pembaikan diteruskan pada lawatan sama",
      zh: "诊断 · 同次上门继续维修则折抵",
    },
  },
  {
    route: "maintenance",
    price: "—",
    included: {
      en: "Annual contracts, priced per site after assessment",
      ms: "Kontrak tahunan, dinilai mengikut tapak selepas penilaian",
      zh: "年度合约，现场评估后按项目报价",
    },
  },
];

export function PricingPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];

  return (
    <>
      <JsonLd
        id="pricing-schema"
        data={graph([
          getPricingSchema({
            locale,
            path: href(locale, "pricing"),
            offers: rows.map((row) => {
              const service = services.find((item) => item.route === row.route);
              return {
                name: service ? service.name[locale] : row.route,
                description: row.included[locale],
                price: row.price,
              };
            }),
          }),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: t.nav.pricing, path: href(locale, "pricing") },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.pricing },
        ]}
      />

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">{c.title}</caption>
              <thead>
                <tr className="bg-ink-950 text-white">
                  <th scope="col" className="px-4 py-3.5 text-[12.5px] font-semibold sm:px-5">
                    {c.colService}
                  </th>
                  <th scope="col" className="hidden px-4 py-3.5 text-[12.5px] font-semibold md:table-cell sm:px-5">
                    {c.colIncluded}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-right text-[12.5px] font-semibold sm:px-5">
                    {c.colFrom}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => {
                  const service = services.find((item) => item.route === row.route);
                  return (
                    <tr key={row.route} className={index % 2 === 0 ? "bg-white" : "bg-muted/40"}>
                      <td className="px-4 py-3.5 sm:px-5">
                        {service ? (
                          <Link
                            href={href(locale, row.route)}
                            className="font-semibold text-ink-900 underline-offset-4 hover:text-brand-700 hover:underline"
                          >
                            {service.name[locale]}
                          </Link>
                        ) : (
                          <span className="font-semibold text-ink-900">{row.route}</span>
                        )}
                      </td>
                      <td className="hidden px-4 py-3.5 text-[12.5px] leading-relaxed text-ink-600 md:table-cell sm:px-5">
                        {row.included[locale]}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-right font-display text-[15px] font-bold text-ink-950 sm:px-5">
                        {row.price}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3 sm:flex-row sm:items-start">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-amber-700" />
            <div className="text-[12.5px] leading-relaxed text-amber-900">
              <p>{c.disclaimer}</p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 font-semibold">
                <ShieldCheck aria-hidden className="size-3.5" />
                {c.warranty}
              </p>
            </div>
          </div>

          {/* Price factors */}
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-950">
                {c.factorsTitle}
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-ink-600">{c.factorsBody}</p>

              <div className="mt-6 rounded-2xl border border-border bg-muted/50 p-5">
                <h3 className="font-display text-[14px] font-bold text-ink-950">
                  {c.ctaTitle}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-600">{c.ctaBody}</p>
                <Link
                  href={href(locale, "contact")}
                  className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-700 hover:underline"
                >
                  {t.actions.getQuote}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </div>
            </div>

            <ul className="space-y-2">
              {priceFactors[locale].map((factor, index) => (
                <li
                  key={factor}
                  className="flex items-start gap-3 rounded-xl border border-border bg-white px-4 py-3"
                >
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-ink-950/[0.05] text-[10.5px] font-bold text-ink-500">
                    {index + 1}
                  </span>
                  <span className="text-[13px] leading-relaxed text-ink-700">{factor}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
