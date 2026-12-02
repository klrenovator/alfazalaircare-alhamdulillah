import Link from "next/link";
import { ArrowRight, Check, Info, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { HomeCta } from "@/components/sections/home-cta";
import { services } from "@/lib/content";
import { priceFactors, unitPriceTable } from "@/lib/content/pricing";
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
    warranty: "Every job includes a one-month workmanship warranty, written on your quote.",
    notIncluded: "Not included in these figures",
    tableTitle: "Price by unit type and capacity",
    tableBody:
      "The highlights above are the most common jobs. This is the same price list broken down by the unit you actually have — because a 2.0 HP cassette and a 1.0 HP wall unit are not the same afternoon's work.",
    colUnit: "Unit",
    colHp: "Capacity",
    colPrice: "Price",
    policiesTitle: "Three rules that apply to every price on this page",
    policies: [
      "The diagnostic fee is RM 88 and is credited to the bill when the repair goes ahead on the same visit. You are never charged twice for finding out what is wrong.",
      "Repeated cleaning and annual contracts are priced per site after an assessment, not from a list. Send the unit count and we will quote it in writing.",
      "Work booked outside our normal hours — Monday to Saturday, 9am to 7pm — is scheduled in advance and quoted separately. Nothing on this page covers an unscheduled night visit, because we do not offer one.",
    ],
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
    warranty: "Setiap kerja termasuk waranti kerja tangan satu bulan, tertulis dalam sebut harga.",
    notIncluded: "Tidak termasuk dalam angka ini",
    tableTitle: "Harga ikut jenis dan kapasiti unit",
    tableBody:
      "Sorotan di atas ialah kerja paling biasa. Ini senarai harga yang sama, dipecahkan ikut unit yang anda benar-benar ada — kerana cassette 2.0 HP dan unit dinding 1.0 HP bukan kerja satu petang yang sama.",
    colUnit: "Unit",
    colHp: "Kapasiti",
    colPrice: "Harga",
    policiesTitle: "Tiga peraturan yang terpakai pada setiap harga di halaman ini",
    policies: [
      "Fi diagnostik ialah RM 88 dan dikreditkan ke bil apabila pembaikan diteruskan pada lawatan yang sama. Anda tidak dicaj dua kali untuk mengetahui apa yang rosak.",
      "Cucian berulang dan kontrak tahunan dinilai mengikut tapak selepas pemeriksaan, bukan daripada senarai. Beri bilangan unit dan kami akan sebut harga secara bertulis.",
      "Kerja di luar waktu biasa kami — Isnin hingga Sabtu, 9 pagi hingga 7 malam — dijadualkan lebih awal dan disebut harga berasingan. Tiada apa di halaman ini meliputi lawatan malam tanpa temujanji, kerana kami tidak menawarkannya.",
    ],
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
    warranty: "每项工程均附一个月工艺保修，写明在报价单上。",
    notIncluded: "以下费用不包含在内",
    tableTitle: "按机型与匹数计价",
    tableBody:
      "上表是最常见的工程。这里是同一份价目表，按您实际使用的机型细分 —— 因为 2.0 匹天花机与 1.0 匹壁挂机并不是同一个下午的活。",
    colUnit: "机型",
    colHp: "匹数",
    colPrice: "价格",
    policiesTitle: "适用于本页所有价格的三条规则",
    policies: [
      "检测费为 RM 88，若同次上门继续维修，该费用折抵账单。不会因为查出问题而收您两次钱。",
      "定期清洗与年度合约在评估现场后按项目报价，不套用价目表。告知台数，我们会书面报价。",
      "正常时间（周一至周六，上午 9 点至晚上 7 点）以外的工程须提前预约并另行报价。本页任何价格都不包含临时夜间上门，因为我们不提供这类服务。",
    ],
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

          {/* Per-unit price table */}
          <div className="mt-12">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-950">
              {c.tableTitle}
            </h2>
            <p className="mt-2.5 max-w-3xl text-[14px] leading-relaxed text-ink-600">{c.tableBody}</p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {unitPriceTable.map((group) => (
                <div key={group.key} className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
                  <h3 className="bg-ink-950 px-4 py-2.5 font-display text-[13px] font-bold text-white sm:px-5">
                    {group.title[locale]}
                  </h3>
                  <table className="w-full border-collapse text-left">
                    <thead className="sr-only">
                      <tr>
                        <th scope="col">{c.colUnit}</th>
                        <th scope="col">{c.colHp}</th>
                        <th scope="col">{c.colPrice}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.rows.map((row) => (
                        <tr
                          key={`${group.key}-${row.unit.en}-${row.hp}`}
                          className="border-t border-border first:border-t-0"
                        >
                          <th scope="row" className="px-4 py-2.5 text-[12.5px] font-medium text-ink-700 sm:px-5">
                            {row.unit[locale]}
                          </th>
                          <td className="whitespace-nowrap px-2 py-2.5 text-[12.5px] text-ink-500">{row.hp}</td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-right font-display text-[13px] font-bold text-ink-950 sm:px-5">
                            {row.price}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-border bg-muted/50 p-5">
              <h3 className="font-display text-[15px] font-bold text-ink-950">{c.policiesTitle}</h3>
              <ul className="mt-3 space-y-2.5">
                {c.policies.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-700">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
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
