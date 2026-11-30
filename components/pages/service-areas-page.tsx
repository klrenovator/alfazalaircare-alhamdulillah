import Link from "next/link";
import { ArrowRight, Clock, Info, MapPin } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { HomeCta } from "@/components/sections/home-cta";
import { services } from "@/lib/content";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

const copy = {
  en: {
    eyebrow: "Service areas",
    title: "Where we work across the Klang Valley",
    description:
      "Our technicians cover Kuala Lumpur and Selangor every working day. Coverage is confirmed when you book — we never promise an area we cannot reach on time.",
    populationLabel: "One technician for each of these areas, booked in route order:",
    hq: "Based in the Klang Valley, serving Kuala Lumpur and Selangor.",
    travel: "Travel time and access are included in the quote — no separate call-out charge within the covered areas.",
    note: "Areas are grouped by district, not by a marketing list. If your neighbourhood is not named here, ask us — we will give you a straight yes or no.",
    detail: "Each area page explains the building types we see there, the faults most common in that area, and what access we need.",
    cta: "Tell us your area",
    coverageTitle: "Coverage confirmed per booking",
    coverageBody: "Message us with your postcode before you book. We confirm availability, travel time and the technician assigned — in writing, in your language.",
  },
  ms: {
    eyebrow: "Kawasan servis",
    title: "Di mana kami beroperasi di Lembah Klang",
    description:
      "Juruteknik kami meliputi Kuala Lumpur dan Selangor setiap hari bekerja. Liputan disahkan semasa anda menempah — kami tidak pernah menjanjikan kawasan yang tidak dapat kami sampaii tepat pada masanya.",
    populationLabel: "Seorang juruteknik bagi setiap kawasan ini, ditempah mengikut urutan laluan:",
    hq: "Berpangkalan di Lembah Klang, berkhidmat di Kuala Lumpur dan Selangor.",
    travel: "Masa perjalanan dan akses termasuk dalam sebut harga — tiada caj panggilan berasingan dalam kawasan liputan.",
    note: "Kawasan dikelompokkan mengikut daerah, bukan senarai pemasaran. Jika kawasan anda tidak dinamakan di sini, tanya kami — kami akan beri jawapan ya atau tidak secara terus.",
    detail: "Setiap halaman kawasan menerangkan jenis bangunan di situ, kerosakan yang paling biasa di kawasan itu, dan akses yang kami perlukan.",
    cta: "Beritahu kawasan anda",
    coverageTitle: "Liputan disahkan mengikut tempahan",
    coverageBody: "Hubungi kami dengan poskod anda sebelum menempah. Kami sahkan ketersediaan, masa perjalanan dan juruteknik yang ditugaskan — secara bertulis, dalam bahasa anda.",
  },
  zh: {
    eyebrow: "服务地区",
    title: "我们在巴生谷的服务范围",
    description:
      "技师每个工作日覆盖吉隆坡与雪兰莪。预约时确认覆盖范围 —— 我们绝不承诺无法准时抵达的地区。",
    populationLabel: "以下每个地区都配有技师，按路线顺序安排：",
    hq: "基地在巴生谷，服务吉隆坡与雪兰莪。",
    travel: "车程与进出场已含在报价内 —— 覆盖范围内不另收上门费。",
    note: "这些地区按行政区划分，不是营销清单。若您所在的社区不在名单上，问我们 —— 我们会直接回答行或不行。",
    detail: "每个地区页面都会说明当地常见的建筑类型、该区最常见的故障，以及我们需要什么样的进出条件。",
    cta: "告诉我们您的地区",
    coverageTitle: "每次预约都再次确认覆盖",
    coverageBody: "预约前请把邮区编号传给我们。我们会书面确认可预约时段、车程与指派的技师 —— 用您的语言。",
  },
};

