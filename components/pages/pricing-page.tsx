import Link from "next/link";
import { ArrowRight, Check, Info, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PriceGlance } from "@/components/pricing/price-glance";
import { ItemPriceTable, UnitPriceTable } from "@/components/pricing/price-table";
import { JsonLd } from "@/components/json-ld";
import { HomeCta } from "@/components/sections/home-cta";
import { SeeAlso } from "@/components/seo/see-also";
import { GuideLinks } from "@/components/sections/guide-links";
import { guideSet } from "@/lib/content/guides";
import { services } from "@/lib/content";
import { priceFactors } from "@/lib/content/pricing";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { getBreadcrumbSchema, getPricingSchema, graph } from "@/lib/structured-data";
import {
  CONTACT_FOR_QUOTATION,
  categoryLabels,
  hasApprovedPrice,
  headline,
  installationExtrasNote,
  installationInclusions,
  priceListMeta,
  priceText,
  relocationQuotes,
  ringgit,
  spanText,
  rowsInCategory,
  unitGroups,
  unitTypeLabels,
  type PriceRow,
} from "@/lib/pricing";

const copy = {
  en: {
    eyebrow: "Pricing",
    title: "The full price list, in one place",
    description:
      "Every figure below comes from one published rate card — the same card that powers our service pages, calculators and quotations. Priced by unit type and horsepower, with the capacity brackets we actually quote.",
    colUnit: "Unit",
    colCapacity: "Capacity",
    colItem: "Item",
    colSpec: "Applies to",
    colPrice: "Price",
    colBasis: "Basis",
    perUnitNote: "Prices are per unit, for one visit.",
    glanceTitle: "Starting prices",
    glanceNote: "Every figure is the published rate for the smallest machine in that service — the table below carries the rest.",
    glancePerUnit: "per unit · 1.0–1.5 HP",
    glancePerPsi: "per PSI used · R22 to R410A",
    glanceGasLabel: "Gas top-up",
    glanceDiagLabel: "Diagnosis",
    glancePerJob: "per job",
    overhaulTitle: "How a chemical overhaul is built",
    overhaulBody:
      "An overhaul is three jobs on the same machine: the unit comes off the wall, the coil is chemically cleaned front and back, and the unit goes back on and is tested. The figure below is the approved package price for that combination — you are not charged the three lines separately on top of it.",
    relocationTitle: "Relocation",
    relocationBody:
      "A move is three published parts added together: dismantling at the old address priced by horsepower, a flat RM 50 transport charge, and a standard installation at the new address priced by horsepower. Nothing is rounded and nothing is quoted on the day.",
    relocationSamePlace:
      "Reinstalling at the same address is the same job without the transport charge — dismantling plus installation — and we quote it from the same two rows below.",
    relocationComponents: [
      "Dismantling at the old address, by HP",
      "Transportation, RM 50 per move",
      "Installation at the new address, by HP",
    ],
    colDismantle: "Dismantling",
    colTransport: "Transport",
    colInstall: "Installation",
    colTotal: "Total",
    incompleteNote:
      "Where the rate card has no approved figure for one of the three parts, the row asks for a quotation instead of a total.",
    rangeNote:
      "Where one capacity band covers two installation sizes, the installation and the total are shown as a range — the exact figure is the one for your machine.",
    gasTitle: "Gas and troubleshooting",
    gasBody:
      "Gas is charged per PSI actually used, after a leak check — never a flat refill price. Diagnosis fees are fixed and stated before work begins.",
    partsTitle: "Parts and repairs",
    partsBody:
      "Repair prices are ranges because the part and the access decide the figure. We confirm the exact price with you before ordering anything.",
    materialsTitle: "Extra materials",
    materialsBody:
      "Charged per foot, per set or per point at the rates below. Work beyond the standard installation package is quoted from this table before it starts.",
    contractsTitle: "Maintenance contracts",
    contractsBody:
      "Annual packages, priced per year by the number of units covered. Every visit in the package is a normal service at the published rate, scheduled in advance.",
    inclusionsTitle: "What a standard installation includes",
    inclusionsBody:
      "Stated plainly, because a package that promises everything is a package that hides the extras.",
    factorsTitle: "What changes the final price",
    factorsBody:
      "A price that never changes is a price that was not checked. These are the conditions that move the figure, and we confirm every one of them before work starts.",
    ctaTitle: "Want a firm number for your unit?",
    ctaBody:
      "Send a photo and your area on WhatsApp. We will confirm the exact bracket and give you a written price.",
    disclaimer:
      "Prices are in Malaysian Ringgit and cover Kuala Lumpur, Selangor and Putrajaya. Where a machine type or capacity is not on this card — a few larger capacities, for example — we quote it individually rather than publishing a figure we have not approved. Your written quotation is the binding figure.",
    warranty: "Every job includes a one-month workmanship warranty, written on your quote.",
    quoteLine: "Quoted after inspection",
    policiesTitle: "Three rules that apply to every price on this page",
    policies: [
      "One rate card. The price on a service page, in a calculator and on your quotation is read from the same table, so they cannot disagree.",
      "When the rate card carries no approved figure for your machine, we say so and quote it after a look — we do not publish a number we cannot stand behind.",
      "Extra materials are billed at the published per-foot, per-set or per-point rate, and anything not on this page is priced in writing before it is done.",
    ],
  },
  ms: {
    eyebrow: "Harga",
    title: "Senarai harga penuh, di satu tempat",
    description:
      "Setiap angka di bawah datang daripada satu kad kadar rasmi — kad yang sama yang menjana halaman perkhidmatan, kalkulator dan sebut harga kami. Dinilai mengikut jenis unit dan kuasa kuda, dengan kategori kapasiti yang benar-benar kami sebut harga.",
    colUnit: "Unit",
    colCapacity: "Kapasiti",
    colItem: "Item",
    colSpec: "Untuk",
    colPrice: "Harga",
    colBasis: "Asas",
    perUnitNote: "Harga adalah seunit, untuk satu lawatan.",
    glanceTitle: "Harga permulaan",
    glanceNote: "Setiap angka ialah kadar rasmi untuk mesin terkecil dalam perkhidmatan itu — jadual di bawah membawa selebihnya.",
    glancePerUnit: "seunit · 1.0–1.5 HP",
    glancePerPsi: "setiap PSI digunakan · R22 hingga R410A",
    glanceGasLabel: "Tambah gas",
    glanceDiagLabel: "Pemeriksaan",
    glancePerJob: "setiap kerja",
    overhaulTitle: "Bagaimana overhaul kimia dibina",
    overhaulBody:
      "Overhaul ialah tiga kerja pada mesin yang sama: unit ditanggalkan, gegelung dicuci secara kimia di depan dan belakang, kemudian dipasang semula dan diuji. Angka di bawah ialah harga pakej yang diluluskan untuk gabungan itu — anda tidak dicaj tiga baris itu secara berasingan di atasnya.",
    relocationTitle: "Pindah unit",
    relocationBody:
      "Pindah unit ialah tiga bahagian rasmi yang dijumlahkan: penanggalan di alamat lama mengikut kuasa kuda, caj pengangkutan tetap RM 50, dan pemasangan standard di alamat baharu mengikut kuasa kuda. Tiada angka dibundarkan dan tiada harga disebut pada hari kejadian.",
    relocationSamePlace:
      "Memasang semula di alamat yang sama ialah kerja yang sama tanpa caj pengangkutan — penanggalan ditambah pemasangan — dan kami sebut harga daripada dua baris yang sama di bawah.",
    relocationComponents: [
      "Penanggalan di alamat lama, ikut HP",
      "Pengangkutan, RM 50 setiap pindah",
      "Pemasangan di alamat baharu, ikut HP",
    ],
    colDismantle: "Tanggal",
    colTransport: "Angkut",
    colInstall: "Pasang",
    colTotal: "Jumlah",
    incompleteNote:
      "Jika kad kadar tiada angka yang diluluskan untuk salah satu daripada tiga bahagian, baris itu meminta sebut harga dan bukan jumlah.",
    rangeNote:
      "Jika satu kategori kapasiti meliputi dua saiz pemasangan, pemasangan dan jumlahnya ditunjukkan sebagai julat — angka tepat ialah angka untuk mesin anda.",
    gasTitle: "Gas dan penyelesaian masalah",
    gasBody:
      "Gas dicaj per PSI yang benar-benar digunakan, selepas semakan kebocoran — bukan harga isi penuh yang rata. Fi diagnosis adalah tetap dan dinyatakan sebelum kerja bermula.",
    partsTitle: "Alat ganti dan pembaikan",
    partsBody:
      "Harga pembaikan berbentuk julat kerana alat ganti dan akses menentukan angka. Kami sahkan harga tepat dengan anda sebelum memesan apa-apa.",
    materialsTitle: "Bahan tambahan",
    materialsBody:
      "Dicaj setiap kaki, setiap set atau setiap titik pada kadar di bawah. Kerja melebihi pakej pemasangan standard disebut harga daripada jadual ini sebelum bermula.",
    contractsTitle: "Kontrak penyelenggaraan",
    contractsBody:
      "Pakej tahunan, dinilai setahun mengikut bilangan unit yang dilindungi. Setiap lawatan dalam pakej ialah servis biasa pada kadar rasmi, dijadualkan lebih awal.",
    inclusionsTitle: "Apa yang termasuk dalam pemasangan standard",
    inclusionsBody:
      "Dinyatakan dengan jelas, kerana pakej yang menjanjikan segala-galanya ialah pakej yang menyembunyikan caj tambahan.",
    factorsTitle: "Apa yang mengubah harga akhir",
    factorsBody:
      "Harga yang tidak pernah berubah ialah harga yang tidak diperiksa. Ini syarat yang menggerakkan angka, dan kami sahkan setiap satunya sebelum kerja bermula.",
    ctaTitle: "Mahu angka tetap untuk unit anda?",
    ctaBody:
      "Hantar gambar dan kawasan anda di WhatsApp. Kami sahkan kategori tepat dan beri harga bertulis.",
    disclaimer:
      "Harga dalam Ringgit Malaysia dan meliputi Kuala Lumpur, Selangor dan Putrajaya. Jika jenis atau kapasiti mesin tiada dalam kad ini — contohnya beberapa kapasiti lebih besar — kami sebut harga secara individu dan bukan menerbitkan angka yang belum diluluskan. Sebut harga bertulis anda ialah angka yang mengikat.",
    warranty: "Setiap kerja termasuk waranti kerja tangan satu bulan, tertulis dalam sebut harga.",
    quoteLine: "Disebut harga selepas pemeriksaan",
    policiesTitle: "Tiga peraturan yang terpakai pada setiap harga di halaman ini",
    policies: [
      "Satu kad kadar. Harga di halaman perkhidmatan, dalam kalkulator dan dalam sebut harga anda dibaca daripada jadual yang sama, jadi ia tidak boleh bercanggah.",
      "Apabila kad kadar tiada angka yang diluluskan untuk mesin anda, kami nyatakan dan sebut harga selepas pemeriksaan — kami tidak menerbitkan angka yang tidak dapat kami pertahankan.",
      "Bahan tambahan dicaj pada kadar rasmi setiap kaki, setiap set atau setiap titik, dan apa-apa yang tiada di halaman ini disebut harga secara bertulis sebelum dibuat.",
    ],
  },
  zh: {
    eyebrow: "价格",
    title: "完整价目表，集中在一个页面",
    description:
      "以下每个数字都来自同一份公开价目表 —— 也就是驱动服务页、估算器与报价单的同一份表。按机型与匹数计价，只列出我们实际报价的匹数档。",
    colUnit: "机型",
    colCapacity: "匹数",
    colItem: "项目",
    colSpec: "适用",
    colPrice: "价格",
    colBasis: "计费方式",
    perUnitNote: "价格为每台、单次上门的费用。",
    glanceTitle: "起价",
    glanceNote: "每个数字都是该项服务里最小机型的公开价格 —— 其余的在下方表格。",
    glancePerUnit: "每台 · 1.0–1.5 HP",
    glancePerPsi: "每使用 1 PSI · R22 至 R410A",
    glanceGasLabel: "冷媒加注",
    glanceDiagLabel: "故障检测",
    glancePerJob: "每次上门",
    overhaulTitle: "化学大修是怎么组成的",
    overhaulBody:
      "大修是同一台机器的三项工作：拆下机器、以化学方式清洗盘管正反面、再装回并测试。下方是该组合的核准套餐价 —— 不会在这之上再逐项加收三条费用。",
    relocationTitle: "移机",
    relocationBody:
      "移机是三项公开费用相加：旧地址按匹数的拆机费、固定 RM 50 的运输费，以及新地址按匹数的标准安装费。不四舍五入，也不在当天才报价。",
    relocationSamePlace:
      "在同一地址重新安装，就是同样的工程但不收运输费 —— 拆机加安装 —— 我们依下面同样的两行报价。",
    relocationComponents: [
      "旧地址拆机（按匹数）",
      "运输费，每次 RM 50",
      "新地址安装（按匹数）",
    ],
    colDismantle: "拆机",
    colTransport: "运输",
    colInstall: "安装",
    colTotal: "合计",
    incompleteNote:
      "若三项中任何一项没有核准金额，该行会请您索取报价，而不是给出合计。",
    rangeNote:
      "若同一档匹数涵盖两种安装尺寸，安装费与合计会以区间表示 —— 精确金额以您机器的尺寸为准。",
    gasTitle: "冷媒与故障排查",
    gasBody:
      "冷媒按实际使用的 PSI 计费，先做检漏 —— 不是固定的整机充注价。诊断费为固定金额，并在动工前说明。",
    partsTitle: "零件与维修",
    partsBody:
      "维修价格以区间表示，因为零件与现场条件决定最终金额。订购任何零件前我们都会先与您确认确切价格。",
    materialsTitle: "额外材料",
    materialsBody:
      "按下方费率以每英尺、每套或每点计费。超出标准安装套餐的工程，会在动工前依此表报价。",
    contractsTitle: "保养合约",
    contractsBody:
      "年度套餐，按保障台数每年计价。套餐内的每次上门都是按公开费率的常规保养，提前排期。",
    inclusionsTitle: "标准安装包含什么",
    inclusionsBody:
      "写清楚，因为承诺一切的套餐，往往就是把额外收费藏起来的套餐。",
    factorsTitle: "什么会改变最终价格",
    factorsBody:
      "从不改变的价格，就是从未核对过的价格。以下是会影响金额的条件，每一项都会在动工前与您确认。",
    ctaTitle: "想知道您这台机器的确切价格？",
    ctaBody: "用 WhatsApp 传照片与地区给我们。我们会确认正确档位并给出书面价格。",
    disclaimer:
      "价格以马币计，涵盖吉隆坡、雪兰莪与布城。若某机型或匹数不在本价目表上 —— 例如部分较大匹数 —— 我们会单独报价，而不是公布未经核准的数字。您手上的书面报价才是具约束力的金额。",
    warranty: "每项工程均附一个月工艺保修，写明在报价单上。",
    quoteLine: "看场后报价",
    policiesTitle: "适用于本页所有价格的三条规则",
    policies: [
      "只有一份价目表。服务页、估算器与您的报价单都读取同一张表，因此不可能互相矛盾。",
      "当价目表对您的机器没有核准金额时，我们会明说并在看场后报价 —— 不会公布一个无法负责的数字。",
      "额外材料按公开的每英尺、每套或每点费率计费；本页未列出的项目，会在施工前书面报价。",
    ],
  },
} as const;

