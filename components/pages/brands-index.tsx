import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import type { Faq } from "@/lib/content/types";
import { publishedBrands } from "@/lib/content/brands";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { JsonLd } from "@/components/json-ld";
import { getFaqSchema, graph } from "@/lib/structured-data";

const copy = {
  en: {
    eyebrow: "Brands",
    title: "Air-Cond Brands We Service & Install",
    description:
      "Every brand on this page is one we work on regularly, with parts we can actually get. Each page says what usually goes wrong first on that brand, what the installation has to get right, and how long a repair takes.",
    tier1: "Most common brands",
    tier2: "Common brands",
    tier3: "Also serviced",
    read: "Read the brand page",
    howTitle: "How brands actually differ in practice",
    how: [
      "The compressor and the control board are four-fifths of every repair bill, and both differ brand by brand far more than the casing does. A Daikin outdoor board and a Midea outdoor board do different jobs in different ways, and a technician who has not opened both will misread the fault codes on one of them.",
      "Part availability is the other half of the story. For the popular Japanese and Malaysian-assembled brands, fan motors, PCBs, capacitor packs and remote receivers are usually on a shelf in Klang Valley the same week. For thinner-selling brands the part may be a two-week indent, which is why we quote the wait before we take the job rather than after.",
      "Installation quality decides how long any of them last. Flaring done to the wrong torque, a vacuum that stopped at five minutes, or a drain that runs uphill will shorten the life of a top-tier unit as surely as a cheap one. On every brand page we say what that model is sensitive to, because the same mistake does not cost every brand the same.",
    ],
    partsTitle: "Where the parts come from",
    parts: [
      "We buy from authorised distributors and from specialist air-conditioning part suppliers in Puchong, Klang and Kuala Lumpur. Every part we fit carries a receipt, and you get the old part back unless it is a sealed compressor exchange.",
      "Genuine parts cost more and last longer. Compatible parts are sometimes the only option for older models, and we say so at the quote stage — that is a decision you should make with the price in front of you, not after the unit is open.",
      "If a part is unavailable we tell you that too, and we will not leave a unit half-repaired to make the visit look successful. A written no is more useful than a guess.",
    ],
    faqTitle: "Brand questions",
    faqs: [
      { question: "Do you service every brand you list?", answer: "Yes. The brands on this page are the ones we work on with parts we can source. If your brand is not listed, send the model number and we will tell you honestly whether we can help." },
      { question: "Does the brand change the price?", answer: "The service prices are the same across brands — chemical wash from RM 160, overhaul from RM 640, troubleshooting from RM 120. Repair prices differ because the part differs. A compressor or control board quote is always given in writing before work starts." },
      { question: "Can you service VRF or VRV systems?", answer: "No. We work on split units — wall-mounted, cassette, ceiling-suspended and floor-standing. If your building runs a VRF outdoor unit, we will tell you and point you to a contractor who handles it." },
    ],
    note: "We do not service VRF or VRV systems. If you are not sure which brand you have, send a photo of the indoor unit's nameplate and we will identify it.",
  },
  ms: {
    eyebrow: "Jenama",
    title: "Jenama Aircond Yang Kami Servis & Pasang",
    description:
      "Setiap jenama di halaman ini ialah jenama yang kami kerjakan secara berkala, dengan alat ganti yang benar-benar boleh diperoleh. Setiap halaman menyatakan apa yang biasanya rosak dahulu pada jenama itu, apa yang pemasangan mesti betulkan, dan berapa lama pembaikan mengambil masa.",
    tier1: "Jenama paling biasa",
    tier2: "Jenama biasa",
    tier3: "Juga diservis",
    read: "Baca halaman jenama",
    howTitle: "Bezanya jenama dalam amalan sebenar",
    how: [
      "Kompresor dan papan kawalan menyumbang empat per lima kos pembaikan, dan kedua-duanya berbeza antara jenama lebih daripada rupa luarannya. Papan luar Daikin dan papan luar Midea melakukan kerja yang berbeza dengan cara berbeza, dan juruteknik yang belum membuka kedua-duanya akan salah membaca kod kerosakan pada salah satunya.",
      "Ketersediaan alat ganti ialah separuh lagi cerita. Bagi jenama Jepun dan jenama pemasangan Malaysia yang popular, motor kipas, PCB, pek kapasitor dan penerima alat kawalan biasanya ada dalam stok di Lembah Klang pada minggu yang sama. Bagi jenama yang kurang terjual, alat ganti mungkin tempahan dua minggu — sebab itu kami beritahu tempoh tunggu sebelum mengambil kerja, bukan selepasnya.",
      "Kualiti pemasangan menentukan berapa lama mana-mana jenama bertahan. Flaring yang diketatkan dengan tork salah, vakum yang berhenti pada lima minit, atau saliran yang menaik akan memendekkan hayat unit terbaik sama seperti unit murah. Pada setiap halaman jenama kami nyatakan apa yang model itu sensitif, kerana kesilapan yang sama tidak merugikan setiap jenama sama banyak.",
    ],
    partsTitle: "Dari mana alat ganti diperoleh",
    parts: [
      "Kami membeli daripada pengedar sah dan pembekal alat ganti penghawa dingin khusus di Puchong, Klang dan Kuala Lumpur. Setiap alat ganti yang kami pasang ada resit, dan alat ganti lama dipulangkan kepada anda kecuali ia pertukaran kompresor tertutup.",
      "Alat ganti tulen lebih mahal dan lebih tahan lama. Alat ganti serasi kadang-kadang satu-satunya pilihan untuk model lama, dan kami nyatakan perkara itu semasa sebut harga — itu keputusan anda dengan harga di depan mata, bukan selepas unit dibuka.",
      "Jika alat ganti tiada stok kami beritahu juga, dan kami tidak akan meninggalkan unit separuh siap supaya lawatan nampak berjaya. Jawapan bertulis yang menolak lebih berguna daripada tekaan.",
    ],
    faqTitle: "Soalan jenama",
    faqs: [
      { question: "Adakah anda menservis setiap jenama yang disenaraikan?", answer: "Ya. Jenama di halaman ini ialah jenama yang kami kerjakan dengan alat ganti yang boleh diperoleh. Jika jenama anda tiada dalam senarai, hantar nombor model dan kami akan beritahu dengan jujur sama ada kami boleh membantu." },
      { question: "Adakah jenama mengubah harga?", answer: "Harga servis sama untuk semua jenama — cuci kimia dari RM 160, overhaul dari RM 640, penyelesaian masalah dari RM 120. Harga pembaikan berbeza kerana alat gantinya berbeza. Sebut harga kompresor atau papan kawalan sentiasa diberikan secara bertulis sebelum kerja bermula." },
      { question: "Bolehkah anda menservis sistem VRF atau VRV?", answer: "Tidak. Kami mengendalikan unit split — dinding, cassette, gantung siling dan berdiri lantai. Jika bangunan anda menggunakan unit luar VRF, kami akan beritahu anda dan cadangkan kontraktor yang mengendalikannya." },
    ],
    note: "Kami tidak menservis sistem VRF atau VRV. Jika anda tidak pasti jenama anda, hantar gambar plat nama unit dalaman dan kami akan mengenal pastinya.",
  },
  zh: {
    eyebrow: "品牌",
    title: "我们保养与安装的空调品牌",
    description:
      "这一页上的每一个品牌，都是我们经常处理、而且真的拿得到零件的。每个品牌页都说明该牌子通常先坏什么、安装必须做对什么，以及维修大概要多久。",
    tier1: "最常见品牌",
    tier2: "常见品牌",
    tier3: "同样有服务",
    read: "查看品牌页",
    howTitle: "品牌之间真正的差别在哪里",
    how: [
      "压缩机和电控板占了维修账单的五分之四，而这两样在不同品牌之间的差别，远比外壳大得多。大金的室外电控板和美的的室外电控板用不同方式做不同的事，没拆过两者的师傅，总会在其中一台上看错故障码。",
      "另一半是零件供应。热门的日本品牌和马来西亚组装品牌，风扇马达、PCB、电容组和遥控接收器通常当周就在巴生谷有货；销量较少的品牌，零件可能要订货两周。所以我们先报价、先说等多久，才接这一单。",
      "安装质量决定任何品牌能用多久。扩口扭力不对、抽真空只抽了五分钟、排水管往上走，都能把顶级机组的寿命缩短到和便宜机一样。每个品牌页都会写明该型号对什么最敏感，因为同一个错误，并不是每个牌子都付出同样的代价。",
    ],
    partsTitle: "零件从哪里来",
    parts: [
      "我们向授权代理，以及蒲种、巴生和吉隆坡的空调零件专供商采购。每一个装上去的零件都有单据，旧零件会交还给你，除非是密封压缩机的交换件。",
      "原厂件更贵，但更耐用。旧机型有时只剩兼容件可用，这一点我们在报价阶段就会说明——这个决定应该在你看到价格之后做，而不是等机器拆开了才告诉你。",
      "零件没货我们也会直说，不会为了这一次上门看起来成功而留一台修到一半的机器。一句写清楚的“做不了”，比猜一个答案有用。",
    ],
    faqTitle: "品牌常见问题",
    faqs: [
      { question: "名单上的每个品牌你们都做吗？", answer: "都做。这一页列的是我们经常处理、而且拿得到零件的品牌。如果你的牌子不在名单上，把型号发给我们，我们会老实告诉你能不能帮上忙。" },
      { question: "品牌会影响价格吗？", answer: "保养价格各个品牌一样——化学清洗从 RM 160 起、化学大修从 RM 640 起、故障排查从 RM 120 起。维修价格不同是因为零件不同。压缩机或电控板的报价，一律在开工前以书面给出。" },
      { question: "你们做 VRF 或 VRV 系统吗？", answer: "不做。我们只做分体机——壁挂、嵌入式、吊顶式和落地式。如果整栋楼用的是 VRF 室外机，我们会直说，并介绍做这类系统的承包商。" },
    ],
    note: "我们不服务 VRF / VRV 系统。如果不确定自己是哪个牌子，拍一张室内机铭牌的照片给我们，我们来认。",
  },
} as const;