const groups: {
  name: Record<Locale, string>;
  blurb: Record<Locale, string>;
  areas: { slug: string; name: Record<Locale, string> }[];
}[] = [
  {
    name: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
    blurb: {
      en: "High-rise condos, older terrace houses and shop-lot offices.",
      ms: "Kondominium bertingkat, rumah teres lama dan pejabat kedai.",
      zh: "高层公寓、老旧排屋与店屋办公室。",
    },
    areas: [
      { slug: "mont-kiara", name: { en: "Mont Kiara", ms: "Mont Kiara", zh: "Mont Kiara" } },
      { slug: "bangsar", name: { en: "Bangsar", ms: "Bangsar", zh: "Bangsar" } },
      { slug: "cheras", name: { en: "Cheras", ms: "Cheras", zh: "Cheras" } },
      { slug: "setapak", name: { en: "Setapak", ms: "Setapak", zh: "Setapak" } },
      { slug: "wangsa-maju", name: { en: "Wangsa Maju", ms: "Wangsa Maju", zh: "Wangsa Maju" } },
      { slug: "kepong", name: { en: "Kepong", ms: "Kepong", zh: "Kepong" } },
      { slug: "ampang", name: { en: "Ampang", ms: "Ampang", zh: "Ampang" } },
      { slug: "kuala-lumpur-city", name: { en: "KL City Centre", ms: "Pusat Bandar KL", zh: "吉隆坡市中心" } },
    ],
  },
  {
    name: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
    blurb: {
      en: "Suburban housing estates, commercial parks and landed properties.",
      ms: "Taman perumahan pinggir bandar, taman komersial dan hartanah bertanah.",
      zh: "郊区住宅花园、商业园区与有地房产。",
    },
    areas: [
      { slug: "petaling-jaya", name: { en: "Petaling Jaya", ms: "Petaling Jaya", zh: "Petaling Jaya" } },
      { slug: "shah-alam", name: { en: "Shah Alam", ms: "Shah Alam", zh: "Shah Alam" } },
      { slug: "subang-jaya", name: { en: "Subang Jaya", ms: "Subang Jaya", zh: "Subang Jaya" } },
      { slug: "puchong", name: { en: "Puchong", ms: "Puchong", zh: "Puchong" } },
      { slug: "klang", name: { en: "Klang", ms: "Klang", zh: "Klang" } },
      { slug: "batu-caves", name: { en: "Batu Caves", ms: "Batu Caves", zh: "Batu Caves" } },
      { slug: "selayang", name: { en: "Selayang", ms: "Selayang", zh: "Selayang" } },
    ],
  },
];

export function ServiceAreasPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.areas },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-3.5 sm:grid-cols-2">
            {groups.map((group) => (
              <div key={group.name.en} className="rounded-2xl border border-border bg-white p-5">
                <h2 className="inline-flex items-center gap-2 font-display text-[16px] font-bold text-ink-950">
                  <MapPin aria-hidden className="size-4 text-brand-700" />
                  {group.name[locale]}
                </h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-500">
                  {group.blurb[locale]}
                </p>
                <ul className="mt-3.5 grid grid-cols-2 gap-x-2 gap-y-1.5">
                  {group.areas.map((area) => (
                    <li key={area.slug}>
                      <span className="rounded-md bg-muted px-2 py-1 text-[12px] font-medium text-ink-600">
                        {area.name[locale]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
            <div className="rounded-2xl border border-brand-600/20 bg-brand-50/50 p-5">
              <h2 className="font-display text-[15px] font-bold text-ink-950">{c.coverageTitle}</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-700">{c.coverageBody}</p>
              <Link
                href={href(locale, "contact")}
                className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-700 hover:underline"
              >
                {c.cta}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl border border-border bg-muted/40 p-5">
              <p className="inline-flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                <Info aria-hidden className="mt-0.5 size-3.5 shrink-0 text-amber-600" />
                {c.note}
              </p>
              <p className="mt-2.5 inline-flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                <Clock aria-hidden className="mt-0.5 size-3.5 shrink-0 text-teal-600" />
                {c.travel}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-lg font-bold text-ink-950">
              {locale === "en" ? "Services available in every area" : locale === "ms" ? "Perkhidmatan tersedia di setiap kawasan" : "各地均提供的服务"}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={href(locale, service.route)}
                    className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                  >
                    {service.name[locale]}
                  </Link>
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