/** Unit-shaped categories render one table each, grouped by equipment shape. */
const unitCategories = [
  "Normal Servicing",
  "Chemical Wash",
  "Chemical Overhaul",
  "New Installation",
  "Dismantling",
] as const;

/** Item-shaped categories render a flat table of item, basis and price. */
const itemCategories = ["Gas & Troubleshooting", "Parts & Repairs", "PCB", "Compressor"] as const;

const routeFor: Record<string, Parameters<typeof href>[1]> = {
  "Normal Servicing": "servicing",
  "Chemical Wash": "chemicalWash",
  "Chemical Overhaul": "chemicalOverhaul",
  "New Installation": "installation",
  "Gas & Troubleshooting": "gasTopUp",
  "Parts & Repairs": "repair",
  PCB: "repair",
  Compressor: "repair",
  Dismantling: "installation",
};

function UnitTable({
  category,
  locale,
  c,
}: {
  category: string;
  locale: Locale;
  c: (typeof copy)[Locale];
}) {
  const groups = unitGroups(category);
  if (!groups.length) return null;

  return (
    <UnitPriceTable
      groups={groups}
      locale={locale}
      caption={categoryLabels[category][locale]}
      labels={{ unit: c.colUnit, capacity: c.colCapacity, price: c.colPrice }}
    />
  );
}

