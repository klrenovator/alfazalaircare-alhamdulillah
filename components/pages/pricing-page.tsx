import Link from "next/link";
import { ArrowRight, Check, Info, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { HomeCta } from "@/components/sections/home-cta";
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
  rowsInCategory,
  unitGroups,
  unitTypeLabels,
  type PriceRow,
  type UnitType,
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
    overhaulTitle: "How a chemical overhaul is built",
    overhaulBody:
      "An overhaul is three jobs on the same machine: the unit comes off the wall, the coil is chemically cleaned front and back, and the unit goes back on and is tested. The figure below is the approved package price for that combination — you are not charged the three lines separately on top of it.",
    relocationTitle: "Relocation",
    relocationBody:
      "Moving a unit means dismantling it, carrying it, transporting it and installing it at the new address. Our rate card does not yet carry an approved relocation figure, so we quote it after seeing both addresses instead of publishing a number we would have to change.",
    relocationComponents: [
      "Dismantling at the old address",
      "Labour and moving, counted once",
      "Transportation",
      "Installation at the new address",
    ],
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
      "Prices are in Malaysian Ringgit and cover Kuala Lumpur, Selangor and Putrajaya. Where a machine type or capacity is not on this card — window units and a few larger capacities, for example — we quote it individually rather than publishing a figure we have not approved. Your written quotation is the binding figure.",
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
    overhaulTitle: "Bagaimana overhaul kimia dibina",
    overhaulBody:
      "Overhaul ialah tiga kerja pada mesin yang sama: unit ditanggalkan, gegelung dicuci secara kimia di depan dan belakang, kemudian dipasang semula dan diuji. Angka di bawah ialah harga pakej yang diluluskan untuk gabungan itu — anda tidak dicaj tiga baris itu secara berasingan di atasnya.",
    relocationTitle: "Pindah unit",
    relocationBody:
      "Memindahkan unit bermaksud menanggalkannya, membawanya, mengangkutnya dan memasangnya di alamat baharu. Kad kadar kami belum mempunyai angka pindah yang diluluskan, jadi kami sebut harga selepas melihat kedua-dua alamat dan bukan menerbitkan angka yang kemudian perlu diubah.",
    relocationComponents: [
      "Tanggal unit di alamat lama",
      "Buruh dan pengangkutan barang, dikira sekali",
      "Pengangkutan",
      "Pemasangan di alamat baharu",
    ],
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
      "Harga dalam Ringgit Malaysia dan meliputi Kuala Lumpur, Selangor dan Putrajaya. Jika jenis atau kapasiti mesin tiada dalam kad ini — contohnya unit tingkap dan beberapa kapasiti lebih besar — kami sebut harga secara individu dan bukan menerbitkan angka yang belum diluluskan. Sebut harga bertulis anda ialah angka yang mengikat.",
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
    overhaulTitle: "化学大修是怎么组成的",
    overhaulBody:
      "大修是同一台机器的三项工作：拆下机器、以化学方式清洗盘管正反面、再装回并测试。下方是该组合的核准套餐价 —— 不会在这之上再逐项加收三条费用。",
    relocationTitle: "移机",
    relocationBody:
      "移机包括拆机、搬运、运输与在新地址安装。我们的价目表目前还没有核准的移机金额，所以我们在看过两个地址后报价，而不是公布一个之后必须更改的数字。",
    relocationComponents: [
      "旧地址拆机",
      "人工与搬运，只计一次",
      "运输",
      "新地址安装",
    ],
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
      "价格以马币计，涵盖吉隆坡、雪兰莪与布城。若某机型或匹数不在本价目表上 —— 例如窗式机与部分较大匹数 —— 我们会单独报价，而不是公布未经核准的数字。您手上的书面报价才是具约束力的金额。",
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

function PriceCell({ row, locale }: { row: PriceRow; locale: Locale }) {
  const approved = hasApprovedPrice(row);
  return (
    <td
      className={`whitespace-nowrap px-4 py-2.5 text-right text-[13px] sm:px-5 ${
        approved ? "font-display font-bold text-ink-950" : "italic text-ink-500"
      }`}
    >
      {approved ? priceText(row, locale) : CONTACT_FOR_QUOTATION[locale]}
    </td>
  );
}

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
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{categoryLabels[category][locale]}</caption>
        <thead>
          <tr className="bg-ink-950 text-white">
            <th scope="col" className="px-4 py-3 text-[12.5px] font-semibold sm:px-5">
              {c.colUnit}
            </th>
            <th scope="col" className="px-4 py-3 text-[12.5px] font-semibold sm:px-5">
              {c.colCapacity}
            </th>
            <th scope="col" className="px-4 py-3 text-right text-[12.5px] font-semibold sm:px-5">
              {c.colPrice}
            </th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <GroupRows key={group.unitType} unitType={group.unitType} rows={group.rows} locale={locale} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GroupRows({
  unitType,
  rows,
  locale,
}: {
  unitType: UnitType;
  rows: PriceRow[];
  locale: Locale;
}) {
  return (
    <>
      <tr className="border-t border-border bg-brand-50/60">
        <th
          scope="colgroup"
          colSpan={3}
          className="px-4 py-2 text-left text-[11.5px] font-bold uppercase tracking-wide text-brand-800 sm:px-5"
        >
          {unitTypeLabels[unitType][locale]}
        </th>
      </tr>
      {rows.map((row) => (
        <tr key={`${row.service}-${row.hp}`} className="border-t border-border/70">
          <th
            scope="row"
            colSpan={2}
            className="px-4 py-2.5 text-[12.5px] font-medium text-ink-700 sm:px-5"
          >
            {row.hp} HP
          </th>
          <PriceCell row={row} locale={locale} />
        </tr>
      ))}
    </>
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
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{categoryLabels[category][locale]}</caption>
        <thead>
          <tr className="bg-ink-950 text-white">
            <th scope="col" className="px-4 py-3 text-[12.5px] font-semibold sm:px-5">
              {c.colItem}
            </th>
            <th scope="col" className="hidden px-4 py-3 text-[12.5px] font-semibold sm:table-cell sm:px-5">
              {c.colBasis}
            </th>
            <th scope="col" className="px-4 py-3 text-right text-[12.5px] font-semibold sm:px-5">
              {c.colPrice}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.category}-${row.service}-${row.specification}`} className="border-t border-border first:border-t-0">
              <th scope="row" className="px-4 py-2.5 text-[12.5px] font-medium text-ink-700 sm:px-5">
                {row.service}
              </th>
              <td className="hidden px-4 py-2.5 text-[12px] text-ink-500 sm:table-cell sm:px-5">
                {row.unit}
              </td>
              <PriceCell row={row} locale={locale} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PricingPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const relocationRows = rowsInCategory("Relocation");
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
          <p className="max-w-3xl text-[13px] leading-relaxed text-ink-600">{c.perUnitNote}</p>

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

          {/* Relocation — no approved figure, so no figure */}
          <div id="relocation">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-950 sm:text-2xl">
              {c.relocationTitle}
            </h2>
            <p className="mt-2.5 max-w-3xl text-[13px] leading-relaxed text-ink-600">{c.relocationBody}</p>
            <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <ul className="grid gap-2 sm:grid-cols-2">
                {c.relocationComponents.map((item) => (
                  <li key={item} className="flex items-start gap-2 rounded-xl border border-border bg-muted/40 px-4 py-3 text-[13px] text-ink-700">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col justify-center rounded-2xl border border-brand-200 bg-white px-5 py-4">
                <p className="text-[11.5px] font-semibold uppercase tracking-wide text-ink-500">
                  {categoryLabels.Relocation[locale]}
                </p>
                <p className="mt-1 font-display text-[17px] font-bold text-ink-950">
                  {CONTACT_FOR_QUOTATION[locale]}
                </p>
                <p className="mt-1 text-[12px] text-ink-500">{c.quoteLine}</p>
              </div>
            </div>
            <div className="mt-3 overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">{categoryLabels.Relocation[locale]}</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">{c.colUnit}</th>
                    <th scope="col">{c.colCapacity}</th>
                    <th scope="col">{c.colPrice}</th>
                  </tr>
                </thead>
                <tbody>
                  {relocationRows.map((row) => (
                    <tr key={`${row.unitType}-${row.hp}`} className="border-t border-border first:border-t-0">
                      <th scope="row" className="px-4 py-2.5 text-[12.5px] font-medium text-ink-700 sm:px-5">
                        {row.unitType ? unitTypeLabels[row.unitType][locale] : row.service}
                      </th>
                      <td className="whitespace-nowrap px-4 py-2.5 text-[12.5px] text-ink-600 sm:px-5">
                        {row.hp} HP
                      </td>
                      <PriceCell row={row} locale={locale} />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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

      <HomeCta locale={locale} />
    </>
  );
}