export function BrandsIndexPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const base = href(locale, "brands");

  const groups: { label: string; items: typeof publishedBrands }[] = [
    { label: c.tier1, items: publishedBrands.filter((brand) => brand.tier === 1) },
    { label: c.tier2, items: publishedBrands.filter((brand) => brand.tier === 2) },
    { label: c.tier3, items: publishedBrands.filter((brand) => brand.tier === 3) },
  ].filter((group) => group.items.length > 0);

  const faqSchema = getFaqSchema(c.faqs as unknown as Faq[], base);

  return (
    <>
      <JsonLd id="brands-faq" data={graph([faqSchema])} />
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: c.eyebrow },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          {groups.map((group) => (
            <div key={group.label} className="mb-10 last:mb-0">
              <h2 className="font-display text-lg font-bold text-ink-950">{group.label}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((brand) => (
                  <li key={brand.slug}>
                    <Link
                      href={`${base}/${brand.slug}`}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-4 transition hover:border-brand-200 hover:shadow-sm"
                    >
                      <div>
                        <p className="font-display text-[15px] font-bold text-ink-950">
                          {brand.name}
                        </p>
                        <p className="mt-1 text-[12px] uppercase tracking-[0.1em] text-ink-500">
                          {brand.origin[locale]}
                        </p>
                        <p className="mt-2.5 text-[13px] leading-relaxed text-ink-600">
                          {brand.summary[locale]}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-brand-700">
                        {c.read}
                        <ArrowRight
                          aria-hidden
                          className="size-3 transition group-hover:translate-x-0.5"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <p className="mt-8 rounded-xl border border-border bg-muted/30 px-4 py-3 text-[12.5px] leading-relaxed text-ink-600">
            {c.note}
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-muted/20 py-14 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="font-display text-xl font-bold text-ink-950">{c.howTitle}</h2>
            <div className="mt-4 space-y-3.5">
              {c.how.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-[14px] leading-relaxed text-ink-600">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-ink-950">{c.partsTitle}</h2>
            <div className="mt-4 space-y-3.5">
              {c.parts.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-[14px] leading-relaxed text-ink-600">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="container-page">
          <h2 className="font-display text-xl font-bold text-ink-950">{c.faqTitle}</h2>
          <FaqList items={c.faqs as unknown as Faq[]} />
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