function ItemTable({
  category,
  locale,
  c,
}: {
  category: string;
  locale: Locale;
  c: (typeof copy)[Locale];
}) {
  const rows = rowsInCategory(category);
  if (!rows.length) return null;

  return (
    <ItemPriceTable
      rows={rows}
      locale={locale}
      caption={categoryLabels[category][locale]}
      labels={{ item: c.colItem, basis: c.colBasis, price: c.colPrice }}
    />
  );
}

const installCallout = {
  en: {
    title: "Installing five units or more?",
    body: "The installation charge takes the same ladder: 5% at 5–9 units, 10% at 10–19, 15% at 20–49, 20% at 50–99 and 25% from 100. Wall-mounted and ceiling cassette count together, and materials stay at published rates.",
    cta: "See bulk installation rates",
  },
  ms: {
    title: "Memasang lima unit atau lebih?",
    body: "Caj pemasangan menerima tangga yang sama: 5% pada 5–9 unit, 10% pada 10–19, 15% pada 20–49, 20% pada 50–99 dan 25% dari 100. Unit dinding dan cassette dikira bersama, dan bahan kekal pada kadar diterbitkan.",
    cta: "Lihat kadar pemasangan pukal",
  },
  zh: {
    title: "要装五台或更多？",
    body: "安装费走同一条阶梯：5–9 台 5%、10–19 台 10%、20–49 台 15%、50–99 台 20%、100 台起 25%。壁挂机与天花机合并计算，材料按公布价。",
    cta: "查看批量安装价",
  },
} as const;

const bulkCallout = {
  en: {
    title: "Servicing a whole building?",
    body: "From 20 units the tier is 15% off: RM 102 per unit for a normal service and RM 136 for a chemical wash on a 1.0–1.5 HP wall unit, then 20% at 50–99 and 25% from 100 units, where a written quotation confirms the job.",
    cta: "See bulk servicing rates",
  },
  ms: {
    title: "Menservis seluruh bangunan?",
    body: "Dari 20 unit lapisan ialah 15% diskaun: RM 102 seunit untuk servis biasa dan RM 136 untuk cuci kimia pada unit dinding 1.0–1.5 HP, kemudian 20% pada 50–99 dan 25% dari 100 unit, dengan sebut harga bertulis mengesahkan kerja.",
    cta: "Lihat kadar servis pukal",
  },
  zh: {
    title: "要保养整栋楼？",
    body: "从 20 台起为 15% 折扣：1.0–1.5 HP 壁挂机常规保养 RM 102／台、化学清洗 RM 136／台；50–99 台 20%，100 台起 25%，并以书面报价确认。",
    cta: "查看批量保养价格",
  },
};

export function PricingPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];
  /** A figure, or the quotation line — the header strip never shows a blank. */
  const figure = (row: PriceRow | null) =>
    row && hasApprovedPrice(row) ? priceText(row, locale) : CONTACT_FOR_QUOTATION[locale];

  /**
   * The six starting figures, straight from `headline` in lib/pricing. Each card
   * jumps to the table it was read from, so the number is never more than one
   * tap away from the row that explains it.
   */
  // Gas is sold per PSI, and the three refrigerants differ (2.50 to 3.00), so
  // the card states the range rather than one refrigerant's rate.
  const psiRows = rowsInCategory("Gas & Troubleshooting").filter(
    (row) => /psi/i.test(row.unit) && hasApprovedPrice(row),
  );
  const gasFigure = psiRows.length
    ? `RM ${Math.min(...psiRows.map((row) => row.priceFrom)).toFixed(2)}–${Math.max(
        ...psiRows.map((row) => row.priceTo ?? row.priceFrom),
      ).toFixed(2)}`
    : figure(headline.gasTopUp);

  const glanceItems = [
    {
      label: categoryLabels["Normal Servicing"][locale],
      price: figure(headline.servicing),
      note: c.glancePerUnit,
      href: "#normal-servicing",
    },
    {
      label: categoryLabels["Chemical Wash"][locale],
      price: figure(headline.chemicalWash),
      note: c.glancePerUnit,
      href: "#chemical-wash",
    },
    {
      label: categoryLabels["Chemical Overhaul"][locale],
      price: figure(headline.chemicalOverhaul),
      note: c.glancePerUnit,
      href: "#chemical-overhaul",
    },
    {
      label: categoryLabels["New Installation"][locale],
      price: figure(headline.installation),
      note: c.glancePerUnit,
      href: "#new-installation",
    },
    {
      label: c.glanceGasLabel,
      price: gasFigure,
      note: c.glancePerPsi,
      href: "#gas-troubleshooting",
    },
    {
      label: c.glanceDiagLabel,
      price: figure(headline.troubleshooting),
      note: c.glancePerJob,
      href: "#gas-troubleshooting",
    },
  ];

  // The price questions, in long form. These four posts are where the "why is
  // it this much" answers actually live, so the table does not have to carry
  // the whole argument.
  const priceGuides = guideSet("pricing");
  const guidesHeading =
    locale === "en"
      ? "How these prices are worked out"
      : locale === "ms"
        ? "Cara harga ini dikira"
        : "这些价格是怎么算出来的";
  const guidesIntro =
    locale === "en"
      ? "Where each figure comes from, what pushes it up or down, and when a cheaper quote is actually a repeat visit."
      : locale === "ms"
        ? "Dari mana setiap angka datang, apa yang menaikkan atau menurunkannya, dan bila sebut harga yang lebih murah sebenarnya bermakna lawatan berulang."
        : "每个数字从哪来、什么会让它升或降，以及什么时候更便宜的报价其实是第二次上门。";
  const materialRows = rowsInCategory("Extra Materials");
  const contractRows = rowsInCategory("Maintenance Contracts");

  const offers = [
    { key: "servicing", row: headline.servicing, route: "servicing" as const },
    { key: "chemical-wash", row: headline.chemicalWash, route: "chemicalWash" as const },
    { key: "chemical-overhaul", row: headline.chemicalOverhaul, route: "chemicalOverhaul" as const },
    { key: "installation", row: headline.installation, route: "installation" as const },
    { key: "gas", row: headline.gasTopUp, route: "gasTopUp" as const },
    { key: "troubleshooting", row: headline.troubleshooting, route: "repair" as const },
  ].filter((offer) => offer.row !== null);

  return (
    <>
      <JsonLd
        id="pricing-schema"
        data={graph([
          getPricingSchema({
            locale,
            path: href(locale, "pricing"),
            offers: offers.map((offer) => {
              const service = services.find((item) => item.route === offer.route);
              return {
                name: service ? service.name[locale] : offer.key,
                description: categoryLabels[offer.row!.category][locale],
                price: offer.row!.priceFrom,
                unit: offer.row!.unit,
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
        <div className="container-page space-y-12">
          {/* Prices first: six figures, then the argument. */}
          <div>
            <h2 className="font-display text-lg font-extrabold tracking-tight text-ink-950 sm:text-xl">
              {c.glanceTitle}
            </h2>
            <PriceGlance items={glanceItems} className="mt-4" />
            <p className="mt-3 max-w-3xl text-[12.5px] leading-relaxed text-ink-500">
              {c.glanceNote} {c.perUnitNote}
            </p>
          </div>

          {unitCategories.map((category) => (
            <div key={category} id={category.toLowerCase().replace(/\s+/g, "-")}>
              <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-950 sm:text-2xl">
                {routeFor[category] ? (
                  <Link
                    href={href(locale, routeFor[category])}
                    className="underline-offset-4 hover:text-brand-700 hover:underline"
                  >
                    {categoryLabels[category][locale]}
                  </Link>
                ) : (
                  categoryLabels[category][locale]
                )}
              </h2>
              <div className="mt-4">
                <UnitTable category={category} locale={locale} c={c} />
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-brand-200 bg-brand-50/60 p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-[15px] font-extrabold text-ink-950">
                  {bulkCallout[locale].title}
                </p>
                <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-ink-600">
                  {bulkCallout[locale].body}
                </p>
              </div>
              <Link
                href={href(locale, "bulkServicing")}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-brand-700"
              >
                {bulkCallout[locale].cta}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-muted/30 p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-[15px] font-extrabold text-ink-950">
                  {installCallout[locale].title}
                </p>
                <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-ink-600">
                  {installCallout[locale].body}
                </p>
              </div>
              <Link
                href={href(locale, "bulkInstallation")}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-brand-600 bg-white px-4 py-2.5 text-[12.5px] font-semibold text-brand-800 transition hover:bg-brand-50"
              >
                {installCallout[locale].cta}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>
            </div>
          </div>

          {/* Installation inclusions */}
          <div className="rounded-2xl border border-brand-200 bg-brand-50/50 p-5 sm:p-6">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-950">
              {c.inclusionsTitle}
            </h2>
            <p className="mt-2 max-w-3xl text-[13px] leading-relaxed text-ink-700">{c.inclusionsBody}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {installationInclusions[locale].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13px] text-ink-800">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-3xl text-[12.5px] leading-relaxed text-ink-600">
              {installationExtrasNote[locale]}
            </p>
          </div>

          {/* Overhaul composition */}
          <div>
            <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-950 sm:text-2xl">
              {c.overhaulTitle}
            </h2>
            <p className="mt-2.5 max-w-3xl text-[13px] leading-relaxed text-ink-600">{c.overhaulBody}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3">
              {["Dismantling", "Chemical Wash", "Reinstallation"].map((key) => (
                <li key={key} className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-[13px] text-ink-700">
                  {categoryLabels[key][locale]}
                </li>
              ))}
            </ul>
          </div>

          {/* Relocation — dismantling + RM 50 transport + installation, all approved */}
          <div id="relocation">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-950 sm:text-2xl">
              {c.relocationTitle}
            </h2>
            <p className="mt-2.5 max-w-3xl text-[13px] leading-relaxed text-ink-600">{c.relocationBody}</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {c.relocationComponents.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-border bg-muted/40 px-4 py-3 text-[13px] text-ink-700"
                >
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-white shadow-soft">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">{categoryLabels.Relocation[locale]}</caption>
                <thead>
                  <tr className="bg-ink-950 text-white">
                    <th scope="col" className="px-4 py-3 text-[12px] font-semibold sm:px-5">
                      {c.colUnit}
                    </th>
                    <th scope="col" className="px-4 py-3 text-[12px] font-semibold sm:px-5">
                      {c.colCapacity}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right text-[12px] font-semibold sm:px-5">
                      {c.colDismantle}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right text-[12px] font-semibold sm:px-5">
                      {c.colTransport}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right text-[12px] font-semibold sm:px-5">
                      {c.colInstall}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right text-[12px] font-semibold sm:px-5">
                      {c.colTotal}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {relocationQuotes().map((quote) => (
                    <tr key={`${quote.unitType}-${quote.hp}`} className="border-t border-border">
                      <th scope="row" className="px-4 py-2.5 text-[12.5px] font-medium text-ink-700 sm:px-5">
                        {unitTypeLabels[quote.unitType][locale]}
                      </th>
                      <td className="whitespace-nowrap px-4 py-2.5 text-[12.5px] text-ink-600 sm:px-5">
                        {quote.hp} HP
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5 text-right text-[12.5px] text-ink-700 sm:px-5">
                        {quote.dismantling ? priceText(quote.dismantling, locale) : "—"}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5 text-right text-[12.5px] text-ink-700 sm:px-5">
                        {ringgit(quote.transport)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5 text-right text-[12.5px] text-ink-700 sm:px-5">
                        {spanText(quote.installations.map((row) => row.priceFrom))}
                      </td>
                      <td
                        className={`whitespace-nowrap px-4 py-2.5 text-right text-[12.5px] sm:px-5 ${
                          quote.complete ? "font-display font-bold text-ink-950" : "italic text-ink-500"
                        }`}
                      >
                        {quote.complete
                          ? spanText([quote.totalMin, quote.totalMax])
                          : CONTACT_FOR_QUOTATION[locale]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 max-w-3xl text-[12.5px] leading-relaxed text-ink-600">
              {c.relocationSamePlace}
            </p>
            <p className="mt-1.5 text-[11.5px] text-ink-500">{c.incompleteNote}</p>
            <p className="mt-1 text-[11.5px] text-ink-500">{c.rangeNote}</p>
          </div>

          {itemCategories.map((category) => (
            <div key={category} id={category.toLowerCase().replace(/[^a-z]+/g, "-")}>
              <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-950 sm:text-2xl">
                {categoryLabels[category][locale]}
              </h2>
              <p className="mt-2.5 max-w-3xl text-[13px] leading-relaxed text-ink-600">
                {category === "Gas & Troubleshooting"
                  ? c.gasBody
                  : category === "Parts & Repairs"
                    ? c.partsBody
                    : ""}
              </p>
              <div className="mt-4">
                <ItemTable category={category} locale={locale} c={c} />
              </div>
            </div>
          ))}

          {/* Extra materials */}
          <div id="extra-materials">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-950 sm:text-2xl">
              {c.materialsTitle}
            </h2>
            <p className="mt-2.5 max-w-3xl text-[13px] leading-relaxed text-ink-600">{c.materialsBody}</p>
            <div className="mt-4">
              <ItemTable category="Extra Materials" locale={locale} c={c} />
            </div>
            <p className="mt-2 text-[11.5px] text-ink-500">
              {materialRows.length} {locale === "ms" ? "kadar diterbitkan" : locale === "zh" ? "项公开费率" : "published rates"}
            </p>
          </div>

          {/* Maintenance contracts */}
          <div id="maintenance-contracts">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-950 sm:text-2xl">
              {c.contractsTitle}
            </h2>
            <p className="mt-2.5 max-w-3xl text-[13px] leading-relaxed text-ink-600">{c.contractsBody}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {contractRows.map((row) => (
                <div key={row.service} className="rounded-2xl border border-border bg-white p-5 shadow-soft">
                  <p className="text-[11.5px] font-semibold uppercase tracking-wide text-brand-700">
                    {row.specification}
                  </p>
                  <h3 className="mt-1 font-display text-[15px] font-bold text-ink-950">{row.service}</h3>
                  <p className="mt-2 font-display text-2xl font-extrabold text-ink-950">
                    {priceText(row, locale)}
                  </p>
                  <p className="mt-1 text-[11.5px] text-ink-500">{row.unit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-muted/50 p-5">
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

          <div className="flex flex-col gap-2.5 rounded-xl border border-brand-200 bg-brand-50/70 px-4 py-3 sm:flex-row sm:items-start">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <div className="text-[12.5px] leading-relaxed text-ink-700">
              <p>{c.disclaimer}</p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 font-semibold">
                <ShieldCheck aria-hidden className="size-3.5" />
                {c.warranty}
              </p>
              <p className="mt-1.5 text-[11.5px] text-ink-500">
                {priceListMeta.currency} · {priceListMeta.coverage} ·{" "}
                {locale === "ms" ? "dikemas kini" : locale === "zh" ? "更新于" : "updated"} {priceListMeta.retrieved}
              </p>
            </div>
          </div>

          {/* Price factors */}
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-950">
                {c.factorsTitle}
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-ink-600">{c.factorsBody}</p>

              <div className="mt-6 rounded-2xl border border-border bg-muted/50 p-5">
                <h3 className="font-display text-[14px] font-bold text-ink-950">{c.ctaTitle}</h3>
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

      <section className="border-t border-border bg-white py-12 sm:py-14">
        <div className="container-page">
          <GuideLinks
            locale={locale}
            posts={priceGuides}
            heading={guidesHeading}
            description={guidesIntro}
            className=""
          />
          {/* Installation priced by capacity, on its own page. */}
          <SeeAlso
            locale={locale}
            className="mt-8"
            links={[
              {
                href: href(locale, "whatsIncluded"),
                label:
                  locale === "zh"
                    ? "价格包含什么：逐项说明"
                    : locale === "ms"
                      ? "Apa yang termasuk dalam harga"
                      : "What the price includes, item by item",
              },
              {
                href: href(locale, "installByCapacity"),
                label:
                  locale === "zh"
                    ? "安装价格：按匹数逐个区间"
                    : locale === "ms"
                      ? "Harga pemasangan mengikut kapasiti"
                      : "Installation price by capacity",
              },
            ]}
          />
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
